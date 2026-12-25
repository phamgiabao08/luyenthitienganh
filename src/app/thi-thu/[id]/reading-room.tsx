"use client";

import { useEffect, useRef, useState } from "react";
import { Passage } from "@/components/passage";
import { formatDuration } from "@/lib/attempt-input";
import { DIRECTIONS, type ExamUnit } from "@/lib/exam";
import { PARTS } from "@/lib/taxonomy";
import type { Choices } from "./exam-room";
import { QuestionBlock } from "./question-block";

type Props = {
  units: ExamUnit[]; leftMs: number; choices: Choices; pending: boolean;
  choose: (position: number, value: number) => void; onFinish: () => void;
};
const WARN_MS = 5 * 60_000;

/** Phần Reading: tự do chuyển giữa các bài, đánh dấu câu cần xem lại, tự nộp khi hết giờ. */
export function ReadingRoom({ units, leftMs, choices, choose, onFinish, pending }: Props) {
  const [index, setIndex] = useState(0);
  const [left, setLeft] = useState(leftMs);
  const [flags, setFlags] = useState<number[]>([]);
  const [asking, setAsking] = useState(false);
  const [target, setTarget] = useState<number | null>(null);
  const top = useRef<HTMLHeadingElement>(null);
  const grid = useRef<HTMLDetailsElement>(null);
  const finish = useRef(onFinish);
  const sent = useRef(false);
  useEffect(() => {
    finish.current = onFinish;
  });

  useEffect(() => {
    const end = Date.now() + leftMs;
    const timer = setInterval(() => {
      const ms = end - Date.now();
      setLeft(Math.max(0, ms));
      if (ms <= 0 && !sent.current) {
        sent.current = true;
        finish.current();
      }
    }, 500);
    return () => clearInterval(timer);
  }, [leftMs]);

  // Sau khi đổi bài: cuộn tới câu được chọn, hoặc lên đầu bài.
  useEffect(() => {
    if (target !== null) document.getElementById(`cau-${target + 1}`)?.scrollIntoView();
  }, [target, index]);

  const unit = units[index];
  const positions = units.flatMap((u) => u.questions.map((_, i) => u.start + i));
  const missing = positions.filter((p) => choices[p] === null);

  function go(next: number, position: number | null = null) {
    setIndex(next);
    setTarget(position);
    setAsking(false);
    if (grid.current) grid.current.open = false;
    if (position === null) {
      window.scrollTo({ top: 0 });
      top.current?.focus({ preventScroll: true });
    }
  }
  const goToQuestion = (position: number) => go(units.findIndex((u) => position >= u.start && position < u.start + u.questions.length), position);

  return (
    <div className={unit.questions[0].passage ? "" : "mx-auto max-w-3xl"}>
      <div className="sticky top-0 z-10 -mx-4 border-b border-line bg-page px-4 py-2">
        <div className="flex items-center justify-between gap-3">
          <span role="timer" className={`text-xl font-bold tabular-nums ${left < WARN_MS ? "text-danger" : ""}`}><span className="sr-only">Còn lại </span>{formatDuration(left)}</span>
          <button type="button" className="btn-cta" disabled={pending} onClick={() => (missing.length && !asking ? setAsking(true) : onFinish())}>
            {pending ? "Đang nộp…" : asking ? "Vẫn nộp bài" : "Nộp bài"}
          </button>
        </div>
        <div role="status">
          {asking && missing.length > 0 && (
            <p className="py-1">Còn {missing.length} câu chưa trả lời.{" "}
              <button type="button" className="min-h-11 font-medium text-brand underline underline-offset-4" onClick={() => goToQuestion(missing[0])}>Đến câu {missing[0] + 1}</button></p>
          )}
        </div>
        <details ref={grid}>
          <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium">Danh sách câu: đã làm {positions.length - missing.length} / {positions.length}{flags.length > 0 && `, đánh dấu ${flags.length}`}</summary>
          <div className="flex max-h-[45vh] flex-wrap gap-1.5 overflow-y-auto pt-1 pb-3">
            {positions.map((p) => (
              <button key={p} type="button" onClick={() => goToQuestion(p)}
                aria-label={`Câu ${p + 1}, ${choices[p] === null ? "chưa trả lời" : "đã trả lời"}${flags.includes(p) ? ", đã đánh dấu" : ""}`}
                className={`h-11 min-w-11 rounded-lg border px-1 text-sm font-semibold ${choices[p] === null ? "border-line bg-paper" : "border-ink bg-ink text-paper"} ${flags.includes(p) ? "ring-3 ring-mark" : ""}`}>
                {p + 1}
              </button>
            ))}
          </div>
        </details>
      </div>

      <p className="mt-5 text-sm text-muted">{PARTS[unit.part].skill} {PARTS[unit.part].name}</p>
      <h1 ref={top} tabIndex={-1} className="mt-1 text-lg font-bold outline-none">{DIRECTIONS[unit.part]}</h1>
      <div className={unit.questions[0].passage ? "mt-4 grid gap-6 lg:grid-cols-2 lg:items-start" : "mt-4"}>
      {unit.questions[0].passage && <section aria-label="Bài đọc" className="rounded-2xl border border-line bg-paper p-5 sm:p-7 lg:sticky lg:top-32 lg:max-h-[calc(100vh-9rem)] lg:overflow-y-auto"><Passage text={unit.questions[0].passage} /></section>}
      <div className="space-y-10 rounded-2xl border border-line bg-paper p-5 sm:p-7">
        {unit.questions.map((q, i) => {
          const position = unit.start + i;
          const flagged = flags.includes(position);
          return (
            <QuestionBlock key={q.id} question={q} position={position} choices={choices} choose={choose} disabled={pending}>
              <button type="button" aria-pressed={flagged} className="chip" onClick={() => setFlags(flagged ? flags.filter((f) => f !== position) : [...flags, position])}>
                {flagged ? "Đã đánh dấu" : "Đánh dấu"}
              </button>
            </QuestionBlock>
          );
        })}
      </div>
      </div>
      <div className="mt-6 flex justify-between gap-3">
        <button type="button" className="btn-quiet" disabled={index === 0} onClick={() => go(index - 1)}>Trang trước</button>
        <span className="self-center text-sm text-muted tabular-nums">{index + 1} / {units.length}</span>
        <button type="button" className="btn" disabled={index === units.length - 1} onClick={() => go(index + 1)}>Trang tiếp</button>
      </div>
    </div>
  );
}
