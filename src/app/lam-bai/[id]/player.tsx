"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { AudioPlayer } from "@/components/audio-player";
import { Graphic, Passage } from "@/components/passage";
import { PromptText } from "@/components/prompt-text";
import { choicesInput, formatDuration } from "@/lib/attempt-input";
import type { PublicQuestion } from "@/lib/public-question";
import { submitAttempt } from "../actions";

type Props = { id: string; title: string; optionCount: number; startedAt: number; questions: PublicQuestion[] };

function Clock({ startedAt }: { startedAt: number }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    const tick = () => setNow(Date.now());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => { clearTimeout(first); clearInterval(timer); };
  }, []);
  return (
    <span className="tabular-nums text-muted">
      <span className="sr-only">Thời gian đã làm: </span>{now === null ? "0:00" : formatDuration(now - startedAt)}
    </span>
  );
}

export function Player({ id, title, optionCount, startedAt, questions }: Props) {
  const storageKey = `bai-lam:${id}`;
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<(number | null)[]>(() => questions.map(() => null));
  const [asking, setAsking] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const heading = useRef<HTMLHeadingElement>(null);

  // Khôi phục câu đã chọn khi tải lại trang giữa chừng.
  useEffect(() => {
    try {
      const saved = choicesInput.safeParse(JSON.parse(localStorage.getItem(storageKey) ?? ""));
      if (saved.success && saved.data.length === questions.length) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage chỉ có ở trình duyệt
        setChoices(saved.data);
      }
    } catch {
      // Chưa có gì được lưu, hoặc trình duyệt chặn localStorage.
    }
  }, [storageKey, questions.length]);

  const question = questions[index];
  const missing = choices.flatMap((c, i) => (c === null ? [i] : []));
  const last = index === questions.length - 1;

  function goTo(next: number) {
    setIndex(next);
    setAsking(false);
    heading.current?.focus();
  }

  function choose(value: number) {
    const next = choices.with(index, value);
    setChoices(next);
    setAsking(false);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Không lưu được thì vẫn làm bài bình thường.
    }
  }

  function submit() {
    if (missing.length && !asking) return setAsking(true);
    setError("");
    startTransition(async () => {
      try {
        const result = await submitAttempt(id, choices);
        if (result?.error) setError(result.error);
      } catch (e) {
        // redirect() của Next.js cũng đi qua đây và phải được ném tiếp.
        if (e && typeof e === "object" && "digest" in e && String(e.digest).startsWith("NEXT_")) throw e;
        setError("Chưa nộp được. Câu trả lời vẫn được giữ, hãy kiểm tra mạng rồi nộp lại.");
      }
    });
  }

  // Bài đọc dài: chia đôi màn hình, bài bên trái, câu hỏi bên phải.
  const split = Boolean(question.passage);
  return (
    <div className={split ? "" : "mx-auto grid max-w-5xl gap-6 lg:grid-cols-[1fr_17rem] lg:items-start lg:gap-8"}>
      <aside className={`rounded-2xl border border-line bg-paper p-4 sm:p-5 ${split ? "mb-6" : "lg:sticky lg:top-6 lg:order-2"}`}>
      <div className={split ? "flex items-baseline justify-between gap-4" : "flex items-baseline justify-between gap-4 lg:flex-col lg:items-start lg:gap-1"}>
        <p className="font-medium">{title}</p>
        <Clock startedAt={startedAt} />
      </div>
      <nav aria-label="Danh sách câu" className="mt-4 flex flex-wrap gap-1.5">
        {questions.map((q, i) => (
          <button key={q.id} type="button" onClick={() => goTo(i)} aria-current={i === index ? "step" : undefined}
            aria-label={`Câu ${i + 1}, ${choices[i] === null ? "chưa trả lời" : "đã trả lời"}`}
            className={`size-11 rounded-lg border text-sm font-semibold ${
              choices[i] === null ? "border-line bg-paper" : "border-ink bg-ink text-paper"
            } aria-[current=step]:ring-3 aria-[current=step]:ring-mark`}>
            {i + 1}
          </button>
        ))}
      </nav>
      </aside>
      <div className={split ? "grid gap-6 lg:grid-cols-2 lg:items-start" : ""}>
        {question.passage && (
          <section aria-label="Bài đọc" className="rounded-2xl border border-line bg-paper p-5 sm:p-7 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto"><Passage text={question.passage} /></section>
        )}
        <div className="rounded-2xl border border-line bg-paper p-5 sm:p-7">
          {question.groupId && question.audioUrl && <div className="mb-6"><AudioPlayer key={question.audioUrl} src={question.audioUrl} /></div>}
          {question.graphic && <div className="mb-6"><Graphic text={question.graphic} /></div>}
      <h1 ref={heading} tabIndex={-1} className="text-xl font-bold outline-none">
        Câu {index + 1} / {questions.length}
      </h1>
      <div className={`mt-4 ${question.groupId ? "" : "min-h-28"}`}>
        {question.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào
          <img src={question.imageUrl} alt={`Ảnh của câu ${index + 1}`} className="mb-4 max-h-96 w-full rounded-lg object-contain" />
        )}
        {!question.groupId && question.audioUrl && <AudioPlayer key={question.id} src={question.audioUrl} />}
        {question.prompt && (
          <PromptText text={question.prompt} />
        )}
      </div>
      <fieldset key={question.id} className="mt-5 space-y-2.5">
        <legend className="sr-only">Chọn đáp án cho câu {index + 1}</legend>
        {Array.from({ length: optionCount }, (_, i) => (
          <label key={i} className="flex min-h-13 cursor-pointer items-center gap-3 rounded-lg border border-field bg-paper px-4 py-2.5 text-lg has-checked:border-brand has-checked:bg-select has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand">
            <input type="radio" name="dap-an" className="size-5 shrink-0 accent-brand outline-none"
              checked={choices[index] === i} onChange={() => choose(i)} />
            <span className="font-semibold">{"ABCD"[i]}</span>
            {question.options[i] && <span lang="en" className="wrap-anywhere">{question.options[i]}</span>}
          </label>
        ))}
      </fieldset>

      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button type="button" className="btn-quiet" disabled={index === 0} onClick={() => goTo(index - 1)}>Câu trước</button>
        {!last && <button type="button" className="btn" onClick={() => goTo(index + 1)}>Câu tiếp</button>}
        <button type="button" className="btn-cta ml-auto" disabled={pending} onClick={submit}>
          {pending ? "Đang nộp…" : asking ? "Vẫn nộp bài" : "Nộp bài"}
        </button>
      </div>
      <div role="status" className="mt-4">
        {asking && missing.length > 0 && (
          <p>
            Bạn còn {missing.length} câu chưa trả lời.{" "}
            <button type="button" className="min-h-11 font-medium text-brand underline underline-offset-4" onClick={() => goTo(missing[0])}>
              Đến câu {missing[0] + 1}
            </button>
          </p>
        )}
        {error && <p className="text-danger">{error}</p>}
      </div>
        </div>
      </div>
    </div>
  );
}
