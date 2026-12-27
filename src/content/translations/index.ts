import { EXAM_4, EXAM_4_SENTENCES } from "./exam4";
import { EXAM_5, EXAM_5_SENTENCES } from "./exam5";
import { EXAM_6, EXAM_6_SENTENCES } from "./exam6";
import { EXAM_7, EXAM_7_SENTENCES } from "./exam7";
import { EXAM_8, EXAM_8_SENTENCES } from "./exam8";
import { EXAM_9, EXAM_9_SENTENCES } from "./exam9";
import { EXAM_10, EXAM_10_SENTENCES } from "./exam10";
import { EXAM_11, EXAM_11_SENTENCES } from "./exam11";
import { EXAM_12, EXAM_12_SENTENCES } from "./exam12";
import { EXAM_13, EXAM_13_SENTENCES } from "./exam13";
import { EXAM_14, EXAM_14_SENTENCES } from "./exam14";
import { EXAM_15, EXAM_15_SENTENCES } from "./exam15";
import { EXAM_16, EXAM_16_SENTENCES } from "./exam16";
import { EXAM_17, EXAM_17_SENTENCES } from "./exam17";
import { EXAM_18, EXAM_18_SENTENCES } from "./exam18";
import { EXAM_19, EXAM_19_SENTENCES } from "./exam19";
import { EXAM_20, EXAM_20_SENTENCES } from "./exam20";
import { EXAM_21, EXAM_21_SENTENCES } from "./exam21";
import { EXAM_22, EXAM_22_SENTENCES } from "./exam22";
import { EXAM_23, EXAM_23_SENTENCES } from "./exam23";
import { PART_3 } from "./part3";
import { PART_4 } from "./part4";
import { PART_5_VOCABULARY } from "./part5-vocabulary";
import { PART_6 } from "./part6";
import { PART_7A } from "./part7a";
import { PART_7B } from "./part7b";
import { SENTENCES } from "./sentences";

/** Bản dịch tra theo mã cố định của bài và câu trong ngân hàng, nên không cần thêm cột trong cơ sở dữ liệu. */
export const PASSAGES = new Map(
  [PART_3, PART_4, PART_6, PART_7A, PART_7B, EXAM_4, EXAM_5, EXAM_6, EXAM_7, EXAM_8, EXAM_9, EXAM_10, EXAM_11, EXAM_12, EXAM_13, EXAM_14, EXAM_15, EXAM_16, EXAM_17, EXAM_18, EXAM_19, EXAM_20, EXAM_21, EXAM_22, EXAM_23].flatMap((text) => text.trim().split(/^#/m).slice(1)).map((entry): [string, string] => {
    const end = entry.indexOf("\n");
    return [entry.slice(0, end), entry.slice(end + 1).trim()];
  }),
);

export const LINES = new Map(
  (SENTENCES.trim() + EXAM_4_SENTENCES.trimEnd() + EXAM_5_SENTENCES.trimEnd() + EXAM_6_SENTENCES.trimEnd() + EXAM_7_SENTENCES.trimEnd() + EXAM_8_SENTENCES.trimEnd() + EXAM_9_SENTENCES.trimEnd() + EXAM_10_SENTENCES.trimEnd() + EXAM_11_SENTENCES.trimEnd() + EXAM_12_SENTENCES.trimEnd() + EXAM_13_SENTENCES.trimEnd() + EXAM_14_SENTENCES.trimEnd() + EXAM_15_SENTENCES.trimEnd() + EXAM_16_SENTENCES.trimEnd() + EXAM_17_SENTENCES.trimEnd() + EXAM_18_SENTENCES.trimEnd() + EXAM_19_SENTENCES.trimEnd() + EXAM_20_SENTENCES.trimEnd() + EXAM_21_SENTENCES.trimEnd() + EXAM_22_SENTENCES.trimEnd() + EXAM_23_SENTENCES.trimEnd() + PART_5_VOCABULARY.trimEnd()).split("\n").map((line): [string, string[]] => {
    const [key, ...rest] = line.split("|");
    return [key, rest];
  }),
);

/** Hội thoại chia theo lượt nói, các bài khác chia theo đoạn. */
export const pieces = (key: string, text: string) => text.trim().split(key.startsWith("p3-") ? "\n" : /\n\n+/);

export type Pair = { en: string; vi: string };

/** Ghép từng đoạn với bản dịch. Bài đã bị sửa nên không còn khớp số đoạn thì để cả bản dịch ở cuối. */
export function translatePassage(key: string | null, passage: string): Pair[] | null {
  const translation = key && PASSAGES.get(key);
  if (!translation) return null;
  const en = pieces(key, passage);
  const vi = pieces(key, translation);
  return en.length === vi.length ? en.map((text, i) => ({ en: text, vi: vi[i] })) : [{ en: passage, vi: translation }];
}
