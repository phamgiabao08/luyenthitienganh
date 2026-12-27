import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/photo";
import { topicPhoto } from "@/content/topic-photos";
import { EXTENDED_SUFFIX, type Topic, TOPICS, WORDS } from "@/content/vocabulary";
import { getUser } from "@/lib/session";
import { STATUS_LABEL, type WordStatus } from "@/lib/vocab";
import { countStatuses, dueWordCount, vocabProgress, wrongWords } from "@/lib/vocab-progress";

export const metadata: Metadata = {
  title: "Từ vựng TOEIC",
  description: `${WORDS.length.toLocaleString("vi-VN")} từ và cụm từ theo chủ đề TOEIC, học qua tám dạng bài và ôn đúng lúc sắp quên.`,
};

const SHOWN: WordStatus[] = ["new", "learning", "remembered", "fading"];

export default async function VocabularyPage() {
  const user = await getUser();
  const [progress, due, wrong] = await Promise.all([
    vocabProgress(user?.id ?? null), user ? dueWordCount(user.id) : 0, user ? wrongWords(user.id) : [],
  ]);
  const total = countStatuses(WORDS, progress);
  const topicList = (topics: Topic[], unit = "từ") => (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
      {topics.map((t) => {
        const n = countStatuses(t.words, progress);
        const known = n.remembered + n.fading + n.skipped;
        const started = t.words.length - n.new > 0;
        return (
          <li key={t.slug}>
            <Link href={`/tu-vung/${t.slug}`} className="card flex h-full flex-col">
              <Photo src={topicPhoto(t.slug)} className="aspect-3/2 w-full" />
              <span className="flex flex-1 flex-col p-3 sm:p-4">
                <span className="font-bold text-balance">{t.title.replace(EXTENDED_SUFFIX, "")}</span>
                <span className="mt-0.5 hidden text-sm text-muted sm:block">{t.summary}</span>
                <span className="mt-auto pt-2 text-sm text-muted tabular-nums">{started ? `Nhớ ${known} / ${t.words.length} ${unit}` : `${t.words.length} ${unit}`}</span>
                {started && <span aria-hidden className="mt-1.5 block h-1.5 rounded-full bg-line"><span className="grow block h-full rounded-full bg-accent" style={{ width: `${(known / t.words.length) * 100}%` }} /></span>}
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );

  const collocations = TOPICS.filter((t) => t.level === "collocation");
  const common = TOPICS.filter((t) => t.level === "common");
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
      <nav aria-label="Nhóm từ" className="mt-8 flex flex-wrap gap-2">
        <a href="#co-ban" className="chip">Cơ bản</a><a href="#trong-tam" className="chip">Trọng tâm TOEIC</a><a href="#cum-tu" className="chip">Collocation</a><a href="#thong-dung" className="chip">Thông dụng</a><a href="#mo-rong" className="chip">Mở rộng</a>
      </nav>
      <section id="co-ban" className="mt-10 scroll-mt-4">
        <h2 className="text-2xl font-bold">Cơ bản</h2>
        <p className="mt-1 mb-4 text-muted">Cho người mới bắt đầu, nên học trước.</p>
        {topicList(TOPICS.filter((t) => t.level === "basic"))}
      </section>
      <section id="trong-tam" className="mt-12 scroll-mt-4">
        <h2 className="text-2xl font-bold">Trọng tâm TOEIC</h2>
        <p className="mt-1 mb-4 text-muted">Những chủ đề hay gặp nhất trong đề, có đủ tám dạng bài.</p>
        {topicList(TOPICS.filter((t) => t.level === "toeic"))}
      </section>
      <section id="cum-tu" className="mt-12 scroll-mt-4">
        <h2 className="text-2xl font-bold">Collocation</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">{collocations.reduce((n, t) => n + t.words.length, 0)} cụm từ hay đi cùng nhau trong công việc, ví dụ “meet a deadline” chứ không phải “reach a deadline”. Cụm nào cũng có câu kiểu Part 5.</p>
        {topicList(collocations, "cụm")}
      </section>
      <section id="thong-dung" className="mt-12 scroll-mt-4">
        <h2 className="text-2xl font-bold">Thông dụng</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">{common.reduce((n, t) => n + t.words.length, 0).toLocaleString("vi-VN")} từ hay gặp nhất trong tiếng Anh hằng ngày và công việc. Mỗi từ có một câu ví dụ, chưa có câu kiểu Part 5.</p>
        {topicList(common)}
      </section>
      <section id="mo-rong" className="mt-12 scroll-mt-4">
        <h2 className="text-2xl font-bold">Mở rộng</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">Thêm {extended.reduce((n, t) => n + t.words.length, 0).toLocaleString("vi-VN")} từ để học sau khi xong các chủ đề trên. Phần này chưa có câu kiểu Part 5.</p>
        {topicList(extended)}
      </section>
          <p className="mt-10 max-w-prose text-sm text-muted">
            Từ được chọn dựa trên{" "}
            <a href="https://www.newgeneralservicelist.com" className="underline underline-offset-2">New General Service List, TOEIC Service List, Business Service List và New Academic Word List</a>{" "}
            của Browne, Culligan và Phillips, giấy phép{" "}
            <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi" className="underline underline-offset-2">CC BY-SA 4.0</a>.
            Nghĩa và ví dụ do chúng tôi tự soạn; các nhóm từ này, trừ nhóm collocation và mở rộng, cũng được chia sẻ theo giấy phép đó. Mọi bộ từ trên trang chưa qua giáo viên duyệt.
          </p>
    </>
  );
}
