import type { Metadata } from "next";
import Link from "next/link";
import { LESSON_GROUPS, LESSONS } from "@/content/grammar";
import { lessonScores, PASS_SCORE } from "@/lib/learning";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Ngữ pháp nền tảng",
  description: `${LESSONS.length} bài ngữ pháp tiếng Anh, từ câu đơn đến các cấu trúc hay gặp ở Part 5 và Part 6.`,
};

export default async function FoundationPage() {
  const user = await getUser();
  const scores = user ? await lessonScores(user.id) : new Map<string, number>();

  return (
    <>
      <h1 className="text-3xl font-bold">Ngữ pháp nền tảng</h1>
      <p className="mt-2 mb-6 max-w-prose text-lg text-muted">
        {LESSONS.length} bài, từ câu đơn đến các cấu trúc hay gặp ở Part 5 và Part 6. Mới bắt đầu thì học theo thứ tự; đã có nền thì chọn đúng phần mình yếu.
      </p>
      <div className="grid gap-6 md:grid-cols-2">
        {LESSON_GROUPS.map((group) => (
          <section key={group.title} className="overflow-hidden rounded-2xl border border-line bg-paper">
            <div className="bg-wash px-5 py-4">
              <h2 className="text-lg font-bold">{group.title}</h2>
              <p className="text-sm text-muted">{group.about}</p>
            </div>
            <ol className="divide-y divide-line">
              {group.slugs.map((slug) => {
                const index = LESSONS.findIndex((x) => x.slug === slug);
                const l = LESSONS[index];
                const best = scores.get(l.slug);
                const passed = best !== undefined && best >= PASS_SCORE;
                return (
                  <li key={l.slug}>
                    <Link href={`/ngu-phap/${l.slug}`} className="flex min-h-14 items-center gap-3 px-5 py-2.5 hover:bg-wash">
                      <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold tabular-nums ${passed ? "bg-success-wash text-success" : "bg-select text-brand"}`}>{index + 1}</span>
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
