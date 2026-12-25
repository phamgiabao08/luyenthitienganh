"use client";

import { useState } from "react";
import type { Word } from "@/content/vocabulary";
import { play } from "./sound";

export function SpeakButton({ word, rate, children = "Nghe" }: { word: Word; rate?: number; children?: React.ReactNode }) {
  const [failed, setFailed] = useState(false);
  return (
    <button type="button" className="btn-quiet shrink-0 text-sm" onClick={async () => setFailed(!(await play(word, rate)))}>
      {failed ? "Không phát được, thử lại" : children}
    </button>
  );
}
