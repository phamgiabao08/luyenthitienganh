import { z } from "zod";

// File này dùng cả ở trình duyệt. Lời nhắc cho AI nằm ở writing-prompt.ts.

export const MAX_SCORE = 4;

export const ERROR_TYPES = ["grammar", "vocabulary", "spelling", "punctuation", "tone"] as const;
export const ERROR_LABEL: Record<(typeof ERROR_TYPES)[number], string> = {
  grammar: "Ngữ pháp",
  vocabulary: "Từ vựng",
  spelling: "Chính tả",
  punctuation: "Dấu câu",
  tone: "Văn phong",
};

export const CRITERIA_LABEL = {
  task: "Đủ yêu cầu của đề",
  organization: "Tổ chức ý",
  grammar: "Ngữ pháp",
  vocabulary: "Từ vựng",
} as const;

// ---------- Bài viết ----------

export const WRITING_MINUTES = 10;
export const MIN_WORDS = 10;
export const MAX_CHARS = 4000;

export function countWords(text: string) {
  return text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}

/** Chuẩn hóa xuống dòng để vị trí lỗi khớp giữa trình duyệt, database và AI. */
export const responseText = z.string()
  .transform((v) => v.replace(/\r\n?/g, "\n").replaceAll("\0", "").trim())
  .refine((v) => countWords(v) >= MIN_WORDS, `Bài viết cần ít nhất ${MIN_WORDS} từ.`)
  .refine((v) => v.length <= MAX_CHARS, `Bài viết dài quá ${MAX_CHARS} ký tự. Hãy rút gọn lại.`);

export type Segment = { text: string; error?: number };

/** Chia bài viết thành các đoạn, đoạn nào có lỗi thì kèm số thứ tự lỗi. Lỗi không tìm thấy trong bài thì bỏ qua. */
export function markErrors(text: string, errors: { original: string }[]): Segment[] {
  const spans: { start: number; end: number; error: number }[] = [];
  errors.forEach(({ original }, error) => {
    if (!original.trim()) return;
    for (let from = 0; ;) {
      const start = text.indexOf(original, from);
      if (start < 0) return;
      const end = start + original.length;
      const insideWord = (a: string | undefined, b: string | undefined) =>
        a !== undefined && b !== undefined && /[\p{L}\p{N}]/u.test(a) && /[\p{L}\p{N}]/u.test(b);
      const wholeWords = !insideWord(text[start - 1], text[start]) && !insideWord(text[end - 1], text[end]);
      if (wholeWords && spans.every((s) => end <= s.start || start >= s.end)) {
        spans.push({ start, end, error });
        return;
      }
      from = start + 1;
    }
  });
  const out: Segment[] = [];
  let at = 0;
  for (const { start, end, error } of spans.sort((a, b) => a.start - b.start)) {
    if (start > at) out.push({ text: text.slice(at, start) });
    out.push({ text: text.slice(start, end), error });
    at = end;
  }
  if (at < text.length) out.push({ text: text.slice(at) });
  return out;
}
