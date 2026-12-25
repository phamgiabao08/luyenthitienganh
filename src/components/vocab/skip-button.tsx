"use client";

import { useTransition } from "react";
import { toggleSkipped } from "@/app/tu-vung/actions";

export function SkipButton({ wordId, skipped }: { wordId: string; skipped: boolean }) {
  const [pending, startTransition] = useTransition();
  return (
    <button type="button" className="btn-quiet text-sm" disabled={pending} onClick={() => startTransition(() => toggleSkipped(wordId, !skipped))}>
      {skipped ? "Đưa vào học lại" : "Đã biết, bỏ qua"}
    </button>
  );
}
