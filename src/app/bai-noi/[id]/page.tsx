import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Rating, RetryButton, Waiting } from "@/app/bai-viet/[id]/controls";
import { PromptText } from "@/components/prompt-text";
import { requireUser } from "@/lib/session";
import { AUDIO_DAYS } from "@/lib/speaking-rubric";
import { getSubmission } from "@/lib/submissions";
import { PARTS } from "@/lib/taxonomy";
import { SpeakingReport } from "./report";

export const metadata: Metadata = { title: "Bài nói đã chấm", robots: { index: false } };
/** Việc chấm lại chạy nền trong thời hạn này (giây). */
export const maxDuration = 300;

export default async function SpeakingResultPage({ params }: PageProps<"/bai-noi/[id]">) {
  const user = await requireUser();
  const submission = await getSubmission((await params).id, user.id);
  if (submission?.skill !== "speaking") notFound();
  const { question, status, feedback, speech } = submission;
  // eslint-disable-next-line react-hooks/purity -- trang luôn dựng ở máy chủ theo từng lượt xem
  const hasAudio = Date.now() - submission.createdAt.getTime() < AUDIO_DAYS * 86_400_000;
  return (
    <div className="mx-auto max-w-2xl">
      <p className="font-medium text-muted">Speaking {PARTS.speaking_picture.name}</p>
      {status === "grading" && <><h1 className="mt-1 text-3xl font-bold">AI đang chấm bài nói</h1><Waiting /></>}
      {status === "failed" && submission.problem === "no_speech" && (
        <>
          <h1 className="mt-1 text-3xl font-bold">Không nghe được lời nói</h1>
          <p className="my-4 text-muted">Bản ghi không có câu tiếng Anh nào nghe rõ. Hãy nói gần micro hơn ở nơi yên tĩnh rồi thu lại. Lượt chấm không bị trừ.</p>
        </>
      )}
      {status === "failed" && submission.problem !== "no_speech" && (
        <>
          <h1 className="mt-1 text-3xl font-bold">Chưa chấm được bài</h1>
          <p className="my-4 text-muted">Hệ thống chấm bài gặp sự cố. Bài nói đã được lưu và lượt chấm không bị trừ.</p>
          {(speech || hasAudio) && <RetryButton id={submission.id} />}
        </>
      )}
      {status === "done" && feedback && speech && <SpeakingReport feedback={feedback} speech={speech} />}

      <section className="mt-10 border-t border-line pt-6">
        <h2 className="mb-3 text-xl font-bold">Đề bài và bài nói</h2>
        {/* eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào */}
        <img src={question.imageUrl!} alt="Ảnh đề bài" className="max-h-80 w-full rounded-lg object-contain" />
        {hasAudio
          ? <audio controls preload="none" src={`/api/ghi-am/${submission.id}`} aria-label="Bài nói của bạn" className="mt-4 w-full max-w-md" />
          : <p className="mt-4 text-muted">File ghi âm đã được xóa sau {AUDIO_DAYS} ngày.</p>}
      </section>
      {status === "done" && question.sampleAnswer && (
        <details className="mt-6 border-t border-line pt-4">
          <summary className="min-h-11 cursor-pointer text-xl font-bold">Bài mẫu của ảnh này</summary>
          {question.audioUrl && <audio controls preload="none" src={question.audioUrl} aria-label="Bài mẫu" className="mt-3 w-full max-w-md" />}
          <div className="mt-3"><PromptText text={question.sampleAnswer} /></div>
        </details>
      )}
      {status === "done" && <Rating id={submission.id} value={submission.helpful} />}
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href={`/noi/${question.id}`} className="btn">Nói lại ảnh này</Link>
        <Link href={`/luyen-tap/${PARTS.speaking_picture.slug}`} className="btn-quiet">Chọn ảnh khác</Link>
      </div>
    </div>
  );
}
