import type { Metadata } from "next";
import Link from "next/link";
import { SKILL, SkillIcon } from "@/components/skill";
import { STRATEGIES } from "@/content/strategies";
import { PARTS } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Chiến thuật làm từng Part", description: "Các bước làm bài và bẫy hay gặp của TOEIC Part 1 đến Part 7." };

export default function StrategyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">Chiến thuật làm từng Part</h1>
      <p className="mt-2 text-lg text-muted">Mỗi phần có cách làm riêng. Đọc xong một phần thì luyện ngay phần đó để nhớ.</p>
      <nav aria-label="Các phần" className="mt-6 flex flex-wrap gap-2">
        {STRATEGIES.map((s, i) => <a key={s.part} href={`#part-${i + 1}`} className="chip">Part {i + 1}</a>)}
      </nav>
      {STRATEGIES.map((s, i) => {
        const part = PARTS[s.part];
        const skill = SKILL[part.skill];
        return (
          <section key={s.part} id={`part-${i + 1}`} className="mt-10 scroll-mt-4 overflow-hidden rounded-2xl border border-line bg-paper">
            <h2 className={`flex items-center gap-3 px-5 py-4 text-xl font-bold ${skill.wash} ${skill.text}`}><SkillIcon skill={part.skill} className="size-7 shrink-0" />{part.name}</h2>
            <div className="space-y-5 p-5">
              <div><h3 className="mb-1.5 font-bold">Cách làm</h3><ol className="list-decimal space-y-1.5 pl-5">{s.steps.map((x) => <li key={x}>{x}</li>)}</ol></div>
              <div><h3 className="mb-1.5 font-bold">Bẫy hay gặp</h3><ul className="list-disc space-y-1.5 pl-5">{s.traps.map((x) => <li key={x}>{x}</li>)}</ul></div>
              {s.example && <div className="rounded-lg bg-wash p-4"><p lang="en" className="font-semibold">{s.example.en}</p><p className="mt-1 text-muted">{s.example.vi}</p></div>}
              <Link href={`/luyen-tap/${part.slug}`} className="btn">Luyện Part {i + 1}</Link>
            </div>
          </section>
        );
      })}
    </div>
  );
}
