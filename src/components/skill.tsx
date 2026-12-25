import type { PARTS } from "@/lib/taxonomy";

export type SkillName = (typeof PARTS)[keyof typeof PARTS]["skill"];

/** Tên tiếng Việt, màu và ảnh của từng kỹ năng, dùng chung cho mọi trang. */
export const SKILL: Record<SkillName, { vi: string; text: string; wash: string; photo: string; about: string }> = {
  Listening: { vi: "Nghe", text: "text-listening", wash: "bg-listening-wash", photo: "/images/giao-dien/nghe.webp", about: "Tả tranh, hỏi đáp, hội thoại và bài nói ngắn." },
  Reading: { vi: "Đọc", text: "text-reading", wash: "bg-reading-wash", photo: "/images/giao-dien/doc.webp", about: "Hoàn thành câu, đoạn văn và đọc hiểu." },
  Speaking: { vi: "Nói", text: "text-speaking", wash: "bg-speaking-wash", photo: "/images/giao-dien/noi.webp", about: "Đọc to, mô tả tranh, trả lời câu hỏi và nêu ý kiến." },
  Writing: { vi: "Viết", text: "text-writing", wash: "bg-writing-wash", photo: "/images/giao-dien/viet.webp", about: "Viết câu theo tranh, trả lời email và viết bài luận." },
};
export const SKILL_NAMES = Object.keys(SKILL) as SkillName[];

/** Hình vẽ đơn giản, tự vẽ, nét cùng độ dày. */
const PATHS: Record<string, string> = {
  Listening: "M4 14v-2a8 8 0 0 1 16 0v2M4 14a2 2 0 0 1 2-2h1v7H6a2 2 0 0 1-2-2zM20 14a2 2 0 0 0-2-2h-1v7h1a2 2 0 0 0 2-2z",
  Reading: "M12 6.5C10 5 7 4.5 3.5 5v13.5C7 18 10 18.5 12 20c2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5V20",
  Speaking: "M12 3.5a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0v-5a3 3 0 0 1 3-3zM5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3M9 21h6",
  Writing: "M4 20l1-4.5L16.5 4l3.5 3.5L8.5 19zM14 6.5l3.5 3.5M12 20.5h8",
};

export function SkillIcon({ skill, className = "size-6" }: { skill: SkillName; className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d={PATHS[skill]} />
    </svg>
  );
}
