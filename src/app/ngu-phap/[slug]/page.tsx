import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { startAttempt } from "@/app/lam-bai/actions";
import { StartButton } from "@/components/start-button";
import { LESSONS } from "@/content/grammar";
import { getUser } from "@/lib/session";
import { LessonQuiz } from "./quiz";

type Props = PageProps<"/ngu-phap/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const lesson = LESSONS.find((l) => l.slug === slug);
  return lesson ? { title: lesson.title, description: lesson.goal } : {};
}

export default async function LessonPage({ params }: Props) {
  const { slug } = await params;
  const index = LESSONS.findIndex((l) => l.slug === slug);
  if (index < 0) notFound();
  const lesson = LESSONS[index];
  const next = LESSONS[index + 1];
  const user = await getUser();

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/nen-tang" className="text-brand underline underline-offset-4">Tất cả bài học</Link>
      <h1 className="mt-4 text-3xl font-bold">{lesson.title}</h1>
      <p className="mt-2 text-lg text-muted">{lesson.goal}</p>

      <nav aria-label="Trong bài này" className="mt-6 rounded-2xl border border-line bg-paper p-5">
        <p className="font-bold">Trong bài này</p>
        <ol className="mt-1 list-decimal pl-5">
          {lesson.sections.map((s, i) => <li key={s.heading}><a href={`#muc-${i + 1}`} className="inline-flex min-h-10 items-center text-brand underline-offset-4 hover:underline">{s.heading}</a></li>)}
        </ol>
      </nav>

      {lesson.sections.map((s, i) => (
        <section key={s.heading} id={`muc-${i + 1}`} className="mt-10 scroll-mt-6">
          <h2 className="text-xl font-bold">{s.heading}</h2>
          {s.text && <p className="mt-2 max-w-prose leading-relaxed">{s.text}</p>}
          {s.table && (
            <div className="mt-4 overflow-x-auto" tabIndex={0} role="region" aria-label={s.heading}>
              <table className="w-full border-collapse text-left">
                <thead><tr>{s.table.head.map((h, i) => <th key={i} className="border-b-2 border-ink py-2 pr-4 font-semibold">{h}</th>)}</tr></thead>
                <tbody>
                  {s.table.rows.map((row, i) => (
                    <tr key={i}>{row.map((cell, k) => <td key={k} className="border-b border-line py-2.5 pr-4 align-top">{cell}</td>)}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.examples && (
            <ul className="mt-4 space-y-3 rounded-xl bg-wash p-5">
              {s.examples.map(([en, vi]) => (
                <li key={en}><span lang="en" className="block text-lg font-medium">{en}</span><span className="text-muted">{vi}</span></li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="mt-10">
        <h2 className="mb-3 text-xl font-bold">Lỗi người Việt hay gặp</h2>
        <ul className="space-y-4">
          {lesson.mistakes.map((m) => (
            <li key={m.wrong}>
              <p lang="en" className="text-lg"><del className="text-danger">{m.wrong}</del></p>
              <p lang="en" className="text-lg font-semibold text-success">{m.right}</p>
              <p className="text-muted">{m.why}</p>
            </li>
          ))}
        </ul>
      </section>

      <LessonQuiz slug={lesson.slug} title="Kiểm tra nhanh" note="Chọn đáp án, lời giải hiện ngay. Đúng từ 4 trên 5 câu là qua bài." quiz={lesson.quiz} signedIn={Boolean(user)} />
      <LessonQuiz title="Luyện thêm kiểu Part 5" note="Bốn lựa chọn như đề thi, không tính vào điểm qua bài." quiz={lesson.extra} signedIn={Boolean(user)} />

      <div className="mt-10 flex flex-wrap gap-3 border-t border-line pt-6">
        {next && <Link href={`/ngu-phap/${next.slug}`} className="btn">Bài tiếp: {next.title}</Link>}
        {lesson.tag && (
          <form action={startAttempt}>
            <input type="hidden" name="part" value="reading_5" />
            <input type="hidden" name="mode" value="practice" />
            <input type="hidden" name="tag" value={lesson.tag} />
            <StartButton quiet>Luyện câu Part 5 về phần này</StartButton>
          </form>
        )}
      </div>
    </div>
  );
}
