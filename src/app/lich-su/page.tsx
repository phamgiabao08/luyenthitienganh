import type { Metadata } from "next";
import Link from "next/link";
import { HistoryList } from "@/components/history-list";
import { recentAttempts } from "@/lib/attempts";
import { requireUser } from "@/lib/session";

export const metadata: Metadata = { title: "Lịch sử làm bài", robots: { index: false } };
const PAGE = 20;

export default async function HistoryPage({ searchParams }: PageProps<"/lich-su">) {
  const user = await requireUser();
  const page = Math.min(1000, Math.max(1, Math.floor(Number((await searchParams).trang)) || 1));
  // Lấy dư một bài để biết còn trang sau không.
  const rows = await recentAttempts(user.id, PAGE + 1, (page - 1) * PAGE);
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-3xl font-bold">Lịch sử làm bài</h1>
      <p className="mt-2 mb-6 text-muted">Chỉ bạn xem được. Bấm vào một bài để xem lại đáp án và lời giải.</p>
      {rows.length
        ? <HistoryList history={rows.slice(0, PAGE)} />
        : <p className="rounded-xl bg-wash px-5 py-6">{page > 1 ? "Không còn bài nào." : "Bạn chưa nộp bài nào."} <Link href="/luyen-tap" className="font-medium text-brand underline underline-offset-4">Chọn bài để luyện</Link></p>}
      <nav aria-label="Trang" className="mt-6 flex justify-between">
        {page > 1 ? <Link href={`/lich-su?trang=${page - 1}`} className="btn-quiet">Mới hơn</Link> : <span />}
        {rows.length > PAGE && <Link href={`/lich-su?trang=${page + 1}`} className="btn-quiet">Cũ hơn</Link>}
      </nav>
    </div>
  );
}
