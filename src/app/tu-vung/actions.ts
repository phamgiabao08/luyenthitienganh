"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getUser } from "@/lib/session";
import { MODES } from "@/lib/vocab";
import { isWord, recordAnswer, setSkipped } from "@/lib/vocab-progress";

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

export async function skipWord(wordId: string, skipped: boolean) {
  const user = await getUser();
  if (user && typeof skipped === "boolean" && isWord(wordId)) await setSkipped(user.id, wordId, skipped);
}

/** Như skipWord nhưng làm mới trang danh sách từ. */
export async function toggleSkipped(wordId: string, skipped: boolean) {
  await skipWord(wordId, skipped);
  revalidatePath("/tu-vung", "layout");
}
