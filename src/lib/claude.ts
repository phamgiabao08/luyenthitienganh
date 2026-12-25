import Anthropic from "@anthropic-ai/sdk";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";
import type { z } from "zod";

const MODEL = "claude-opus-5-6";
/** Tổng thời gian tối đa cho một lần chấm, kể cả thử lại. Phải nhỏ hơn maxDuration của trang nộp bài. */
const TIME_LIMIT_MS = 240_000;
const TRIES = 2;

let client: Anthropic | undefined;

/** Hỏi Claude và nhận kết quả đúng cấu trúc `schema`. Ném lỗi nếu không có kết quả dùng được. */
export async function askClaude<T extends z.ZodType>(input: {
  system: string; schema: T; content: Anthropic.Beta.BetaContentBlockParam[];
}): Promise<{ output: z.infer<T>; model: string; usage: Anthropic.Beta.BetaUsage }> {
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
        system: input.system,
        output_config: { effort: "medium", format: betaZodOutputFormat(input.schema) },
        messages: [{ role: "user", content: input.content }],
      }, { signal, timeout: TIME_LIMIT_MS });
      if (message.stop_reason === "end_turn" && message.parsed_output) {
        return { output: message.parsed_output, model: message.model, usage: message.usage };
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
