import type { Metadata } from "next";
import Link from "next/link";
import { EXTENDED_SUFFIX, type Topic, TOPICS, WORDS } from "@/content/vocabulary";
import { getUser } from "@/lib/session";
import { STATUS_LABEL, type WordStatus } from "@/lib/vocab";
import { countStatuses, dueWordCount, vocabProgress, wrongWords } from "@/lib/vocab-progress";

export const metadata: Metadata = {
  title: "Từ vựng TOEIC",
  description: `${WORDS.length.toLocaleString("vi-VN")} từ theo chủ đề TOEIC, học qua tám dạng bài và ôn đúng lúc sắp quên.`,
};

const SHOWN: WordStatus[] = ["new", "learning", "remembered", "fading"];

export default async function VocabularyPage() {
  const user = await getUser();
  const [progress, due, wrong] = await Promise.all([
    vocabProgress(user?.id ?? null), user ? dueWordCount(user.id) : 0, user ? wrongWords(user.id) : [],
  ]);
  const total = countStatuses(WORDS, progress);
  const topicList = (topics: Topic[]) => (
    <ul className="divide-y divide-line border-y border-line">
      {topics.map((t) => {
        const n = countStatuses(t.words, progress);
        const known = n.remembered + n.fading + n.skipped;
        const started = t.words.length - n.new > 0;
        return (
          <li key={t.slug}>
            <Link href={`/tu-vung/${t.slug}`} className="flex items-baseline justify-between gap-4 px-2 py-3.5 hover:bg-wash">
              <span><span className="font-semibold">{t.title.replace(EXTENDED_SUFFIX, "")}</span><span className="block text-sm text-muted">{t.summary}</span></span>
              <span className="shrink-0 text-sm text-muted tabular-nums">{started ? `Nhớ ${known} / ${t.words.length}` : `${t.words.length} từ`}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const extended = TOPICS.filter((t) => t.level === "extended");
  return (
    <>
      <h1 className="text-3xl font-bold">Từ vựng TOEIC</h1>
      <p className="mt-2 max-w-prose text-lg text-muted">
        Mỗi ngày một phiên khoảng mười phút: ôn từ sắp quên, rồi học vài từ mới. Website tự chọn dạng bài theo mức bạn đã nhớ.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Link href="/on-tu" className="btn">{due ? `Ôn ${due} từ và học tiếp` : "Học từ hôm nay"}</Link>
        {wrong.length > 0 && <Link href="/tu-vung/tu-sai" className="btn-quiet">Sổ từ sai ({new Set(wrong.map((w) => w.word.id)).size})</Link>}
        <Link href="/tu-vung/kiem-tra" className="btn-quiet">Kiểm tra từ đã biết</Link>
        <Link href="/tu-vung/de-nham" className="btn-quiet">Cặp từ dễ nhầm</Link>
      </div>
      {user && (
        <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
          {SHOWN.map((s) => (
            <div key={s} className="flex flex-col-reverse bg-paper p-4">
              <dt className="text-sm text-muted">{STATUS_LABEL[s]}</dt><dd className="text-2xl font-bold tabular-nums">{total[s]}</dd>
            </div>
          ))}
        </dl>
      )}
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section><h2 className="mb-3 text-xl font-bold">Chủ đề TOEIC</h2>{topicList(TOPICS.filter((t) => t.level === "toeic"))}</section>
        <section>
          <h2 className="mb-3 text-xl font-bold">Cơ bản, cho người mới</h2>
          {topicList(TOPICS.filter((t) => t.level === "basic"))}
          <p className="mt-6 text-sm text-muted">
            Từ được chọn dựa trên{" "}
            <a href="https://www.newgeneralservicelist.com" className="underline underline-offset-2">New General Service List và TOEIC Service List</a>{" "}
            của Browne, Culligan và Phillips, giấy phép{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" className="underline underline-offset-2">CC BY-SA 4.0</a>.
            Nghĩa và ví dụ do chúng tôi tự soạn; hai nhóm từ này cũng được chia sẻ theo giấy phép đó. Mọi bộ từ trên trang chưa qua giáo viên duyệt.
          </p>
        </section>
      </div>
      <section className="mt-12">
        <h2 className="text-xl font-bold">Mở rộng</h2>
        <p className="mt-1 mb-3 max-w-prose text-muted">Thêm {extended.reduce((n, t) => n + t.words.length, 0).toLocaleString("vi-VN")} từ để học sau khi xong các chủ đề trên. Phần này chưa có câu kiểu Part 5.</p>
        <div className="grid gap-x-10 lg:grid-cols-2 max-lg:[&_ul+ul]:border-t-0">{topicList(extended.slice(0, 6))}{topicList(extended.slice(6))}</div>
      </section>
    </>
  );
}
