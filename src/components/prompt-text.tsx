/** Nội dung đề; chỗ trống ------- được giữ trên một dòng và đọc được bằng trình đọc màn hình. */
export function PromptText({ text }: { text: string }) {
  return (
    <p lang={/^Chỗ trống/.test(text) ? "vi" : "en"} className="max-w-prose text-lg leading-relaxed whitespace-pre-line wrap-anywhere">
      {text.split(/(-{3,})/).map((piece, i) =>
        i % 2 ? (
          <span key={i} className="mx-0.5 inline-block w-18 border-b-2 border-ink">
            <span lang="vi" className="sr-only">chỗ trống</span>&nbsp;
          </span>
        ) : piece,
      )}
    </p>
  );
}
