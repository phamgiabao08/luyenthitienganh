import { BLUEPRINT, type ExamKind } from "./exam";
import type { PartId } from "./taxonomy";

/** Số đề có câu cố định. Tăng lên khi ngân hàng có thêm trọn một đề; lib.test.ts kiểm tra từng đề đủ 200 câu. */
export const EXAM_COUNT = 23;
export const EXAM_NUMBERS = Array.from({ length: EXAM_COUNT }, (_, i) => i + 1);

/** Mỗi đề lấy một dãy mã liền nhau trong ngân hàng: số câu lẻ, hoặc số bài với phần có bài dùng chung. */
const RANGE: Partial<Record<PartId, { prefix: string; size: number; digits: number }>> = {
  listening_1: { prefix: "p1", size: 6, digits: 2 }, listening_2: { prefix: "p2", size: 25, digits: 2 },
  listening_3: { prefix: "p3", size: 13, digits: 2 }, listening_4: { prefix: "p4", size: 10, digits: 2 },
  reading_5: { prefix: "p5", size: 30, digits: 3 }, reading_6: { prefix: "p6", size: 4, digits: 2 }, reading_7: { prefix: "p7", size: 15, digits: 2 },
};

/** Mã câu lẻ hoặc mã bài của một phần trong đề số `number`, theo đúng thứ tự làm bài. */
export function examKeys(number: number, part: PartId): string[] {
  const range = RANGE[part];
  if (!range) return [];
  return Array.from({ length: range.size }, (_, i) => `${range.prefix}-${String((number - 1) * range.size + i + 1).padStart(range.digits, "0")}`);
}

export const examParts = (kind: ExamKind) => BLUEPRINT[kind].map((b) => b.part);
/** Số văn bản trong một bài Part 7: bài nhiều văn bản được đánh dấu bằng dòng "[Text 1: ...]". */
export const textCount = (passage: string) => passage.match(/^\[Text \d/gm)?.length ?? 1;
export const examName = (label: string, number: number | null) => (number ? `Đề ${number}, ${label}` : label);
