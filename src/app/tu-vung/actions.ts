"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getUser } from "@/lib/session";
import { MODES } from "@/lib/vocab";
import { isWord, PLACEMENT_SIZE, recordAnswer, setSkipped } from "@/lib/vocab-progress";

const answerInput = z.object({
  wordId: z.string().refine(isWord),
  mode: z.enum(MODES),
  result: z.enum(["wrong", "hinted", "right"]),
  typed: z.string().max(200).optional(),
  ms: z.number().nonnegative().transform((ms) => Math.min(Math.round(ms), 600_000)),
});

export async function saveAnswer(input: z.input<typeof answerInput>) {
  const user = await getUser();
  const parsed = answerInput.safeParse(input);
  if (user && parsed.success) await recordAnswer(user.id, parsed.data);
}

/** Lưu những từ đã trả lời đúng ở bài kiểm tra đầu vào. Từ sai thì để nguyên là chưa học. */
export async function savePlacement(wordIds: string[]) {
  const user = await getUser();
  const parsed = z.array(z.string().refine(isWord)).max(PLACEMENT_SIZE).safeParse(wordIds);
  if (!user || !parsed.success) return;
  for (const wordId of new Set(parsed.data)) await recordAnswer(user.id, { wordId, mode: "mcq", result: "known", ms: 0 });
}

export async function skipWord(wordId: string, skipped: boolean) {
  const user = await getUser();
  if (user && typeof skipped === "boolean" && isWord(wordId)) await setSkipped(user.id, wordId, skipped);
}

/** Như skipWord nhưng làm mới trang danh sách từ. */
export async function toggleSkipped(wordId: string, skipped: boolean) {
  await skipWord(wordId, skipped);
  revalidatePath("/tu-vung", "layout");
}
