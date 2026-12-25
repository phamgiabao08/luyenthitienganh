import { PromptText } from "@/components/prompt-text";
import type { WritingFeedback } from "@/lib/writing-prompt";
import { CRITERIA_LABEL, ERROR_LABEL, markErrors, MAX_SCORE } from "@/lib/writing-rubric";

export function Feedback({ text, feedback: f }: { text: string; feedback: WritingFeedback }) {
  return (
    <>
      <h1 className="mt-1 text-3xl font-bold">Điểm ước lượng: {f.score} / {MAX_SCORE}</h1>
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
        <dl className="divide-y divide-line border-y border-line">
          {(Object.keys(CRITERIA_LABEL) as (keyof typeof CRITERIA_LABEL)[]).map((key) => (
            <div key={key} className="py-3">
              <dt className="flex justify-between gap-4 font-semibold">
                {CRITERIA_LABEL[key]}<span className="tabular-nums">{f.criteria[key].score} / {MAX_SCORE}</span>
              </dt>
              <dd className="mt-1 text-muted">{f.criteria[key].comment}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Bài viết của bạn</h2>
        <p lang="en" className="max-w-prose text-lg leading-loose whitespace-pre-line wrap-anywhere">
          {markErrors(text, f.errors).map((s, i) => s.error === undefined ? s.text : (
            <a key={i} href={`#loi-${s.error + 1}`} className="rounded-sm bg-danger-wash underline decoration-danger decoration-2 underline-offset-4">
              {s.text}<sup className="ml-0.5 font-semibold text-danger"><span lang="vi" className="sr-only"> lỗi </span>{s.error + 1}</sup>
            </a>
          ))}
        </p>
      </section>

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">{f.errors.length ? `${f.errors.length} lỗi cần sửa` : "Không tìm thấy lỗi nào"}</h2>
        <ol className="divide-y divide-line">
          {f.errors.map((e, i) => (
            <li key={i} id={`loi-${i + 1}`} className="scroll-mt-4 rounded-md py-4 target:bg-wash">
              <p className="text-sm text-muted">{i + 1}. {ERROR_LABEL[e.type]}</p>
              <p lang="en" className="mt-1 text-lg wrap-anywhere">
                <del className="text-danger">{e.original}</del>{" "}
                <ins className="font-semibold text-success no-underline">{e.corrected}</ins>
              </p>
              <p className="mt-1 text-muted">{e.explanation}</p>
            </li>
          ))}
        </ol>
      </section>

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
