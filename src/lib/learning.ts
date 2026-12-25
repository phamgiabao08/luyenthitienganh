import "server-only";
import { eq, sql } from "drizzle-orm";
import { LESSONS } from "@/content/grammar";
import { TOPICS } from "@/content/vocabulary";
import { db } from "@/db";
import { lessonProgress } from "@/db/schema";
import { listMistakes } from "./attempts";
import { tagLabel } from "./taxonomy";
import { dueWordCount, statusOf, vocabProgress } from "./vocab-progress";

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

export type Suggestion = { href: string; title: string; reason: string };

/** Tối đa ba việc nên làm hôm nay, việc gấp nhất trước: ôn từ sắp quên, sửa lỗi sai, rồi mới học bài mới. */
export async function todayPlan(userId: string): Promise<Suggestion[]> {
  const [due, scores, progress, mistakes] = await Promise.all([
    dueWordCount(userId), lessonScores(userId), vocabProgress(userId), listMistakes(userId),
  ]);
  const plan: Suggestion[] = [];
  if (due) {
    plan.push({ href: "/on-tu", title: `Ôn ${due} từ đến hạn`, reason: "Ôn đúng lúc sắp quên thì nhớ lâu hơn." });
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
  const nextTopic = TOPICS.find((t) => t.words.some((w) => statusOf(progress, w.id) === "new"));
  if (nextTopic) {
    plan.push({ href: `/on-tu?chu-de=${nextTopic.slug}`, title: `Học từ mới: ${nextTopic.title}`, reason: nextTopic.summary });
  }
  if (!plan.length) plan.push({ href: "/luyen-tap", title: "Luyện một phần của đề thi", reason: "Bạn đã học hết phần nền tảng." });
  return plan.slice(0, 3);
}
