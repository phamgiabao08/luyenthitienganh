import type { Question, QuestionGroup } from "@/db/schema";
import { isAudioOnly, type PartId } from "./taxonomy";

export type PublicQuestion = {
  id: string;
  part: PartId;
  groupId: string | null;
  /** Bài đọc chung. Không có với bài nghe. */
  passage: string | null;
  graphic: string | null;
  prompt: string | null;
  options: string[];
  audioUrl: string | null;
  imageUrl: string | null;
  difficulty: number;
};

/**
 * Phần duy nhất của câu hỏi được phép gửi cho người học trước khi nộp bài.
 * Không bao giờ có đáp án, giải thích, bài mẫu hay lời thoại bài nghe; Part 1 và 2 giấu cả câu hỏi và đáp án.
 */
export function toPublicQuestion(q: Question, group: QuestionGroup | null = null): PublicQuestion {
  const audioOnly = isAudioOnly(q.part);
  const listening = q.part.startsWith("listening");
  return {
    id: q.id,
    part: q.part,
    groupId: q.groupId,
    passage: listening ? null : group?.passage ?? null,
    graphic: group?.graphic ?? null,
    prompt: audioOnly ? null : q.prompt,
    options: audioOnly ? [] : q.options,
    // Audio của bài nói là bài mẫu, chỉ được nghe sau khi nộp.
    audioUrl: listening ? q.audioUrl ?? group?.audioUrl ?? null : null,
    imageUrl: q.imageUrl,
    difficulty: q.difficulty,
  };
}
