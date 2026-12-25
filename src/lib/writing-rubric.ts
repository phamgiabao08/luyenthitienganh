import { z } from "zod";
import type { WritingPart } from "./taxonomy";

// File này dùng cả ở trình duyệt. Lời nhắc cho AI nằm ở writing-prompt.ts.

export const ERROR_TYPES = ["grammar", "vocabulary", "spelling", "punctuation", "tone"] as const;
export const ERROR_LABEL: Record<(typeof ERROR_TYPES)[number], string> = {
  grammar: "Ngữ pháp",
  vocabulary: "Từ vựng",
  spelling: "Chính tả",
  punctuation: "Dấu câu",
  tone: "Văn phong",
};

export type WritingTask = {
  title: string;
  /** Giây gợi ý cho một bài, theo đề thật. */
  seconds: number;
  minWords: number;
  maxChars: number;
  max: number;
  criteria: Record<string, string>;
  rows: number;
  directions: string;
  /** Để tự chấm khi không dùng AI. */
  checklist: string[];
};

const LANGUAGE = { grammar: "Ngữ pháp", vocabulary: "Từ vựng" };

/** Thời gian và thang điểm theo TOEIC Speaking and Writing Examinee Handbook của ETS. */
export const WRITING_TASKS: Record<WritingPart, WritingTask> = {
  writing_sentence: {
    title: "Viết câu theo tranh", seconds: 96, minWords: 3, maxChars: 400, max: 3, rows: 3,
    criteria: { grammar: "Ngữ pháp", keywords: "Dùng đủ hai từ", relevance: "Đúng với bức tranh" },
    directions: "Viết MỘT câu tả bức tranh, dùng cả hai từ cho sẵn. Được đổi dạng của từ và đổi thứ tự. Đề thật cho 8 phút để làm năm tranh.",
    checklist: ["Chỉ một câu, có đủ chủ ngữ và động từ.", "Có cả hai từ, đúng dạng trong câu.", "Nội dung khớp với tranh.", "Đủ a, an, the và -s khi cần."],
  },
  writing_email: {
    title: "Trả lời email", seconds: 600, minWords: 10, maxChars: 4000, max: 4, rows: 14,
    criteria: { task: "Đủ yêu cầu của đề", organization: "Tổ chức ý", ...LANGUAGE },
    directions: "Đọc email và viết thư trả lời theo đúng phần Directions. Đề thật cho 10 phút mỗi email.",
    checklist: ["Làm đủ mọi yêu cầu trong Directions.", "Có lời chào, lý do viết và lời kết.", "Giọng văn hợp với người nhận.", "Các ý có từ nối."],
  },
  writing_essay: {
    title: "Viết bài luận", seconds: 1800, minWords: 30, maxChars: 8000, max: 5, rows: 20,
    criteria: { development: "Phát triển ý", organization: "Tổ chức bài", ...LANGUAGE },
    directions: "Nêu ý kiến và bảo vệ bằng lý do, ví dụ. Bài tốt thường có từ 300 từ. Đề thật cho 30 phút.",
    checklist: ["Mở bài nói rõ ý kiến.", "Hai hoặc ba lý do, mỗi lý do một đoạn có ví dụ cụ thể.", "Các đoạn có từ nối.", "Kết bài nhắc lại ý kiến.", "Từ 300 từ trở lên."],
  },
};
/** Số từ nên đạt của bài luận, theo hướng dẫn của ETS. */
export const ESSAY_TARGET = 300;

export function countWords(text: string) {
  return text.match(/[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
}

/** Chuẩn hóa xuống dòng để vị trí lỗi khớp giữa trình duyệt, database và AI. */
export const responseText = (part: WritingPart) => {
  const { minWords, maxChars } = WRITING_TASKS[part];
  return z.string()
    .transform((v) => v.replace(/\r\n?/g, "\n").replaceAll("\0", "").trim())
    .refine((v) => countWords(v) >= minWords, `Bài viết cần ít nhất ${minWords} từ.`)
    .refine((v) => v.length <= maxChars, `Bài viết dài quá ${maxChars} ký tự. Hãy rút gọn lại.`);
};

const IRREGULAR: Record<string, string[]> = {
  write: ["wrote", "written"], sit: ["sat"], stand: ["stood"], hang: ["hung"], hold: ["held"], wear: ["wore", "worn"], ride: ["rode", "ridden"],
};
/** Các dạng có thể có của một từ cho sẵn, đủ dùng để kiểm tra người học đã dùng từ đó chưa. */
function wordForms(word: string) {
  const w = word.toLowerCase();
  const stem = w.replace(/e$/, "");
  const double = /[^aeiou][aeiou][^aeiouwxy]$/.test(w) ? w + w.at(-1) : null;
  return new Set([w, `${w}s`, `${w}es`, w.replace(/y$/, "ies"), w.replace(/y$/, "ied"), `${stem}ed`, `${stem}ing`, ...(double ? [`${double}ing`, `${double}ed`] : []), ...(IRREGULAR[w] ?? [])]);
}

/** Kiểm tra máy móc cho câu tả tranh: đủ hai từ, chỉ một câu, viết hoa và có dấu câu. Không xét ngữ pháp hay nội dung. */
export function checkSentence(text: string, prompt: string) {
  const clean = text.trim();
  const words = clean.toLowerCase().match(/[a-z']+/g) ?? [];
  const used = prompt.split("/").map((p) => p.trim()).filter(Boolean).map((phrase) => {
    const [first, ...rest] = phrase.split(" ");
    const forms = wordForms(first);
    return { phrase, ok: words.some((w, i) => forms.has(w) && rest.every((r, k) => words[i + 1 + k] === r.toLowerCase())) };
  });
  return { used, oneSentence: (clean.replace(/\b(Mr|Mrs|Ms|Dr)\./g, "$1").match(/[.!?]+(?=\s|$)/g) ?? []).length === 1 && /[.!?]$/.test(clean), capital: /^[A-Z]/.test(clean) };
}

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
