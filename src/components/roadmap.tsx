import Link from "next/link";
import { IconTile } from "@/components/icon";
import { RoadmapTabs } from "@/components/roadmap-tabs";
import { LESSONS } from "@/content/grammar";
import { STRATEGIES } from "@/content/strategies";
import { EXTENDED_SUFFIX, type Level, TOPICS } from "@/content/vocabulary";
import { PARTS } from "@/lib/taxonomy";

type Stage = { label: string; range: string; goal: string; level: Level; lessons: [from: number, to: number]; parts: number[]; next: { href: string; text: string } };

/** Mốc điểm là gợi ý để chọn nơi bắt đầu, không phải cam kết học xong sẽ đạt. */
const STAGES: Stage[] = [
  { label: "Chặng 1: Nền tảng", range: "0–350", goal: "Hiểu câu đơn giản, nghe được từ quen, làm được những phần ngắn nhất của đề.", level: "basic", lessons: [1, 12], parts: [1, 2, 5], next: { href: "/on-tu", text: "Học 10 từ đầu tiên" } },
  { label: "Chặng 2: Bứt phá", range: "350–600", goal: "Đủ từ vựng cho các chủ đề hay gặp, theo kịp hội thoại và đoạn văn ngắn.", level: "toeic", lessons: [13, 25], parts: [3, 4, 6], next: { href: "/luyen-tap", text: "Luyện từng phần" } },
  { label: "Chặng 3: Luyện đề", range: "600–850+", goal: "Làm trọn đề đúng giờ, đọc nhanh bài dài và sửa hết những lỗi còn lặp lại.", level: "extended", lessons: [26, 32], parts: [7], next: { href: "/thi-thu", text: "Thi thử trọn bộ" } },
];

const list = "mt-3 space-y-0.5";
const item = "inline-flex min-h-11 items-center underline-offset-4 hover:text-brand hover:underline";
const SHOWN = 6;

export function Roadmap() {
  return (
    <RoadmapTabs tabs={STAGES.map((s) => ({ label: s.label, range: s.range }))}>
      {STAGES.map((stage) => {
        const topics = TOPICS.filter((t) => t.level === stage.level);
        const lessons = LESSONS.slice(stage.lessons[0] - 1, stage.lessons[1]);
        return (
          <div key={stage.label}>
            <p className="max-w-prose text-lg">{stage.goal}</p>
            <div className="mt-6 grid gap-8 md:grid-cols-3">
              <section>
                <IconTile name="cards" className="mb-3 bg-select text-brand" /><h3 className="text-lg font-bold">Từ vựng</h3>
                <p className="text-muted">{topics.reduce((n, t) => n + t.words.length, 0).toLocaleString("vi-VN")} từ, {topics.length} chủ đề</p>
                <ul className={list}>{topics.slice(0, SHOWN).map((t) => <li key={t.slug}><Link href={`/tu-vung/${t.slug}`} className={item}>{t.title.replace(EXTENDED_SUFFIX, "")}</Link></li>)}</ul>
                {topics.length > SHOWN && <Link href="/tu-vung" className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4">Xem cả {topics.length} chủ đề</Link>}
              </section>
              <section>
                <IconTile name="book" className="mb-3 bg-reading-wash text-reading" /><h3 className="text-lg font-bold">Ngữ pháp</h3>
                <p className="text-muted">{lessons.length} bài, từ bài {stage.lessons[0]} đến bài {stage.lessons[1]}</p>
                <ul className={list}>{lessons.slice(0, SHOWN).map((l) => <li key={l.slug}><Link href={`/ngu-phap/${l.slug}`} className={item}>{l.title}</Link></li>)}</ul>
                {lessons.length > SHOWN && <Link href="/nen-tang" className="inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4">Xem cả {lessons.length} bài</Link>}
              </section>
              <section>
                <IconTile name="target" className="mb-3 bg-speaking-wash text-speaking" /><h3 className="text-lg font-bold">Chiến thuật làm bài</h3>
                <p className="text-muted">Các bước làm và bẫy hay gặp</p>
                <ul className={list}>{stage.parts.map((n) => <li key={n}><Link href={`/chien-thuat#part-${n}`} className={item}>{PARTS[STRATEGIES[n - 1].part].name}</Link></li>)}</ul>
              </section>
            </div>
            <Link href={stage.next.href} className="btn mt-6">{stage.next.text}</Link>
          </div>
        );
      })}
    </RoadmapTabs>
  );
}
