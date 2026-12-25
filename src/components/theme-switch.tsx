"use client";

import { useSyncExternalStore } from "react";

const KEY = "giao-dien";
const OPTIONS = [{ id: "auto", label: "Theo máy" }, { id: "light", label: "Sáng" }, { id: "dark", label: "Tối" }] as const;
type Theme = (typeof OPTIONS)[number]["id"];
const listeners = new Set<() => void>();

const read = (): Theme => {
  const theme = document.documentElement.dataset.theme;
  return theme === "light" || theme === "dark" ? theme : "auto";
};

function choose(theme: Theme) {
  if (theme === "auto") delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Không lưu được thì lựa chọn chỉ có hiệu lực đến khi tải lại trang.
  }
  listeners.forEach((notify) => notify());
}

export function ThemeSwitch() {
  const theme = useSyncExternalStore((notify) => {
    listeners.add(notify);
    return () => listeners.delete(notify);
  }, read, () => "auto" as Theme);
  return (
    <div role="group" aria-label="Màu nền" className="flex flex-wrap items-center gap-1.5">
      <span className="mr-1 text-sm text-muted">Màu nền</span>
      {OPTIONS.map((o) => (
        <button key={o.id} type="button" className="chip" aria-pressed={theme === o.id} onClick={() => choose(o.id)}>{o.label}</button>
      ))}
    </div>
  );
}
