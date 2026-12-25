"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Graphic } from "@/components/passage";
import { answerSeconds, DIRECTIONS, type ExamUnit } from "@/lib/exam";
import { PARTS } from "@/lib/taxonomy";
import type { Choices } from "./exam-room";
import { QuestionBlock } from "./question-block";

type Props = {
  units: ExamUnit[]; startAt: number; choices: Choices; pending: boolean;
  /** Bài thi chỉ có Listening: hết phần này là nộp. */
  last: boolean;
  readingMinutes: number;
  choose: (position: number, value: number) => void; onMove: (cursor: number) => void; onDone: () => void;
};
type Phase = "ready" | "playing" | "answering" | "failed" | "done";

/** Phát lần lượt từng bài nghe, mỗi bài một lần, chừa thời gian trả lời rồi tự sang bài kế. */
export function ListeningRoom({ units, startAt, choices, choose, onMove, onDone, pending, last, readingMinutes }: Props) {
  const [index, setIndex] = useState(Math.min(startAt, units.length));
  const [phase, setPhase] = useState<Phase>(startAt >= units.length ? "done" : "ready");
  const [progress, setProgress] = useState(0);
  const [left, setLeft] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const unit = units[index];

  const play = useCallback(async (next: number) => {
    const player = audio.current;
    if (!player) return;
    // Dùng lại đúng một thẻ audio: iPhone chỉ cho tự phát ở thẻ đã được người dùng bấm.
    player.src = units[next].questions[0].audioUrl!;
    setProgress(0);
    setPhase("playing");
    try {
      await player.play();
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setPhase("failed");
    }
  }, [units]);

  const advance = useCallback(() => {
    const next = index + 1;
    onMove(next);
    setIndex(next);
    if (next >= units.length) return setPhase("done");
    heading.current?.focus({ preventScroll: true });
    window.scrollTo({ top: 0 });
    void play(next);
  }, [index, onMove, play, units.length]);

  const goOn = useRef(advance);
  useEffect(() => {
    goOn.current = advance;
  });
  useEffect(() => {
    if (phase !== "answering") return;
    const end = Date.now() + answerSeconds(units[index]) * 1000;
    const timer = setInterval(() => {
      const seconds = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.max(0, seconds));
      if (seconds <= 0) {
        clearInterval(timer);
        goOn.current();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [phase, index, units]);

  // Tải trước bài kế để không bị ngắt quãng.
  const nextUrl = units[index + 1]?.questions[0].audioUrl;
  useEffect(() => {
    if (!nextUrl) return;
    const preload = new Audio();
    preload.preload = "auto";
    preload.src = nextUrl;
  }, [nextUrl]);

  // Giữ màn hình điện thoại sáng, vì khóa màn hình sẽ làm ngắt bài nghe.
  const running = phase === "playing" || phase === "answering";
  useEffect(() => {
    if (!running || !("wakeLock" in navigator)) return;
    let lock: WakeLockSentinel | undefined;
    let ended = false;
    navigator.wakeLock.request("screen").then((l) => {
      if (ended) void l.release();
      else lock = l;
    }, () => {});
    return () => {
      ended = true;
      void lock?.release();
    };
  }, [running]);

  const lastNumber = units.at(-1)!.start + units.at(-1)!.questions.length;
  return (
    <div className="mx-auto max-w-3xl">
      <audio ref={audio} preload="auto" className="hidden"
        onTimeUpdate={(e) => setProgress(e.currentTarget.duration ? e.currentTarget.currentTime / e.currentTarget.duration : 0)}
        onEnded={() => { setLeft(answerSeconds(units[index])); setPhase("answering"); }}
        onError={() => { if (phase === "playing") setPhase("failed"); }} />

      {phase === "done" && (
        <>
          <h1 className="text-3xl font-bold">Hết phần Listening</h1>
          <p className="mt-3 max-w-prose text-lg text-muted">
            {last ? "Bạn đã nghe hết các bài. Nộp bài để xem kết quả." : `Nghỉ một chút nếu cần. Khi bấm bắt đầu, đồng hồ ${readingMinutes} phút của phần Reading sẽ chạy và bạn không quay lại Listening được nữa.`}
          </p>
          <button type="button" className="btn-cta mt-6" disabled={pending} onClick={onDone}>
            {pending ? "Đang mở…" : last ? "Nộp bài" : "Bắt đầu phần Reading"}
          </button>
        </>
      )}

      {unit && phase !== "done" && (
        <>
          <p className="flex items-baseline justify-between gap-4">
            <span className="font-medium">{PARTS[unit.part].skill} {PARTS[unit.part].name}</span>
            <span className="shrink-0 text-muted tabular-nums">Câu {unit.start + 1}{unit.questions.length > 1 && `–${unit.start + unit.questions.length}`} / {lastNumber}</span>
          </p>
          <h1 ref={heading} tabIndex={-1} className="mt-2 text-lg font-bold outline-none">{DIRECTIONS[unit.part]}</h1>

          {phase === "ready" ? (
            <div className="mt-6 rounded-xl bg-wash p-5 sm:p-6">
              <p className="max-w-prose">{index === 0 ? "Hãy đeo tai nghe và chỉnh âm lượng vừa phải. Bài nghe sẽ phát ngay khi bạn bấm nút, mỗi bài một lần." : "Bài thi tiếp tục từ bài nghe này."}</p>
              <button type="button" className="btn-cta mt-4" onClick={() => play(index)}>{index === 0 ? "Bắt đầu nghe" : "Nghe tiếp"}</button>
            </div>
          ) : (
            <>
              <div className="sticky top-0 z-10 -mx-4 mt-3 border-b border-line bg-page px-4 py-3">
                {phase === "failed" ? (
                  <p role="alert" className="flex flex-wrap items-center gap-3 text-danger">Không phát được bài nghe. Hãy kiểm tra mạng.
                    <button type="button" className="btn" onClick={() => play(index)}>Phát lại bài này</button></p>
                ) : (
                  <div className="flex min-h-11 items-center justify-between gap-4">
                    <div className="flex-1">
                      <p role="status" className="text-sm font-medium">{phase === "playing" ? "Đang phát" : "Thời gian trả lời"}</p>
                      <div aria-hidden className="mt-1.5 h-2 rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.round((phase === "playing" ? progress : left / answerSeconds(unit)) * 100)}%` }} /></div>
                    </div>
                    {phase === "answering" && <button type="button" className="btn-quiet" onClick={advance}>Sang bài kế ({left})</button>}
                  </div>
                )}
              </div>
              {unit.questions[0].imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào
                <img src={unit.questions[0].imageUrl} alt={`Ảnh của câu ${unit.start + 1}`} className="mt-5 max-h-96 w-full rounded-lg object-contain" />
              )}
              {unit.questions[0].graphic && <div className="mt-5"><Graphic text={unit.questions[0].graphic} /></div>}
              <div className="mt-5 space-y-9 rounded-2xl border border-line bg-paper p-5 sm:p-7">
                {unit.questions.map((q, i) => <QuestionBlock key={q.id} question={q} position={unit.start + i} choices={choices} choose={choose} />)}
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
}
