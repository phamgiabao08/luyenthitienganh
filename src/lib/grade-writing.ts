import { askClaude } from "./claude";
import { picture } from "./picture";
import type { WritingPart } from "./taxonomy";
import { gradingRequest, RUBRIC_VERSION, type WritingFeedback, writingSchema, writingSystemPrompt } from "./writing-prompt";

/** Chấm một bài viết. Ném lỗi nếu không có kết quả; nơi gọi chịu trách nhiệm hoàn lượt. */
export async function gradeWriting(input: { id: string; part: WritingPart; prompt: string; imageUrl: string | null; response: string }) {
  if (input.part === "writing_sentence" && !input.imageUrl) throw new Error("Đề viết câu theo tranh không có ảnh");
  const { output, model, usage } = await askClaude({
    system: writingSystemPrompt(input.part), schema: writingSchema(input.part),
    content: [...(input.part === "writing_sentence" ? [await picture(input.imageUrl!)] : []), { type: "text", text: gradingRequest(input) }],
  });
  return { feedback: output as WritingFeedback, model, usage, rubricVersion: RUBRIC_VERSION };
}
