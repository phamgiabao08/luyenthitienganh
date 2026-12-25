import type { Group } from "./groups";

/** Câu hỏi viết gọn: câu hỏi, bốn lựa chọn ngăn bằng " | ", đáp án, nhãn, nhãn bẫy (xem traps.ts), giải thích, độ khó. */
export type CompactQuestion = [prompt: string, options: string, answer: number, tag: string, trap: string, why: string, difficulty?: 1 | 2 | 3];

export function group(key: string, part: Group["part"], passage: string, questions: CompactQuestion[], graphic?: string): Group {
  return {
    key, part, passage: passage.trim(), ...(part.startsWith("listening") ? { audio: key } : {}), ...(graphic ? { graphic } : {}),
    questions: questions.map(([prompt, options, answer, tag, trap, why, difficulty]) => {
      const list = options.split(" | ");
      if (list.length !== 4) throw new Error(`${key}: cần đúng bốn lựa chọn ở câu "${prompt}"`);
      return { prompt, options: list as [string, string, string, string], answer, tag, why, ...(trap ? { trap } : {}), ...(difficulty ? { difficulty } : {}) };
    }),
  };
}
