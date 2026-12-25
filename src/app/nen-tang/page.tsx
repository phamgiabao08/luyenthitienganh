import type { Metadata } from "next";
import Link from "next/link";
import { LESSONS } from "@/content/grammar";
import { lessonScores, PASS_SCORE } from "@/lib/learning";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Ngữ pháp nền tảng",
  description: "16 bài ngữ pháp tiếng Anh cho người mới bắt đầu, trước khi luyện đề TOEIC.",
};

export default async function FoundationPage() {
  const user = await getUser();
  const scores = user ? await lessonScores(user.id) : new Map<string, number>();

  return (
    <>
      <h1 className="text-3xl font-bold">Ngữ pháp nền tảng</h1>
      <p className="mt-2 mb-6 max-w-prose text-lg text-muted">
        Dành cho người mới bắt đầu hoặc đã quên nhiều. Học theo thứ tự, mỗi ngày một bài, bài sau dùng lại bài trước.
      </p>
      <ol className="max-w-2xl divide-y divide-line border-y border-line">
            {LESSONS.map((l, i) => {
              const best = scores.get(l.slug);
              return (
                <li key={l.slug}>
                  <Link href={`/ngu-phap/${l.slug}`} className="flex items-baseline gap-3 px-2 py-3.5 hover:bg-wash">
                    <span className="w-6 shrink-0 text-right text-muted tabular-nums">{i + 1}</span>
                    <span className="flex-1 font-semibold">{l.title}</span>
                    {best !== undefined && (
                      <span className={`shrink-0 text-sm ${best >= PASS_SCORE ? "font-medium text-success" : "text-muted"}`}>
                        {best >= PASS_SCORE ? "Xong" : `Đúng ${best} / ${l.quiz.length}`}
                      </span>
                    )}
                  </Link>
                </li>
              );
            })}
      </ol>
      <p className="mt-8">
        Muốn học từ vựng? <Link href="/tu-vung" className="text-brand underline underline-offset-4">Mở phần Từ vựng</Link>
      </p>
    </>
  );
}
