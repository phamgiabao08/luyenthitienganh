import { askClaude } from "./claude";
import { gradingRequest, RUBRIC_VERSION, SYSTEM_PROMPT, writingFeedback } from "./writing-prompt";

/** Chấm một bài viết. Ném lỗi nếu không có kết quả; nơi gọi chịu trách nhiệm hoàn lượt. */
export async function gradeWriting(input: { id: string; prompt: string; response: string }) {
  const { output, model, usage } = await askClaude({
    system: SYSTEM_PROMPT, schema: writingFeedback, content: [{ type: "text", text: gradingRequest(input) }],
  });
  return { feedback: output, model, usage, rubricVersion: RUBRIC_VERSION };
}
