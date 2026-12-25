import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SpeakButton } from "@/components/speak-button";
import { audioPath, TOPICS } from "@/content/vocabulary";
import { wordBoxes } from "@/lib/learning";
import { getUser } from "@/lib/session";
import { KNOWN_BOX } from "@/lib/srs";

type Props = PageProps<"/tu-vung/[slug]">;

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
  const boxes = user ? await wordBoxes(user.id) : new Map<string, number>();
  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/nen-tang" className="text-brand underline underline-offset-4">Tất cả chủ đề</Link>
      <h1 className="mt-4 text-3xl font-bold">{topic.title}</h1>
      <p className="mt-2 text-lg text-muted">{topic.summary}</p>
      <Link href={`/on-tu?chu-de=${topic.slug}`} className="btn mt-6">Học bằng thẻ ghi nhớ</Link>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {topic.words.map((w) => {
          const box = boxes.get(w.id);
          return (
            <li key={w.id} className="flex gap-4 py-4">
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-baseline gap-x-2.5">
                  <span lang="en" className="text-lg font-bold">{w.word}</span>
                  <span className="text-muted">{w.ipa}</span>
                  <span className="text-sm text-muted">{w.pos}</span>
                  {box !== undefined && (
                    <span className={`text-sm font-medium ${box >= KNOWN_BOX ? "text-success" : "text-brand"}`}>
                      {box >= KNOWN_BOX ? "Đã thuộc" : "Đang học"}
                    </span>
                  )}
                </p>
                <p className="font-medium">{w.meaning}</p>
                <p lang="en" className="mt-1.5">{w.example}</p>
                <p className="text-sm text-muted">{w.translation}</p>
              </div>
              <SpeakButton src={audioPath(w)} word={w.word} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
