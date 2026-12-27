import Link from "next/link";
import { IconTile } from "@/components/icon";
import { RoadmapTabs } from "@/components/roadmap-tabs";
import { SKILL } from "@/components/skill";
import { LESSONS } from "@/content/grammar";
import { EXTENDED_SUFFIX, TOPICS } from "@/content/vocabulary";
import { EXAM_COUNT } from "@/lib/exam-sets";
import { publishedCounts } from "@/lib/questions";
import { STAGES, topicStage } from "@/lib/stages";
import { isSpeaking, isWriting, type PartId, PARTS } from "@/lib/taxonomy";

const number = (n: number) => n.toLocaleString("vi-VN");
/** "Mô tả tranh" có ở cả Part 1 và phần Nói, nên phần Nói và Viết ghi thêm kỹ năng. */
const partName = (part: PartId) => (isSpeaking(part) || isWriting(part) ? `${SKILL[PARTS[part].skill].vi}: ${PARTS[part].name.toLowerCase()}` : PARTS[part].name);
const list = "mt-3 space-y-0.5";
const item = "inline-flex min-h-11 items-center underline-offset-4 hover:text-brand hover:underline";
const more = "inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4";
const SHOWN = 6;

/** Ba chặng học. Mọi con số đếm từ nội dung đang có trên website, nên thêm từ, thêm đề là số tự đổi. */
export async function Roadmap() {
  const counts = await publishedCounts();
  return (
    <RoadmapTabs tabs={STAGES.map((s) => ({ label: s.label, range: s.range }))}>
      {STAGES.map((stage, index) => {
        const topics = TOPICS.filter((t) => topicStage(t) === index);
        const size = (phrases: boolean) => topics.filter((t) => (t.level === "collocation") === phrases).reduce((n, t) => n + t.words.length, 0);
        const lessons = LESSONS.slice(stage.lessons[0] - 1, stage.lessons[1]);
        const questions = stage.parts.reduce((n, part) => n + (counts[part] ?? 0), 0);
        return (
          <div key={stage.label}>
            <p className="max-w-prose text-lg">{stage.goal}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              <section>
                <IconTile name="cards" className="mb-3 bg-select text-brand" /><h3 className="text-lg font-bold">Từ vựng</h3>
                <p className="text-muted">{number(size(false))} từ{size(true) > 0 && `, ${number(size(true))} collocation`}, {topics.length} chủ đề</p>
                <ul className={list}>{topics.slice(0, SHOWN).map((t) => <li key={t.slug}><Link href={`/tu-vung/${t.slug}`} className={item}>{t.title.replace(EXTENDED_SUFFIX, "")}</Link></li>)}</ul>
                {topics.length > SHOWN && <Link href="/tu-vung" className={more}>Xem mọi chủ đề</Link>}
              </section>
              <section>
                <IconTile name="book" className="mb-3 bg-reading-wash text-reading" /><h3 className="text-lg font-bold">Ngữ pháp</h3>
                <p className="text-muted">{lessons.length} bài, từ bài {stage.lessons[0]} đến bài {stage.lessons[1]}</p>
                <ul className={list}>{lessons.slice(0, SHOWN).map((l) => <li key={l.slug}><Link href={`/ngu-phap/${l.slug}`} className={item}>{l.title}</Link></li>)}</ul>
                {lessons.length > SHOWN && <Link href="/nen-tang" className={more}>Xem cả {lessons.length} bài</Link>}
              </section>
              <section>
                <IconTile name="target" className="mb-3 bg-speaking-wash text-speaking" /><h3 className="text-lg font-bold">Luyện từng phần</h3>
                <p className="text-muted">{number(questions)} câu{index === STAGES.length - 1 && `, thêm ${EXAM_COUNT} đề thi thử 200 câu`}</p>
                <ul className={list}>
                  {stage.parts.map((part) => (
                    <li key={part} className="flex items-center justify-between gap-3">
                      <Link href={`/luyen-tap/${PARTS[part].slug}`} className={item}>{partName(part)}</Link>
                      <span className="shrink-0 text-sm text-muted tabular-nums">{number(counts[part] ?? 0)} câu</span>
                    </li>
                  ))}
                </ul>
                <Link href="/chien-thuat" className={more}>Chiến thuật từng Part</Link>
              </section>
            </div>
            <Link href={stage.next.href} className="btn mt-6">{stage.next.text}</Link>
          </div>
        );
      })}
    </RoadmapTabs>
  );
}
