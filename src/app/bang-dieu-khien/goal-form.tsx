"use client";

import { startTransition, useActionState } from "react";
import { MINUTE_CHOICES } from "@/lib/plan";
import { saveGoal } from "./actions";

export function GoalForm({ targetScore, examDate, minutes, wide = false }: { targetScore: number | null; examDate: string | null; minutes: number; wide?: boolean }) {
  const [state, action, pending] = useActionState(saveGoal, null);
  return (
    <form className={`grid gap-4 sm:grid-cols-2 ${wide ? "lg:grid-cols-4 lg:items-end" : "lg:grid-cols-1"}`}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}>
      <div>
        <label className="label" htmlFor="targetScore">Điểm Listening và Reading mục tiêu</label>
        <input className="field" id="targetScore" name="targetScore" type="number" inputMode="numeric"
          min={10} max={990} step={5} placeholder="Ví dụ: 750" defaultValue={targetScore ?? ""} />
      </div>
      <div>
        <label className="label" htmlFor="examDate">Ngày thi</label>
        <input className="field" id="examDate" name="examDate" type="date" defaultValue={examDate ?? ""} />
      </div>
      <div>
        <label className="label" htmlFor="minutesPerDay">Thời gian học mỗi ngày</label>
        <select className="field" id="minutesPerDay" name="minutesPerDay" defaultValue={minutes}>
          {[...new Set([...MINUTE_CHOICES, minutes])].sort((a, b) => a - b).map((m) => <option key={m} value={m}>{m} phút</option>)}
        </select>
      </div>
      <button className="btn sm:self-end" disabled={pending}>{pending ? "Đang lưu…" : "Lưu mục tiêu"}</button>
      <p role="status" className={`${wide ? "sm:col-span-2 lg:col-span-4" : "sm:col-span-2 lg:col-span-1"} ${state?.ok === false ? "text-danger" : "text-muted"}`}>
        {state?.message}
      </p>
    </form>
  );
}
