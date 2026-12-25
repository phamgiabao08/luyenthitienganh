"use client";

import { useEffect, useState, useTransition } from "react";
import { formatDuration } from "@/lib/attempt-input";
import type { WritingPart } from "@/lib/taxonomy";
import { checkSentence, countWords, ESSAY_TARGET, responseText, WRITING_TASKS } from "@/lib/writing-rubric";
import { submitWriting } from "../actions";

function Countdown({ seconds }: { seconds: number }) {
  const [left, setLeft] = useState(seconds * 1000);
  useEffect(() => {
    const end = Date.now() + seconds * 1000;
    const timer = setInterval(() => setLeft(end - Date.now()), 1000);
    return () => clearInterval(timer);
  }, [seconds]);
  return left > 0
    ? <span className="tabular-nums">Còn {formatDuration(left)}</span>
    : <span className="font-medium">Đã quá thời gian gợi ý, bạn vẫn có thể viết tiếp</span>;
}

/** Kiểm tra ngay trên trình duyệt, không cần AI. */
function SentenceCheck({ text, prompt }: { text: string; prompt: string }) {
  const c = checkSentence(text, prompt);
  const rows = [...c.used.map((u) => ({ ok: u.ok, label: `Đã dùng “${u.phrase}”` })), { ok: c.oneSentence, label: "Đúng một câu, có dấu kết câu" }, { ok: c.capital, label: "Viết hoa đầu câu" }];
  return (
    <ul aria-label="Kiểm tra nhanh" className="mt-3 flex flex-wrap gap-2 text-sm">
      {rows.map((r) => <li key={r.label} className={`rounded-md px-2.5 py-1.5 font-medium ${r.ok ? "bg-success-wash text-success" : "bg-wash text-muted"}`}>{r.ok ? "✓ " : ""}{r.label}<span className="sr-only">{r.ok ? ": đạt" : ": chưa"}</span></li>)}
    </ul>
  );
}

export function Editor({ questionId, part, prompt, ready, remaining, dailyLimit }: { questionId: string; part: WritingPart; prompt: string; ready: boolean; remaining: number; dailyLimit: number }) {
  const task = WRITING_TASKS[part];
  const storageKey = `bai-viet:${questionId}`;
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage chỉ có ở trình duyệt
      if (saved) setText(saved);
    } catch {
      // Trình duyệt chặn localStorage: không có bản nháp để khôi phục.
    }
  }, [storageKey]);

  function write(value: string) {
    setText(value);
    setError("");
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // Không lưu nháp được thì vẫn viết bình thường.
    }
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = responseText(part).safeParse(text);
    if (!parsed.success) return setError(parsed.error.issues[0].message);
    setError("");
    startTransition(async () => {
      try {
        const result = await submitWriting(questionId, text);
        if (result?.error) setError(result.error);
      } catch (e) {
        // redirect() của Next.js cũng đi qua đây: đã nộp xong, xóa bản nháp rồi ném tiếp.
        if (e && typeof e === "object" && "digest" in e && String(e.digest).startsWith("NEXT_")) {
          try { localStorage.removeItem(storageKey); } catch { /* không có gì để xóa */ }
          throw e;
        }
        setError("Chưa nộp được. Bài viết vẫn được giữ, hãy kiểm tra mạng rồi nộp lại.");
      }
    });
  }

  return (
    <form onSubmit={submit}>
      <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-x-4 text-sm">
        <label htmlFor="bai-viet" className="font-semibold">Bài viết của bạn</label>
        <Countdown seconds={task.seconds} />
      </div>
      <textarea id="bai-viet" lang="en" className="field leading-relaxed" value={text} rows={task.rows}
        onChange={(e) => write(e.target.value)} maxLength={task.maxChars} disabled={pending}
        spellCheck={false} autoCorrect="off" autoCapitalize="off" aria-describedby="ghi-chu loi-nop" />
      <p className="mt-1.5 text-sm text-muted tabular-nums">{countWords(text)} từ{part === "writing_essay" && `, nên đạt từ ${ESSAY_TARGET} từ`}</p>
      {part === "writing_sentence" && <SentenceCheck text={text} prompt={prompt} />}
      <p id="loi-nop" role="alert" className="mt-2 text-danger">{error}</p>
      {ready && (
        <button className="btn-cta mt-3 w-full sm:w-auto" disabled={pending || remaining === 0}>
          {pending ? "Đang nộp…" : "Nộp bài để AI chấm"}
        </button>
      )}
      <p id="ghi-chu" className="mt-3 text-sm text-muted">
        {!ready ? "Phần chấm bằng AI chưa được bật. Bạn vẫn viết được và tự chấm bằng bài mẫu; bản nháp được giữ trên thiết bị này."
          : <>{remaining === 0 ? "Bạn đã hết lượt chấm hôm nay. Lượt mới có vào ngày mai." : `Hôm nay bạn còn ${remaining} / ${dailyLimit} lượt chấm.`}{" "}
            Bài viết được gửi tới dịch vụ AI để chấm, nên đừng ghi thông tin cá nhân thật.</>}
      </p>
    </form>
  );
}
