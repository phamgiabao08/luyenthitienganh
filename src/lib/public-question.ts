import type { Question } from "@/db/schema";
import type { PartId } from "./taxonomy";

export type PublicQuestion = {
  id: string;
  part: PartId;
  prompt: string | null;
  options: string[];
  audioUrl: string | null;
  imageUrl: string | null;
  difficulty: number;
};

/**
 * Phần duy nhất của câu hỏi được phép gửi cho người học trước khi nộp bài.
 * Không bao giờ có đáp án, giải thích, bài mẫu; Part 2 giấu cả lời thoại.
 */
export function toPublicQuestion(q: Question): PublicQuestion {
  const audioOnly = q.part === "listening_2";
  return {
    id: q.id,
    part: q.part,
    prompt: audioOnly ? null : q.prompt,
    options: audioOnly ? [] : q.options,
    audioUrl: q.audioUrl,
    imageUrl: q.imageUrl,
    difficulty: q.difficulty,
  };
}
