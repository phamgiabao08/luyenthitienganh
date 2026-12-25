import { ERROR_LABEL, type ERROR_TYPES, markErrors } from "@/lib/writing-rubric";

type LanguageError = { original: string; corrected: string; type: (typeof ERROR_TYPES)[number]; explanation: string };

/** Bài làm với các chỗ sai được gạch chân và đánh số, theo sau là danh sách lỗi. */
export function MarkedText({ title, text, errors }: { title: string; text: string; errors: LanguageError[] }) {
  return (
    <>
      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">{title}</h2>
        <p lang="en" className="max-w-prose text-lg leading-loose whitespace-pre-line wrap-anywhere">
          {markErrors(text, errors).map((s, i) => s.error === undefined ? s.text : (
            <a key={i} href={`#loi-${s.error + 1}`} className="rounded-sm bg-danger-wash underline decoration-danger decoration-2 underline-offset-4">
              {s.text}<sup className="ml-0.5 font-semibold text-danger"><span lang="vi" className="sr-only"> lỗi </span>{s.error + 1}</sup>
            </a>
          ))}
        </p>
      </section>
      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">{errors.length ? `${errors.length} lỗi cần sửa` : "Không tìm thấy lỗi nào"}</h2>
        <ol className="divide-y divide-line">
          {errors.map((e, i) => (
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
    </>
  );
}
