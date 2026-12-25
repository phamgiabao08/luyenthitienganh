import Link from "next/link";
import { SKILL, SKILL_NAMES, SkillIcon } from "@/components/skill";
import { publishedCounts } from "@/lib/questions";
import { PART_IDS, PARTS } from "@/lib/taxonomy";

/** Mọi dạng bài, chia theo bốn kỹ năng. */
export async function PartList() {
  const counts = await publishedCounts();
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {SKILL_NAMES.map((name) => {
        const skill = SKILL[name];
        return (
          <section key={name} id={name.toLowerCase()} aria-labelledby={`ky-nang-${name}`} className="scroll-mt-4 overflow-hidden rounded-2xl border border-line bg-paper">
            <div className={`flex items-center gap-3 px-5 py-4 ${skill.wash} ${skill.text}`}>
              <SkillIcon skill={name} className="size-8 shrink-0" />
              <h3 id={`ky-nang-${name}`} className="text-xl font-bold">{skill.vi}<span lang="en" className="ml-2 text-base font-medium">{name}</span></h3>
            </div>
            <ul className="divide-y divide-line">
              {PART_IDS.filter((id) => PARTS[id].skill === name).map((id) => {
                const part = PARTS[id];
                const n = counts[id] ?? 0;
                return (
                  <li key={id}>
                    <Link href={`/luyen-tap/${part.slug}`} className="flex items-start justify-between gap-4 px-5 py-4 hover:bg-wash">
                      <span><span className="block text-lg font-semibold">{part.name}</span><span className="text-muted">{part.summary}</span></span>
                      <span className={`mt-1 shrink-0 rounded-md px-2 py-0.5 text-sm font-semibold tabular-nums ${skill.wash} ${skill.text}`}>{n ? `${n} ${part.optionCount ? "câu" : "đề"}` : "Đang soạn"}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
