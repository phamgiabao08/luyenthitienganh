import "server-only";
import { and, asc, count, desc, eq, inArray, isNotNull, isNull, sql } from "drizzle-orm";
import { cache } from "react";
import { db } from "@/db";
import { attemptItems, attempts, questionGroups, questions } from "@/db/schema";
import { getAttempt, groupSets, singleQuestions } from "./attempts";
import { BLUEPRINT, type ExamKind, hasBothSections, isListening, PART_7, pickExact, READING_MINUTES, type Section } from "./exam";
import { examKeys, textCount } from "./exam-sets";
import { type PartId, PARTS } from "./taxonomy";

/** Bù cho lúc mạng chậm khi hết giờ. */
const GRACE_MS = 30_000;

export type Exam = NonNullable<Awaited<ReturnType<typeof getAttempt>>> & { examKind: ExamKind };

/** Chọn đủ câu cho một phần của đề, ưu tiên câu chưa làm. Trả về null nếu ngân hàng chưa đủ câu. */
async function composePart(part: PartId, size: number, userId: string): Promise<string[] | null> {
  if (!PARTS[part].grouped) {
    const ids = await singleQuestions({ part, userId, size });
    return ids.length === size ? ids : null;
  }
  const sets = await groupSets(part, userId);
  // Đề đủ 54 câu mới có bài đôi và bài ba; đề ngắn chỉ dùng bài đơn.
  if (part !== "reading_7") return pickExact(sets, size)?.flatMap((s) => s.ids) ?? null;
  const byTexts = (n: number) => sets.filter((s) => textCount(s.passage) === n);
  if (size < 54) return pickExact(byTexts(1), size)?.flatMap((s) => s.ids) ?? null;
  const singles = pickExact(byTexts(1), PART_7.singleQuestions);
  const doubles = byTexts(2).slice(0, PART_7.doubles);
  const triples = byTexts(3).slice(0, PART_7.triples);
  const ids = [...(singles ?? []), ...doubles, ...triples].flatMap((s) => s.ids);
  return singles && ids.length === size ? ids : null;
}

/** Câu của một phần trong đề đánh số. Trả về null nếu có câu bị ẩn hoặc chưa nạp. */
async function numberedPart(part: PartId, size: number, number: number): Promise<string[] | null> {
  const keys = examKeys(number, part);
  const shown = eq(questions.status, "published");
  if (!PARTS[part].grouped) {
    const rows = await db.select({ id: questions.id, key: questions.key }).from(questions).where(and(inArray(questions.key, keys), shown));
    return rows.length === size ? keys.map((key) => rows.find((r) => r.key === key)!.id) : null;
  }
  const rows = await db.select({ id: questions.id, key: questionGroups.key, passage: questionGroups.passage }).from(questions)
    .innerJoin(questionGroups, eq(questionGroups.id, questions.groupId))
    .where(and(inArray(questionGroups.key, keys), shown)).orderBy(asc(questions.position));
  if (rows.length !== size) return null;
  const sets = keys.map((key) => rows.filter((r) => r.key === key));
  // Part 7 đi từ bài đơn đến bài đôi rồi bài ba.
  return sets.sort((a, b) => textCount(a[0].passage) - textCount(b[0].passage)).flatMap((set) => set.map((r) => r.id));
}

/** Tạo bài thi mới và bỏ bài đang làm dở (nếu có). Trả về phần còn thiếu câu nếu chưa đủ đề. */
export async function createExam(userId: string, kind: ExamKind, number: number | null = null): Promise<{ id: string } | { missing: PartId }> {
  const ids: string[] = [];
  for (const { part, count: size } of BLUEPRINT[kind]) {
    const picked = number ? await numberedPart(part, size, number) : await composePart(part, size, userId);
    if (!picked) return { missing: part };
    ids.push(...picked);
  }
  return db.transaction(async (tx) => {
    await tx.delete(attempts).where(and(eq(attempts.userId, userId), eq(attempts.mode, "exam"), isNull(attempts.submittedAt)));
    const [{ id }] = await tx.insert(attempts).values({
      userId, mode: "exam", examKind: kind, examNumber: number, readingStartedAt: kind === "reading" ? new Date() : null,
    }).returning({ id: attempts.id });
    await tx.insert(attemptItems).values(ids.map((questionId, position) => ({ attemptId: id, questionId, position })));
    return { id };
  });
}

export function readingDeadline(exam: { readingStartedAt: Date | null; examKind: ExamKind | null }) {
  if (!exam.readingStartedAt) return null;
  return new Date(exam.readingStartedAt.getTime() + READING_MINUTES[exam.examKind ?? "full"] * 60_000);
}

/** Bài thi của chính người này. Quá giờ Reading mà chưa nộp thì tự nộp với những câu đã lưu. */
export async function getExam(id: string, userId: string): Promise<Exam | null> {
  const exam = await getAttempt(id, userId);
  if (!exam || exam.userId !== userId || exam.mode !== "exam" || !exam.examKind) return null;
  const deadline = readingDeadline(exam);
  if (!exam.submittedAt && deadline && Date.now() > deadline.getTime() + GRACE_MS) {
    await db.update(attempts).set({ submittedAt: deadline }).where(and(eq(attempts.id, id), isNull(attempts.submittedAt)));
    return { ...exam, examKind: exam.examKind, submittedAt: deadline };
  }
  return { ...exam, examKind: exam.examKind };
}

export async function unfinishedExam(userId: string) {
  const [row] = await db.select({ id: attempts.id }).from(attempts)
    .where(and(eq(attempts.userId, userId), eq(attempts.mode, "exam"), isNull(attempts.submittedAt))).limit(1);
  const exam = row && await getExam(row.id, userId);
  return exam && !exam.submittedAt ? exam : null;
}

export async function savedChoices(id: string) {
  const rows = await db.select({ chosenIndex: attemptItems.chosenIndex }).from(attemptItems)
    .where(eq(attemptItems.attemptId, id)).orderBy(asc(attemptItems.position));
  return rows.map((r) => r.chosenIndex);
}

/** Lưu câu trả lời của phần đang thi. Phần Listening bị khóa ngay khi bắt đầu Reading, như trong phòng thi. */
async function saveChoices(exam: Exam, choices: (number | null)[]) {
  const reading = exam.readingStartedAt !== null;
  const inSection = db.select({ id: questions.id }).from(questions)
    .where(sql`${questions.part}::text ${sql.raw(reading ? "not like" : "like")} 'listening%'`);
  for (const choice of new Set(choices)) {
    if (choice === null) continue;
    const positions = choices.flatMap((c, i) => (c === choice ? [i] : []));
    await db.update(attemptItems).set({ chosenIndex: choice }).where(and(
      eq(attemptItems.attemptId, exam.id), inArray(attemptItems.position, positions), inArray(attemptItems.questionId, inSection),
    ));
  }
}

export async function saveExam(id: string, userId: string, choices: (number | null)[], cursor: number) {
  const exam = await getExam(id, userId);
  if (!exam || exam.submittedAt) return false;
  await saveChoices(exam, choices);
  // Chỉ tiến, không lùi, để không ai quay lại nghe lần hai.
  await db.update(attempts).set({ listeningCursor: sql`greatest(${attempts.listeningCursor}, ${cursor})` }).where(eq(attempts.id, id));
  return true;
}

export async function startReading(id: string, userId: string, choices: (number | null)[]) {
  const exam = await getExam(id, userId);
  if (!exam || exam.submittedAt || !hasBothSections(exam.examKind) || exam.readingStartedAt) return;
  await saveChoices(exam, choices);
  await db.update(attempts).set({ readingStartedAt: new Date() }).where(and(eq(attempts.id, id), isNull(attempts.readingStartedAt)));
}

export async function submitExam(id: string, userId: string, choices: (number | null)[]) {
  const exam = await getExam(id, userId);
  if (!exam) return false;
  if (!exam.submittedAt) {
    await saveChoices(exam, choices);
    await db.update(attempts).set({ submittedAt: new Date() }).where(and(eq(attempts.id, id), isNull(attempts.submittedAt)));
  }
  return true;
}

/** Số bài đã nộp của từng loại, trên toàn website. */
export async function examTotals() {
  const rows = await db.select({ kind: attempts.examKind, n: count() }).from(attempts)
    .where(and(eq(attempts.mode, "exam"), isNotNull(attempts.submittedAt))).groupBy(attempts.examKind);
  return new Map(rows.map((r) => [r.kind, r.n]));
}

export type SectionScore = { section: Section; right: number; total: number };

export const examHistory = cache(async (userId: string) => {
  const correct = sql`coalesce(${attemptItems.chosenIndex} = ${questions.correctIndex}, false)`;
  const rows = await db.select({
    id: attempts.id, kind: attempts.examKind, number: attempts.examNumber, submittedAt: attempts.submittedAt, part: questions.part,
    total: count(), right: sql<number>`(count(*) filter (where ${correct}))::int`,
  }).from(attempts)
    .innerJoin(attemptItems, eq(attemptItems.attemptId, attempts.id))
    .innerJoin(questions, eq(questions.id, attemptItems.questionId))
    .where(and(eq(attempts.userId, userId), eq(attempts.mode, "exam"), isNotNull(attempts.submittedAt)))
    .groupBy(attempts.id, questions.part).orderBy(desc(attempts.submittedAt));
  const exams = new Map<string, { id: string; kind: ExamKind; number: number | null; submittedAt: Date; scores: SectionScore[] }>();
  for (const row of rows) {
    const exam = exams.get(row.id) ?? { id: row.id, kind: row.kind ?? "full", number: row.number, submittedAt: row.submittedAt!, scores: [] };
    exams.set(row.id, exam);
    const section: Section = isListening(row.part) ? "listening" : "reading";
    const score = exam.scores.find((s) => s.section === section);
    if (score) {
      score.right += row.right;
      score.total += row.total;
    } else exam.scores.push({ section, right: row.right, total: row.total });
  }
  for (const exam of exams.values()) exam.scores.sort((a, b) => a.section.localeCompare(b.section));
  return [...exams.values()];
});
