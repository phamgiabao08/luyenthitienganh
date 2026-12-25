import type { Metadata } from "next";
import Link from "next/link";
import { TOPICS } from "@/content/vocabulary";
import { getUser } from "@/lib/session";
import { placementTest } from "@/lib/vocab-progress";
import { PlacementTest } from "./placement";

export const metadata: Metadata = { title: "Kiểm tra từ đã biết", description: "Hai mươi câu để biết nên bắt đầu học từ vựng từ đâu." };

export default async function PlacementPage() {
  const user = await getUser();
  const items = await placementTest(user?.id ?? null);
  const topics = TOPICS.map(({ slug, title, summary, level }) => ({ slug, title, summary, level }));
  return (
    <div className="mx-auto max-w-xl">
      <Link href="/tu-vung" className="text-brand underline underline-offset-4">Phần Từ vựng</Link>
      <h1 className="mt-4 text-2xl font-bold">Kiểm tra từ đã biết</h1>
      {items.length
        ? <PlacementTest key={items.map((i) => i.word.id).join()} items={items} topics={topics} signedIn={Boolean(user)} />
        : <p className="mt-4 rounded-lg bg-wash px-4 py-6">Bạn đã gặp hết các từ trong bộ này, không còn từ nào để kiểm tra.</p>}
    </div>
  );
}
