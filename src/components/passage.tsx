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
