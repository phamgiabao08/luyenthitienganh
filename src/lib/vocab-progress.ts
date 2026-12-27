import "server-only";
import { and, asc, count, desc, eq, lte, sql } from "drizzle-orm";
import { type Level, TOPICS, type Word, WORDS } from "@/content/vocabulary";
import { db } from "@/db";
import { vocabAttempts, vocabSkills, vocabSkipped } from "@/db/schema";
import { type AnswerResult, gradeCard, newCard, tomorrow } from "./memory";
import { buildDailySession, buildPlacement, type Mode, MODE_INFO, type Skill, SKILLS, type WordStatus, wordStatus } from "./vocab";

const wordById = new Map(WORDS.map((w) => [w.id, w]));
export const isWord = (id: string) => wordById.has(id);

export type Progress = {
  states: Map<string, { skill: Skill; stability: number; dueAt: Date }[]>;
  skipped: Set<string>;
};

/** Toàn bộ tiến độ từ vựng của một người; khách thì trống. */
export async function vocabProgress(userId: string | null): Promise<Progress> {
  if (!userId) return { states: new Map(), skipped: new Set() };
  const [rows, skipped] = await Promise.all([
    db.select({ wordId: vocabSkills.wordId, skill: vocabSkills.skill, stability: vocabSkills.stability, dueAt: vocabSkills.dueAt })
      .from(vocabSkills).where(eq(vocabSkills.userId, userId)),
    db.select({ wordId: vocabSkipped.wordId }).from(vocabSkipped).where(eq(vocabSkipped.userId, userId)),
  ]);
  const states: Progress["states"] = new Map();
  for (const { wordId, ...state } of rows) states.set(wordId, [...(states.get(wordId) ?? []), state]);
  return { states, skipped: new Set(skipped.map((s) => s.wordId)) };
}

export function statusOf(progress: Progress, wordId: string, now = new Date()): WordStatus {
  return wordStatus(progress.states.get(wordId) ?? [], progress.skipped.has(wordId), now);
}

export function countStatuses(words: readonly Word[], progress: Progress) {
  const now = new Date();
  const out: Record<WordStatus, number> = { new: 0, learning: 0, remembered: 0, fading: 0, skipped: 0 };
  for (const w of words) out[statusOf(progress, w.id, now)]++;
  return out;
}

/** Kỹ năng đến hạn ôn, lâu nhất trước, bỏ từ đã đánh dấu biết sẵn. */
async function dueSkills(userId: string) {
  const rows = await db.select({ wordId: vocabSkills.wordId, skill: vocabSkills.skill }).from(vocabSkills)
    .leftJoin(vocabSkipped, and(eq(vocabSkipped.userId, vocabSkills.userId), eq(vocabSkipped.wordId, vocabSkills.wordId)))
    .where(and(eq(vocabSkills.userId, userId), lte(vocabSkills.dueAt, new Date()), sql`${vocabSkipped.wordId} is null`))
    .orderBy(asc(vocabSkills.dueAt), asc(vocabSkills.wordId));
  return rows.flatMap((r) => {
    const word = wordById.get(r.wordId);
    return word ? [{ word, skill: r.skill }] : [];
  });
}

export async function dueWordCount(userId: string) {
  return new Set((await dueSkills(userId)).map((d) => d.word.id)).size;
}

/** Từ chưa học, theo thứ tự chủ đề; chủ đề đang chọn được đưa lên đầu. */
function freshWords(progress: Progress, topicSlug?: string) {
  // Ai đã nhớ phần lớn từ cơ bản từng gặp thì học chủ đề TOEIC trước.
  const basics = TOPICS.filter((t) => t.level === "basic").flatMap((t) => t.words).map((w) => statusOf(progress, w.id)).filter((s) => s !== "new");
  const knowsBasics = basics.length >= 3 && basics.filter((s) => s !== "learning").length / basics.length >= 0.7;
  const levels: Level[] = knowsBasics ? ["toeic", "collocation", "basic", "common", "extended"] : ["basic", "toeic", "collocation", "common", "extended"];
  const order = levels.flatMap((level) => TOPICS.filter((t) => t.level === level));
  const words = [...(TOPICS.find((t) => t.slug === topicSlug)?.words ?? []), ...order.flatMap((t) => t.words)];
  return [...new Set(words)].filter((w) => statusOf(progress, w.id) === "new");
}

export async function dailySession(userId: string | null, topicSlug?: string) {
  const [progress, due] = await Promise.all([vocabProgress(userId), userId ? dueSkills(userId) : []]);
  return buildDailySession({ due, fresh: freshWords(progress, topicSlug), pool: WORDS, random: Math.random });
}

export const PLACEMENT_SIZE = 20;

/** Một lượt kiểm tra đầu vào, chỉ gồm từ chưa học. Hết từ cơ bản và trọng tâm thì mới hỏi các bộ còn lại. */
export async function placementTest(userId: string | null) {
  const progress = await vocabProgress(userId);
  const fresh = (core: boolean) => TOPICS.filter((t) => (t.level === "basic" || t.level === "toeic") === core)
    .map((t) => t.words.filter((w) => statusOf(progress, w.id) === "new"));
  const core = fresh(true);
  return buildPlacement(core.some((words) => words.length) ? core : fresh(false), PLACEMENT_SIZE, WORDS, Math.random);
}

export type Answer = { wordId: string; mode: Mode; result: AnswerResult; typed?: string; ms: number };

/** Ghi một câu trả lời, xếp lịch ôn, mở mức kế tiếp hoặc lùi một mức. */
export async function recordAnswer(userId: string, answer: Answer, now = new Date()) {
  const { wordId, mode, result } = answer;
  const { skill } = MODE_INFO[mode];
  const level = SKILLS.indexOf(skill);
  await db.transaction(async (tx) => {
    // Hai tab trả lời cùng một từ thì xếp hàng, để không ghi đè lịch của nhau.
    await tx.execute(sql`select pg_advisory_xact_lock(hashtext(${`${userId}:${wordId}`}))`);
    await tx.insert(vocabAttempts).values({
      userId, wordId, skill, mode, correct: result !== "wrong", typed: answer.typed?.slice(0, 100), ms: answer.ms, createdAt: now,
    });
    const at = (s: Skill) => and(eq(vocabSkills.userId, userId), eq(vocabSkills.wordId, wordId), eq(vocabSkills.skill, s));
    const [current] = await tx.select({ card: vocabSkills.card }).from(vocabSkills).where(at(skill));
    const next = gradeCard(current?.card ?? null, result, now);
    await tx.insert(vocabSkills).values({ userId, wordId, skill, ...next })
      .onConflictDoUpdate({ target: [vocabSkills.userId, vocabSkills.wordId, vocabSkills.skill], set: next });
    if (result === "wrong") {
      if (level > 0) await tx.update(vocabSkills).set({ dueAt: now }).where(at(SKILLS[level - 1]));
    } else if (level + 1 < SKILLS.length) {
      const dueAt = tomorrow(now);
      await tx.insert(vocabSkills).values({ userId, wordId, skill: SKILLS[level + 1], card: newCard(dueAt), stability: 0, dueAt })
        .onConflictDoNothing();
    }
  });
}

export async function setSkipped(userId: string, wordId: string, skipped: boolean) {
  if (skipped) await db.insert(vocabSkipped).values({ userId, wordId }).onConflictDoNothing();
  else await db.delete(vocabSkipped).where(and(eq(vocabSkipped.userId, userId), eq(vocabSkipped.wordId, wordId)));
}

/** Sổ từ sai: những từ mà lần trả lời gần nhất của một kỹ năng là sai, kèm số lần đã sai. */
export async function wrongWords(userId: string) {
  const latest = db.selectDistinctOn([vocabAttempts.wordId, vocabAttempts.skill], {
    wordId: vocabAttempts.wordId, skill: vocabAttempts.skill, correct: vocabAttempts.correct,
    typed: vocabAttempts.typed, createdAt: vocabAttempts.createdAt,
  }).from(vocabAttempts).where(eq(vocabAttempts.userId, userId))
    .orderBy(vocabAttempts.wordId, vocabAttempts.skill, desc(vocabAttempts.createdAt), desc(vocabAttempts.id)).as("latest");
  const [rows, totals, skipped] = await Promise.all([
    db.select().from(latest).where(eq(latest.correct, false)).orderBy(desc(latest.createdAt)),
    db.select({ wordId: vocabAttempts.wordId, skill: vocabAttempts.skill, n: count() }).from(vocabAttempts)
      .where(and(eq(vocabAttempts.userId, userId), eq(vocabAttempts.correct, false)))
      .groupBy(vocabAttempts.wordId, vocabAttempts.skill),
    db.select({ wordId: vocabSkipped.wordId }).from(vocabSkipped).where(eq(vocabSkipped.userId, userId)),
  ]);
  const hidden = new Set(skipped.map((s) => s.wordId));
  return rows.flatMap((r) => {
    const word = wordById.get(r.wordId);
    if (!word || hidden.has(r.wordId)) return [];
    const times = totals.find((t) => t.wordId === r.wordId && t.skill === r.skill)?.n ?? 1;
    return [{ word, skill: r.skill, typed: r.typed, times }];
  });
}
