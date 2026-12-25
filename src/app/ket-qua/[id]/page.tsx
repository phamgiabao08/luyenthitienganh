import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { startAttempt } from "@/app/lam-bai/actions";
import { AnswerReview, GroupReview } from "@/components/answer-review";
import { StartButton } from "@/components/start-button";
import { formatDuration, scoreByTag } from "@/lib/attempt-input";
import { attemptResults, getAttempt } from "@/lib/attempts";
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

  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-medium text-muted">{part.skill} {part.name}</p>
      <h1 className="mt-1 text-3xl font-bold">Đúng {right} / {items.length} câu</h1>
      <p className="mt-2 text-muted">
        Thời gian làm bài: {formatDuration(attempt.submittedAt.getTime() - attempt.createdAt.getTime())}
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <form action={startAttempt}>
          <input type="hidden" name="part" value={partId} />
          <input type="hidden" name="mode" value="practice" />
          <input type="hidden" name="size" value={items.length} />
          <StartButton>Làm bài khác</StartButton>
        </form>
        {user && right < items.length && <Link href="/so-loi-sai" className="btn-quiet">Mở sổ lỗi sai</Link>}
      </div>
      {!user && (
        <p className="mt-6 rounded-lg bg-wash px-4 py-3">
          <Link href="/dang-nhap?che-do=dang-ky" className="font-medium text-brand underline underline-offset-4">Tạo tài khoản</Link>
          {" "}để làm bài dài hơn, lưu kết quả và ôn lại câu sai.
        </p>
      )}

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Theo từng nhãn</h2>
        <ul className="divide-y divide-line border-y border-line">
          {byTag.map((t) => (
            <li key={t.tag} className="flex justify-between gap-4 py-2.5">
              <span>{tagLabel(partId, t.tag)}</span>
              <span className={`font-medium tabular-nums ${t.right === t.total ? "text-success" : "text-ink"}`}>{t.right} / {t.total}</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-bold">Xem lại từng câu</h2>
        <ol className="divide-y divide-line">
          {items.map((item, i) => (
            <li key={item.question.id} className="py-7">
              {item.group && item.group.id !== items[i - 1]?.group?.id && <GroupReview group={item.group} />}
              <AnswerReview question={item.question} chosenIndex={item.chosenIndex} title={`Câu ${i + 1}`} />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
