import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PromptText } from "@/components/prompt-text";
import { requireUser } from "@/lib/session";
import { getSubmission } from "@/lib/submissions";
import { isWriting, PARTS } from "@/lib/taxonomy";
import { Feedback } from "./feedback";
import { Rating, RetryButton, Waiting } from "./controls";

export const metadata: Metadata = { title: "Bài viết đã chấm", robots: { index: false } };
/** Việc chấm lại chạy nền trong thời hạn này (giây). */
export const maxDuration = 300;

export default async function SubmissionPage({ params }: PageProps<"/bai-viet/[id]">) {
  const user = await requireUser();
  const submission = await getSubmission((await params).id, user.id);
  if (submission?.skill !== "writing" || !isWriting(submission.question.part)) notFound();
  const part = submission.question.part;
  const { question, feedback, status } = submission;
  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-medium text-muted">{PARTS[question.part].skill} {PARTS[question.part].name}</p>
      {status === "grading" && (
        <>
          <h1 className="mt-1 text-3xl font-bold">AI đang chấm bài</h1>
          <Waiting />
        </>
      )}
      {status === "failed" && (
        <>
          <h1 className="mt-1 text-3xl font-bold">Chưa chấm được bài</h1>
          <p className="my-4 text-muted">Hệ thống chấm bài gặp sự cố. Bài viết đã được lưu và lượt chấm không bị trừ.</p>
          <RetryButton id={submission.id} />
        </>
      )}
      {status === "done" && feedback ? (
        <>
          <Feedback part={part} text={submission.text} feedback={feedback} />
          {question.sampleAnswer && (
            <details className="mt-10 border-t border-line pt-4">
              <summary className="min-h-11 cursor-pointer text-xl font-bold">Bài mẫu của đề này</summary>
              <div className="mt-3"><PromptText text={question.sampleAnswer} /></div>
            </details>
          )}
        </>
      ) : (
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold">Bài viết của bạn</h2>
          <PromptText text={submission.text} />
        </section>
      )}
      <details className="mt-4 border-t border-line pt-4">
        <summary className="min-h-11 cursor-pointer text-xl font-bold">Đề bài</summary>
        {/* eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào */}
        {question.imageUrl && <img src={question.imageUrl} alt="Ảnh đề bài" className="mt-3 max-h-80 w-full rounded-lg object-contain" />}
        <div className="mt-3"><PromptText text={question.prompt} /></div>
      </details>
      {status === "done" && <Rating id={submission.id} value={submission.helpful} />}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/viet-bai/${question.id}`} className="btn">Viết lại đề này</Link>
        <Link href={`/luyen-tap/${PARTS[question.part].slug}`} className="btn-quiet">Chọn đề khác</Link>
      </div>
    </div>
  );
}
