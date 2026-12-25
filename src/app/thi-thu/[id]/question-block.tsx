import { PromptText } from "@/components/prompt-text";
import { type PublicQuestion } from "@/lib/public-question";
import { PARTS } from "@/lib/taxonomy";
import type { Choices } from "./exam-room";

/** Một câu trong phòng thi: số thứ tự, câu hỏi (nếu được in ra) và các lựa chọn. */
export function QuestionBlock({ question: q, position, choices, choose, disabled, children }: {
  question: PublicQuestion; position: number; choices: Choices; choose: (position: number, value: number) => void; disabled?: boolean; children?: React.ReactNode;
}) {
  const count = PARTS[q.part].optionCount;
  return (
    <fieldset id={`cau-${position + 1}`} disabled={disabled} className="scroll-mt-28">
      <legend className="flex w-full items-center justify-between gap-3 font-bold">Câu {position + 1}{children}</legend>
      {q.prompt && <div className="mt-1.5"><PromptText text={q.prompt} /></div>}
      <div className={`mt-3 ${q.options.length ? "space-y-2" : "grid grid-cols-4 gap-2"}`}>
        {Array.from({ length: count }, (_, i) => (
          <label key={i} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-lg border border-field bg-paper px-3.5 py-2 has-checked:border-brand has-checked:bg-select has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand">
            <input type="radio" name={`cau-${position}`} className="size-5 shrink-0 accent-brand outline-none" checked={choices[position] === i} onChange={() => choose(position, i)} />
            <span className="font-semibold">{"ABCD"[i]}</span>
            {q.options[i] && <span lang="en" className="wrap-anywhere">{q.options[i]}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
