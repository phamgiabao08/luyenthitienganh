import type { Trap } from "../../src/lib/traps";
import { exam2Listening } from "./exam2-listening";
import { exam2ShortTraps } from "./exam2-short";
import { exam3Listening, exam3ShortTraps } from "./exam3-listening";
import { exam4Listening, exam4ShortTraps } from "./exam4-listening";
import { exam5Listening, exam5ShortTraps } from "./exam5-listening";
import { exam6Listening, exam6ShortTraps } from "./exam6-listening";
import { exam7Listening, exam7ShortTraps } from "./exam7-listening";
import { exam8Listening, exam8ShortTraps } from "./exam8-listening";
import { exam9Listening, exam9ShortTraps } from "./exam9-listening";
import { exam10Listening, exam10ShortTraps } from "./exam10-listening";
import { exam11Listening, exam11ShortTraps } from "./exam11-listening";
import { exam12Listening, exam12ShortTraps } from "./exam12-listening";
import { exam13Listening, exam13ShortTraps } from "./exam13-listening";
import { exam14Listening, exam14ShortTraps } from "./exam14-listening";
import { exam15Listening, exam15ShortTraps } from "./exam15-listening";
import { exam16Listening, exam16ShortTraps } from "./exam16-listening";
import { exam17Listening, exam17ShortTraps } from "./exam17-listening";
import { exam18Listening, exam18ShortTraps } from "./exam18-listening";
import { exam19Listening, exam19ShortTraps } from "./exam19-listening";
import { exam20Listening, exam20ShortTraps } from "./exam20-listening";
import { exam21Listening, exam21ShortTraps } from "./exam21-listening";
import { exam22Listening, exam22ShortTraps } from "./exam22-listening";
import { exam23Listening, exam23ShortTraps } from "./exam23-listening";

/**
 * Nhãn bẫy của từng lựa chọn, mỗi ký tự ứng với một lựa chọn, "-" là đáp án đúng.
 * Part 1 đến 4 gắn bằng tay. Part 7 so lựa chọn với bài đọc. Part 5 và 6 đã phân loại theo kiến thức nên không có nhãn bẫy.
 */
const CODE: Record<string, Trap | ""> = {
  "-": "", a: "wrong_action", o: "absent_object", d: "wrong_state", s: "similar_sound", r: "repeated_word", t: "wrong_kind", y: "yes_no",
  l: "related_idea", m: "mentioned", w: "wrong_person", n: "not_stated", v: "common_meaning",
};

/** Mã câu lẻ, hoặc mã bài kèm ba câu cách nhau bằng dấu cách. */
const LABELS = `
p1-01 oa-o
p1-02 -aod
p1-03 aoa-
p1-04 a-da
p1-05 -oaa
p1-06 dd-o
p1-07 o-oa
p1-08 ado-
p1-09 -aoo
p1-10 oo-o
p2-01 t-y
p2-02 -ll
p2-03 tl-
p2-04 t-r
p2-05 -tl
p2-06 ss-
p2-07 -rl
p2-08 tt-
p2-09 l-s
p2-10 -rl
p2-11 -rs
p2-12 r-l
p2-13 ts-
p2-14 -sl
p2-15 t-s
p2-16 ty-
p2-17 -ts
p2-18 t-s
p2-19 -lr
p2-20 r-s
p2-21 lr-
p2-22 -yr
p2-23 t-s
p2-24 sr-
p2-25 -sl
p3-01 n-nn nnm- -nnm
p3-02 nm-n -mmn mmn-
p3-03 -mnn n-nn nn-n
p3-04 n-mn -mnn mnm-
p3-05 mnn- -mnn mm-n
p3-06 m-mn -mnn mmm-
p3-07 mn-n -nmn mnn-
p3-08 n-nn -nmn mn-m
p3-09 mmm- m-mn -mnm
p3-10 -nmm mn-n w-nn
p3-11 nnn- n-nm -nnn
p3-12 nn-n m-nn -mnm
p3-13 mnn- n-nn -mmm
p4-01 nm-n n-nn -nnn
p4-02 mnm- m-nm -nnn
p4-03 mn-n n-mn -mnm
p4-04 n-nn mn-m -mmn
p4-05 mnn- -mnn nn-m
p4-06 -nnn nn-n m-mn
p4-07 nnm- m-nm -nnn
p4-08 mn-m -mnm m-mm
p4-09 m-nm -nnm nnn-
p4-10 nnm- mm-n -mnm
`;

const manual = new Map((LABELS.trim() + exam2ShortTraps.trimEnd() + exam3ShortTraps + exam4ShortTraps + exam5ShortTraps + exam6ShortTraps + exam7ShortTraps + exam8ShortTraps + exam9ShortTraps + exam10ShortTraps + exam11ShortTraps + exam12ShortTraps + exam13ShortTraps + exam14ShortTraps + exam15ShortTraps + exam16ShortTraps + exam17ShortTraps + exam18ShortTraps + exam19ShortTraps + exam20ShortTraps + exam21ShortTraps + exam22ShortTraps + exam23ShortTraps).trim().split("\n").flatMap((line) => {
  const [key, ...codes] = line.split(" ");
  return codes.map((code, i): [string, string] => [/^p[12]-/.test(key) ? key : `${key}-${i + 1}`, code]);
}));
for (const g of [...exam2Listening, ...exam3Listening, ...exam4Listening, ...exam5Listening, ...exam6Listening, ...exam7Listening, ...exam8Listening, ...exam9Listening, ...exam10Listening, ...exam11Listening, ...exam12Listening, ...exam13Listening, ...exam14Listening, ...exam15Listening, ...exam16Listening, ...exam17Listening, ...exam18Listening, ...exam19Listening, ...exam20Listening, ...exam21Listening, ...exam22Listening, ...exam23Listening]) g.questions.forEach((q, i) => manual.set(`${g.key}-${i + 1}`, q.trap!));

const COMMON = new Set("this that with from they their will have been were what when where which about would could should there than then them more some your into only also other because after before under over company people".split(" "));
const stems = (text: string) => (text.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((w) => !COMMON.has(w)).map((w) => w.replace(/(ing|ed|es|s)$/, "").slice(0, 6));

type Labelled = { key: string; part: string; prompt: string; options: string[]; correctIndex: number | null; tag?: string; passage?: string };

export function trapsFor(q: Labelled): (Trap | "")[] {
  const code = manual.get(q.key);
  if (code) return [...code].map((c) => CODE[c]);
  // Câu nghe thay sau này (mã có chữ b) không gắn nhãn tay, nên suy nhãn từ lời thoại như Part 7.
  const renewed = q.part.startsWith("listening") && q.key.endsWith("b");
  if ((q.part !== "reading_7" && !renewed) || !q.passage || q.tag === "sentence_insertion") return [];
  if (/closest in meaning/i.test(q.prompt)) return q.options.map((_, i) => (i === q.correctIndex ? "" : "common_meaning"));
  const passage = new Set(stems(q.passage));
  const asked = new Set(stems(q.prompt));
  return q.options.map((option, i) => {
    if (i === q.correctIndex) return "";
    return stems(option).some((w) => passage.has(w) && !asked.has(w)) ? "mentioned" : "not_stated";
  });
}
