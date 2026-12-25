import type { Metadata } from "next";
import Link from "next/link";
import { LESSONS } from "@/content/grammar";
import { lessonScores, PASS_SCORE } from "@/lib/learning";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Ngữ pháp nền tảng",
  description: "16 bài ngữ pháp tiếng Anh cho người mới bắt đầu, trước khi luyện đề TOEIC.",
};

/** Bài 1 đến 16 chia thành bốn chặng, giữ nguyên thứ tự học. */
const GROUPS = [
  { title: "Chặng 1: Các mảnh ghép của câu", about: "Câu gồm những gì, từ nào đứng ở đâu.", from: 1, to: 4 },
  { title: "Chặng 2: Động từ và thời gian", about: "Chọn đúng thì và chia đúng chủ ngữ.", from: 5, to: 8 },
  { title: "Chặng 3: Diễn đạt rõ hơn", about: "Giới từ, so sánh, bị động, dạng động từ.", from: 9, to: 12 },
  { title: "Chặng 4: Câu dài", about: "Nối ý, bổ nghĩa và đặt điều kiện.", from: 13, to: 16 },
];

export default async function FoundationPage() {
  const user = await getUser();
  const scores = user ? await lessonScores(user.id) : new Map<string, number>();

  return (
    <>
      <h1 className="text-3xl font-bold">Ngữ pháp nền tảng</h1>
      <p className="mt-2 mb-6 max-w-prose text-lg text-muted">
        Dành cho người mới bắt đầu hoặc đã quên nhiều. Học theo thứ tự, mỗi ngày một bài, bài sau dùng lại bài trước.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {GROUPS.map((group) => (
          <section key={group.title} className="overflow-hidden rounded-2xl border border-line bg-paper">
            <div className="bg-wash px-5 py-4">
              <h2 className="text-lg font-bold">{group.title}</h2>
              <p className="text-sm text-muted">{group.about}</p>
            </div>
            <ol className="divide-y divide-line">
              {LESSONS.slice(group.from - 1, group.to).map((l, i) => {
                const best = scores.get(l.slug);
                const passed = best !== undefined && best >= PASS_SCORE;
                return (
                  <li key={l.slug}>
                    <Link href={`/ngu-phap/${l.slug}`} className="flex min-h-14 items-center gap-3 px-5 py-2.5 hover:bg-wash">
                      <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold tabular-nums ${passed ? "bg-success-wash text-success" : "bg-select text-brand"}`}>{group.from + i}</span>
                      <span className="flex-1 font-semibold">{l.title}</span>
                      {best !== undefined && <span className={`shrink-0 text-sm ${passed ? "font-medium text-success" : "text-muted"}`}>{passed ? "Xong" : `Đúng ${best} / ${l.quiz.length}`}</span>}
                    </Link>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
      <p className="mt-8">
        Muốn học từ vựng? <Link href="/tu-vung" className="text-brand underline underline-offset-4">Mở phần Từ vựng</Link>
      </p>
    </>
  );
}
