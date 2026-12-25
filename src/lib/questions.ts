import "server-only";
import { and, count, desc, eq, ilike, type SQL } from "drizzle-orm";
import { db } from "@/db";
import { questionGroups, questions } from "@/db/schema";
import { toPublicQuestion } from "./public-question";
import type { PartId, Status } from "./taxonomy";

export const PAGE_SIZE = 20;

export async function publishedCounts() {
  const rows = await db
    .select({ part: questions.part, n: count() })
    .from(questions)
    .where(eq(questions.status, "published"))
    .groupBy(questions.part);
  return Object.fromEntries(rows.map((r) => [r.part, r.n])) as Partial<Record<PartId, number>>;
}

export async function publishedQuestions(part: PartId, limit = 20) {
  const rows = await db
    .select()
    .from(questions)
    .where(and(eq(questions.part, part), eq(questions.status, "published")))
    .orderBy(questions.difficulty, questions.key, questions.id)
    .limit(limit);
  return rows.map((q) => toPublicQuestion(q));
}

export async function adminQuestions(filter: { part?: PartId; status?: Status; q?: string; page: number }) {
  const conditions: SQL[] = [];
  if (filter.part) conditions.push(eq(questions.part, filter.part));
  if (filter.status) conditions.push(eq(questions.status, filter.status));
  if (filter.q) conditions.push(ilike(questions.prompt, `%${filter.q.replace(/[\\%_]/g, "\\$&")}%`));
  const where = and(...conditions);
  const [rows, [{ total }]] = await Promise.all([
    db.select().from(questions).where(where)
      .orderBy(desc(questions.createdAt), questions.id)
      .limit(PAGE_SIZE).offset((filter.page - 1) * PAGE_SIZE),
    db.select({ total: count() }).from(questions).where(where),
  ]);
  return { rows, total };
}

export async function questionById(id: string) {
  const [row] = await db.select().from(questions).where(eq(questions.id, id));
  return row;
}

export async function groupById(id: string) {
  const [row] = await db.select().from(questionGroups).where(eq(questionGroups.id, id));
  return row;
}
