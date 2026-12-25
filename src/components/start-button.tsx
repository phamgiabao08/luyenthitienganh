"use client";

import { useFormStatus } from "react-dom";

export function StartButton({ children, quiet, cta }: { children: React.ReactNode; quiet?: boolean; cta?: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button className={cta ? "btn-cta" : quiet ? "btn-quiet" : "btn"} disabled={pending}>{pending ? "Đang mở bài…" : children}</button>
  );
}
