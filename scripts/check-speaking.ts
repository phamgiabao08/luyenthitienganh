/** Chấm một bài nói có sẵn bằng Azure và Claude thật: npm run check-speaking [file.wav] */
import { readFile } from "node:fs/promises";
import { assessSpeech } from "../src/lib/assess-speech";
import { gradeSpeaking } from "../src/lib/grade-speaking";

// Bài nói mẫu tả sai ảnh (nói là văn phòng, trong khi ảnh là quán cà phê), nên điểm phải thấp.
const IMAGE = "/images/mo-ta-02.jpg";

async function main() {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    // Không có .env.local: dùng biến môi trường sẵn có.
  }
  const file = process.argv[2] ?? "scripts/fixtures/bai-noi-mau.wav";
  const speech = await assessSpeech(await readFile(file));
  if (!speech) throw new Error("Azure không nghe được từ nào trong file này.");
  console.log("Azure Speech:", JSON.stringify(speech, null, 2));
  const { feedback, model, usage } = await gradeSpeaking({ id: crypto.randomUUID(), part: "speaking_picture", prompt: "", questions: [], imageUrl: IMAGE, speech });
  console.log(`Claude (${model}):`, JSON.stringify(feedback, null, 2));
  console.log(`${usage.input_tokens} token vào, ${usage.output_tokens} token ra`);
}

main().then(() => process.exit(0), (error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
