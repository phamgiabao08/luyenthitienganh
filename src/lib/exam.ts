import type { PublicQuestion } from "./public-question";
import type { PartId } from "./taxonomy";

// Quy tắc của bài thi thử. Không đụng database và mạng: dùng cả ở máy chủ, trình duyệt và trong test.

export const EXAM_KINDS = ["full", "listening", "reading"] as const;
export type ExamKind = (typeof EXAM_KINDS)[number];

type Block = { part: PartId; count: number };
const LISTENING: Block[] = [
  { part: "listening_1", count: 6 }, { part: "listening_2", count: 25 }, { part: "listening_3", count: 39 }, { part: "listening_4", count: 30 },
];
const READING: Block[] = [{ part: "reading_5", count: 30 }, { part: "reading_6", count: 16 }, { part: "reading_7", count: 54 }];
export const BLUEPRINT: Record<ExamKind, Block[]> = { full: [...LISTENING, ...READING], listening: LISTENING, reading: READING };

export const READING_MINUTES = 75;
/** Đề thật: 5 bài đôi và bài ba, còn lại là bài đơn. */
export const PART_7 = { doubles: 2, triples: 3, singleQuestions: 29 };

export const EXAM_INFO: Record<ExamKind, { label: string; detail: string }> = {
  full: { label: "Trọn bộ", detail: `200 câu: Listening khoảng 30 phút, rồi Reading ${READING_MINUTES} phút.` },
  listening: { label: "Chỉ Listening", detail: "100 câu, khoảng 30 phút. Mỗi bài chỉ được nghe một lần." },
  reading: { label: "Chỉ Reading", detail: `100 câu trong ${READING_MINUTES} phút.` },
};

export const DIRECTIONS: Partial<Record<PartId, string>> = {
  listening_1: "Xem ảnh và nghe bốn câu. Chọn câu tả đúng bức ảnh nhất.",
  listening_2: "Nghe một câu nói và ba câu đáp. Chọn câu đáp phù hợp nhất.",
  listening_3: "Nghe một đoạn hội thoại rồi trả lời ba câu hỏi. Nên đọc câu hỏi trước.",
  listening_4: "Nghe một người nói rồi trả lời ba câu hỏi. Nên đọc câu hỏi trước.",
  reading_5: "Chọn từ hoặc cụm từ đúng để hoàn thành câu.",
  reading_6: "Chọn từ, cụm từ hoặc câu đúng cho mỗi chỗ trống trong bài.",
  reading_7: "Đọc bài và trả lời câu hỏi.",
};

/** Chọn những bộ đầu tiên có thể sao cho tổng số câu đúng bằng `target`. Trả về null nếu không ghép được. */
export function pickExact<T extends { ids: readonly string[] }>(sets: readonly T[], target: number): T[] | null {
  const dead = new Set<string>();
  const search = (index: number, left: number): T[] | null => {
    if (left === 0) return [];
    const key = `${index}:${left}`;
    if (index === sets.length || dead.has(key)) return null;
    const size = sets[index].ids.length;
    const taken = size <= left ? search(index + 1, left - size) : null;
    const result = taken ? [sets[index], ...taken] : search(index + 1, left);
    if (!result) dead.add(key);
    return result;
  };
  return search(0, target);
}

/** Một màn hình trong phòng thi: một bài nghe, một bài đọc, hoặc một trang câu lẻ. */
export type ExamUnit = { part: PartId; start: number; questions: PublicQuestion[] };
const PART_5_PAGE = 10;

export function buildUnits(questions: readonly PublicQuestion[]): ExamUnit[] {
  const units: ExamUnit[] = [];
  questions.forEach((q, index) => {
    const last = units.at(-1);
    const sameGroup = q.groupId !== null && last?.questions[0].groupId === q.groupId;
    const samePage = q.part === "reading_5" && last?.part === "reading_5" && last.questions.length < PART_5_PAGE;
    if (last && (sameGroup || samePage)) last.questions.push(q);
    else units.push({ part: q.part, start: index, questions: [q] });
  });
  return units;
}

export const isListening = (part: PartId) => part.startsWith("listening");

/** Thời gian trả lời sau khi audio kết thúc, theo đề mẫu của ETS: 5 giây ở Part 1 và 2, 8 giây mỗi câu ở Part 3 và 4. */
export const answerSeconds = (unit: ExamUnit) => (unit.questions[0].groupId ? 8 * unit.questions.length : 5);

/**
 * Điểm ước lượng cho mỗi 10 câu đúng. ETS không công bố bảng quy đổi và mỗi đề có bảng riêng,
 * nên đây chỉ là đường cong gần đúng và luôn được hiển thị thành khoảng.
 */
const CURVE = {
  listening: [5, 30, 85, 130, 185, 245, 300, 350, 405, 455, 495],
  reading: [5, 15, 55, 105, 160, 215, 275, 335, 385, 440, 495],
};
const MARGIN = 25;
export type Section = keyof typeof CURVE;
export type Range = { low: number; high: number };

export function scoreRange(section: Section, right: number, total: number): Range {
  const step = total ? Math.min(Math.max(right / total, 0), 1) * 10 : 0;
  const base = Math.min(Math.floor(step), 9);
  const curve = CURVE[section];
  const middle = curve[base] + (curve[base + 1] - curve[base]) * (step - base);
  const round = (n: number) => Math.min(495, Math.max(5, Math.round(n / 5) * 5));
  return { low: round(middle - MARGIN), high: round(middle + MARGIN) };
}
export const addRanges = (ranges: Range[]): Range => ({
  low: ranges.reduce((n, r) => n + r.low, 0), high: ranges.reduce((n, r) => n + r.high, 0),
});
