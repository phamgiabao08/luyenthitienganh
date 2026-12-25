import "server-only";
import { and, asc, eq, lte, sql } from "drizzle-orm";
import { LESSONS } from "@/content/grammar";
import { TOPICS, type Word, WORDS } from "@/content/vocabulary";
import { db } from "@/db";
import { lessonProgress, vocabCards } from "@/db/schema";
import { listMistakes } from "./attempts";
import { KNOWN_BOX, review, SESSION_SIZE } from "./srs";
import { tagLabel } from "./taxonomy";

const wordById = new Map(WORDS.map((w) => [w.id, w]));
/** Đúng từ mức này trên 5 câu là xong bài ngữ pháp. */
export const PASS_SCORE = 4;

export async function dueWords(userId: string) {
  const rows = await db.select({ id: vocabCards.wordId }).from(vocabCards)
    .where(and(eq(vocabCards.userId, userId), lte(vocabCards.dueAt, new Date()))).orderBy(asc(vocabCards.dueAt));
  return rows.flatMap((r) => wordById.get(r.id) ?? []);
}

/** Mã từ đã học và số hộp hiện tại. */
export async function wordBoxes(userId: string) {
  const rows = await db.select({ id: vocabCards.wordId, box: vocabCards.box }).from(vocabCards)
    .where(eq(vocabCards.userId, userId));
  return new Map(rows.map((r) => [r.id, r.box]));
}

/** Từ cho một lượt học: có chủ đề thì học từ mới của chủ đề đó; không thì ôn từ đến hạn trước. */
export async function studySession(userId: string | null, topicSlug?: string): Promise<{ kind: "review" | "new"; words: Word[] }> {
  const topic = TOPICS.find((t) => t.slug === topicSlug);
  if (!userId) return { kind: "new", words: (topic ?? TOPICS[0]).words.slice(0, SESSION_SIZE) };
  if (!topic) {
    const due = await dueWords(userId);
    if (due.length) return { kind: "review", words: due.slice(0, SESSION_SIZE) };
  }
  const boxes = await wordBoxes(userId);
  const fresh = (topic?.words ?? WORDS).filter((w) => !boxes.has(w.id));
  if (fresh.length) return { kind: "new", words: fresh.slice(0, SESSION_SIZE) };
  // Đã học hết chủ đề: ôn những từ còn yếu nhất, không cần đợi đến hạn.
  const weakest = [...(topic?.words ?? [])].sort((a, b) => boxes.get(a.id)! - boxes.get(b.id)!);
  return { kind: "review", words: weakest.slice(0, SESSION_SIZE) };
}

export async function saveReview(userId: string, wordId: string, remembered: boolean) {
  if (!wordById.has(wordId)) return;
  const own = and(eq(vocabCards.userId, userId), eq(vocabCards.wordId, wordId));
  const [card] = await db.select({ box: vocabCards.box }).from(vocabCards).where(own);
  const next = review(card?.box ?? 0, remembered);
  await db.insert(vocabCards).values({ userId, wordId, ...next })
    .onConflictDoUpdate({ target: [vocabCards.userId, vocabCards.wordId], set: { ...next, updatedAt: new Date() } });
}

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

export type Suggestion = { href: string; title: string; reason: string };

/** Tối đa ba việc nên làm hôm nay, việc gấp nhất trước: ôn từ sắp quên, sửa lỗi sai, rồi mới học bài mới. */
export async function todayPlan(userId: string): Promise<Suggestion[]> {
  const [due, scores, boxes, mistakes] = await Promise.all([
    dueWords(userId), lessonScores(userId), wordBoxes(userId), listMistakes(userId),
  ]);
  const plan: Suggestion[] = [];
  if (due.length) {
    plan.push({ href: "/on-tu", title: `Ôn ${due.length} từ đến hạn`, reason: "Ôn đúng lúc sắp quên thì nhớ lâu hơn." });
  }
  if (mistakes.length) {
    const counts = new Map<string, number>();
    for (const { question } of mistakes) {
      if (question.part === "reading_5") for (const tag of question.tags) counts.set(tag, (counts.get(tag) ?? 0) + 1);
    }
    const [worst] = [...counts].sort((a, b) => b[1] - a[1]);
    const lesson = worst && worst[1] >= 2 ? LESSONS.find((l) => l.tag === worst[0]) : undefined;
    plan.push(lesson
      ? { href: `/ngu-phap/${lesson.slug}`, title: `Xem lại bài: ${lesson.title}`, reason: `Bạn đang sai ${worst[1]} câu Part 5 về ${tagLabel("reading_5", worst[0]).toLowerCase()}.` }
      : { href: "/so-loi-sai", title: `Làm lại ${mistakes.length} câu sai`, reason: "Làm đúng lại thì câu đó ra khỏi sổ lỗi." });
  }
  const nextLesson = LESSONS.find((l) => (scores.get(l.slug) ?? 0) < PASS_SCORE);
  if (nextLesson && !plan.some((p) => p.href === `/ngu-phap/${nextLesson.slug}`)) {
    plan.push({ href: `/ngu-phap/${nextLesson.slug}`, title: `Học ngữ pháp: ${nextLesson.title}`, reason: nextLesson.goal });
  }
  const nextTopic = TOPICS.find((t) => t.words.some((w) => !boxes.has(w.id)));
  if (nextTopic) {
    plan.push({ href: `/on-tu?chu-de=${nextTopic.slug}`, title: `Học từ mới: ${nextTopic.title}`, reason: nextTopic.summary });
  }
  if (!plan.length) plan.push({ href: "/luyen-tap", title: "Luyện một phần của đề thi", reason: "Bạn đã học hết phần nền tảng." });
  return plan.slice(0, 3);
}

export function topicProgress(words: Word[], boxes: Map<string, number>) {
  return {
    started: words.filter((w) => boxes.has(w.id)).length,
    known: words.filter((w) => (boxes.get(w.id) ?? 0) >= KNOWN_BOX).length,
  };
}
