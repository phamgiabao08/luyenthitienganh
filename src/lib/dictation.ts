// Chép chính tả Part 3 và 4: tách câu, so chữ và chọn chỗ trống. Không đụng database và mạng: dùng cả ở máy chủ, trình duyệt và trong test.

export type Line = { speaker: string; text: string };

const ABBREVIATION = /(?<=[.!?]["”]?)(?<!\b(?:Dr|Mr|Ms|Mrs|[AP]\.M)\.) /;
const wordCount = (text: string) => text.split(" ").length;

/** Tách lời thoại thành từng câu để nghe. Câu quá ngắn được ghép với câu cạnh nó trong cùng lượt nói. */
export function splitSentences(passage: string): Line[] {
  return passage.split("\n").flatMap((line) => {
    const [, speaker, text] = line.match(/^((?:Man|Woman)(?: 2)?): (.+)$/)!;
    const out: string[] = [];
    for (const sentence of text.split(ABBREVIATION)) {
      const last = out.at(-1);
      if (last && (wordCount(last) <= 3 || wordCount(sentence) <= 2) && wordCount(last) + wordCount(sentence) <= 16) out[out.length - 1] = `${last} ${sentence}`;
      else out.push(sentence);
    }
    return out.map((t) => ({ speaker, text: t }));
  });
}

// ---------- So chữ ----------

const ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split(" ");
const TENS = "zero ten twenty thirty forty fifty sixty seventy eighty ninety".split(" ");
const ORDINALS: Record<string, string> = {
  one: "first", two: "second", three: "third", five: "fifth", eight: "eighth", nine: "ninth", twelve: "twelfth", twenty: "twentieth", thirty: "thirtieth",
};

function spellNumber(n: number): string[] {
  if (n < 20) return [ONES[n]];
  if (n < 100) return [TENS[Math.floor(n / 10)], ...(n % 10 ? [ONES[n % 10]] : [])];
  // Năm: 1968 đọc là nineteen sixty-eight.
  if (n > 1100 && n < 2000 && n % 100 >= 10) return [...spellNumber(Math.floor(n / 100)), ...spellNumber(n % 100)];
  const [unit, name] = n < 1000 ? [100, "hundred"] : [1000, "thousand"];
  return [...spellNumber(Math.floor(n / unit)), name, ...(n % unit ? spellNumber(n % unit) : [])];
}

/** Cách viết khác của cùng một từ. */
const SAME: Record<string, string> = {
  website: "web site", websites: "web sites", coworker: "co worker", coworkers: "co workers", alright: "all right", ok: "okay", cannot: "can not",
  colour: "color", colours: "colors", grey: "gray", centre: "center", theatre: "theater", catalogue: "catalog", cancelled: "canceled",
  harbour: "harbor", neighbour: "neighbor", neighbours: "neighbors", favourite: "favorite", programme: "program", jewellery: "jewelry",
  mister: "mr", doctor: "dr", miss: "ms", hm: "hmm", "can't": "can not", "won't": "will not", "let's": "let us",
};
/** Dạng rút gọn chỉ có một cách hiểu. "He'd" có thể là had hoặc would nên giữ nguyên. */
const EXPAND: [RegExp, string][] = [
  [/n't$/, " not"], [/'re$/, " are"], [/'ve$/, " have"], [/'ll$/, " will"], [/^i'm$/, "i am"], [/^(it|that|there|here|what|where|he|she|who|how)'s$/, "$1 is"],
];

/** Đưa một chữ về các phần nhỏ để so, sao cho mọi cách viết đúng đều cho kết quả như nhau. */
function parts(raw: string): string[] {
  let word = raw.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’‘`]/g, "'");
  word = word.replace(/^\$([\d,.]+)$/, "$1 dollars").replace(/%/, " percent").replace(/\be-mail/, "email").replace(/\b([ap])\.m\.?/, " $1m").replace(/(\d),(?=\d{3})/g, "$1");
  return word.split(/[\s:\-–—/]+/).flatMap((piece) => {
    let p = piece.replace(/^[^a-z0-9]+|[^a-z0-9]+$/g, "");
    const digits = p.match(/^(\d{1,6})(st|nd|rd|th|am|pm)?$/);
    if (digits) {
      const spelled = spellNumber(Number(digits[1]));
      if (digits[2]?.endsWith("m")) return [...spelled, digits[2]];
      if (digits[2]) spelled.push(ordinal(spelled.pop()!));
      return spelled;
    }
    p = SAME[p] ?? p;
    for (const [pattern, full] of EXPAND) p = p.replace(pattern, full);
    return p.split(" ").filter(Boolean);
  });
}
const ordinal = (word: string) => ORDINALS[word] ?? (word.endsWith("y") ? `${word.slice(0, -1)}ieth` : `${word}th`);

export type Token = { show: string; parts: string[] };

export function tokenize(text: string): Token[] {
  const tokens = text.trim().split(/\s+/).filter(Boolean).map((show) => ({ show, parts: parts(show) }));
  // "A hundred and eighty" và "180" là một.
  const flat = tokens.flatMap((t) => t.parts.map((_, i) => ({ t, i })));
  const word = (k: number) => (flat[k] ? flat[k].t.parts[flat[k].i] : "");
  const drop: number[] = [];
  for (let k = 0; k < flat.length; k++) {
    if (word(k) === "a" && /^(hundred|thousand)$/.test(word(k + 1))) flat[k].t.parts[flat[k].i] = "one";
    if (word(k) === "and" && word(k - 1) === "hundred" && [...ONES, ...TENS].includes(word(k + 1))) drop.push(k);
  }
  for (const k of drop.reverse()) flat[k].t.parts.splice(flat[k].i, 1);
  return tokens;
}

/** "4 7 2 9" gõ liền thành "4729", hoặc "555-0176", cũng tính là đúng. */
function splitDigits(typed: string, target: string) {
  for (const run of target.match(/\d(?:,? \d){2,}/g) ?? []) {
    const digits = run.match(/\d/g)!;
    typed = typed.replace(new RegExp(digits.join("[\\s,.-]*")), digits.join(" "));
  }
  return typed;
}

export type Heard = { show: string; ok: boolean; /** Chữ người học gõ ở đúng chỗ này. */ typed?: string }[];

/** So câu gõ với câu gốc theo từng từ. Bỏ qua hoa thường, dấu câu và cách viết số. */
export function compareSentence(typed: string, target: string): Heard {
  const tokens = tokenize(target);
  const b = tokens.flatMap((t, token) => t.parts.map((part) => ({ part, token })));
  const a = tokenize(splitDigits(typed, target)).flatMap((t) => t.parts);
  const length = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) length[i][j] = a[i] === b[j].part ? length[i + 1][j + 1] + 1 : Math.max(length[i + 1][j], length[i][j + 1]);
  }
  const out: Heard = tokens.map((t) => ({ show: t.show, ok: true }));
  let extra: string[] = [];
  let missing: number[] = [];
  const close = () => {
    const wrong = [...new Set(missing.map((j) => b[j].token))];
    wrong.forEach((token, k) => {
      out[token].ok = false;
      const got = missing.length === extra.length ? missing.flatMap((j, n) => (b[j].token === token ? [extra[n]] : [])).join(" ") : wrong.length === 1 ? extra.join(" ") : wrong.length === extra.length ? extra[k] : "";
      if (got) out[token].typed = got;
    });
    extra = [];
    missing = [];
  };
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j].part) {
      close();
      i++;
      j++;
    } else if (i < a.length && (j === b.length || length[i + 1][j] >= length[i][j + 1])) extra.push(a[i++]);
    else missing.push(j++);
  }
  close();
  return out;
}

// ---------- Bài chép ----------

export const LEVELS = ["dien-tu", "ca-cau"] as const;
export type DictationLevel = (typeof LEVELS)[number];
export const LEVEL_INFO: Record<DictationLevel, { label: string; hint: string }> = {
  "dien-tu": { label: "Điền từ", hint: "Câu đã có sẵn, bạn gõ những từ còn thiếu. Hợp khi mới bắt đầu." },
  "ca-cau": { label: "Gõ cả câu", hint: "Nghe rồi gõ lại toàn bộ câu." },
};

/** Từ trong kho từ vựng ứng với một chữ trong câu. */
export type DictationWord = { id: string; word: string; ipa: string; meaning: string };
export type DictationSentence = {
  speaker: string; text: string; audio: string;
  /** Vị trí các chữ là tên riêng: cho xem trước và không tính điểm. */
  names: number[];
  /** Vị trí các chữ bị giấu ở mức điền từ. */
  blanks: number[];
  /** Vị trí chữ và từ vựng tương ứng. */
  words: Record<number, DictationWord>;
};

/** Giấu khoảng một phần tư câu, rải đều, ưu tiên chữ có trong kho từ vựng. */
export function chooseBlanks(tokens: readonly Token[], names: readonly number[], known: readonly number[]): number[] {
  const single = (min: number) => tokens.flatMap((t, i) => (t.parts.length === 1 && t.parts[0].length >= min && /^[a-z]+$/.test(t.parts[0]) && !names.includes(i) ? [i] : []));
  const usable = single(3).length ? single(3) : single(1);
  const want = Math.min(4, Math.max(1, Math.round(tokens.length / 4)));
  const score = (i: number) => (known.includes(i) ? 10 : 0) + tokens[i].parts[0].length;
  const picked: number[] = [];
  for (const i of [...usable].sort((x, y) => score(y) - score(x))) {
    if (picked.length < want && !picked.some((p) => Math.abs(p - i) < 2)) picked.push(i);
  }
  return picked.sort((x, y) => x - y);
}
