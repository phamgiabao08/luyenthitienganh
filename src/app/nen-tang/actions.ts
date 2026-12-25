"use server";

import { saveLessonScore } from "@/lib/learning";
import { getUser } from "@/lib/session";


export async function finishLesson(slug: string, score: number) {
  const user = await getUser();
  if (user && typeof slug === "string" && Number.isInteger(score)) await saveLessonScore(user.id, slug, score);
}
