import { z } from "zod";
import { hasPicture, isAudioOnly, isSpeaking, PART_IDS, PARTS, STATUSES } from "./taxonomy";

const optionalText = z.string().trim().max(5000).transform((v) => v || null);

const mediaUrl = z.string().trim().max(2000)
  .refine((v) => v === "" || /^\/(?!\/)/.test(v) || (/^https:\/\//.test(v) && URL.canParse(v)), {
    message: "Địa chỉ phải bắt đầu bằng https:// hoặc /",
  })
  .transform((v) => v || null);

/** Bản nháp chỉ cần nội dung cơ bản; từ lúc duyệt trở đi phải đủ đáp án, giải thích, ảnh/audio. */
export const questionInput = z
  .object({
    part: z.enum(PART_IDS),
    status: z.enum(STATUSES),
    prompt: z.string().trim().max(5000),
    options: z.array(z.string().trim().max(500)).max(4),
    correctIndex: z.number().int().min(0).max(3).nullable(),
    explanation: optionalText,
    sampleAnswer: optionalText,
    audioUrl: mediaUrl,
    imageUrl: mediaUrl,
    difficulty: z.number().int().min(1).max(3),
    tags: z.array(z.string()),
    sourceNote: z.string().trim().max(500),
  })
  .transform((q) => {
    // Bỏ dữ liệu không thuộc dạng bài, phòng khi người soạn đổi dạng giữa chừng.
    const { optionCount, questionCount, tags } = PARTS[q.part];
    const count = optionCount || questionCount || 0;
    return {
      ...q,
      options: count ? Array.from({ length: count }, (_, i) => q.options[i] ?? "") : [],
      correctIndex: q.correctIndex !== null && q.correctIndex < optionCount ? q.correctIndex : null,
      sampleAnswer: optionCount ? null : q.sampleAnswer,
      // Với bài nói, đây là audio đọc bài mẫu (không bắt buộc).
      audioUrl: isAudioOnly(q.part) || isSpeaking(q.part) ? q.audioUrl : null,
      imageUrl: hasPicture(q.part) ? q.imageUrl : null,
      tags: q.tags.filter((t) => t in tags),
    };
  })
  .superRefine((q, ctx) => {
    const need = (ok: unknown, path: string, message: string) => {
      if (!ok) ctx.addIssue({ code: "custom", path: [path], message });
    };
    // Kiểm tra ở đây thay vì trong z.object để mọi lỗi hiện ra cùng một lần.
    need(q.prompt, "prompt", "Hãy nhập nội dung");
    need(q.sourceNote, "sourceNote", "Hãy ghi nguồn, ví dụ: tự soạn");
    if (q.status !== "reviewed" && q.status !== "published") return;
    if (PARTS[q.part].questionCount) need(q.options.every(Boolean), "options", "Hãy điền đủ các câu hỏi");
    if (PARTS[q.part].optionCount) {
      need(q.options.every(Boolean), "options", "Hãy điền đủ các đáp án");
      need(new Set(q.options.map((o) => o.toLowerCase())).size === q.options.length, "options",
        "Các đáp án không được trùng nhau");
      need(q.correctIndex !== null, "correctIndex", "Hãy chọn đáp án đúng");
      need(q.explanation, "explanation", "Hãy viết lời giải thích");
    } else {
      need(q.sampleAnswer, "sampleAnswer", "Hãy viết bài mẫu");
    }
    if (isAudioOnly(q.part)) need(q.audioUrl, "audioUrl", "Part 1 và Part 2 cần có audio");
    if (hasPicture(q.part)) need(q.imageUrl, "imageUrl", "Dạng bài này cần có ảnh");
    need(q.tags.length, "tags", "Hãy chọn ít nhất một nhãn");
  });

export type QuestionInput = z.output<typeof questionInput>;
export type FieldErrors = Partial<Record<keyof QuestionInput, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as keyof QuestionInput;
    out[key] ??= issue.message;
  }
  return out;
}
