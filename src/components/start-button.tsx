"use client";

import { useFormStatus } from "react-dom";

export function StartButton({ children, quiet }: { children: React.ReactNode; quiet?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className={quiet ? "btn-quiet" : "btn"} disabled={pending}>{pending ? "Đang mở bài…" : children}</button>
  );
}
