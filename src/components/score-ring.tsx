/** Vòng tròn tỷ lệ đúng. Con số bên trong là chữ thật nên không cần mô tả thêm. */
export function ScoreRing({ percent, className }: { percent: number; className: string }) {
  const length = 2 * Math.PI * 42;
  return (
    <div className={`relative size-28 shrink-0 ${className}`}>
      <svg aria-hidden viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" strokeWidth="10" className="stroke-line" />
        {percent > 0 && <circle cx="50" cy="50" r="42" fill="none" strokeWidth="10" strokeLinecap="round" stroke="currentColor" strokeDasharray={`${(length * percent) / 100} ${length}`} />}
      </svg>
      <p className="absolute inset-0 grid place-items-center text-2xl font-bold tabular-nums">{percent}%</p>
    </div>
  );
}
