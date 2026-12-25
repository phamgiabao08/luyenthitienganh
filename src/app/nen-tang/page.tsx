import type { Metadata } from "next";
import Link from "next/link";
import { LESSONS } from "@/content/grammar";
import { type Topic, TOPICS } from "@/content/vocabulary";
import { dueWords, lessonScores, PASS_SCORE, topicProgress, wordBoxes } from "@/lib/learning";
import { getUser } from "@/lib/session";

export const metadata: Metadata = {
  title: "Nền tảng tiếng Anh",
  description: "Ngữ pháp và từ vựng cho người mới bắt đầu, trước khi luyện đề TOEIC.",
};

export default async function FoundationPage() {
  const user = await getUser();
  const [scores, boxes, due] = user
    ? await Promise.all([lessonScores(user.id), wordBoxes(user.id), dueWords(user.id)])
    : [new Map<string, number>(), new Map<string, number>(), []];

  const topicList = (topics: Topic[]) => (
    <ul className="divide-y divide-line border-y border-line">
      {topics.map((t) => {
        const { started, known } = topicProgress(t.words, boxes);
        return (
          <li key={t.slug}>
            <Link href={`/tu-vung/${t.slug}`} className="flex items-baseline justify-between gap-4 px-2 py-3.5 hover:bg-wash">
              <span><span className="font-semibold">{t.title}</span><span className="block text-sm text-muted">{t.summary}</span></span>
              <span className="shrink-0 text-sm text-muted tabular-nums">
                {started ? `Thuộc ${known} / ${t.words.length}` : `${t.words.length} từ`}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  return (
    <>
      <h1 className="text-3xl font-bold">Nền tảng tiếng Anh</h1>
      <p className="mt-2 max-w-prose text-lg text-muted">
        Dành cho người mới bắt đầu hoặc đã quên nhiều. Mỗi ngày học một bài ngữ pháp và mười từ, rồi ôn lại từ cũ.
      </p>
      {due.length > 0 && (
        <p className="mt-6 flex flex-wrap items-center gap-4 rounded-xl bg-wash p-5">
          <span className="font-semibold">Bạn có {due.length} từ cần ôn hôm nay.</span>
          <Link href="/on-tu" className="btn">Ôn từ ngay</Link>
        </p>
      )}
      <div className="mt-10 grid gap-12 lg:grid-cols-2">
        <section>
          <h2 className="text-2xl font-bold">Ngữ pháp</h2>
          <p className="mt-1 mb-4 text-muted">Học theo thứ tự, bài sau dùng lại bài trước.</p>
          <ol className="divide-y divide-line border-y border-line">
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
        </section>
        <section>
          <h2 className="text-2xl font-bold">Từ vựng</h2>
          <p className="mt-1 mb-4 text-muted">Bắt đầu với nhóm cơ bản, sau đó chọn chủ đề hay gặp trong đề TOEIC.</p>
          <h3 className="mb-2 font-semibold text-brand">Cơ bản</h3>
          {topicList(TOPICS.filter((t) => t.level === "basic"))}
          <h3 className="mt-8 mb-2 font-semibold text-brand">Chủ đề TOEIC</h3>
          {topicList(TOPICS.filter((t) => t.level === "toeic"))}
          <p className="mt-4 text-sm text-muted">
            Từ được chọn dựa trên{" "}
            <a href="https://www.newgeneralservicelist.com" className="underline underline-offset-2">New General Service List và TOEIC Service List</a>{" "}
            của Browne, Culligan và Phillips, giấy phép{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" className="underline underline-offset-2">CC BY-SA 4.0</a>.
            Danh sách từ trên trang này cũng được chia sẻ theo giấy phép đó.
          </p>
        </section>
      </div>
    </>
  );
}
