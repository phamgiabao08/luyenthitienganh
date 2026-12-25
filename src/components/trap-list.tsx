import { type Trap, TRAPS } from "@/lib/traps";

const SHOWN = 3;

/** Những bẫy mắc nhiều nhất, kèm cách tránh. */
export function TrapList({ title, traps }: { title: string; traps: { trap: Trap; n: number }[] }) {
  if (!traps.length) return null;
  return (
    <section className="mt-8">
      <h2 className="mb-3 text-xl font-bold">{title}</h2>
      <ul className="divide-y divide-line rounded-2xl border border-line bg-paper">
        {traps.slice(0, SHOWN).map(({ trap, n }) => (
          <li key={trap} className="flex gap-4 px-5 py-4">
            <span className="flex-1"><span className="block font-semibold">{TRAPS[trap].label}</span><span className="text-muted">{TRAPS[trap].tip}</span></span>
            <span className="shrink-0 font-semibold tabular-nums">{n} lần</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
