import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { type IconName, IconTile } from "@/components/icon";
import { Photo } from "@/components/photo";
import { AccentSwitch } from "@/components/vocab/accent-switch";
import { ReadAloud } from "@/components/vocab/read-aloud";
import { SkipButton } from "@/components/vocab/skip-button";
import { SpeakButton } from "@/components/vocab/speak-button";
import { SpokenWord } from "@/components/vocab/spoken-word";
import { WordDetails } from "@/components/vocab/word-details";
import { topicPhoto } from "@/content/topic-photos";
import { lessonsOf, TOPICS } from "@/content/vocabulary";
import { getUser } from "@/lib/session";
import { type Mode, MODE_INFO, MODES, STATUS_LABEL, supports, type WordStatus } from "@/lib/vocab";
import { statusOf, vocabProgress } from "@/lib/vocab-progress";

type Props = PageProps<"/tu-vung/[slug]">;

const MODE_ICON: Record<Mode, { icon: IconName; color: string }> = {
  flashcard: { icon: "cards", color: "bg-select text-brand" }, mcq: { icon: "choose", color: "bg-select text-brand" }, match: { icon: "pair", color: "bg-select text-brand" },
  listen: { icon: "headphones", color: "bg-reading-wash text-reading" }, sentence: { icon: "speech", color: "bg-reading-wash text-reading" },
  cloze: { icon: "blank", color: "bg-writing-wash text-writing" }, part5: { icon: "paper", color: "bg-writing-wash text-writing" },
  dictation: { icon: "keyboard", color: "bg-speaking-wash text-speaking" },
};

const STATUS_COLOR: Record<WordStatus, string> = {
  new: "text-muted", learning: "text-brand", remembered: "text-success", fading: "text-danger", skipped: "text-muted",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);
  return topic ? { title: `Từ vựng: ${topic.title}`, description: topic.summary } : {};
}

/** Chủ đề nhiều bài hơn chừng này thì chỉ hiện từng bài một, để trang không quá dài. */
const MAX_LESSONS_SHOWN = 6;

export default async function TopicPage({ params, searchParams }: Props) {
  const [{ slug }, { bai }] = await Promise.all([params, searchParams]);
  const topic = TOPICS.find((t) => t.slug === slug);
  if (!topic) notFound();
  const user = await getUser();
  const progress = await vocabProgress(user?.id ?? null);
  const lessons = lessonsOf(topic);
  const paged = lessons.length > MAX_LESSONS_SHOWN;
  // Chưa chọn bài thì mở bài đầu tiên còn từ chưa học.
  const unfinished = lessons.findIndex((words) => words.some((w) => statusOf(progress, w.id) === "new"));
  const open = lessons[Number(bai) - 1] ? Number(bai) - 1 : Math.max(0, unfinished);
  return (
    <div className="mx-auto max-w-5xl">
      <Link href="/tu-vung" className="text-brand underline underline-offset-4">Tất cả chủ đề</Link>
      <Photo eager src={topicPhoto(topic.slug)} className="mt-3 h-40 w-full rounded-2xl sm:h-56" />
      <h1 className="mt-5 text-3xl font-bold">{topic.title}</h1>
      <p className="mt-2 text-lg text-muted">{topic.summary}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href={`/on-tu?chu-de=${topic.slug}`} className="btn">Học chủ đề này</Link>
        <AccentSwitch />
      </div>
      {paged && (
        <nav aria-label="Bài học" className="mt-8 flex flex-wrap gap-2">
          {lessons.map((words, i) => (
            <Link key={i} href={`/tu-vung/${topic.slug}?bai=${i + 1}`} scroll={false} aria-current={i === open} className="chip">
              Bài {i + 1}{words.every((w) => statusOf(progress, w.id) !== "new") && <span className="ml-1 text-success"> ✓<span className="sr-only"> đã học</span></span>}
            </Link>
          ))}
        </nav>
      )}
      {lessons.map((words, i) => (!paged || i === open) && (
        <section key={i} className="mt-10">
          <h2 className="text-xl font-bold">{lessons.length > 1 ? `Bài ${i + 1}` : "Luyện tập"}<span className="ml-2 text-base font-normal text-muted">{words.length} {topic.level === "collocation" ? "cụm" : "từ"}</span></h2>
          <ul className="mt-3 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {MODES.filter((mode) => words.some((w) => supports(mode, w))).map((mode) => (
              <li key={mode}>
                <Link href={`/tu-vung/${topic.slug}/luyen?bai=${i + 1}&dang=${mode}`} className="card flex h-full items-center gap-3 p-3 sm:p-4">
                  <IconTile name={MODE_ICON[mode].icon} className={MODE_ICON[mode].color} />
                  <span><span className="block font-semibold">{MODE_INFO[mode].label}</span><span className="hidden text-sm text-muted sm:block">{MODE_INFO[mode].hint}</span></span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {words.map((w) => {
              const status = statusOf(progress, w.id);
              return (
                <li key={w.id}>
                  <details className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none flex-wrap items-baseline gap-x-3 gap-y-0.5 px-5 py-3 hover:bg-wash">
                      <SpokenWord word={w} className="text-lg" />
                      <span className="text-sm text-muted">{w.ipa} {w.pos}</span>
                      <span className="w-full sm:w-auto sm:flex-1">{w.meaning}</span>
                      {user && status !== "new" && <span className={`text-sm font-medium ${STATUS_COLOR[status]}`}>{STATUS_LABEL[status]}</span>}
                    </summary>
                    <div className="px-5 pb-5">
                      <WordDetails word={w} showMeaning={false} />
                      <div className="mt-3 flex flex-wrap gap-2">
                        <SpeakButton word={w} />
                        {user && <SkipButton wordId={w.id} skipped={status === "skipped"} />}
                      </div>
                      <ReadAloud word={w} />
                    </div>
                  </details>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
