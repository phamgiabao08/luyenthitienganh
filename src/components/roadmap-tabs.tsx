"use client";

import { Children, useRef, useState } from "react";

/** Thẻ chuyển đổi, dùng được bằng phím mũi tên. */
export function RoadmapTabs({ tabs, children }: { tabs: { label: string; range: string }[]; children: React.ReactNode }) {
  const [open, setOpen] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  function onKeyDown(e: React.KeyboardEvent) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (open + step + tabs.length) % tabs.length;
    setOpen(next);
    buttons.current[next]?.focus();
  }
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-paper">
      <div role="tablist" aria-label="Chặng điểm" className="grid grid-cols-3 border-b border-line bg-wash" onKeyDown={onKeyDown}>
        {tabs.map((t, i) => (
          <button key={t.label} ref={(el) => { buttons.current[i] = el; }} type="button" role="tab" id={`chang-${i}`} aria-controls={`noi-dung-chang-${i}`} aria-selected={open === i} tabIndex={open === i ? 0 : -1} onClick={() => setOpen(i)}
            className="min-h-16 border-b-4 border-transparent px-2 py-3 text-left hover:bg-select aria-selected:border-brand aria-selected:bg-paper sm:px-5">
            <span className="block text-sm font-bold sm:text-base">{t.label}</span><span className="text-sm text-muted tabular-nums">{t.range} điểm</span>
          </button>
        ))}
      </div>
      {Children.map(children, (panel, i) => <div role="tabpanel" id={`noi-dung-chang-${i}`} aria-labelledby={`chang-${i}`} hidden={open !== i} className="p-5 sm:p-7">{panel}</div>)}
    </div>
  );
}
