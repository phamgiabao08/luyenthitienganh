"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { saveAnswer, skipWord } from "@/app/tu-vung/actions";
import type { Word } from "@/content/word";
import { type Exercise, type Mode, MODE_INFO } from "@/lib/vocab";
import { AccentSwitch } from "./accent-switch";
import { ChoiceCard, ClozeCard, DictationCard, FlashCard, MatchCard } from "./cards";

export type Result = "wrong" | "hinted" | "right";
type Props = { exercises: Exercise[]; signedIn: boolean; back: { href: string; label: string }; again: string };

/** Chạy một danh sách bài tập. Câu sai được làm lại ở cuối cho đến khi đúng; chỉ lần đầu được ghi vào lịch ôn. */
export function Practice({ exercises, signedIn, back, again }: Props) {
  const router = useRouter();
  const [queue, setQueue] = useState(() => exercises.map((exercise, id) => ({ exercise, id, repeat: false })));
  const [results, setResults] = useState<{ word: Word; right: boolean }[]>([]);
  const [unsaved, setUnsaved] = useState(0);
  const startedAt = useRef(0);
  const top = useRef<HTMLParagraphElement>(null);
  const current = queue[0];

  useEffect(() => {
    startedAt.current = Date.now();
  }, [current?.id, current?.repeat]);

  const record = useCallback((word: Word, mode: Mode, result: Result, typed?: string) => {
    if (current?.repeat) return;
    setResults((all) => [...all.filter((r) => r.word.id !== word.id), { word, right: result !== "wrong" }]);
    if (signedIn) {
      saveAnswer({ wordId: word.id, mode, result, typed, ms: Date.now() - startedAt.current }).catch(() => setUnsaved((n) => n + 1));
    }
  }, [current?.repeat, signedIn]);

  function next(right: boolean) {
    const [done, ...rest] = queue;
    setQueue(right ? rest : [...rest, { ...done, id: done.id + exercises.length, repeat: true }]);
    top.current?.scrollIntoView({ block: "nearest" });
  }

  function skip(word: Word) {
    if (signedIn) skipWord(word.id, true).catch(() => setUnsaved((n) => n + 1));
    setQueue((all) => all.filter(({ exercise: e }) => e.mode === "match" || e.word.id !== word.id));
  }

  if (!exercises.length) {
    return (
      <>
        <p className="my-4 max-w-prose text-muted">Hôm nay không còn từ nào cần học. Từ đến hạn ôn sẽ tự xuất hiện ở đây.</p>
        <Link href={back.href} className="btn">{back.label}</Link>
      </>
    );
  }

  if (!current) {
    const wrong = results.filter((r) => !r.right);
    return (
      <div className="rise mt-6 rounded-2xl border border-line bg-paper p-6 sm:p-8">
        <h2 className="text-xl font-bold">Xong rồi</h2>
        <p className="mt-2">Bạn đúng ngay lần đầu {results.length - wrong.length} / {results.length} từ.
          {signedIn ? " Lịch ôn đã được cập nhật." : " Đăng nhập để website lưu tiến độ và nhắc ôn đúng ngày."}</p>
        {wrong.length > 0 && <p className="mt-2">Từ cần chú ý: <span lang="en" className="font-semibold">{wrong.map((r) => r.word.word).join(", ")}</span></p>}
        {unsaved > 0 && <p role="alert" className="mt-2 text-danger">Có {unsaved} câu chưa lưu được do lỗi mạng. Bạn sẽ gặp lại các từ đó.</p>}
        <div className="mt-5 flex flex-wrap gap-3">
          {signedIn
            ? <button type="button" className="btn" onClick={() => router.refresh()}>{again}</button>
            : <Link href="/dang-nhap?che-do=dang-ky" className="btn">Tạo tài khoản</Link>}
          <Link href={back.href} className="btn-quiet">{back.label}</Link>
        </div>
      </div>
    );
  }

  const { exercise } = current;
  const key = `${current.id}-${current.repeat}`;
  const shared = { onNext: next, onAnswer: record };
  const finished = exercises.length - queue.filter((q) => !q.repeat).length;
  return (
    <>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p ref={top} className="text-muted">
          <span className="font-semibold text-ink">{exercise.mode === "flashcard" && exercise.intro ? "Từ mới" : MODE_INFO[exercise.mode].label}</span>
          {current.repeat && ", làm lại câu sai"}, còn {queue.length} câu
        </p>
        <AccentSwitch />
      </div>
      <div aria-hidden className="mt-3 h-1.5 rounded-full bg-line">
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${Math.round(finished / exercises.length * 100)}%` }} />
      </div>
      <div className="mt-5">
        {exercise.mode === "flashcard" && <FlashCard key={key} {...shared} word={exercise.word} intro={exercise.intro} onSkip={signedIn ? skip : undefined} />}
        {"choices" in exercise && <ChoiceCard key={key} {...shared} exercise={exercise} />}
        {exercise.mode === "cloze" && <ClozeCard key={key} {...shared} exercise={exercise} />}
        {exercise.mode === "dictation" && <DictationCard key={key} {...shared} word={exercise.word} />}
        {exercise.mode === "match" && <MatchCard key={key} {...shared} exercise={exercise} />}
      </div>
    </>
  );
}
