"use client";

import { startTransition, useActionState } from "react";
import { saveGoal } from "./actions";

export function GoalForm({ targetScore, examDate }: { targetScore: number | null; examDate: string | null }) {
  const [state, action, pending] = useActionState(saveGoal, null);
  return (
    <form className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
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
      <button className="btn" disabled={pending}>{pending ? "Đang lưu…" : "Lưu mục tiêu"}</button>
      <p role="status" className={`sm:col-span-3 ${state?.ok === false ? "text-danger" : "text-muted"}`}>
        {state?.message}
      </p>
    </form>
  );
}
