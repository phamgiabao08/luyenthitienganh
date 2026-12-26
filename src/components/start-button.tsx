"use client";

import { useFormStatus } from "react-dom";

export function StartButton({ children, quiet, cta }: { children: React.ReactNode; quiet?: boolean; cta?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className={cta ? "btn-cta" : quiet ? "btn-quiet" : "btn"} disabled={pending}>{pending ? "Đang mở bài…" : children}</button>
  );
}

/** Nút chọn phần thi của một đề: nhiều nút chung một biểu mẫu, nút được bấm gửi kèm loại bài. */
export function ExamSetButton({ kind, main, children }: { kind: string; main: boolean; children: React.ReactNode }) {
  const { pending, data } = useFormStatus();
  return (
    <button name="kind" value={kind} className={main ? "btn" : "btn-quiet"} disabled={pending}>
      {pending && data?.get("kind") === kind ? "Đang mở…" : children}
    </button>
  );
}
