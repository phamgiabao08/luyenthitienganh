import "server-only";
import { and, countDistinct, eq, gte, isNotNull, lt, sql } from "drizzle-orm";
import { cache } from "react";
import { DICTATION_SETS } from "@/content/dictation";
import { BEGINNER_LESSONS, LESSONS } from "@/content/grammar";
import { TOPICS } from "@/content/vocabulary";
import { db } from "@/db";
import { attemptItems, attempts, dictationResults, lessonProgress, profiles, questions, vocabAttempts } from "@/db/schema";
import { listMistakes } from "./attempts";
import { dictationBest, heardGroups } from "./dictation-progress";
import { scoreRange } from "./exam";
import { examHistory } from "./exams";
import { todayInVietnam } from "./goal";
import { PASS_SCORE } from "./learning";
import { startOfDay } from "./memory";
import { DEFAULT_MINUTES, type PlanState } from "./plan";
import { dueWordCount, statusOf, vocabProgress } from "./vocab-progress";

/** Chỉ xét kết quả gần đây, để tiến bộ được phản ánh vào lộ trình. */
const RECENT_DAYS = 45;
/** Đánh dấu xong một phần khi hôm nay đã nộp ít nhất chừng này câu. */
const MIN_ANSWERS = 5;

/** Từ nên biết trước ngày thi: cơ bản và trọng tâm. Các bộ còn lại để học thêm. */
const CORE_WORDS = TOPICS.filter((t) => t.level === "basic" || t.level === "toeic").flatMap((t) => t.words);

const correct = sql`coalesce(${attemptItems.chosenIndex} = ${questions.correctIndex}, false)`;
const partTotals = (userId: string, when: ReturnType<typeof and>) => db.select({
  part: questions.part, total: sql<number>`count(*)::int`, right: sql<number>`(count(*) filter (where ${correct}))::int`,
}).from(attemptItems)
  .innerJoin(attempts, eq(attempts.id, attemptItems.attemptId))
  .innerJoin(questions, eq(questions.id, attemptItems.questionId))
  .where(and(eq(attempts.userId, userId), isNotNull(attempts.submittedAt), when)).groupBy(questions.part);

/** Điểm giữa khoảng ước lượng của từng kỹ năng ở bài thi thử gần nhất có kỹ năng đó. */
async function currentLevel(userId: string) {
  const exams = await examHistory(userId);
  const middle = (section: "listening" | "reading") => {
    const score = exams.flatMap((e) => e.scores).find((s) => s.section === section);
    if (!score) return null;
    const { low, high } = scoreRange(section, score.right, score.total);
    return (low + high) / 2;
  };
  const listening = middle("listening");
  const reading = middle("reading");
  return { listening, reading, total: listening !== null && reading !== null ? Math.round((listening + reading) / 5) * 5 : null };
}

export const planState = cache(async (userId: string): Promise<PlanState & { profileSet: boolean }> => {
  const now = new Date();
  const midnight = startOfDay(now);
  const recent = new Date(midnight.getTime() - RECENT_DAYS * 86_400_000);
  const [[profile], level, before, todayParts, lessons, due, progress, mistakes, best, heard, todayAttempts, [answered], todaySets] = await Promise.all([
    db.select().from(profiles).where(eq(profiles.userId, userId)),
    currentLevel(userId),
    partTotals(userId, and(gte(attempts.submittedAt, recent), lt(attempts.submittedAt, midnight))),
    partTotals(userId, and(gte(attempts.submittedAt, midnight), eq(attempts.mode, "practice"))),
    db.select().from(lessonProgress).where(eq(lessonProgress.userId, userId)),
    dueWordCount(userId), vocabProgress(userId), listMistakes(userId), dictationBest(userId), heardGroups(userId),
    db.select({ mode: attempts.mode, examKind: attempts.examKind }).from(attempts).where(and(eq(attempts.userId, userId), gte(attempts.submittedAt, midnight))),
    db.select({ n: countDistinct(vocabAttempts.wordId) }).from(vocabAttempts).where(and(eq(vocabAttempts.userId, userId), gte(vocabAttempts.createdAt, midnight), sql`${vocabAttempts.ms} > 0`)),
    db.select({ key: dictationResults.key }).from(dictationResults).where(and(eq(dictationResults.userId, userId), gte(dictationResults.updatedAt, midnight))),
  ]);

  const passed = new Map(lessons.filter((l) => l.best >= PASS_SCORE).map((l) => [l.slug, l.updatedAt]));
  const brief = (l: (typeof LESSONS)[number]) => ({ slug: l.slug, title: l.title, goal: l.goal });
  const passedToday = LESSONS.findLast((l) => (passed.get(l.slug) ?? recent) >= midnight);

  const tags = new Map<string, number>();
  for (const { question } of mistakes) if (question.part === "reading_5") for (const tag of question.tags) tags.set(tag, (tags.get(tag) ?? 0) + 1);
  const [worst] = [...tags].filter(([tag, n]) => n >= 2 && LESSONS.some((l) => l.tag === tag)).sort((a, b) => b[1] - a[1]);
  // Một nhãn có thể có nhiều bài: ưu tiên bài chưa đạt.
  const weak = worst && (LESSONS.find((l) => l.tag === worst[0] && !passed.has(l.slug)) ?? LESSONS.find((l) => l.tag === worst[0]));

  // Từ khoảng 600 điểm thì bỏ qua các bài nhập môn, trừ bài đúng chỗ đang hay sai.
  const lessonsLeft = LESSONS.filter((l, i) => !passed.has(l.slug) && (l === weak || i >= BEGINNER_LESSONS || (level.total ?? 0) < 600))
    .sort((a, b) => Number(b === weak) - Number(a === weak)).map(brief);

  const set = DICTATION_SETS.find((s) => heard.has(s.key) && !best.has(s.key));
  const doneSet = DICTATION_SETS.find((s) => todaySets.some((t) => t.key === s.key));
  return {
    today: todayInVietnam(now),
    start: profile?.planStart ?? todayInVietnam(profile?.updatedAt ?? now),
    examDate: profile?.examDate ?? null, target: profile?.targetScore ?? null, minutes: profile?.minutesPerDay ?? DEFAULT_MINUTES,
    level: level.total,
    parts: Object.fromEntries(before.map(({ part, right, total }) => [part, { right, total }])),
    lessonsLeft,
    weakLesson: weak ? { slug: weak.slug, title: weak.title, wrong: worst[1] } : null,
    words: { due, fresh: CORE_WORDS.filter((w) => statusOf(progress, w.id, now) === "new").length },
    mistakes: mistakes.length,
    dictation: set ? { key: set.key, title: set.title } : null,
    done: {
      words: answered.n, lesson: passedToday ? brief(passedToday) : null,
      parts: todayParts.filter((p) => p.total >= MIN_ANSWERS).map((p) => p.part),
      dictation: doneSet ? { key: doneSet.key, title: doneSet.title } : null,
      review: todayAttempts.some((a) => a.mode === "review"), exams: todayAttempts.flatMap((a) => (a.mode === "exam" && a.examKind ? [a.examKind] : [])),
    },
    profileSet: Boolean(profile?.examDate),
  };
});
