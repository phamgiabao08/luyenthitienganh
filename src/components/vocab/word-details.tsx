import type { Word } from "@/content/word";

/** Nghĩa, định nghĩa, ví dụ, cụm từ và họ từ. */
export function WordDetails({ word: w, showMeaning = true }: { word: Word; showMeaning?: boolean }) {
  const extras: [string, string[]][] = [["Cụm từ", w.collocations], ["Họ từ", w.family], ["Dễ nhầm với", w.confusedWith]];
  return (
    <>
      {showMeaning && <p className="text-lg font-semibold">{w.meaning}</p>}
      {w.definition && <p lang="en" className="text-muted">{w.definition}</p>}
      <ul className="mt-2 space-y-1.5">
        {w.examples.map((e) => (
          <li key={e.en}><span lang="en" className="block">{e.en}</span><span className="block text-sm text-muted">{e.vi}</span></li>
        ))}
      </ul>
      {extras.some(([, items]) => items.length > 0) && (
        <dl className="mt-2 text-sm">
          {extras.filter(([, items]) => items.length).map(([label, items]) => (
            <div key={label} className="flex flex-wrap gap-x-2"><dt className="font-semibold">{label}:</dt><dd lang="en">{items.join(", ")}</dd></div>
          ))}
        </dl>
      )}
    </>
  );
}
