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

/** Câu Part 5 đổi chỗ trong từng đề: số câu cũ → số câu từ vựng soạn thêm. Câu cũ vẫn ở kho luyện tập. */
const PART_5_SWAPS = new Map<number, number>([
  [2, 697], [6, 693], [7, 695], [9, 696], [21, 694], [24, 692], [29, 691],
  [31, 698], [36, 702], [37, 701], [47, 700], [49, 699], [50, 705], [52, 704], [54, 703],
  [67, 710], [69, 706], [71, 709], [74, 708], [76, 707], [80, 711],
  [98, 712], [100, 715], [103, 714], [104, 713], [109, 716],
  [126, 721], [129, 717], [131, 720], [133, 719], [135, 718], [140, 722],
  [156, 727], [160, 723], [161, 726], [163, 725], [166, 724], [172, 728],
  [187, 733], [189, 729], [191, 732], [194, 731], [196, 730], [201, 734],
  [217, 739], [219, 735], [221, 738], [224, 737], [225, 736], [231, 740],
  [247, 745], [249, 741], [252, 744], [253, 743], [256, 742],
  [277, 750], [280, 746], [281, 749], [284, 748], [286, 747], [291, 751],
  [308, 756], [309, 752], [311, 755], [314, 754], [315, 753], [321, 757],
  [337, 762], [340, 758], [342, 761], [344, 760], [345, 759],
  [368, 767], [369, 763], [371, 766], [373, 765], [376, 764], [380, 768],
  [398, 773], [399, 769], [402, 772], [404, 771], [405, 770], [411, 774],
  [427, 779], [430, 775], [432, 778], [433, 777], [436, 776], [440, 780],
  [458, 785], [460, 781], [462, 784], [463, 783], [465, 782], [472, 786],
  [488, 791], [490, 787], [492, 790], [494, 789], [495, 788], [502, 792],
  [516, 797], [519, 793], [522, 796], [524, 795], [526, 794], [530, 798],
  [548, 803], [549, 799], [551, 802], [554, 801], [556, 800], [560, 804],
  [578, 809], [579, 805], [581, 808], [583, 807], [586, 806], [592, 810],
  [606, 815], [610, 811], [612, 814], [614, 813], [616, 812], [620, 816],
  [636, 821], [639, 817], [641, 820], [644, 819], [646, 818], [652, 822],
  [667, 827], [669, 823], [671, 826], [673, 825], [676, 824], [681, 828],
]);
/** Đề 1, 2, 3, 5 và 7: xếp bài có bảng biểu xuống cuối Part 3 và Part 4 như đề thật. Số là thứ tự bài trong dãy mã của đề. */
const GROUP_ORDER: Partial<Record<PartId, Record<number, number[]>>> = {
  listening_3: { 1: [1, 2, 3, 4, 5, 6, 7, 8, 10, 13, 9, 11, 12], 2: [1, 2, 3, 4, 6, 8, 9, 10, 12, 13, 5, 7, 11], 3: [1, 2, 4, 5, 7, 8, 9, 11, 12, 13, 3, 6, 10], 5: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 10, 11, 12], 7: [1, 2, 3, 4, 5, 6, 7, 8, 9, 13, 10, 11, 12] },
  listening_4: { 1: [2, 3, 4, 5, 7, 8, 9, 10, 1, 6], 2: [2, 3, 4, 5, 6, 8, 9, 10, 1, 7], 3: [1, 2, 3, 4, 7, 8, 9, 10, 5, 6] },
};

/** Mã câu lẻ hoặc mã bài của một phần trong đề số `number`, theo đúng thứ tự làm bài. */
export function examKeys(number: number, part: PartId): string[] {
  const range = RANGE[part];
  if (!range) return [];
  const order = GROUP_ORDER[part]?.[number] ?? Array.from({ length: range.size }, (_, i) => i + 1);
  return order.map((i) => {
    const id = (number - 1) * range.size + i;
    return `${range.prefix}-${String(part === "reading_5" ? PART_5_SWAPS.get(id) ?? id : id).padStart(range.digits, "0")}`;
  });
}

export const examParts = (kind: ExamKind) => BLUEPRINT[kind].map((b) => b.part);
/** Số văn bản trong một bài Part 7: bài nhiều văn bản được đánh dấu bằng dòng "[Text 1: ...]". */
export const textCount = (passage: string) => passage.match(/^\[Text \d/gm)?.length ?? 1;
export const examName = (label: string, number: number | null) => (number ? `Đề ${number}, ${label}` : label);
