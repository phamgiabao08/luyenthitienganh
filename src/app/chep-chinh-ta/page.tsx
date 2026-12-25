import type { Metadata } from "next";
import Link from "next/link";
import { Icon, IconTile } from "@/components/icon";
import { DICTATION_SETS } from "@/content/dictation";
import { LEVEL_INFO, LEVELS } from "@/lib/dictation";
import { dictationBest, heardGroups } from "@/lib/dictation-progress";
import { getUser } from "@/lib/session";

export const metadata: Metadata = { title: "Chép chính tả", description: "Nghe từng câu trong hội thoại Part 3 và bài nói Part 4 rồi gõ lại." };

export default async function DictationListPage() {
  const user = await getUser();
  const [best, heard] = await Promise.all([dictationBest(user?.id ?? null), heardGroups(user?.id ?? null)]);
  return (
    <>
      <h1 className="text-3xl font-bold">Chép chính tả</h1>
      <p className="mt-2 max-w-prose text-muted">Nghe từng câu rồi gõ lại. Cách này cho bạn biết chính xác mình nghe sót chữ nào.</p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2">
        {LEVELS.map((level) => (
          <li key={level} className="flex items-start gap-3 rounded-2xl border border-line bg-paper p-5">
            <IconTile name={level === "dien-tu" ? "blank" : "keyboard"} className="bg-listening-wash text-listening" />
            <p><span className="block font-semibold">{LEVEL_INFO[level].label}</span><span className="text-muted">{LEVEL_INFO[level].hint}</span></p>
          </li>
        ))}
      </ul>
      <p className="mt-4 max-w-prose text-muted">
        Các bài này cũng có trong đề thi thử. {user ? "Bài có dòng “Chưa gặp trong đề” thì nên để dành đến sau khi thi." : "Nếu sắp thi thử, bạn nên thi trước rồi hãy chép."}
      </p>
      {([3, 4] as const).map((part) => (
        <section key={part} id={`part-${part}`} className="mt-10 scroll-mt-4">
          <h2 className="mb-4 text-xl font-bold">Part {part}: {part === 3 ? "Hội thoại" : "Bài nói ngắn"}</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DICTATION_SETS.filter((s) => s.part === part).map((set) => {
              const done = LEVELS.flatMap((level) => { const n = best.get(set.key)?.[level]; return n === undefined ? [] : [`${LEVEL_INFO[level].label} ${n}%`]; });
              return (
                <li key={set.key}>
                  <Link href={`/chep-chinh-ta/${set.key}`} className="card flex h-full items-start gap-3 p-4">
                    <span className={`grid size-10 shrink-0 place-items-center rounded-xl font-bold tabular-nums ${done.length ? "bg-accent text-navy" : "bg-listening-wash text-listening"}`}>{set.number}</span>
                    <span className="min-w-0">
                      <span className="block font-semibold">{set.title}</span>
                      <span className="block text-sm text-muted">{set.sentences.length} câu{user && !heard.has(set.key) && ". Chưa gặp trong đề"}</span>
                      {done.length > 0 && <span className="mt-1 flex items-center gap-1.5 text-sm font-medium text-reading"><Icon name="check" className="size-4 shrink-0" />{done.join(", ")}</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </>
  );
}
