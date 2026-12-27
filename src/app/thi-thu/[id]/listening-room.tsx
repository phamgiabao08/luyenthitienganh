"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Graphic } from "@/components/passage";
import { DIRECTION_SCRIPT, type DirectedPart, EXAMPLE, soundCheckAudio } from "@/content/listening-script";
import { answerSeconds, DIRECTIONS, type ExamUnit } from "@/lib/exam";
import type { Step } from "@/lib/listening-steps";
import { PARTS } from "@/lib/taxonomy";
import type { Choices } from "./exam-room";
import { QuestionBlock } from "./question-block";
import { SoundCheck } from "./sound-check";

type Props = {
  units: ExamUnit[];
  /** Trình tự "Thi như thật" của từng bài nghe. */
  script: Step[][];
  startAt: number; choices: Choices; pending: boolean;
  /** Bài thi chỉ có Listening: hết phần này là nộp. */
  last: boolean;
  readingMinutes: number;
  choose: (position: number, value: number) => void; onMove: (cursor: number) => void; onDone: () => void;
};
type Phase = "ready" | "running" | "failed" | "done";
type Mode = "real" | "quick";
/** Đang ở bài nào, bước nào. */
type Spot = { unit: number; step: number };

/** Bản nhanh: chỉ bài nghe rồi thời gian trả lời gộp, được bấm sang bài kế. */
const quickSteps = (unit: ExamUnit): Step[] => [{ play: unit.questions[0].audioUrl!, show: "passage" }, { wait: answerSeconds(unit), show: "answer" }];

function label(step: Step, unit: ExamUnit) {
  const number = step.question === undefined ? null : unit.start + step.question + 1;
  switch (step.show) {
    case "directions": return "Lời hướng dẫn";
    case "narrator": return "Người dẫn đang đọc";
    case "passage": return "Đang phát bài nghe";
    case "question": return `Đang đọc câu hỏi ${number}`;
    case "preview": return "Đọc trước ba câu hỏi";
    case "answer": return number ? `Thời gian trả lời câu ${number}` : "Thời gian trả lời";
    case "end": return "Hết phần nghe";
  }
}

/** Phát lần lượt từng bài nghe, mỗi bài một lần, chừa thời gian trả lời rồi tự sang bài kế. */
export function ListeningRoom({ units, script, startAt, choices, choose, onMove, onDone, pending, last, readingMinutes }: Props) {
  const [spot, setSpot] = useState<Spot>({ unit: Math.min(startAt, units.length), step: 0 });
  const [phase, setPhase] = useState<Phase>(startAt >= units.length ? "done" : "ready");
  const [mode, setMode] = useState<Mode>("real");
  const [progress, setProgress] = useState(0);
  const [left, setLeft] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const highlighted = useRef<HTMLDivElement>(null);
  /** Bài nghe đã tải về máy, để các đoạn ngắn nối nhau không bị ngắt vì mạng chậm. */
  const loaded = useRef(new Map<string, string>());

  const unit = units[spot.unit];
  const stepsOf = useCallback((index: number, of: Mode) => (!units[index] ? [] : of === "real" ? script[index] : quickSteps(units[index])), [script, units]);
  const step = stepsOf(spot.unit, mode)[spot.step];

  /** Chạy một bước. Bước phát audio được gọi thẳng từ đây vì iPhone chỉ cho tự phát ở thẻ đã được người dùng bấm. */
  const run = useCallback(async (next: Spot, of: Mode) => {
    const target = stepsOf(next.unit, of)[next.step];
    const player = audio.current;
    if (!target || !player) return;
    setSpot(next);
    setProgress(0);
    setPhase("running");
    if ("wait" in target) return setLeft(target.wait);
    player.src = loaded.current.get(target.play) ?? target.play;
    try {
      await player.play();
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setPhase("failed");
    }
  }, [stepsOf]);

  const nextUnit = useCallback(() => {
    const next = spot.unit + 1;
    onMove(next);
    audio.current?.pause();
    window.scrollTo({ top: 0 });
    if (next >= units.length) {
      setSpot({ unit: next, step: 0 });
      return setPhase("done");
    }
    heading.current?.focus({ preventScroll: true });
    void run({ unit: next, step: 0 }, mode);
  }, [mode, onMove, run, spot.unit, units.length]);

  const nextStep = useCallback(() => {
    if (spot.step + 1 < stepsOf(spot.unit, mode).length) void run({ ...spot, step: spot.step + 1 }, mode);
    else nextUnit();
  }, [mode, nextUnit, run, spot, stepsOf]);

  const goOn = useRef(nextStep);
  useEffect(() => {
    goOn.current = nextStep;
  });
  const waiting = phase === "running" && step && "wait" in step ? step.wait : 0;
  useEffect(() => {
    if (!waiting) return;
    const end = Date.now() + waiting * 1000;
    const timer = setInterval(() => {
      const seconds = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.max(0, seconds));
      if (seconds <= 0) {
        clearInterval(timer);
        goOn.current();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [waiting, spot]);

  // Tải sẵn audio của bài đang nghe và bài kế, bỏ audio của các bài đã qua.
  useEffect(() => {
    const store = loaded.current;
    const wanted = [spot.unit, spot.unit + 1].flatMap((i) => stepsOf(i, mode)).flatMap((s) => ("play" in s ? [s.play] : []));
    for (const [url, blob] of store) if (!wanted.includes(url)) {
      URL.revokeObjectURL(blob);
      store.delete(url);
    }
    const stop = new AbortController();
    for (const url of wanted) {
      if (store.has(url)) continue;
      fetch(url, { signal: stop.signal }).then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
        .then((blob) => { if (!store.has(url)) store.set(url, URL.createObjectURL(blob)); }, () => { /* phát thẳng từ mạng */ });
    }
    return () => stop.abort();
  }, [mode, spot.unit, stepsOf]);

  // Giữ màn hình điện thoại sáng, vì khóa màn hình sẽ làm ngắt bài nghe.
  const running = phase === "running";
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

  // Câu đang được đọc nằm ngoài màn hình nhỏ thì cuộn tới.
  const current = running && mode === "real" ? step?.question : undefined;
  useEffect(() => {
    if (current !== undefined) highlighted.current?.scrollIntoView({ block: "nearest" });
  }, [current, spot.unit]);

  function start(of: Mode) {
    setMode(of);
    void run({ unit: spot.unit, step: 0 }, of);
  }

  function testSound() {
    if (!audio.current) return;
    audio.current.src = soundCheckAudio;
    void audio.current.play().catch(() => {});
  }
  function setVolume(value: number) {
    if (audio.current) audio.current.volume = value;
    return audio.current?.volume ?? value;
  }

  const lastNumber = units.at(-1)!.start + units.at(-1)!.questions.length;
  const directions = step?.show === "directions" && phase !== "ready";
  return (
    <div className="mx-auto max-w-3xl">
      <audio ref={audio} preload="auto" className="hidden"
        onTimeUpdate={(e) => setProgress(e.currentTarget.duration ? e.currentTarget.currentTime / e.currentTarget.duration : 0)}
        onEnded={() => { if (phase === "running") nextStep(); }}
        onError={() => { if (phase === "running" && step && "play" in step) setPhase("failed"); }} />

      {phase === "done" && (
        <>
          <h1 className="text-3xl font-bold">Hết phần Listening</h1>
          <p className="mt-3 max-w-prose text-lg text-muted">
            {last ? "Bạn đã nghe hết các bài. Nộp bài để xem kết quả." : `Khi bấm bắt đầu, đồng hồ ${readingMinutes} phút của phần Reading sẽ chạy và bạn không quay lại Listening được nữa. Thi thật không có giờ nghỉ giữa hai phần.`}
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
            <>
              <SoundCheck onTest={testSound} onVolume={setVolume} />
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <ModeCard title="Thi như thật" button={spot.unit === 0 ? "Bắt đầu thi" : "Nghe tiếp"} main onStart={() => start("real")}
                  points={["Có lời hướng dẫn và giọng đọc từng câu hỏi Part 3, 4", "Nghỉ 5, 8 hoặc 12 giây sau mỗi câu như đề mẫu của ETS", "Bài nghe tự chạy, không bấm qua được"]} />
                <ModeCard title="Luyện nhanh" button={spot.unit === 0 ? "Luyện nhanh" : "Nghe tiếp, bản nhanh"} onStart={() => start("quick")}
                  points={["Chỉ có bài nghe, bỏ lời dẫn", "Trả lời xong bấm sang bài kế", "Hợp khi bạn ít thời gian"]} />
              </div>
              {spot.unit > 0 && <p className="mt-4 text-muted">Bài thi tiếp tục từ câu {unit.start + 1}.</p>}
            </>
          ) : (
            <>
              <div className="sticky top-0 z-10 -mx-4 mt-3 border-b border-line bg-page px-4 py-3">
                {phase === "failed" ? (
                  <p role="alert" className="flex flex-wrap items-center gap-3 text-danger">Không phát được bài nghe. Hãy kiểm tra mạng.
                    <button type="button" className="btn" onClick={() => void run(spot, mode)}>Phát lại</button></p>
                ) : step && (
                  <div className="flex min-h-11 items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="flex justify-between gap-4 text-sm font-medium"><span role="status">{label(step, unit)}</span>{waiting > 0 && <span className="tabular-nums">{left} giây</span>}</p>
                      <div aria-hidden className="mt-1.5 h-2 rounded-full bg-line"><div className="h-full rounded-full bg-brand" style={{ width: `${Math.round((waiting ? left / waiting : progress) * 100)}%` }} /></div>
                    </div>
                    {mode === "quick" && waiting > 0 && <button type="button" className="btn-quiet" onClick={nextUnit}>Sang bài kế</button>}
                  </div>
                )}
              </div>
              {directions ? <Directions part={unit.part as DirectedPart} /> : (
                <>
                  {unit.questions[0].imageUrl && (
                    // eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào
                    <img src={unit.questions[0].imageUrl} alt={`Ảnh của câu ${unit.start + 1}`} className="mt-5 max-h-96 w-full rounded-lg object-contain" />
                  )}
                  {unit.questions[0].graphic && <div className="mt-5"><Graphic text={unit.questions[0].graphic} /></div>}
                  <div className="mt-5 space-y-3 rounded-2xl border border-line bg-paper p-2 sm:p-4">
                    {unit.questions.map((q, i) => {
                      const on = i === current && unit.questions.length > 1;
                      return (
                        <div key={q.id} ref={i === current ? highlighted : undefined} aria-current={on || undefined}
                          className={`scroll-mt-24 scroll-mb-6 rounded-xl border-2 p-3 transition-colors ${on ? "border-brand" : "border-transparent"}`}>
                          <QuestionBlock question={q} position={unit.start + i} choices={choices} choose={choose} />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

function ModeCard({ title, points, button, main, onStart }: { title: string; points: string[]; button: string; main?: boolean; onStart: () => void }) {
  return (
    <section className={`flex flex-col rounded-2xl border bg-paper p-5 ${main ? "border-brand" : "border-line"}`}>
      <h2 className="text-lg font-bold">{title}</h2>
      <ul className="mt-2 mb-5 list-disc space-y-1 pl-5 text-muted">{points.map((p) => <li key={p}>{p}</li>)}</ul>
      <button type="button" className={`mt-auto ${main ? "btn-cta" : "btn-quiet"}`} onClick={onStart}>{button}</button>
    </section>
  );
}

function Directions({ part }: { part: DirectedPart }) {
  const { en, vi } = DIRECTION_SCRIPT[part];
  return (
    <section className="mt-5 rounded-2xl border border-line bg-paper p-5 sm:p-7">
      <h2 className="text-xl font-bold">Part {part.at(-1)}</h2>
      <p lang="en" className="mt-2 text-lg">{en}</p>
      <p className="mt-2 text-muted">{vi}</p>
      {part === "listening_1" && (
        <figure className="mt-5">
          {/* eslint-disable-next-line @next/next/no-img-element -- ảnh tĩnh nhỏ */}
          <img src={EXAMPLE.image} alt="Ảnh của câu ví dụ" className="max-h-80 w-full rounded-lg object-cover" />
          <figcaption className="mt-3">Câu ví dụ, không tính điểm. Đáp án: <strong>{"ABCD"[EXAMPLE.answer]}</strong> <span lang="en">{EXAMPLE.options[EXAMPLE.answer]}</span></figcaption>
        </figure>
      )}
    </section>
  );
}
