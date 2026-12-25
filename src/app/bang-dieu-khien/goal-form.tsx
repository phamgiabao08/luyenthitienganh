"use client";

import { startTransition, useActionState } from "react";
import { saveGoal } from "./actions";

export function GoalForm({ targetScore, examDate }: { targetScore: number | null; examDate: string | null }) {
  const [state, action, pending] = useActionState(saveGoal, null);
  return (
    <form className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"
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
      <button className="btn sm:col-span-2 lg:col-span-1" disabled={pending}>{pending ? "Đang lưu…" : "Lưu mục tiêu"}</button>
      <p role="status" className={`sm:col-span-2 lg:col-span-1 ${state?.ok === false ? "text-danger" : "text-muted"}`}>
        {state?.message}
      </p>
    </form>
  );
}
