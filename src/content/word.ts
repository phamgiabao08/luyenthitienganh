import type { WordQuestion } from "./vocabulary-questions";

// Kiểu dữ liệu và đường dẫn audio của từ. Tách khỏi danh sách từ để trình duyệt không phải tải cả bộ từ.

export type Word = {
  id: string; word: string; pos: string; ipa: string; meaning: string;
  /** Định nghĩa ngắn bằng tiếng Anh. Trống ở bộ thông dụng và collocation. */
  definition: string;
  /** Hai câu ví dụ trở lên; bộ thông dụng và collocation chỉ có một. */
  examples: { en: string; vi: string }[];
  /** Cụm từ hay đi cùng. */
  collocations: string[];
  /** Họ từ, phục vụ câu hỏi từ loại ở Part 5. Bộ mở rộng chưa có. */
  family: string[];
  confusedWith: string[];
  /** Collocation: phần hay sai trong cụm, bài điền từ chỉ che phần này. */
  key?: string;
  /** Câu kiểu Part 5; đáp án đúng đứng đầu. Có ở chủ đề TOEIC trọng tâm và collocation. */
  question?: WordQuestion;
};
/** basic: cho người mới; toeic: trọng tâm, có đủ tám dạng bài; collocation: cụm từ hay đi cùng; common: từ thông dụng; extended: mở rộng. Hai bộ cuối chưa có câu kiểu Part 5. */
export type Level = "basic" | "toeic" | "collocation" | "common" | "extended";
export type TopicInfo = { slug: string; title: string; summary: string; level: Level };
export type Topic = TopicInfo & { words: Word[] };

export type Accent = "us" | "uk";

/** Đường dẫn file phát âm trong public/audio. */
export function audioPath(word: Pick<Word, "id">, accent: Accent = "us") {
  const name = word.id.replace("/", "-").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return `/audio/${accent === "uk" ? "words-uk" : "words"}/${name}.mp3`;
}

/** Audio đọc câu ví dụ đầu tiên của từ. */
export function sentencePath(word: Word) {
  return audioPath(word).replace("/words/", "/sentences/");
}
