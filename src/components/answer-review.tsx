import { AudioPlayer } from "@/components/audio-player";
import { Graphic, Passage } from "@/components/passage";
import { PromptText } from "@/components/prompt-text";
import type { Question, QuestionGroup } from "@/db/schema";
import { tagLabel } from "@/lib/taxonomy";
import { TRAPS, trapHit } from "@/lib/traps";

/** Bài đọc, hoặc audio kèm lời thoại, đứng trước các câu hỏi của nhóm. */
export function GroupReview({ group, collapsed }: { group: QuestionGroup; collapsed?: boolean }) {
  const listening = group.audioUrl !== null;
  return (
    <div className="mb-4">
      {group.audioUrl && <div className="mb-3"><AudioPlayer src={group.audioUrl} /></div>}
      {group.graphic && <div className="mb-3"><Graphic text={group.graphic} /></div>}
      <details open={!collapsed} className="rounded-2xl border border-line bg-paper px-5 py-3 sm:px-6">
        <summary className="min-h-9 cursor-pointer font-semibold">{listening ? "Lời thoại" : "Bài đọc"}</summary>
        <div className="py-3"><Passage text={group.passage} /></div>
      </details>
    </div>
  );
}

/** Câu hỏi kèm đáp án và giải thích. Chỉ dùng cho câu người học đã nộp. */
export function AnswerReview({ question: q, chosenIndex, title }: {
  question: Question; chosenIndex: number | null; title: string;
}) {
  const correct = chosenIndex !== null && chosenIndex === q.correctIndex;
  const trap = trapHit(q, chosenIndex);
  const verdict = correct ? "Đúng" : chosenIndex === null ? "Bỏ qua" : "Sai";
  return (
    <article className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <h3 className="mb-2 flex flex-wrap items-baseline gap-x-3 font-bold">
        {title}
        <span className={correct ? "text-success" : "text-danger"}>{verdict}</span>
        <span className="text-sm font-normal text-muted">{q.tags.map((t) => tagLabel(q.part, t)).join(", ")}</span>
      </h3>
      {/* eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào */}
      {q.imageUrl && <img src={q.imageUrl} alt="Ảnh đề bài" loading="lazy" className="mb-3 max-h-80 max-w-full rounded-lg" />}
      {q.audioUrl && <div className="mb-3"><AudioPlayer src={q.audioUrl} /></div>}
      <PromptText text={q.prompt} />
      <ul className="mt-3 space-y-1">
        {q.options.map((option, i) => {
          const right = i === q.correctIndex;
          const chosen = i === chosenIndex;
          return (
            <li key={i} className={`-mx-2 flex flex-wrap gap-x-2.5 rounded-md px-2 py-1 ${
              right ? "bg-success-wash" : chosen ? "bg-danger-wash" : ""}`}>
              <span className="font-semibold">{"ABCD"[i]}</span>
              <span lang="en" className="wrap-anywhere">{option}</span>
              {(right || chosen) && (
                <span className={`font-medium ${right ? "text-success" : "text-danger"}`}>
                  {right && chosen ? "Bạn chọn đúng" : right ? "Đáp án đúng" : "Bạn chọn"}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      {trap && <p className="mt-4 rounded-lg bg-speaking-wash px-4 py-3"><strong>Bẫy: {TRAPS[trap].label}.</strong> {TRAPS[trap].tip}</p>}
      {q.explanation && <p className="mt-3 max-w-prose whitespace-pre-line text-muted">{q.explanation}</p>}
    </article>
  );
}
