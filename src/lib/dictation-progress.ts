import "server-only";
import { and, eq, inArray, sql } from "drizzle-orm";
import { db } from "@/db";
import { attemptItems, attempts, dictationResults, questionGroups, questions } from "@/db/schema";
import type { DictationLevel } from "./dictation";

export type DictationBest = Map<string, Partial<Record<DictationLevel, number>>>;

export async function dictationBest(userId: string | null): Promise<DictationBest> {
  const out: DictationBest = new Map();
  if (!userId) return out;
  for (const r of await db.select().from(dictationResults).where(eq(dictationResults.userId, userId))) out.set(r.key, { ...out.get(r.key), [r.level]: r.best });
  return out;
}

export async function saveDictation(userId: string, key: string, level: DictationLevel, best: number) {
  await db.insert(dictationResults).values({ userId, key, level, best }).onConflictDoUpdate({
    target: [dictationResults.userId, dictationResults.key, dictationResults.level],
    set: { best: sql`greatest(${dictationResults.best}, ${best})`, updatedAt: new Date() },
  });
}

/** Mã những bài nghe người này đã gặp khi luyện đề hoặc thi thử. */
export async function heardGroups(userId: string | null): Promise<Set<string>> {
  if (!userId) return new Set();
  const rows = await db.selectDistinct({ key: questionGroups.key }).from(attemptItems)
    .innerJoin(attempts, eq(attempts.id, attemptItems.attemptId))
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .where(and(eq(attempts.userId, userId), inArray(questions.part, ["listening_3", "listening_4"])));
  return new Set(rows.flatMap((r) => r.key ?? []));
}
