"use server";

import { saveLessonScore, saveReview } from "@/lib/learning";
import { getUser } from "@/lib/session";

export async function reviewWord(wordId: string, remembered: boolean) {
  const user = await getUser();
  if (user && typeof wordId === "string" && typeof remembered === "boolean") await saveReview(user.id, wordId, remembered);
}

export async function finishLesson(slug: string, score: number) {
  const user = await getUser();
  if (user && typeof slug === "string" && Number.isInteger(score)) await saveLessonScore(user.id, slug, score);
}
