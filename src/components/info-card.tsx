/** Bảng thông tin của đề nói. Khối có dấu " / " được vẽ thành bảng; dòng có hai dấu cách trở lên thì tách mốc giờ và nội dung. */
export function InfoCard({ text }: { text: string }) {
  const [title, ...blocks] = text.trim().split(/\n\s*\n/).flatMap((block, i) => {
    if (i) return [block];
    const [first, ...rest] = block.split("\n");
    return rest.length ? [first, rest.join("\n")] : [first];
  });
  return (
    <div lang="en" className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
      <p className="text-lg font-bold">{title}</p>
      {blocks.map((block, i) => {
        const lines = block.split("\n").map((l) => l.trim());
        const head = lines[0].split(" / ");
        if (head.length >= 3) {
          return (
            <div key={i} className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label="Schedule">
              <table className="w-full text-left">
                <thead><tr>{head.map((h) => <th key={h} className="border-b-2 border-ink py-2 pr-4 font-semibold">{h}</th>)}</tr></thead>
                <tbody>
                  {lines.slice(1).map((line) => {
                    const cells = line.split(" / ");
                    return <tr key={line}>{cells.map((c, k) => <td key={k} colSpan={k === cells.length - 1 ? head.length - k : 1} className="border-b border-line py-2 pr-4 align-top">{c}</td>)}</tr>;
                  })}
                </tbody>
              </table>
            </div>
          );
        }
        return (
          <div key={i} className="mt-3 space-y-1">
            {lines.map((line) => {
              const [time, what] = line.split(/ {2,}/);
              return what ? <p key={line} className="grid grid-cols-[6rem_1fr] gap-3"><span className="font-medium tabular-nums">{time}</span><span>{what}</span></p> : <p key={line} className={lines.some((l) => / {2,}/.test(l)) ? "pt-1 font-semibold" : ""}>{line}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}
