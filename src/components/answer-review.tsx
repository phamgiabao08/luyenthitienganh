import { AudioPlayer } from "@/components/audio-player";
import { Graphic, Passage } from "@/components/passage";
import { PromptText } from "@/components/prompt-text";
import { LINES, translatePassage } from "@/content/translations";
import type { Question, QuestionGroup } from "@/db/schema";
import { tagLabel } from "@/lib/taxonomy";
import { TRAPS, trapHit } from "@/lib/traps";

/** Bản dịch chỉ hiện khi ô này được đánh dấu; phần tử bao ngoài phải có class "group". */
function TranslationSwitch() {
  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 font-medium text-brand">
      <input type="checkbox" className="size-5 accent-brand" />
      Hiện bản dịch
    </label>
  );
}

function Translation({ children, className = "", strong }: { children: string; className?: string; strong?: boolean }) {
  return <span className={`hidden max-w-prose leading-relaxed whitespace-pre-line wrap-anywhere group-has-[:checked]:block ${strong ? "text-ink" : "text-muted"} ${className}`}>{children}</span>;
}

/** Bài đọc, hoặc audio kèm lời thoại, đứng trước các câu hỏi của nhóm. */
export function GroupReview({ group, collapsed }: { group: QuestionGroup; collapsed?: boolean }) {
  const listening = group.audioUrl !== null;
  const pairs = translatePassage(group.key, group.passage);
  return (
    <div className="mb-4">
      {group.audioUrl && <div className="mb-3"><AudioPlayer src={group.audioUrl} /></div>}
      {group.graphic && <div className="mb-3"><Graphic text={group.graphic} /></div>}
      <details open={!collapsed} className="rounded-2xl border border-line bg-paper px-5 py-3 sm:px-6">
        <summary className="min-h-9 cursor-pointer font-semibold">{listening ? "Lời thoại" : "Bài đọc"}</summary>
        {pairs ? (
          <div className="group pb-3">
            <TranslationSwitch />
            <div className={`mt-1 ${group.part === "listening_3" ? "space-y-2" : "space-y-4"}`}>
              {pairs.map((pair, i) => <div key={i}><Passage text={pair.en} /><Translation className="mt-1">{pair.vi}</Translation></div>)}
            </div>
          </div>
        ) : <div className="py-3"><Passage text={group.passage} /></div>}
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
  const lines = q.key ? LINES.get(q.key) : undefined;
  // Part 1 chỉ dịch bốn câu mô tả, Part 2 dịch cả câu hỏi, Part 5 dịch một câu hoàn chỉnh.
  const optionLines = lines && q.part !== "reading_5" ? lines.slice(-q.options.length) : undefined;
  const promptLine = lines && q.part !== "listening_1" ? lines[0] : undefined;
  const verdict = correct ? "Đúng" : chosenIndex === null ? "Bỏ qua" : "Sai";
  return (
    <article className="group rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <h3 className="mb-2 flex flex-wrap items-baseline gap-x-3 font-bold">
        {title}
        <span className={correct ? "text-success" : "text-danger"}>{verdict}</span>
        <span className="text-sm font-normal text-muted">{q.tags.map((t) => tagLabel(q.part, t)).join(", ")}</span>
      </h3>
      {/* eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào */}
      {q.imageUrl && <img src={q.imageUrl} alt="Ảnh đề bài" loading="lazy" className="mb-3 max-h-80 max-w-full rounded-lg" />}
      {q.audioUrl && <div className="mb-3"><AudioPlayer src={q.audioUrl} /></div>}
      <PromptText text={q.prompt} />
      {promptLine && <Translation className="mt-1">{promptLine}</Translation>}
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
              {optionLines && <Translation strong={right || chosen} className="w-full pl-6">{optionLines[i]}</Translation>}
            </li>
          );
        })}
      </ul>
      {lines && <div className="mt-2"><TranslationSwitch /></div>}
      {trap && <p className="mt-2 rounded-lg bg-speaking-wash px-4 py-3"><strong>Bẫy: {TRAPS[trap].label}.</strong> {TRAPS[trap].tip}</p>}
      {q.explanation && <p className="mt-3 max-w-prose whitespace-pre-line text-muted">{q.explanation}</p>}
    </article>
  );
}
