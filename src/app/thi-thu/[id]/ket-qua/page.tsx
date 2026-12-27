import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { AnswerReview, GroupReview } from "@/components/answer-review";
import { TrapList } from "@/components/trap-list";
import { WeakCard } from "@/components/weak-card";
import { LESSONS } from "@/content/grammar";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { nextSteps } from "@/lib/advice";
import { countTraps, trapHit } from "@/lib/traps";
import { attemptResults } from "@/lib/attempts";
import { formatDuration, scoreByTag } from "@/lib/attempt-input";
import { addRanges, EXAM_INFO, isListening, moreRightNeeded, scorePoint, scoreRange, type Section } from "@/lib/exam";
import { examName } from "@/lib/exam-sets";
import { getExam } from "@/lib/exams";
import { partLevel } from "@/lib/part-level";
import { requireUser } from "@/lib/session";
import { PART_IDS, PARTS } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Kết quả thi thử", robots: { index: false } };

const SECTION_LABEL: Record<Section, string> = { listening: "Listening", reading: "Reading" };
/** Nhãn cần ít nhất chừng này câu thì tỷ lệ đúng mới có ý nghĩa. */
const MIN_TAGGED = 3;
/** Đúng dưới mức này mới coi là điểm yếu. */
const WEAK_BELOW = 0.8;
/** Số điểm yếu hiện sẵn, phần còn lại mở ra khi bấm. */
const OPEN_WEAK = 3;

export default async function ExamResultPage({ params, searchParams }: PageProps<"/thi-thu/[id]/ket-qua">) {
  const user = await requireUser();
  const exam = await getExam((await params).id, user.id);
  if (!exam) notFound();
  if (!exam.submittedAt) redirect(`/thi-thu/${exam.id}`);
  const query = await searchParams;
  const [results, [profile]] = await Promise.all([
    attemptResults(exam.id), db.select({ targetScore: profiles.targetScore }).from(profiles).where(eq(profiles.userId, user.id)),
  ]);
  const items = results.map((item, position) => ({ ...item, position }));

  const sections = (["listening", "reading"] as const).flatMap((section) => {
    const own = items.filter((i) => isListening(i.question.part) === (section === "listening"));
    const right = own.filter((i) => i.correct).length;
    return own.length ? [{ section, right, total: own.length, range: scoreRange(section, right, own.length) }] : [];
  });
  const total = addRanges(sections.map((s) => s.range));
  const score = sections.reduce((n, s) => n + scorePoint(s.section, s.right, s.total), 0);
  const max = sections.length * 495;
  // Điểm mục tiêu tính cho cả hai phần, nên chỉ so khi bài thi có đủ hai phần.
  const both = sections.length === 2;
  const target = both ? profile?.targetScore ?? null : null;
  const parts = PART_IDS.flatMap((id) => {
    const own = items.filter((i) => i.question.part === id);
    return own.length ? [{ id, total: own.length, right: own.filter((i) => i.correct).length }] : [];
  });
  const weakest = parts.flatMap((p) =>
    scoreByTag(items.filter((i) => i.question.part === p.id).map((i) => ({ tags: i.question.tags, correct: i.correct })))
      .filter((t) => t.total >= MIN_TAGGED && t.right / t.total < WEAK_BELOW).map((t) => ({ ...t, part: p.id })))
    .sort((a, b) => a.right / a.total - b.right / b.total || b.total - a.total).slice(0, 5);

  const steps = nextSteps({
    weakest, parts, blank: items.filter((i) => i.chosenIndex === null).length, wrong: items.filter((i) => !i.correct).length,
    lessonTitle: (slug) => LESSONS.find((l) => l.slug === slug)?.title,
  });

  const shownPart = parts.find((p) => p.id === query.phan)?.id ?? parts.find((p) => p.right < p.total)?.id ?? parts[0].id;
  const showAll = query.xem === "tat-ca";
  const inPart = items.filter((i) => i.question.part === shownPart);
  const shown = showAll ? inPart : inPart.filter((i) => !i.correct);
  const href = (part: string, all: boolean) => `/thi-thu/${exam.id}/ket-qua?phan=${part}${all ? "&xem=tat-ca" : ""}#xem-lai`;

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-medium text-muted">Thi thử: {examName(EXAM_INFO[exam.examKind].label, exam.examNumber)}</p>
      <h1 className="mt-1 text-xl font-bold">Điểm ước lượng của bạn
        <span className="mt-1 block tabular-nums"><span className="text-6xl sm:text-7xl">{score}</span> <span className="text-3xl font-semibold text-muted">/ {max}</span></span>
      </h1>
      <div aria-hidden className="relative mt-4 h-3 rounded-full bg-line">
        <div className="grow h-full rounded-full bg-brand" style={{ width: `${(score / max) * 100}%` }} />
        {target && <span className="absolute -top-1 h-5 w-1 -translate-x-1/2 rounded bg-ink" style={{ left: `${(target / max) * 100}%` }} />}
      </div>
      {both && (target
        ? <p className="mt-3 text-lg">{score >= target
          ? <>Bạn đã chạm <strong>mục tiêu {target}</strong>. Thi thêm vài đề nữa để chắc điểm.</>
          : <>Còn khoảng <strong>{target - score} điểm</strong> nữa tới mục tiêu {target}{exam.examKind === "full" && `, tức là đúng thêm khoảng ${moreRightNeeded(target, sections)} câu trong đề 200 câu`}.</>}</p>
        : <p className="mt-3">Bạn chưa đặt điểm mục tiêu. <Link href="/lo-trinh" className="text-brand underline underline-offset-4">Đặt mục tiêu</Link> để biết mình còn thiếu bao nhiêu.</p>)}
      <p className="mt-3 max-w-prose text-muted">
        Điểm thật có thể nằm trong khoảng {total.low} – {total.high}.{exam.examKind === "mini" && " Mini Test ít câu nên khoảng này rộng, kém chắc hơn bài trọn bộ."} ETS dùng bảng quy đổi riêng cho từng đề và không công bố, nên đây chỉ là con số để theo dõi tiến bộ.
      </p>

      <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {sections.map((s) => (
          <li key={s.section} className="bg-paper p-5">
            <p className="font-semibold">{SECTION_LABEL[s.section]}</p>
            <p className="tabular-nums"><span className="text-3xl font-bold">{scorePoint(s.section, s.right, s.total)}</span> <span className="text-muted">/ 495, khoảng {s.range.low} – {s.range.high}</span></p>
            <p className="text-muted">Đúng {s.right} / {s.total} câu{s.section === "reading" && exam.readingStartedAt && exam.submittedAt && `, ${formatDuration(exam.submittedAt.getTime() - exam.readingStartedAt.getTime())}`}</p>
          </li>
        ))}
      </ul>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Theo từng phần</h2>
        <ul className="space-y-4 rounded-2xl border border-line bg-paper p-5 sm:p-6">
          {parts.map((p) => {
            const level = partLevel(p.right, p.total);
            return (
              <li key={p.id}>
                <p className="flex flex-wrap justify-between gap-x-4"><span className="font-medium">{PARTS[p.id].name}</span><span className="shrink-0 tabular-nums">{p.right} / {p.total}<span className={`ml-2 font-semibold ${level.text}`}>{level.percent}%, {level.label}</span></span></p>
                <div aria-hidden className="mt-1.5 h-2 rounded-full bg-line"><div className={`grow h-full rounded-full ${level.bar}`} style={{ width: `${level.percent}%` }} /></div>
              </li>
            );
          })}
        </ul>
      </section>

      {weakest.length > 0 && (
        <section className="mt-10">
          <h2 className="text-xl font-bold">Điểm yếu và cách khắc phục</h2>
          <p className="mb-3 text-muted">Những dạng bạn đúng dưới 80%, dạng yếu nhất ở trên.</p>
          <ol className="space-y-4">{weakest.slice(0, OPEN_WEAK).map((t) => <WeakCard key={`${t.part}-${t.tag}`} {...t} />)}</ol>
          {weakest.length > OPEN_WEAK && (
            <details className="mt-4">
              <summary className="flex min-h-11 cursor-pointer items-center font-semibold text-brand">Xem thêm {weakest.length - OPEN_WEAK} dạng cần luyện</summary>
              <ol className="mt-2 space-y-4">{weakest.slice(OPEN_WEAK).map((t) => <WeakCard key={`${t.part}-${t.tag}`} {...t} />)}</ol>
            </details>
          )}
        </section>
      )}
      <TrapList title="Bẫy đã mắc trong bài này" traps={countTraps(items.map((i) => trapHit(i.question, i.chosenIndex)))} />

      {steps.length > 0 && (
        <section className="mt-10 rounded-2xl border border-line bg-wash p-5 sm:p-6">
          <h2 className="text-xl font-bold">Nên làm gì tiếp</h2>
          <ol className="mt-4 space-y-5">
            {steps.map((s, i) => (
              <li key={s.href} className="flex gap-4">
                <span aria-hidden className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-on-brand">{i + 1}</span>
                <span className="flex-1">
                  <span className="block font-semibold">{s.title}</span>
                  <span className="block text-muted">{s.detail}</span>
                  <Link href={s.href} className={`mt-2 ${i ? "btn-quiet" : "btn"}`}>{s.button}</Link>
                </span>
              </li>
            ))}
          </ol>
        </section>
      )}
      <Link href="/thi-thu" className="btn-quiet mt-6">Về phòng thi thử</Link>

      <section id="xem-lai" className="mt-12 scroll-mt-4">
        <h2 className="text-xl font-bold">Xem lại từng câu</h2>
        <nav aria-label="Phần" className="mt-3 flex flex-wrap gap-2">
          {parts.map((p) => <Link key={p.id} href={href(p.id, showAll)} scroll={false} aria-current={p.id === shownPart} className="chip">{PARTS[p.id].name.split(":")[0]} ({p.total - p.right} sai)</Link>)}
        </nav>
        <nav aria-label="Lọc" className="mt-2 flex gap-2">
          <Link href={href(shownPart, false)} scroll={false} aria-current={!showAll} className="chip">Chỉ câu sai</Link>
          <Link href={href(shownPart, true)} scroll={false} aria-current={showAll} className="chip">Tất cả</Link>
        </nav>
        {shown.length === 0 && <p className="mt-6 rounded-lg bg-wash px-4 py-6">Bạn đúng hết phần này.</p>}
        <ol className="mt-4 space-y-4">
          {shown.map((item, i) => (
            <li key={item.position} className="[&:not(:first-child):has(details)]:pt-6">
              {item.group && item.group.id !== shown[i - 1]?.group?.id && <GroupReview group={item.group} collapsed />}
              <AnswerReview question={item.question} chosenIndex={item.chosenIndex} title={`Câu ${item.position + 1}`} />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
