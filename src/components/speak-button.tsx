"use client";

import { useState } from "react";

export function SpeakButton({ src, word }: { src: string; word: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <button type="button" aria-label={`Nghe phát âm từ ${word}`}
      className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-line bg-white px-3 text-sm font-medium hover:bg-wash"
      onClick={() => {
        setFailed(false);
        new Audio(src).play().catch(() => setFailed(true));
      }}>
      {failed ? "Thử lại" : "Nghe"}
    </button>
  );
}
