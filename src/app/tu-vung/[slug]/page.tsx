import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AccentSwitch } from "@/components/vocab/accent-switch";
import { ReadAloud } from "@/components/vocab/read-aloud";
import { SkipButton } from "@/components/vocab/skip-button";
import { SpeakButton } from "@/components/vocab/speak-button";
import { WordDetails } from "@/components/vocab/word-details";
import { lessonsOf, TOPICS } from "@/content/vocabulary";
import { getUser } from "@/lib/session";
import { MODE_INFO, MODES, STATUS_LABEL, supports, type WordStatus } from "@/lib/vocab";
import { statusOf, vocabProgress } from "@/lib/vocab-progress";

type Props = PageProps<"/tu-vung/[slug]">;

const STATUS_COLOR: Record<WordStatus, string> = {
  new: "text-muted", learning: "text-brand", remembered: "text-success", fading: "text-danger", skipped: "text-muted",
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);
  return topic ? { title: `Từ vựng: ${topic.title}`, description: topic.summary } : {};
}

export default async function TopicPage({ params }: Props) {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);
  if (!topic) notFound();
  const user = await getUser();
  const progress = await vocabProgress(user?.id ?? null);
  const lessons = lessonsOf(topic);
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/tu-vung" className="text-brand underline underline-offset-4">Tất cả chủ đề</Link>
      <h1 className="mt-4 text-3xl font-bold">{topic.title}</h1>
      <p className="mt-2 text-lg text-muted">{topic.summary}</p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href={`/on-tu?chu-de=${topic.slug}`} className="btn">Học chủ đề này</Link>
        <AccentSwitch />
      </div>
      {lessons.map((words, i) => (
        <section key={i} className="mt-10">
          <h2 className="text-xl font-bold">{lessons.length > 1 ? `Bài ${i + 1}` : "Luyện tập"}<span className="ml-2 text-base font-normal text-muted">{words.length} từ</span></h2>
          <ul className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
            {MODES.filter((mode) => words.some((w) => supports(mode, w))).map((mode) => (
              <li key={mode}>
                <Link href={`/tu-vung/${topic.slug}/luyen?bai=${i + 1}&dang=${mode}`} className="flex h-full min-h-14 flex-col justify-center rounded-lg border border-line px-3 py-2 hover:bg-wash">
                  <span className="font-semibold">{MODE_INFO[mode].label}</span><span className="text-sm text-muted">{MODE_INFO[mode].hint}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-5 divide-y divide-line border-y border-line">
            {words.map((w) => {
              const status = statusOf(progress, w.id);
              return (
                <li key={w.id}>
                  <details className="group">
                    <summary className="flex min-h-14 cursor-pointer list-none flex-wrap items-baseline gap-x-3 gap-y-0.5 px-2 py-3 hover:bg-wash">
                      <span lang="en" className="text-lg font-bold">{w.word}</span>
                      <span className="text-sm text-muted">{w.ipa} {w.pos}</span>
                      <span className="w-full sm:w-auto sm:flex-1">{w.meaning}</span>
                      {user && status !== "new" && <span className={`text-sm font-medium ${STATUS_COLOR[status]}`}>{STATUS_LABEL[status]}</span>}
                    </summary>
                    <div className="px-2 pb-5">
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
