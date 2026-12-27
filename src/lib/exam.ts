import type { PublicQuestion } from "./public-question";
import type { PartId } from "./taxonomy";

// Quy tắc của bài thi thử. Không đụng database và mạng: dùng cả ở máy chủ, trình duyệt và trong test.

export const EXAM_KINDS = ["full", "mini", "listening", "reading"] as const;
export type ExamKind = (typeof EXAM_KINDS)[number];

type Block = { part: PartId; count: number };
const LISTENING: Block[] = [
  { part: "listening_1", count: 6 }, { part: "listening_2", count: 25 }, { part: "listening_3", count: 39 }, { part: "listening_4", count: 30 },
];
const READING: Block[] = [{ part: "reading_5", count: 30 }, { part: "reading_6", count: 16 }, { part: "reading_7", count: 54 }];
/** Khoảng một phần tư đề, giữ đủ bảy phần. */
const MINI: Block[] = [
  { part: "listening_1", count: 2 }, { part: "listening_2", count: 6 }, { part: "listening_3", count: 6 }, { part: "listening_4", count: 6 },
  { part: "reading_5", count: 12 }, { part: "reading_6", count: 4 }, { part: "reading_7", count: 12 },
];
export const BLUEPRINT: Record<ExamKind, Block[]> = { full: [...LISTENING, ...READING], mini: MINI, listening: LISTENING, reading: READING };

/** Thời gian Reading. Mini Test giữ nhịp như đề thật: 45 giây mỗi câu. */
export const READING_MINUTES: Record<ExamKind, number> = { full: 75, mini: 21, listening: 0, reading: 75 };
/** Bài có cả hai phần, làm Listening trước rồi mới sang Reading. */
export const hasBothSections = (kind: ExamKind) => kind === "full" || kind === "mini";
/** Số câu của một bài thi. */
export const examSize = (kind: ExamKind) => BLUEPRINT[kind].reduce((n, b) => n + b.count, 0);
/** Đề thật: 5 bài đôi và bài ba, còn lại là bài đơn. */
export const PART_7 = { doubles: 2, triples: 3, singleQuestions: 29 };

export const EXAM_INFO: Record<ExamKind, { label: string; badge: string; minutes: number; detail: string }> = {
  full: { label: "Trọn bộ", badge: "Full Test", minutes: 120, detail: "Đủ bảy phần như đề thật: Listening khoảng 45 phút, rồi Reading 75 phút." },
  mini: { label: "Mini Test", badge: "Mini Test", minutes: 30, detail: "Đủ bảy phần nhưng ngắn, hợp khi bạn chỉ có nửa tiếng." },
  listening: { label: "Chỉ Listening", badge: "Listening", minutes: 45, detail: "Part 1 đến Part 4. Mỗi bài chỉ được nghe một lần." },
  reading: { label: "Chỉ Reading", badge: "Reading", minutes: 75, detail: "Part 5 đến Part 7, tự nộp khi hết giờ." },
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

/** Thời gian trả lời một câu, theo đề mẫu của ETS: 5 giây ở Part 1 và 2, 8 giây ở Part 3 và 4, 12 giây với câu phải xem bảng. */
export const answerTime = (q: Pick<PublicQuestion, "groupId" | "prompt">) => (!q.groupId ? 5 : q.prompt?.startsWith("Look at the graphic") ? 12 : 8);
/** Tổng thời gian trả lời của cả bài. */
export const answerSeconds = (unit: ExamUnit) => unit.questions.reduce((n, q) => n + answerTime(q), 0);

/**
 * Điểm ước lượng cho mỗi 10 câu đúng. ETS không công bố bảng quy đổi và mỗi đề có bảng riêng,
 * nên đây chỉ là đường cong gần đúng: hiện số nào cũng phải kèm khoảng và ghi rõ là ước lượng.
 */
const CURVE = {
  listening: [5, 30, 85, 130, 185, 245, 300, 350, 405, 455, 495],
  reading: [5, 15, 55, 105, 160, 215, 275, 335, 385, 440, 495],
};
const MARGIN = 25;
export type Section = keyof typeof CURVE;
export type Range = { low: number; high: number };

const round = (n: number) => Math.min(495, Math.max(5, Math.round(n / 5) * 5));

function onCurve(section: Section, right: number, total: number) {
  const step = total ? Math.min(Math.max(right / total, 0), 1) * 10 : 0;
  const base = Math.min(Math.floor(step), 9);
  const curve = CURVE[section];
  return curve[base] + (curve[base + 1] - curve[base]) * (step - base);
}

/** Một con số ở giữa khoảng ước lượng, từ 5 đến 495. */
export const scorePoint = (section: Section, right: number, total: number) => round(onCurve(section, right, total));

export function scoreRange(section: Section, right: number, total: number): Range {
  const middle = onCurve(section, right, total);
  // Ít câu thì ước lượng kém chắc hơn, nên khoảng điểm phải rộng hơn.
  const margin = MARGIN * Math.sqrt(100 / (total || 100));
  return { low: round(middle - margin), high: round(middle + margin) };
}
export const addRanges = (ranges: Range[]): Range => ({
  low: ranges.reduce((n, r) => n + r.low, 0), high: ranges.reduce((n, r) => n + r.high, 0),
});

type SectionScore = { section: Section; right: number; total: number };

/** Khoảng bao nhiêu câu đúng nữa thì tới mục tiêu, nếu luyện đều, phần yếu hơn trước. */
export function moreRightNeeded(target: number, sections: SectionScore[]) {
  const now = sections.map((s) => ({ ...s }));
  const score = () => now.reduce((n, s) => n + scorePoint(s.section, s.right, s.total), 0);
  let more = 0;
  while (score() < target) {
    const next = now.filter((s) => s.right < s.total).sort((a, b) => a.right / a.total - b.right / b.total)[0];
    if (!next) break;
    next.right++;
    more++;
  }
  return more;
}
