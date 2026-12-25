import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Practice } from "@/components/vocab/practice";
import { lessonsOf, TOPICS, WORDS } from "@/content/vocabulary";
import { getUser } from "@/lib/session";
import { buildPractice, MODE_INFO, MODES, supports } from "@/lib/vocab";
import { vocabProgress } from "@/lib/vocab-progress";

export const metadata: Metadata = { title: "Luyện từ vựng", robots: { index: false } };

export default async function PracticePage({ params, searchParams }: PageProps<"/tu-vung/[slug]/luyen">) {
  const [{ slug }, query] = await Promise.all([params, searchParams]);
  const topic = TOPICS.find((t) => t.slug === slug);
  const mode = MODES.find((m) => m === query.dang);
  const lesson = topic && lessonsOf(topic)[Number(query.bai) - 1];
  if (!topic || !mode || !lesson?.some((w) => supports(mode, w))) notFound();
  const user = await getUser();
  const { skipped } = await vocabProgress(user?.id ?? null);
  // Bỏ từ đã biết sẵn, trừ khi như vậy thì không còn từ nào.
  const words = lesson.filter((w) => supports(mode, w) && !skipped.has(w.id));
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">{MODE_INFO[mode].label}: {topic.title}</h1>
      <Practice key={crypto.randomUUID()} exercises={buildPractice(mode, words.length ? words : lesson, WORDS, Math.random)}
        signedIn={Boolean(user)} again="Luyện lại" back={{ href: `/tu-vung/${topic.slug}?bai=${query.bai}`, label: "Chọn dạng khác" }} />
    </div>
  );
}
