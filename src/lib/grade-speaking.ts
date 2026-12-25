import { askClaude } from "./claude";
import { picture } from "./picture";
import { SPEAKING_RUBRIC_VERSION, speakingRequest, speakingSchema, speakingSystemPrompt, toSpeakingFeedback } from "./speaking-prompt";
import type { SpeechResult } from "./speech-score";
import type { SpeakingPart } from "./taxonomy";

export async function gradeSpeaking(input: { id: string; part: SpeakingPart; prompt: string; questions: string[]; imageUrl: string | null; speech: SpeechResult }) {
  if (input.part === "speaking_picture" && !input.imageUrl) throw new Error("Đề mô tả tranh không có ảnh");
  const { output, model, usage } = await askClaude({
    system: speakingSystemPrompt(input.part),
    schema: speakingSchema(input.part),
    content: [...(input.part === "speaking_picture" ? [await picture(input.imageUrl!)] : []), { type: "text", text: speakingRequest(input) }],
  });
  return { feedback: toSpeakingFeedback(input.part, output), model, usage, rubricVersion: SPEAKING_RUBRIC_VERSION };
}
