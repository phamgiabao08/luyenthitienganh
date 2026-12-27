import type { TopicInfo } from "@/content/word";
import type { PartId } from "./taxonomy";

/** Bộ thông dụng trải từ dễ đến khó nên chia theo chủ đề; các bộ khác vào trọn một chặng. */
const EVERYDAY = ["con-nguoi", "cam-xuc", "co-the", "do-vat", "an-uong", "quan-ao", "so-luong", "vi-tri", "thien-nhien", "hanh-dong"];
const ADVANCED = ["luat-chinh-quyen", "tinh-chat", "xa-hoi", "khai-niem"];

/** Chặng của một chủ đề từ vựng: 0 là nền tảng, 1 là bứt phá, 2 là luyện đề. */
export function topicStage({ slug, level }: Pick<TopicInfo, "slug" | "level">): 0 | 1 | 2 {
  if (level === "basic") return 0;
  if (level === "extended") return 2;
  if (level !== "common") return 1;
  const name = slug.replace("thong-dung-", "");
  return EVERYDAY.includes(name) ? 0 : ADVANCED.includes(name) ? 2 : 1;
}

export type Stage = {
  label: string; range: string; goal: string;
  /** Số thứ tự bài ngữ pháp, tính từ 1. */
  lessons: [from: number, to: number];
  parts: PartId[]; next: { href: string; text: string };
};

/** Mốc điểm là gợi ý để chọn nơi bắt đầu, không phải cam kết học xong sẽ đạt. */
export const STAGES: Stage[] = [
  {
    label: "Chặng 1: Nền tảng", range: "0–350", goal: "Hiểu câu đơn giản, nghe được từ quen, làm được những phần ngắn nhất của đề.", lessons: [1, 12],
    parts: ["listening_1", "listening_2", "reading_5", "speaking_read", "speaking_picture", "writing_sentence"], next: { href: "/on-tu", text: "Học 10 từ đầu tiên" },
  },
  {
    label: "Chặng 2: Bứt phá", range: "350–600", goal: "Đủ từ vựng cho các chủ đề hay gặp, theo kịp hội thoại và đoạn văn ngắn.", lessons: [13, 25],
    parts: ["listening_3", "listening_4", "reading_6", "speaking_questions", "speaking_information", "writing_email"], next: { href: "/luyen-tap", text: "Luyện từng phần" },
  },
  {
    label: "Chặng 3: Luyện đề", range: "600–850+", goal: "Làm trọn đề đúng giờ, đọc nhanh bài dài và sửa hết những lỗi còn lặp lại.", lessons: [26, 32],
    parts: ["reading_7", "speaking_opinion", "writing_essay"], next: { href: "/thi-thu", text: "Thi thử trọn bộ" },
  },
];
