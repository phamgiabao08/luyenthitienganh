"use client";

import type { Accent } from "@/content/vocabulary";
import { setAccent, useAccent } from "./sound";

const ACCENTS: { id: Accent; label: string }[] = [{ id: "us", label: "Giọng Mỹ" }, { id: "uk", label: "Giọng Anh" }];

export function AccentSwitch() {
  const accent = useAccent();
  return (
    <div role="group" aria-label="Giọng đọc" className="flex gap-1.5">
      {ACCENTS.map((a) => (
        <button key={a.id} type="button" aria-pressed={accent === a.id} onClick={() => setAccent(a.id)} className="chip">{a.label}</button>
      ))}
    </div>
  );
}
