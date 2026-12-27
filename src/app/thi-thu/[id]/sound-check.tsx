"use client";

import { useState } from "react";

/** Thử loa trước khi thi, như bước kiểm tra âm lượng của bài thi trên máy. */
export function SoundCheck({ onTest, onVolume }: { onTest: () => void; /** Trả về âm lượng thật sau khi đổi. */ onVolume: (value: number) => number }) {
  const [volume, setVolume] = useState(1);
  /** iPhone không cho trang web đổi âm lượng, nên chỉ nhắc dùng nút của máy. */
  const [adjustable, setAdjustable] = useState(true);

  function change(value: number) {
    setVolume(value);
    setAdjustable(Math.abs(onVolume(value) - value) < 0.01);
  }

  return (
    <section className="mt-6 rounded-2xl bg-wash p-5">
      <h2 className="font-bold">Kiểm tra âm lượng</h2>
      <p className="mt-1 text-muted">Đeo tai nghe và nghe thử. Khi thi, mỗi bài chỉ phát một lần.</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="button" className="btn-quiet" onClick={onTest}>Nghe thử</button>
        {adjustable ? (
          <label className="flex min-h-11 items-center gap-3">Âm lượng
            <input type="range" min={0} max={1} step={0.05} value={volume} onChange={(e) => change(Number(e.target.value))} className="w-40 accent-brand" />
          </label>
        ) : <p>Dùng nút âm lượng trên máy của bạn.</p>}
      </div>
    </section>
  );
}
