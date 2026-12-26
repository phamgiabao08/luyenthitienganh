import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { startAttempt } from "@/app/lam-bai/actions";
import { AnswerReview, GroupReview } from "@/components/answer-review";
import { StartButton } from "@/components/start-button";
import { formatDuration, scoreByTag } from "@/lib/attempt-input";
import { attemptResults, getAttempt } from "@/lib/attempts";
import { ScoreRing } from "@/components/score-ring";
import { partLevel } from "@/lib/part-level";
import { getUser } from "@/lib/session";
import { PARTS, tagLabel } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Kết quả", robots: { index: false } };

export default async function ResultPage({ params }: PageProps<"/ket-qua/[id]">) {
  const user = await getUser();
  const attempt = await getAttempt((await params).id, user?.id ?? null);
  if (!attempt) notFound();
  if (attempt.mode === "exam" || !attempt.part) redirect(`/thi-thu/${attempt.id}/ket-qua`);
  if (!attempt.submittedAt) redirect(`/lam-bai/${attempt.id}`);
  const items = await attemptResults(attempt.id);
  const right = items.filter((i) => i.correct).length;
  const byTag = scoreByTag(items.map((i) => ({ tags: i.question.tags, correct: i.correct })));
  const partId = attempt.part;
  const part = PARTS[partId];
  const level = partLevel(right, items.length);

  return (
    <div className="mx-auto max-w-2xl">
      <section className="flex flex-wrap items-center gap-6 rounded-3xl border border-line bg-paper p-6 sm:p-8">
        <ScoreRing percent={level.percent} className={level.text} />
        <div className="flex-1 basis-60">
          <p className="font-medium text-muted">{part.skill} {part.name}</p>
          <h1 className="mt-1 text-3xl font-bold">Đúng {right} / {items.length} câu</h1>
          <p className="mt-1 text-muted"><span className={`font-semibold ${level.text}`}>{level.label}</span>, làm trong {formatDuration(attempt.submittedAt.getTime() - attempt.createdAt.getTime())}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <form action={startAttempt}>
              <input type="hidden" name="part" value={partId} />
              <input type="hidden" name="mode" value="practice" />
              <input type="hidden" name="size" value={items.length} />
              <StartButton cta>Làm bài khác</StartButton>
            </form>
            {user && right < items.length && <Link href="/so-loi-sai" className="btn-quiet min-h-12">Mở sổ lỗi sai</Link>}
          </div>
        </div>
      </section>
      {!user && (
        <p className="mt-6 rounded-lg bg-wash px-4 py-3">
          <Link href="/dang-nhap?che-do=dang-ky" className="font-medium text-brand underline underline-offset-4">Tạo tài khoản</Link>
          {" "}để làm bài dài hơn, lưu kết quả và ôn lại câu sai.
        </p>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Theo từng dạng câu</h2>
        <ul className="divide-y divide-line rounded-2xl border border-line bg-paper">
          {byTag.map((t) => {
            const tagLevel = partLevel(t.right, t.total);
            return (
              <li key={t.tag} className="grid grid-cols-[1fr_auto] items-center gap-x-4 px-5 py-3 sm:grid-cols-[1fr_9rem_3.5rem]">
                <span>{tagLabel(partId, t.tag)}</span>
                <span aria-hidden className="hidden h-2 rounded-full bg-line sm:block"><span className={`grow block h-full rounded-full ${tagLevel.bar}`} style={{ width: `${tagLevel.percent}%` }} /></span>
                <span className="text-right font-medium tabular-nums">{t.right} / {t.total}</span>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-bold">Xem lại từng câu</h2>
        <ol className="mt-4 space-y-4">
          {items.map((item, i) => (
            <li key={item.question.id} className="[&:not(:first-child):has(details)]:pt-6">
              {item.group && item.group.id !== items[i - 1]?.group?.id && <GroupReview group={item.group} />}
              <AnswerReview question={item.question} chosenIndex={item.chosenIndex} title={`Câu ${i + 1}`} />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
