import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import { gradingRequest, RUBRIC_VERSION, SYSTEM_PROMPT, writingFeedback } from "./writing-prompt";

const MODEL = "claude-opus-5-6";
/** Tổng thời gian tối đa cho một bài, kể cả thử lại. Phải nhỏ hơn maxDuration của trang nộp bài. */
const TIME_LIMIT_MS = 240_000;
const TRIES = 2;

let client: Anthropic | undefined;

/** Chấm một bài viết. Ném lỗi nếu không có kết quả dùng được; nơi gọi chịu trách nhiệm hoàn lượt. */
export async function gradeWriting(input: { id: string; prompt: string; response: string }) {
  client ??= new Anthropic();
  const signal = AbortSignal.timeout(TIME_LIMIT_MS);
  let problem: unknown;
  for (let attempt = 1; attempt <= TRIES; attempt++) {
    try {
      const message = await client.beta.messages.parse({
        model: MODEL,
        max_tokens: 16000,
        // Nếu bộ lọc an toàn từ chối nhầm, API tự chuyển sang mô hình dự phòng.
        betas: ["server-side-fallback-2026-07-01"],
        fallbacks: "default",
        system: SYSTEM_PROMPT,
        output_config: { effort: "medium", format: betaZodOutputFormat(writingFeedback) },
        messages: [{ role: "user", content: gradingRequest(input) }],
      }, { signal, timeout: TIME_LIMIT_MS });
      if (message.stop_reason === "end_turn" && message.parsed_output) {
        return { feedback: message.parsed_output, model: message.model, rubricVersion: RUBRIC_VERSION, usage: message.usage };
      }
      problem = new Error(`Không có kết quả chấm: ${message.stop_reason}`);
      if (message.stop_reason === "refusal") break;
    } catch (error) {
      // SDK đã tự thử lại lỗi mạng và quá tải. Ở đây chỉ thử lại khi kết quả sai định dạng.
      if (error instanceof Anthropic.APIError || signal.aborted) throw error;
      if (!(error instanceof Anthropic.AnthropicError)) throw error;
      problem = error;
    }
  }
  throw problem;
}
