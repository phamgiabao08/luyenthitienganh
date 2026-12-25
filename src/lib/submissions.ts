import "server-only";
import Anthropic from "@anthropic-ai/sdk";
import { and, desc, eq, gte, lt, or, sql } from "drizzle-orm";
import { z } from "zod";
import { db } from "@/db";
import { gradingUsage, questions, recordings, type Submission, submissions } from "@/db/schema";
import { assessSpeech, SpeechSetupError } from "./assess-speech";
import { gradeSpeaking } from "./grade-speaking";
import { gradeWriting } from "./grade-writing";
import type { SpeakingFeedback } from "./speaking-prompt";
import { AUDIO_DAYS } from "./speaking-rubric";
import type { WritingFeedback } from "./writing-prompt";

function limit(name: string, fallback: number) {
  const value = Number(process.env[name] || NaN);
  return Number.isInteger(value) && value >= 0 ? value : fallback;
}

export type Skill = Submission["skill"];

/** Số bài một người được chấm mỗi ngày. */
export const DAILY_LIMIT: Record<Skill, number> = {
  writing: limit("WRITING_DAILY_LIMIT", 3),
  speaking: limit("SPEAKING_DAILY_LIMIT", 3),
};
/** Trần cho toàn website mỗi ngày, để hóa đơn AI (và dung lượng ghi âm) không vượt tầm kiểm soát. */
const DAILY_TOTAL: Record<Skill, number> = {
  writing: limit("WRITING_DAILY_TOTAL", 100),
  speaking: limit("SPEAKING_DAILY_TOTAL", 50),
};
/** Lần chấm lỗi không trừ lượt, nhưng một người không được gọi AI quá số lượt cộng thêm chừng này. */
const EXTRA_RUNS = 5;
/** Quá thời gian này mà chưa xong nghĩa là máy chủ đã dừng giữa chừng: coi như lỗi. */
const STALE_MINUTES = 6;

const startOfDay = sql<Date>`date_trunc('day', now() at time zone 'Asia/Ho_Chi_Minh') at time zone 'Asia/Ho_Chi_Minh'`;
const today = sql<string>`(now() at time zone 'Asia/Ho_Chi_Minh')::date`;
const alive = sql`${submissions.startedAt} > now() - make_interval(mins => ${STALE_MINUTES})`;

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];

async function usageToday(tx: Tx | typeof db, userId: string, skill: Skill) {
  const [row] = await tx.select({
    used: sql<number>`(count(*) filter (where ${submissions.status} = 'done' or (${submissions.status} = 'grading' and ${alive})))::int`,
    runs: sql<number>`coalesce(sum(${submissions.runs}), 0)::int`,
  }).from(submissions)
    .where(and(eq(submissions.userId, userId), eq(submissions.skill, skill), gte(submissions.startedAt, startOfDay)));
  return row;
}

export async function remainingToday(userId: string, skill: Skill) {
  return Math.max(0, DAILY_LIMIT[skill] - (await usageToday(db, userId, skill)).used);
}

export type Refusal = "limit" | "busy" | "missing";

/** Kiểm tra lượt rồi mới ghi. Khóa để hai lần bấm cùng lúc không vượt giới hạn. */
async function withQuota(userId: string, skill: Skill, write: (tx: Tx) => Promise<string | undefined>) {
  return db.transaction(async (tx): Promise<{ id: string } | { refused: Refusal }> => {
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext('grading-quota'))`);
    const usage = await usageToday(tx, userId, skill);
    if (usage.used >= DAILY_LIMIT[skill] || usage.runs >= DAILY_LIMIT[skill] + EXTRA_RUNS) return { refused: "limit" };
    const [site] = await tx.select({ runs: gradingUsage.runs }).from(gradingUsage)
      .where(and(eq(gradingUsage.day, today), eq(gradingUsage.skill, skill)));
    if ((site?.runs ?? 0) >= DAILY_TOTAL[skill]) return { refused: "busy" };
    const id = await write(tx);
    if (!id) return { refused: "missing" };
    await tx.insert(gradingUsage).values({ day: today, skill, runs: 1 })
      .onConflictDoUpdate({ target: [gradingUsage.day, gradingUsage.skill], set: { runs: sql`${gradingUsage.runs} + 1` } });
    return { id };
  });
}

export async function createSubmission(userId: string, questionId: string, text: string) {
  return withQuota(userId, "writing", async (tx) => {
    const [question] = await tx.select({ id: questions.id }).from(questions).where(and(
      eq(questions.id, questionId), eq(questions.part, "writing_email"), eq(questions.status, "published"),
    ));
    if (!question) return undefined;
    const [row] = await tx.insert(submissions).values({ userId, questionId, text }).returning({ id: submissions.id });
    return row.id;
  });
}

const audioCutoff = () => new Date(Date.now() - AUDIO_DAYS * 86_400_000);

/** Xóa file ghi âm quá hạn. Gọi ở những trang được mở thường xuyên, nên không cần lịch chạy riêng. */
export async function purgeRecordings() {
  await db.delete(recordings).where(lt(recordings.createdAt, audioCutoff()));
}

export async function createRecording(userId: string, questionId: string, audio: Uint8Array) {
  return withQuota(userId, "speaking", async (tx) => {
    const [question] = await tx.select({ id: questions.id }).from(questions).where(and(
      eq(questions.id, questionId), eq(questions.part, "speaking_picture"), eq(questions.status, "published"),
    ));
    if (!question) return undefined;
    const [row] = await tx.insert(submissions).values({ userId, questionId, skill: "speaking", text: "" })
      .returning({ id: submissions.id });
    await tx.insert(recordings).values({ submissionId: row.id, audio });
    return row.id;
  });
}

export async function getRecording(id: string, userId: string) {
  if (!z.uuid().safeParse(id).success) return null;
  const [row] = await db.select({ audio: recordings.audio }).from(recordings)
    .innerJoin(submissions, eq(submissions.id, recordings.submissionId))
    .where(and(eq(submissions.id, id), eq(submissions.userId, userId), gte(recordings.createdAt, audioCutoff())));
  return row?.audio ?? null;
}

export async function restartSubmission(userId: string, id: string) {
  const [current] = await db.select({ skill: submissions.skill }).from(submissions)
    .where(and(eq(submissions.id, id), eq(submissions.userId, userId)));
  if (!current) return { refused: "missing" as const };
  return withQuota(userId, current.skill, async (tx) => {
    const [row] = await tx.update(submissions)
      .set({ status: "grading", problem: null, startedAt: sql`now()`, runs: sql`${submissions.runs} + 1` })
      .where(and(
        eq(submissions.id, id), eq(submissions.userId, userId),
        or(eq(submissions.status, "failed"), and(eq(submissions.status, "grading"), sql`not (${alive})`)),
      )).returning({ id: submissions.id });
    return row?.id;
  });
}

async function transcribe(id: string) {
  const [recording] = await db.select({ audio: recordings.audio }).from(recordings).where(eq(recordings.submissionId, id));
  if (!recording) throw new Error("File ghi âm đã bị xóa");
  return assessSpeech(recording.audio);
}

/** Chạy nền sau khi đã trả trang về cho người học. Không bao giờ ném lỗi ra ngoài. */
export async function gradeSubmission(id: string) {
  const [row] = await db.select({ submission: submissions, question: questions }).from(submissions)
    .innerJoin(questions, eq(questions.id, submissions.questionId)).where(eq(submissions.id, id));
  if (!row) return;
  // Chỉ ghi nếu vẫn là lần chấm này, phòng khi người học đã bấm chấm lại.
  const thisRun = and(eq(submissions.id, id), eq(submissions.status, "grading"), eq(submissions.runs, row.submission.runs));
  try {
    if (row.submission.skill === "speaking") {
      const speech = row.submission.speech ?? await transcribe(id);
      if (!speech) {
        await db.update(submissions).set({ status: "failed", problem: "no_speech" }).where(thisRun);
        return;
      }
      await db.update(submissions).set({ speech, text: speech.transcript }).where(thisRun);
      if (!row.question.imageUrl) throw new Error("Đề mô tả tranh không có ảnh");
      const { feedback, model, rubricVersion } = await gradeSpeaking({ id, imageUrl: row.question.imageUrl, speech });
      await db.update(submissions).set({ status: "done", feedback, model, rubricVersion }).where(thisRun);
    } else {
      const { feedback, model, rubricVersion } = await gradeWriting({ id, prompt: row.question.prompt, response: row.submission.text });
      await db.update(submissions).set({ status: "done", feedback, model, rubricVersion }).where(thisRun);
    }
  } catch (error) {
    // Không ghi nội dung bài làm vào log.
    const reason = error instanceof Anthropic.AuthenticationError || error instanceof Anthropic.PermissionDeniedError
      ? "API key của Claude thiếu, sai hoặc không có quyền"
      : error instanceof SpeechSetupError ? error.message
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
  const base = { ...row.submission, status, question: row.question };
  return base.skill === "speaking"
    ? { ...base, skill: "speaking" as const, feedback: base.feedback as SpeakingFeedback | null }
    : { ...base, skill: "writing" as const, feedback: base.feedback as WritingFeedback | null };
}

export async function recentSubmissions(userId: string, max = 10) {
  return db.select({
    id: submissions.id, skill: submissions.skill, createdAt: submissions.createdAt, status: submissions.status,
    score: sql<number | null>`(${submissions.feedback} ->> 'score')::int`,
  }).from(submissions).where(eq(submissions.userId, userId)).orderBy(desc(submissions.createdAt)).limit(max);
}

export async function rateFeedback(userId: string, id: string, helpful: boolean) {
  await db.update(submissions).set({ helpful })
    .where(and(eq(submissions.id, id), eq(submissions.userId, userId), eq(submissions.status, "done")));
}
