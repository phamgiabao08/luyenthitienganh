import { PromptText } from "@/components/prompt-text";
import type { PublicQuestion } from "@/lib/public-question";
import { DIFFICULTY_LABEL } from "@/lib/taxonomy";

/** Xem trước đề nói và viết. Câu trắc nghiệm hiển thị ở trang làm bài. */
export function QuestionView({ question: q, number }: { question: PublicQuestion; number: number }) {
  return (
    <article>
      <p className="mb-3 text-sm text-muted">Bài {number}, độ khó: {DIFFICULTY_LABEL[q.difficulty].toLowerCase()}</p>
      {q.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào
        <img src={q.imageUrl} alt="Ảnh đề bài cần mô tả" className="mb-4 max-h-[28rem] max-w-full rounded-lg" />
      )}
      {q.prompt && <PromptText text={q.prompt} />}
    </article>
  );
}
