"use client";

import { useEffect, useState, useTransition } from "react";
import { formatDuration } from "@/lib/attempt-input";
import { countWords, MAX_CHARS, responseText, WRITING_MINUTES } from "@/lib/writing-rubric";
import { submitWriting } from "../actions";

function Countdown() {
  const [left, setLeft] = useState(WRITING_MINUTES * 60_000);
  useEffect(() => {
    const end = Date.now() + WRITING_MINUTES * 60_000;
    const timer = setInterval(() => setLeft(end - Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return left > 0
    ? <span className="tabular-nums">Còn {formatDuration(left)}</span>
    : <span className="font-medium">Đã quá {WRITING_MINUTES} phút, bạn vẫn có thể viết tiếp</span>;
}

export function Editor({ questionId, remaining, dailyLimit }: { questionId: string; remaining: number; dailyLimit: number }) {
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
    const parsed = responseText.safeParse(text);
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
        <Countdown />
      </div>
      <textarea id="bai-viet" lang="en" className="field min-h-72 leading-relaxed" value={text} rows={14}
        onChange={(e) => write(e.target.value)} maxLength={MAX_CHARS} disabled={pending}
        spellCheck={false} autoCorrect="off" autoCapitalize="off" aria-describedby="ghi-chu loi-nop" />
      <p className="mt-1.5 text-sm text-muted tabular-nums">{countWords(text)} từ</p>
      <p id="loi-nop" role="alert" className="mt-2 text-danger">{error}</p>
      <button className="btn-cta mt-3 w-full sm:w-auto" disabled={pending || remaining === 0}>
        {pending ? "Đang nộp…" : "Nộp bài để AI chấm"}
      </button>
      <p id="ghi-chu" className="mt-3 text-sm text-muted">
        {remaining === 0 ? "Bạn đã hết lượt chấm hôm nay. Lượt mới có vào ngày mai." : `Hôm nay bạn còn ${remaining} / ${dailyLimit} lượt chấm.`}{" "}
        Bài viết được gửi tới dịch vụ AI để chấm, nên đừng ghi thông tin cá nhân thật.
      </p>
    </form>
  );
}
