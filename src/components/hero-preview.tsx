import { Icon } from "@/components/icon";

const CHOICES = ["reach", "meet", "catch"];
const ANSWER = 1;
/** Chiều cao các vạch sóng âm, tính theo phần trăm. */
const WAVE = [30, 55, 80, 45, 95, 60, 35, 70, 100, 50, 75, 40, 85, 55, 30, 65, 90, 45, 60, 35];
const PLAYED = 9;

const card = "rounded-2xl border border-line bg-paper text-ink shadow-xl shadow-navy/25";

/** Hình minh họa ở khung chào: ba thẻ thu nhỏ của chính website. Chỉ để trang trí nên trình đọc màn hình bỏ qua. */
export function HeroPreview({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none flex-col justify-center select-none ${className}`}>
      <div className={`${card} z-10 -mb-4 flex w-64 items-center gap-3 self-end p-4`}>
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-writing-wash text-writing"><Icon name="cards" /></span>
        <span>
          <span className="block font-bold">meet a deadline</span>
          <span className="block text-sm text-muted">kịp thời hạn</span>
        </span>
      </div>
      <div className={`${card} mr-10 p-5`}>
        <p className="text-sm font-semibold text-reading">Đọc, Part 5</p>
        <p className="mt-2 font-medium">We worked late to <span className="inline-block w-14 border-b-2 border-ink" /> a deadline.</p>
        <ul className="mt-3 space-y-2">
          {CHOICES.map((choice, i) => (
            <li key={choice} className={`flex items-center gap-3 rounded-lg border px-3 py-1.5 text-sm font-medium ${i === ANSWER ? "border-success bg-success-wash" : "border-line"}`}>
              <span className="text-muted">{"ABC"[i]}</span>{choice}
              {i === ANSWER && <Icon name="check" className="ml-auto size-5 text-success" />}
            </li>
          ))}
        </ul>
      </div>
      <div className={`${card} z-10 -mt-4 flex w-72 items-center gap-3 self-end p-4`}>
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-listening-wash text-listening"><Icon name="headphones" /></span>
        <span className="flex h-9 flex-1 items-center justify-between">
          {WAVE.map((height, i) => <span key={i} className={`w-1 rounded-full ${i < PLAYED ? "bg-listening" : "bg-line"}`} style={{ height: `${height}%` }} />)}
        </span>
      </div>
    </div>
  );
}
