"use client";

import Link from "next/link";
import { useState } from "react";
import { finishLesson } from "@/app/nen-tang/actions";
import { PromptText } from "@/components/prompt-text";
import type { Quiz } from "@/content/grammar";

/** `slug` có giá trị thì điểm được lưu để qua bài; không có thì chỉ là luyện thêm. */
export function LessonQuiz({ slug, title, note, quiz, signedIn }: { slug?: string; title: string; note: string; quiz: Quiz[]; signedIn: boolean }) {
  const [answers, setAnswers] = useState<(number | null)[]>(() => quiz.map(() => null));
  const [unsaved, setUnsaved] = useState(false);
  const done = answers.every((a) => a !== null);
  const right = answers.filter((a, i) => a === quiz[i].answer).length;

  function answer(question: number, choice: number) {
    const next = answers.with(question, choice);
    setAnswers(next);
    if (slug && signedIn && next.every((a) => a !== null)) {
      setUnsaved(false);
      finishLesson(slug, next.filter((a, i) => a === quiz[i].answer).length).catch(() => setUnsaved(true));
    }
  }

  return (
    <section className="mt-12">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className="mt-1 text-muted">{note}</p>
      <ol className="mt-4 space-y-8">
        {quiz.map((item, i) => {
          const chosen = answers[i];
          return (
            <li key={i}>
              <div className="flex gap-2"><span className="text-lg leading-relaxed font-semibold">{i + 1}.</span>
                {/^[\w-]+ .*\?$/.test(item.q) && /[ăâđêôơưáàảãạ]/i.test(item.q) ? <p className="text-lg leading-relaxed">{item.q}</p> : <PromptText text={item.q} />}
              </div>
              <div role="group" aria-label={`${slug ? "Đáp án" : "Luyện thêm, đáp án"} câu ${i + 1}`} className="mt-3 flex flex-wrap gap-2">
                {item.options.map((option, k) => {
                  const state = chosen === null ? "" : k === item.answer
                    ? "border-success bg-success-wash text-success" : k === chosen ? "border-danger bg-danger-wash text-danger" : "opacity-60";
                  return (
                    <button key={k} type="button" lang="en" disabled={chosen !== null} aria-pressed={chosen === k}
                      onClick={() => answer(i, k)}
                      className={`min-h-11 rounded-lg border px-4 py-2 text-left font-medium ${state || "border-field hover:bg-wash"}`}>
                      {option}
                    </button>
                  );
                })}
              </div>
              <p role="status" className="mt-2">
                {chosen !== null && (
                  <><span className={`font-semibold ${chosen === item.answer ? "text-success" : "text-danger"}`}>
                    {chosen === item.answer ? "Đúng." : "Chưa đúng."}</span> {item.why}</>
                )}
              </p>
            </li>
          );
        })}
      </ol>
      {done && (
        <div className="mt-8 rounded-xl bg-wash p-5">
          <p className="text-lg font-bold">Bạn đúng {right} / {quiz.length} câu</p>
          <p className="mt-1 text-muted">
            {right >= quiz.length - 1 ? (slug ? "Bạn đã nắm bài này." : "Bạn làm tốt phần luyện thêm.") : "Hãy xem lại phần giải thích rồi làm lại."}
            {slug && !signedIn && <> <Link href="/dang-nhap" className="text-brand underline underline-offset-4">Đăng nhập</Link> để lưu tiến độ.</>}
          </p>
          {unsaved && <p role="alert" className="mt-1 text-danger">Chưa lưu được tiến độ. Hãy kiểm tra mạng rồi làm lại.</p>}
          <button type="button" className="btn-quiet mt-4" onClick={() => setAnswers(quiz.map(() => null))}>Làm lại</button>
        </div>
      )}
    </section>
  );
}
