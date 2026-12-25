import { type Card, createEmptyCard, fsrs, type Grade, Rating } from "ts-fsrs";

/**
 * Lịch ôn theo thuật toán FSRS: ước tính lúc nào người học còn khoảng 90% khả năng nhớ, rồi nhắc vào ngày đó.
 * Tắt các bước tính bằng phút, vì trong cùng phiên học website đã tự cho làm lại từ sai.
 */
const scheduler = fsrs({ request_retention: 0.9, maximum_interval: 365, enable_short_term: false, enable_fuzz: false });

/** Thẻ dạng JSON, đúng như lưu trong database. */
export type StoredCard = Omit<Card, "due" | "last_review"> & { due: string; last_review?: string };

const DAY = 86_400_000;
const VIETNAM = 7 * 3_600_000;
const RETRY_MINUTES = 10;

/** 0 giờ theo giờ Việt Nam của ngày chứa thời điểm này. */
export function startOfDay(date: Date) {
  return new Date(Math.floor((date.getTime() + VIETNAM) / DAY) * DAY - VIETNAM);
}
/** Đầu ngày mai: lúc mở kỹ năng kế tiếp của một từ. */
export const tomorrow = (now: Date) => new Date(startOfDay(now).getTime() + DAY);

const store = (card: Card): StoredCard => ({ ...card, due: card.due.toISOString(), last_review: card.last_review?.toISOString() });

export function newCard(now: Date) {
  return store(createEmptyCard(now));
}

/** `known`: đã biết sẵn từ trước, xác nhận qua bài kiểm tra đầu vào. */
export type AnswerResult = "wrong" | "hinted" | "right" | "known";

export function gradeCard(stored: StoredCard | null, result: AnswerResult, now: Date) {
  const rating = { wrong: Rating.Again, hinted: Rating.Hard, right: Rating.Good, known: Rating.Easy }[result] as Grade;
  const { card } = scheduler.next(stored ?? createEmptyCard(now), now, rating);
  // Sai thì gặp lại ở phiên kế tiếp. Đúng thì đến hạn từ đầu ngày, học buổi nào trong ngày cũng được.
  const dueAt = result === "wrong" ? new Date(now.getTime() + RETRY_MINUTES * 60_000) : startOfDay(card.due);
  return { card: store(card), stability: card.stability, dueAt: dueAt > now ? dueAt : tomorrow(now) };
}
