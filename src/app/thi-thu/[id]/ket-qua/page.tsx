import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { AnswerReview, GroupReview } from "@/components/answer-review";
import { TrapList } from "@/components/trap-list";
import { countTraps, trapHit } from "@/lib/traps";
import { attemptResults } from "@/lib/attempts";
import { formatDuration, scoreByTag } from "@/lib/attempt-input";
import { addRanges, EXAM_INFO, isListening, scoreRange, type Section } from "@/lib/exam";
import { examName } from "@/lib/exam-sets";
import { getExam } from "@/lib/exams";
import { partLevel } from "@/lib/part-level";
import { requireUser } from "@/lib/session";
import { PART_IDS, PARTS, tagLabel } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Kết quả thi thử", robots: { index: false } };

const SECTION_LABEL: Record<Section, string> = { listening: "Listening", reading: "Reading" };
/** Nhãn cần ít nhất chừng này câu thì tỷ lệ đúng mới có ý nghĩa. */
const MIN_TAGGED = 3;

export default async function ExamResultPage({ params, searchParams }: PageProps<"/thi-thu/[id]/ket-qua">) {
  const user = await requireUser();
  const exam = await getExam((await params).id, user.id);
  if (!exam) notFound();
  if (!exam.submittedAt) redirect(`/thi-thu/${exam.id}`);
  const query = await searchParams;
  const items = (await attemptResults(exam.id)).map((item, position) => ({ ...item, position }));

  const sections = (["listening", "reading"] as const).flatMap((section) => {
    const own = items.filter((i) => isListening(i.question.part) === (section === "listening"));
    const right = own.filter((i) => i.correct).length;
    return own.length ? [{ section, right, total: own.length, range: scoreRange(section, right, own.length) }] : [];
  });
  const total = addRanges(sections.map((s) => s.range));
  const parts = PART_IDS.flatMap((id) => {
    const own = items.filter((i) => i.question.part === id);
    return own.length ? [{ id, total: own.length, right: own.filter((i) => i.correct).length }] : [];
  });
  const weakest = parts.flatMap((p) =>
    scoreByTag(items.filter((i) => i.question.part === p.id).map((i) => ({ tags: i.question.tags, correct: i.correct })))
      .filter((t) => t.total >= MIN_TAGGED && t.right < t.total).map((t) => ({ ...t, part: p.id })))
    .sort((a, b) => a.right / a.total - b.right / b.total || b.total - a.total).slice(0, 5);

  const shownPart = parts.find((p) => p.id === query.phan)?.id ?? parts.find((p) => p.right < p.total)?.id ?? parts[0].id;
  const showAll = query.xem === "tat-ca";
  const inPart = items.filter((i) => i.question.part === shownPart);
  const shown = showAll ? inPart : inPart.filter((i) => !i.correct);
  const href = (part: string, all: boolean) => `/thi-thu/${exam.id}/ket-qua?phan=${part}${all ? "&xem=tat-ca" : ""}#xem-lai`;

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-medium text-muted">Thi thử: {examName(EXAM_INFO[exam.examKind].label, exam.examNumber)}</p>
      <h1 className="mt-1 text-3xl font-bold">Điểm ước lượng: <span className="whitespace-nowrap tabular-nums">{total.low} – {total.high}</span></h1>
      <p className="mt-2 max-w-prose text-muted">
        Thang điểm tối đa {sections.length * 495}.{exam.examKind === "mini" && " Mini Test ít câu nên khoảng điểm rộng, kém chắc hơn bài trọn bộ."} Đây là khoảng ước lượng để theo dõi tiến bộ: ETS dùng bảng quy đổi riêng cho từng đề và không công bố, nên điểm thật có thể khác.
      </p>

      <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
        {sections.map((s) => (
          <li key={s.section} className="bg-paper p-5">
            <p className="font-semibold">{SECTION_LABEL[s.section]}</p>
            <p className="text-2xl font-bold tabular-nums">{s.range.low} – {s.range.high}</p>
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
                <p className="flex justify-between gap-4"><span className="font-medium">{PARTS[p.id].name}</span><span className="shrink-0 text-right tabular-nums">{p.right} / {p.total}<span className={`ml-2 font-semibold ${level.text}`}>{level.percent}%, {level.label}</span></span></p>
                <div aria-hidden className="mt-1.5 h-2 rounded-full bg-line"><div className={`grow h-full rounded-full ${level.bar}`} style={{ width: `${level.percent}%` }} /></div>
              </li>
            );
          })}
        </ul>
      </section>

      {weakest.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold">Nên luyện trước</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {weakest.map((t) => (
              <li key={`${t.part}-${t.tag}`}>
                <Link href={`/luyen-tap/${PARTS[t.part].slug}`} className="flex justify-between gap-4 px-5 py-3 hover:bg-wash">
                  <span><span className="font-medium">{tagLabel(t.part, t.tag)}</span><span className="block text-sm text-muted">{PARTS[t.part].skill} {PARTS[t.part].name}</span></span>
                  <span className="shrink-0 text-muted tabular-nums">Đúng {t.right} / {t.total}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
      <TrapList title="Bẫy đã mắc trong bài này" traps={countTraps(items.map((i) => trapHit(i.question, i.chosenIndex)))} />
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href="/so-loi-sai" className="btn">Mở sổ lỗi sai</Link>
        <Link href="/thi-thu" className="btn-quiet">Về phòng thi thử</Link>
      </div>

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
