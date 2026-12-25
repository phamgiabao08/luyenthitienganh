import { MarkedText } from "@/components/marked-text";
import { PromptText } from "@/components/prompt-text";
import type { WritingFeedback } from "@/lib/writing-prompt";
import type { WritingPart } from "@/lib/taxonomy";
import { WRITING_TASKS } from "@/lib/writing-rubric";

export function Feedback({ part, text, feedback: f }: { part: WritingPart; text: string; feedback: WritingFeedback }) {
  const { max, criteria } = WRITING_TASKS[part];
  return (
    <>
      <h1 className="mt-1 text-3xl font-bold">Điểm ước lượng: {f.score} / {max}</h1>
      <p className="mt-3 max-w-prose text-lg">{f.summary}</p>
      <p className="mt-2 text-sm text-muted">Điểm do AI chấm để tham khảo, không phải điểm thi chính thức.</p>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Yêu cầu của đề</h2>
        <ul className="space-y-3">
          {f.requirements.map((r, i) => (
            <li key={i}>
              <span className={`font-semibold ${r.met ? "text-success" : "text-danger"}`}>{r.met ? "Đã làm" : "Còn thiếu"}: </span>
              <span className="font-medium">{r.requirement}</span>
              <span className="block text-muted">{r.note}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Theo từng tiêu chí</h2>
        <dl className="divide-y divide-line rounded-2xl border border-line bg-paper px-5">
          {Object.keys(criteria).filter((key) => f.criteria[key]).map((key) => (
            <div key={key} className="py-3">
              <dt className="flex justify-between gap-4 font-semibold">
                {criteria[key]}<span className="tabular-nums">{f.criteria[key].score} / {max}</span>
              </dt>
              <dd className="mt-1 text-muted">{f.criteria[key].comment}</dd>
            </div>
          ))}
        </dl>
      </section>

      <MarkedText title="Bài viết của bạn" text={text} errors={f.errors} />

      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold">Nên luyện tiếp</h2>
        <ul className="list-disc space-y-1.5 pl-5">{f.nextSteps.map((s, i) => <li key={i}>{s}</li>)}</ul>
      </section>

      <section className="mt-10 rounded-xl bg-wash p-5 sm:p-6">
        <h2 className="mb-3 text-xl font-bold">Bài của bạn, viết tốt hơn</h2>
        <PromptText text={f.improvedVersion} />
      </section>
    </>
  );
}
