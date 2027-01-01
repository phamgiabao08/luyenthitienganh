"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SpokenWord } from "@/components/vocab/spoken-word";
import type { TopicInfo, Word } from "@/content/word";
import { savePlacement } from "../actions";

type Item = { word: Word; choices: string[]; answer: number };

/** Biết từ mức này trở lên trong nhóm cơ bản thì bắt đầu thẳng với chủ đề TOEIC. */
const BASIC_OK = 0.7;

export function PlacementTest({ items, topics, signedIn }: { items: Item[]; topics: TopicInfo[]; signedIn: boolean }) {
  const router = useRouter();
  const topicOf = (word: Word) => topics.find((t) => t.slug === word.id.split("/")[0])!;
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [saving, setSaving] = useState<"no" | "saving" | "saved" | "failed">("no");
  const heading = useRef<HTMLParagraphElement>(null);
  const item = items[answers.length];

  function save(all: boolean[]) {
    if (!signedIn) return;
    setSaving("saving");
    savePlacement(items.filter((_, i) => all[i]).map((i) => i.word.id)).then(() => setSaving("saved"), () => setSaving("failed"));
  }
  function answer(right: boolean) {
    if (!item) return;
    const all = [...answers, right];
    setAnswers(all);
    heading.current?.focus();
    if (all.length === items.length) save(all);
  }

  const latest = useRef(answer);
  useEffect(() => {
    latest.current = answer;
  });
  useEffect(() => {
    const listen = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !item || !/^[0-4]$/.test(e.key)) return;
      e.preventDefault();
      latest.current(e.key !== "0" && Number(e.key) - 1 === item.answer);
    };
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, [item]);

  if (!item) {
    const known = answers.filter(Boolean).length;
    const basics = items.flatMap((i, k) => (topicOf(i.word).level === "basic" ? [answers[k]] : []));
    const basicsOk = basics.length === 0 || basics.filter(Boolean).length / basics.length >= BASIC_OK;
    const missed = items.filter((_, i) => !answers[i]).map((i) => i.word);
    const start = missed.map(topicOf).find((t) => t.level === (basicsOk ? "toeic" : "basic")) ?? topics.find((t) => t.level === "toeic")!;
    return (
      <div className="mt-5 rounded-xl bg-wash p-6">
        <h2 className="text-xl font-bold">Bạn biết {known} / {items.length} từ</h2>
        <p className="mt-2">
          {basicsOk
            ? "Bạn đã nắm nhóm từ cơ bản, có thể học thẳng chủ đề TOEIC."
            : "Bạn nên học nhóm từ cơ bản trước, các chủ đề TOEIC sẽ dễ hơn nhiều."}
          {signedIn ? " Từ đã biết được tính là đã nhớ và chỉ ôn lại thỉnh thoảng." : " Đăng nhập trước khi kiểm tra để lưu kết quả."}
        </p>
        {missed.length > 0 && (
          <div className="mt-2 flex flex-wrap items-baseline gap-x-4 gap-y-3">
            <span>Từ chưa biết:</span>{missed.map((w) => <SpokenWord key={w.id} word={w} />)}
          </div>
        )}
        <p role="status" className="mt-2 text-muted">{saving === "saving" && "Đang lưu…"}{saving === "saved" && "Đã lưu kết quả."}</p>
        {saving === "failed" && (
          <p role="alert" className="text-danger">Chưa lưu được. <button type="button" className="min-h-11 font-medium underline" onClick={() => save(answers)}>Lưu lại</button></p>
        )}
        <div className="mt-4 flex flex-wrap gap-3">
          <Link href={`/on-tu?chu-de=${start.slug}`} className="btn">Học chủ đề {start.title}</Link>
          <button type="button" className="btn-quiet" disabled={saving === "saving"} onClick={() => router.refresh()}>Kiểm tra thêm</button>
        </div>
      </div>
    );
  }
  return (
    <>
      <p ref={heading} tabIndex={-1} className="mt-2 text-muted outline-none">Câu {answers.length + 1} / {items.length}. Không chắc thì chọn &ldquo;Không biết&rdquo;, đừng đoán.</p>
      <article className="mt-5 rounded-xl bg-wash p-5 sm:p-6">
        <p><SpokenWord key={item.word.id} word={item.word} className="text-3xl" /></p>
        <p className="mt-1 text-muted">{item.word.pos}</p>
        <div role="group" aria-label={`Nghĩa của từ ${item.word.word}`} className="mt-5 space-y-2">
          {item.choices.map((choice, i) => (
            <button key={`${item.word.id}-${i}`} type="button" onClick={() => answer(i === item.answer)}
              className="flex min-h-12 w-full items-center gap-3 rounded-lg border border-field bg-paper px-4 py-2 text-left font-medium hover:bg-select">
              <span aria-hidden className="text-sm text-muted">{i + 1}</span>{choice}
            </button>
          ))}
          <button key={`${item.word.id}-unknown`} type="button" onClick={() => answer(false)} className="btn-quiet w-full">Không biết</button>
        </div>
      </article>
    </>
  );
}
