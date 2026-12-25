import "server-only";
import { eq, sql } from "drizzle-orm";
import { LESSONS } from "@/content/grammar";
import { db } from "@/db";
import { lessonProgress } from "@/db/schema";

/** Đúng từ mức này trên 5 câu là xong bài ngữ pháp. */
export const PASS_SCORE = 4;

export async function lessonScores(userId: string) {
  const rows = await db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId));
  return new Map(rows.map((r) => [r.slug, r.best]));
}

export async function saveLessonScore(userId: string, slug: string, score: number) {
  const lesson = LESSONS.find((l) => l.slug === slug);
  if (!lesson) return;
  const best = Math.max(0, Math.min(score, lesson.quiz.length));
  await db.insert(lessonProgress).values({ userId, slug, best }).onConflictDoUpdate({
    target: [lessonProgress.userId, lessonProgress.slug],
    set: { best: sql`greatest(${lessonProgress.best}, excluded.best)`, updatedAt: new Date() },
  });
}
