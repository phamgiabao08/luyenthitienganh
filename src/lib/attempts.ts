import "server-only";
import {
  and, arrayContains, asc, count, desc, eq, inArray, isNotNull, isNull, lt, sql,
} from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { attemptItems, attempts, questionGroups, questions } from "@/db/schema";
import { toPublicQuestion } from "./public-question";
import { type PartId, PARTS } from "./taxonomy";
import { countTraps, trapHit } from "./traps";

const isCorrect = sql<boolean>`coalesce(${attemptItems.chosenIndex} = ${questions.correctIndex}, false)`;
const GUEST_ATTEMPT_DAYS = 7;

/** Câu người học trả lời sai hoặc bỏ qua ở lần làm gần nhất. Làm đúng lại thì tự ra khỏi danh sách. */
function mistakesOf(userId: string) {
  const latest = db
    .selectDistinctOn([attemptItems.questionId], {
      questionId: attemptItems.questionId,
      chosenIndex: attemptItems.chosenIndex,
      submittedAt: attempts.submittedAt,
      correct: isCorrect.as("correct"),
    })
    .from(attemptItems)
    .innerJoin(attempts, eq(attempts.id, attemptItems.attemptId))
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt)))
    .orderBy(attemptItems.questionId, desc(attempts.submittedAt))
    .as("latest");
  return db
    .select({ question: questions, group: questionGroups, chosenIndex: latest.chosenIndex })
    .from(latest)
    .innerJoin(questions, eq(questions.id, latest.questionId))
    .leftJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .where(and(eq(latest.correct, false), eq(questions.status, "published")))
    .orderBy(desc(latest.submittedAt), questions.groupId, questions.position, questions.id);
}

export async function listMistakes(userId: string) {
  return mistakesOf(userId);
}

export async function availableTags(part: PartId) {
  const tag = sql<string>`unnest(${questions.tags})`.as("tag");
  const tagged = db.select({ tag }).from(questions)
    .where(and(eq(questions.part, part), eq(questions.status, "published"))).as("tagged");
  const rows = await db.select({ tag: tagged.tag, n: count() }).from(tagged).groupBy(tagged.tag);
  return rows;
}

async function pickQuestions(o: {
  userId: string | null; part: PartId; mode: "practice" | "review"; tag: string | null; size: number;
}) {
  if (o.mode === "review") {
    if (!o.userId) return [];
    return (await mistakesOf(o.userId))
      .map((m) => m.question)
      .filter((q) => q.part === o.part && (!o.tag || q.tags.includes(o.tag)))
      .slice(0, o.size)
      .map((q) => q.id);
  }
  if (PARTS[o.part].grouped) {
    const ids: string[] = [];
    for (const set of await groupSets(o.part, o.userId)) {
      if (ids.length && ids.length + set.ids.length > o.size) continue;
      ids.push(...set.ids);
    }
    return ids;
  }
  return singleQuestions(o);
}

/** Người này đã nộp bài có câu này chưa. Dùng để ưu tiên câu chưa làm. */
function seenBy(userId: string | null) {
  return userId
    ? sql`exists (select 1 from ${attemptItems} join ${attempts} on ${attempts.id} = ${attemptItems.attemptId}
        where ${attemptItems.questionId} = ${questions.id} and ${attempts.userId} = ${userId}
        and ${attempts.submittedAt} is not null)`
    : sql`false`;
}

/** Các bài đọc, bài nghe trọn vẹn (mọi câu đều đang hiển thị); bài chưa làm đứng trước, cùng nhóm thì ngẫu nhiên. */
export async function groupSets(part: PartId, userId: string | null) {
  return db
    .select({ ids: sql<string[]>`array_agg(${questions.id} order by ${questions.position})`, passage: questionGroups.passage })
    .from(questions)
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .where(eq(questions.part, part))
    .groupBy(questionGroups.id)
    .having(sql`bool_and(${questions.status} = 'published')`)
    .orderBy(sql`bool_or(${seenBy(userId)})::int`, sql`random()`);
}

/** Câu lẻ, câu chưa làm đứng trước. */
export async function singleQuestions(o: { part: PartId; userId: string | null; size: number; tag?: string | null }) {
  const rows = await db.select({ id: questions.id }).from(questions)
    .where(and(
      eq(questions.part, o.part),
      eq(questions.status, "published"),
      o.tag ? arrayContains(questions.tags, [o.tag]) : undefined,
    ))
    .orderBy(sql`(${seenBy(o.userId)})::int`, sql`random()`)
    .limit(o.size);
  return rows.map((r) => r.id);
}

/** Trả về mã bài làm, hoặc null nếu không có câu nào phù hợp. */
export async function createAttempt(o: Parameters<typeof pickQuestions>[0]) {
  const ids = await pickQuestions(o);
  if (!ids.length) return null;
  return db.transaction(async (tx) => {
    if (!o.userId) {
      // Dọn bài làm thử cũ của khách để bảng không phình mãi.
      const cutoff = new Date(Date.now() - GUEST_ATTEMPT_DAYS * 86_400_000);
      await tx.delete(attempts).where(and(isNull(attempts.userId), lt(attempts.createdAt, cutoff)));
    }
    const [{ id }] = await tx.insert(attempts)
      .values({ userId: o.userId, part: o.part, mode: o.mode }).returning({ id: attempts.id });
    await tx.insert(attemptItems)
      .values(ids.map((questionId, position) => ({ attemptId: id, questionId, position })));
    return id;
  });
}

/** Bài làm mà người này được xem: bài của chính họ, hoặc bài làm thử của khách. */
export async function getAttempt(id: string, userId: string | null) {
  if (!z.uuid().safeParse(id).success) return null;
  const [attempt] = await db.select().from(attempts).where(eq(attempts.id, id));
  if (!attempt || (attempt.userId !== null && attempt.userId !== userId)) return null;
  return attempt;
}

/** Câu hỏi để làm bài: không kèm đáp án. */
export async function attemptQuestions(attemptId: string) {
  const rows = await db.select({ question: questions, group: questionGroups }).from(attemptItems)
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .leftJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .where(eq(attemptItems.attemptId, attemptId)).orderBy(asc(attemptItems.position));
  return rows.map((r) => toPublicQuestion(r.question, r.group));
}

/** Câu hỏi kèm đáp án. Chỉ gọi khi bài đã nộp. */
export async function attemptResults(attemptId: string) {
  return db.select({ question: questions, group: questionGroups, chosenIndex: attemptItems.chosenIndex, correct: isCorrect })
    .from(attemptItems)
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .leftJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .where(eq(attemptItems.attemptId, attemptId)).orderBy(asc(attemptItems.position));
}

/** Nộp bài đúng một lần; lần nộp thứ hai không thay đổi gì. */
export async function submitChoices(attemptId: string, choices: (number | null)[]) {
  await db.transaction(async (tx) => {
    const [open] = await tx.update(attempts).set({ submittedAt: new Date() })
      .where(and(eq(attempts.id, attemptId), isNull(attempts.submittedAt))).returning({ id: attempts.id });
    if (!open) return;
    for (const choice of new Set(choices)) {
      if (choice === null) continue;
      const positions = choices.flatMap((c, i) => (c === choice ? [i] : []));
      await tx.update(attemptItems).set({ chosenIndex: choice })
        .where(and(eq(attemptItems.attemptId, attemptId), inArray(attemptItems.position, positions)));
    }
  });
}

/** Tổng số câu đã nộp và số câu đúng. */
export async function answerTotals(userId: string) {
  const [row] = await db.select({ total: count(), right: sql<number>`(count(*) filter (where ${isCorrect}))::int` })
    .from(attemptItems)
    .innerJoin(attempts, eq(attempts.id, attemptItems.attemptId))
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt)));
  return row;
}

/** Bẫy người này đã mắc trong mọi bài đã nộp, nhiều nhất lên đầu. */
export async function trapHistory(userId: string) {
  const rows = await db.select({ traps: questions.traps, correctIndex: questions.correctIndex, chosenIndex: attemptItems.chosenIndex })
    .from(attemptItems)
    .innerJoin(attempts, eq(attempts.id, attemptItems.attemptId))
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt), isNotNull(attemptItems.chosenIndex), sql`not ${isCorrect}`));
  return countTraps(rows.map((r) => trapHit(r, r.chosenIndex)));
}

export async function recentAttempts(userId: string, limit = 10, offset = 0) {
  return db.select({
    id: attempts.id, part: attempts.part, mode: attempts.mode, examKind: attempts.examKind, examNumber: attempts.examNumber, submittedAt: attempts.submittedAt,
    total: count(), right: sql<number>`(count(*) filter (where ${isCorrect}))::int`,
  })
    .from(attempts)
    .innerJoin(attemptItems, eq(attemptItems.attemptId, attempts.id))
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt)))
    .groupBy(attempts.id).orderBy(desc(attempts.submittedAt), desc(attempts.id)).limit(limit).offset(offset);
}
