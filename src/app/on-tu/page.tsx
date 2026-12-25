import type { Metadata } from "next";
import { audioPath, TOPICS } from "@/content/vocabulary";
import { studySession } from "@/lib/learning";
import { getUser } from "@/lib/session";
import { Flashcards } from "./flashcards";

export const metadata: Metadata = { title: "Ôn từ vựng" };

export default async function StudyPage({ searchParams }: PageProps<"/on-tu">) {
  const slug = (await searchParams)["chu-de"];
  const topic = TOPICS.find((t) => t.slug === slug);
  const user = await getUser();
  const { kind, words } = await studySession(user?.id ?? null, topic?.slug);
  return (
    <div className="mx-auto max-w-xl">
      <h1 className="text-2xl font-bold">{kind === "new" ? "Học từ mới" : "Ôn từ"}{topic && `: ${topic.title}`}</h1>
      <Flashcards key={words.map((w) => w.id).join()} signedIn={Boolean(user)} topicSlug={topic?.slug}
        cards={words.map((w) => ({ ...w, audio: audioPath(w) }))} />
    </div>
  );
}
