import Link from "next/link";
import { startAttempt } from "@/app/lam-bai/actions";
import { StartButton } from "@/components/start-button";
import { LESSONS } from "@/content/grammar";
import { adviceFor, strategyHref } from "@/lib/advice";
import { type PartId, PARTS, tagLabel } from "@/lib/taxonomy";

/** Một điểm yếu: vì sao hay sai, sửa thế nào, học và luyện ở đâu. */
export function WeakCard({ part, tag, right, total }: { part: PartId; tag: string; right: number; total: number }) {
  const advice = adviceFor(part, tag);
  const lessons = LESSONS.filter((l) => advice?.lessons?.includes(l.slug));
  const links = [
    ...lessons.map((l) => ({ href: `/ngu-phap/${l.slug}`, label: `Bài học: ${l.title}` })),
    ...(advice?.links ?? []),
    { href: strategyHref(part), label: `Cách làm ${PARTS[part].name.split(":")[0]}` },
  ];
  // Phần có bài dùng chung không lọc được theo dạng khi luyện mới, nên cho làm lại đúng các câu sai dạng đó.
  const review = PARTS[part].grouped;
  return (
    <li className="rounded-2xl border border-line bg-paper p-5">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="text-lg font-semibold">{tagLabel(part, tag)}</h3>
        <span className="shrink-0 font-semibold tabular-nums">Đúng {right} / {total}</span>
      </div>
      <p className="text-sm text-muted">{PARTS[part].skill} {PARTS[part].name}</p>
      {advice && (
        <dl className="mt-3 space-y-2">
          <div><dt className="font-semibold">Thường sai vì</dt><dd>{advice.why}</dd></div>
          <div><dt className="font-semibold">Cách khắc phục</dt><dd>{advice.fix}</dd></div>
        </dl>
      )}
      <ul className="mt-3 flex flex-wrap gap-x-5">
        {links.map((l) => <li key={l.href}><Link href={l.href} className="inline-flex min-h-11 items-center text-brand underline underline-offset-4">{l.label}</Link></li>)}
      </ul>
      <form action={startAttempt} className="mt-2">
        <input type="hidden" name="part" value={part} />
        <input type="hidden" name="mode" value={review ? "review" : "practice"} />
        <input type="hidden" name="tag" value={tag} />
        <StartButton quiet>{review ? "Làm lại câu sai dạng này" : "Luyện dạng này"}</StartButton>
      </form>
    </li>
  );
}
