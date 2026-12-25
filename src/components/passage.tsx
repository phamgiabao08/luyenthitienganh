/** Bài đọc hoặc lời thoại. Chỗ trống ---(1)--- của Part 6 được giữ trên một dòng và đánh số rõ. */
export function Passage({ text }: { text: string }) {
  return (
    <div lang="en" className="max-w-prose leading-relaxed whitespace-pre-line wrap-anywhere">
      {text.split(/---\((\d)\)---/).map((piece, i) =>
        i % 2 ? (
          <span key={i} className="mx-0.5 inline-block min-w-16 border-b-2 border-ink text-center font-semibold">
            <span lang="vi" className="sr-only">chỗ trống </span>({piece})
          </span>
        ) : piece,
      )}
    </div>
  );
}

/** Bảng biểu in kèm bài nghe. Dòng đầu là tiêu đề. */
export function Graphic({ text }: { text: string }) {
  const [title, ...rows] = text.split("\n");
  return (
    <figure lang="en" className="max-w-md rounded-lg border-2 border-field p-4">
      <figcaption className="mb-2 text-center font-bold">{title}</figcaption>
      <ul className="divide-y divide-line">{rows.map((row, i) => <li key={i} className="py-1.5">{row}</li>)}</ul>
    </figure>
  );
}
