import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { and, desc, eq, gte, or, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { questions, type Submission, submissions } from "@/db/schema";
import { gradeWriting } from "./grade-writing";

function limit(name: string, fallback: number) {
  const value = Number(process.env[name] || NaN);
  return Number.isInteger(value) && value >= 0 ? value : fallback;
}

/** Số bài một người được chấm mỗi ngày. */
export const DAILY_LIMIT = limit("WRITING_DAILY_LIMIT", 3);
/** Trần cho toàn website mỗi ngày, để hóa đơn AI không vượt tầm kiểm soát. */
const DAILY_TOTAL = limit("WRITING_DAILY_TOTAL", 100);
/** Lần chấm lỗi không trừ lượt, nhưng một người không được gọi AI quá số này. */
const DAILY_RUNS = DAILY_LIMIT + 5;
/** Quá thời gian này mà chưa xong nghĩa là máy chủ đã dừng giữa chừng: coi như lỗi. */
const STALE_MINUTES = 6;

const startOfDay = sql<Date>`date_trunc('day', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh'`;
const alive = sql`${submissions.startedAt} > now() - make_interval(mins => ${STALE_MINUTES})`;

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

async function usageToday(tx: Tx | typeof db, userId: string) {
  const [row] = await tx.select({
    used: sql<number>`(count(*) filter (where ${submissions.userId} = ${userId}
      and (${submissions.status} = 'done' or (${submissions.status} = 'grading' and ${alive}))))::int`,
    runs: sql<number>`coalesce(sum(${submissions.runs}) filter (where ${submissions.userId} = ${userId}), 0)::int`,
    total: sql<number>`coalesce(sum(${submissions.runs}), 0)::int`,
  }).from(submissions).where(gte(submissions.startedAt, startOfDay));
  return row;
}

export async function remainingToday(userId: string) {
  return Math.max(0, DAILY_LIMIT - (await usageToday(db, userId)).used);
}

export type Refusal = "limit" | "busy" | "missing";

/** Kiểm tra lượt rồi mới ghi. Khóa để hai lần bấm cùng lúc không vượt giới hạn. */
async function withQuota(userId: string, write: (tx: Tx) => Promise<string | undefined>) {
  return db.transaction(async (tx): Promise<{ id: string } | { refused: Refusal }> => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext('writing-quota'))`);
    const usage = await usageToday(tx, userId);
    if (usage.used >= DAILY_LIMIT || usage.runs >= DAILY_RUNS) return { refused: "limit" };
    if (usage.total >= DAILY_TOTAL) return { refused: "busy" };
    const id = await write(tx);
    return id ? { id } : { refused: "missing" };
  });
}

export async function createSubmission(userId: string, questionId: string, text: string) {
  return withQuota(userId, async (tx) => {
    const [question] = await tx.select({ id: questions.id }).from(questions).where(and(
      eq(questions.id, questionId), eq(questions.part, "writing_email"), eq(questions.status, "published"),
    ));
    if (!question) return undefined;
    const [row] = await tx.insert(submissions).values({ userId, questionId, text }).returning({ id: submissions.id });
    return row.id;
  });
}

export async function restartSubmission(userId: string, id: string) {
  return withQuota(userId, async (tx) => {
    const [row] = await tx.update(submissions)
      .set({ status: "grading", startedAt: sql`now()`, runs: sql`${submissions.runs} + 1` })
      .where(and(
        eq(submissions.id, id), eq(submissions.userId, userId),
        or(eq(submissions.status, "failed"), and(eq(submissions.status, "grading"), sql`not (${alive})`)),
      )).returning({ id: submissions.id });
    return row?.id;
  });
}

/** Chạy nền sau khi đã trả trang về cho người học. Không bao giờ ném lỗi ra ngoài. */
export async function gradeSubmission(id: string) {
  const [row] = await db.select({ submission: submissions, prompt: questions.prompt }).from(submissions)
    .innerJoin(questions, eq(questions.id, submissions.questionId)).where(eq(submissions.id, id));
  if (!row) return;
  // Chỉ ghi nếu vẫn là lần chấm này, phòng khi người học đã bấm chấm lại.
  const thisRun = and(eq(submissions.id, id), eq(submissions.status, "grading"), eq(submissions.runs, row.submission.runs));
  try {
    const { feedback, model, rubricVersion } = await gradeWriting({ id, prompt: row.prompt, response: row.submission.text });
    await db.update(submissions).set({ status: "done", feedback, model, rubricVersion }).where(thisRun);
  } catch (error) {
    // Không ghi nội dung bài viết vào log.
    const reason = error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError
      ? "API key của Claude thiếu, sai hoặc không có quyền"
      : error instanceof Error ? `${error.name}: ${error.message.slice(0, 300)}` : "không rõ";
    console.error(`Chấm bài ${id} thất bại (${reason})`);
    await db.update(submissions).set({ status: "failed" }).where(thisRun);
  }
}

export async function getSubmission(id: string, userId: string) {
  if (!z.uuid().safeParse(id).success) return null;
  const [row] = await db.select({ submission: submissions, question: questions, alive: sql<boolean>`${alive}` })
    .from(submissions).innerJoin(questions, eq(questions.id, submissions.questionId))
    .where(and(eq(submissions.id, id), eq(submissions.userId, userId)));
  if (!row) return null;
  const status: Submission["status"] =
    row.submission.status === "grading" && !row.alive ? "failed" : row.submission.status;
  return { ...row.submission, status, question: row.question };
}

export async function recentSubmissions(userId: string, max = 10) {
  return db.select({
    id: submissions.id, createdAt: submissions.createdAt, status: submissions.status,
    score: sql<number | null>`(${submissions.feedback} ->> 'score')::int`,
  }).from(submissions).where(eq(submissions.userId, userId)).orderBy(desc(submissions.createdAt)).limit(max);
}

export async function rateFeedback(userId: string, id: string, helpful: boolean) {
  await db.update(submissions).set({ helpful })
    .where(and(eq(submissions.id, id), eq(submissions.userId, userId), eq(submissions.status, "done")));
}
