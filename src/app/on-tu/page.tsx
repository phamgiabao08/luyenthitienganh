import type { Metadata } from "next";
import { Practice } from "@/components/vocab/practice";
import { TOPICS } from "@/content/vocabulary";
import { getUser } from "@/lib/session";
import { dailySession } from "@/lib/vocab-progress";

export const metadata: Metadata = { title: "Học từ hôm nay" };

export default async function DailyPage({ searchParams }: PageProps<"/on-tu">) {
  const slug = (await searchParams)["chu-de"];
  const topic = TOPICS.find((t) => t.slug === slug);
  const user = await getUser();
  const exercises = await dailySession(user?.id ?? null, topic?.slug);
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold">Học từ hôm nay{topic && `: ${topic.title}`}</h1>
      <Practice key={crypto.randomUUID()} exercises={exercises} signedIn={Boolean(user)} again="Học tiếp"
        back={topic ? { href: `/tu-vung/${topic.slug}`, label: "Xem cả chủ đề" } : { href: "/tu-vung", label: "Về phần Từ vựng" }} />
    </div>
  );
}
