import { readFile } from "node:fs/promises";
import path from "node:path";
import type Anthropic from "@anthropic-ai/sdk";
import { askClaude } from "./claude";
import { SPEAKING_RUBRIC_VERSION, SPEAKING_SYSTEM_PROMPT, speakingFeedback, speakingRequest } from "./speaking-prompt";
import type { SpeechResult } from "./speech-score";

const MEDIA = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp" } as const;

/** Ảnh trong public/images được gửi kèm; ảnh ở nơi khác thì gửi địa chỉ để API tự tải. */
async function picture(url: string): Promise<Anthropic.Beta.BetaImageBlockParam> {
  if (!url.startsWith("/")) return { type: "image", source: { type: "url", url } };
  const folder = path.join(process.cwd(), "public", "images");
  const file = path.join(folder, path.basename(decodeURIComponent(url)));
  const media_type = MEDIA[path.extname(file).toLowerCase() as keyof typeof MEDIA];
  if (!media_type) throw new Error("Ảnh đề bài phải là JPG, PNG hoặc WebP");
  return { type: "image", source: { type: "base64", media_type, data: (await readFile(file)).toString("base64") } };
}

export async function gradeSpeaking(input: { id: string; imageUrl: string; speech: SpeechResult }) {
  const { output, model, usage } = await askClaude({
    system: SPEAKING_SYSTEM_PROMPT,
    schema: speakingFeedback,
    content: [await picture(input.imageUrl), { type: "text", text: speakingRequest(input.id, input.speech) }],
  });
  return { feedback: output, model, usage, rubricVersion: SPEAKING_RUBRIC_VERSION };
}
