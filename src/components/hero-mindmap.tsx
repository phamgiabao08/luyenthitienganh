import { Icon } from "@/components/icon";
import { SKILL, SkillIcon } from "@/components/skill";

/** Vị trí tính theo phần trăm khung: tâm ở giữa, ba nhánh mỗi bên, nhánh giữa đẩy ra ngoài cho cân. */
const BRANCHES = [
  { title: "Nghe", note: "Part 1 đến 4", x: 22, y: 14, color: SKILL.Listening.text, icon: <SkillIcon skill="Listening" /> },
  { title: "Đọc", note: "Part 5 đến 7", x: 17, y: 50, color: SKILL.Reading.text, icon: <SkillIcon skill="Reading" /> },
  { title: "Từ vựng", note: "Theo chủ đề", x: 22, y: 86, color: "text-brand", icon: <Icon name="cards" className="size-5" /> },
  { title: "Nói", note: "Đọc to, tả tranh", x: 78, y: 14, color: SKILL.Speaking.text, icon: <SkillIcon skill="Speaking" /> },
  { title: "Viết", note: "Email, bài luận", x: 83, y: 50, color: SKILL.Writing.text, icon: <SkillIcon skill="Writing" /> },
  { title: "Ngữ pháp", note: "Bài học, bài tập", x: 78, y: 86, color: "text-brand", icon: <Icon name="book" className="size-5" /> },
];

/** Sơ đồ tư duy ở khung chào: TOEIC ở giữa, tỏa ra những phần có trên website. Trình đọc màn hình bỏ qua vì tiêu đề bên cạnh đã nói đủ. */
export function HeroMindmap({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none select-none ${className}`}>
      <div className="relative h-full w-full">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" fill="none" className="absolute inset-0 h-full w-full text-white/60">
          {BRANCHES.map(({ title, x, y }) => (
            <path key={title} d={`M50 50C${x < 50 ? 36 : 64} 50 ${x < 50 ? 42 : 58} ${y} ${x} ${y}`} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          ))}
        </svg>
        <span className="absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-full bg-accent font-bold text-navy shadow-lg ring-6 shadow-navy/25 ring-white/25 sm:size-24 sm:text-xl">TOEIC</span>
        {BRANCHES.map(({ title, note, x, y, color, icon }) => (
          <span key={title} style={{ left: `${x}%`, top: `${y}%` }} className="absolute w-max max-w-[36%] -translate-1/2 rounded-xl border border-line bg-paper px-2.5 py-2 text-ink shadow-lg shadow-navy/20 sm:rounded-2xl sm:px-4 sm:py-3">
            <span className={`flex items-center gap-1.5 text-sm font-bold whitespace-nowrap sm:text-base ${color}`}>{icon}{title}</span>
            <span className="mt-0.5 hidden text-xs text-muted sm:block">{note}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
