"use server";

import { z } from "zod";
import { dictationSet } from "@/content/dictation";
import { LEVELS } from "@/lib/dictation";
import { saveDictation } from "@/lib/dictation-progress";
import { getUser } from "@/lib/session";
import { isWord, recordAnswer } from "@/lib/vocab-progress";

const missedInput = z.array(z.object({ wordId: z.string().refine(isWord), typed: z.string().max(100).optional() })).min(1).max(5);

/** Đưa từ nghe sót vào sổ từ sai, ở kỹ năng nghe. */
export async function saveMissed(input: z.input<typeof missedInput>) {
  const user = await getUser();
  const parsed = missedInput.safeParse(input);
  if (!user || !parsed.success) return;
  for (const { wordId, typed } of parsed.data) await recordAnswer(user.id, { wordId, mode: "sentence", result: "wrong", typed, ms: 0 });
}

const resultInput = z.object({ key: z.string().refine((k) => dictationSet(k) !== undefined), level: z.enum(LEVELS), percent: z.number().int().min(0).max(100) });

export async function finishDictation(input: z.input<typeof resultInput>) {
  const user = await getUser();
  const parsed = resultInput.safeParse(input);
  if (user && parsed.success) await saveDictation(user.id, parsed.data.key, parsed.data.level, parsed.data.percent);
}
