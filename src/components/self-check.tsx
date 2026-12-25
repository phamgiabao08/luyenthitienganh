import { PromptText } from "@/components/prompt-text";
import type { Question } from "@/db/schema";

/** Bài mẫu và danh sách tự chấm, dùng được cả khi không có AI. */
export function SelfCheck({ question: q, checklist, open = false }: { question: Question; checklist: string[]; open?: boolean }) {
  const answers = q.options.length ? q.sampleAnswer?.split(/\n\s*\n/) ?? [] : [];
  return (
    <details open={open} className="mt-8 rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <summary className="min-h-11 cursor-pointer text-xl font-bold">Bài mẫu và cách tự chấm</summary>
      <p className="mt-1 text-muted">Nên mở sau khi bạn đã làm xong.</p>
      <h3 className="mt-5 font-bold">Tự kiểm tra</h3>
      <ul className="mt-2 space-y-1">
        {checklist.map((c) => <li key={c}><label className="flex min-h-10 items-start gap-3 py-1.5"><input type="checkbox" className="mt-1 size-5 shrink-0 accent-brand" />{c}</label></li>)}
      </ul>
      {q.sampleAnswer && (
        <>
          <h3 className="mt-5 font-bold">Bài mẫu</h3>
          {q.audioUrl && <audio controls preload="none" src={q.audioUrl} aria-label="Bài mẫu" className="mt-3 w-full max-w-md" />}
          {answers.length > 1
            ? <ol className="mt-3 space-y-4">{q.options.map((question, i) => <li key={question}><p lang="en" className="font-semibold">{question}</p><p lang="en" className="mt-1 text-lg">{answers[i]}</p></li>)}</ol>
            : <div className="mt-3"><PromptText text={q.sampleAnswer} /></div>}
        </>
      )}
      {q.explanation && <p className="mt-5 max-w-prose"><span className="font-semibold">Gợi ý: </span>{q.explanation}</p>}
    </details>
  );
}
