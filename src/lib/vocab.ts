import type { Word } from "@/content/word";

// Logic học từ, không đụng database và mạng: dùng cả ở máy chủ, trình duyệt và trong test.

/**
 * Bốn kỹ năng của mỗi từ, từ dễ đến khó. Mỗi kỹ năng có lịch ôn riêng, vì một người có thể nhớ nghĩa
 * nhưng nghe không ra hoặc viết sai. Đúng ở mức này thì mở mức kế tiếp; sai thì ôn lại mức ngay trước.
 */
export const SKILLS = ["meaning", "listening", "usage", "spelling"] as const;
export type Skill = (typeof SKILLS)[number];
export const SKILL_LABEL: Record<Skill, string> = {
  meaning: "Nhớ nghĩa", listening: "Nghe ra từ", usage: "Dùng trong câu", spelling: "Viết đúng chính tả",
};

export const MODES = ["flashcard", "mcq", "match", "listen", "sentence", "cloze", "part5", "dictation"] as const;
export type Mode = (typeof MODES)[number];
export const MODE_INFO: Record<Mode, { label: string; hint: string; skill: Skill }> = {
  flashcard: { label: "Thẻ ghi nhớ", hint: "Xem từ, nhớ lại nghĩa", skill: "meaning" },
  mcq: { label: "Chọn nghĩa", hint: "Bốn lựa chọn", skill: "meaning" },
  match: { label: "Tìm cặp", hint: "Ghép từ với nghĩa", skill: "meaning" },
  listen: { label: "Nghe chọn nghĩa", hint: "Nghe trước, chọn sau", skill: "listening" },
  sentence: { label: "Nghe câu", hint: "Nhận ra từ trong câu nói", skill: "listening" },
  cloze: { label: "Điền từ", hint: "Gõ từ còn thiếu trong câu", skill: "usage" },
  part5: { label: "Câu kiểu Part 5", hint: "Chọn từ đúng như đề thi", skill: "usage" },
  dictation: { label: "Nghe chính tả", hint: "Nghe rồi gõ lại", skill: "spelling" },
};

/** Các dạng bài dùng khi đến lượt ôn một kỹ năng; mỗi lần chọn một dạng để không học vẹt theo khuôn. */
const REVIEW_MODES: Record<Skill, readonly Exclude<Mode, "match" | "flashcard">[]> = {
  meaning: ["mcq"], listening: ["listen", "sentence"], usage: ["cloze", "part5"], spelling: ["dictation"],
};

/** Từ này có làm được dạng bài này không. */
export const supports = (mode: Mode, word: Word) => mode !== "part5" || word.question !== undefined;

export type Exercise =
  /** `intro`: lần đầu gặp từ, chỉ xem chứ chưa chấm. */
  | { mode: "flashcard"; word: Word; intro: boolean }
  | { mode: "mcq" | "listen"; word: Word; choices: string[]; answer: number }
  /** Nghe câu ví dụ, chọn từ có trong câu. */
  | { mode: "sentence"; word: Word; choices: string[]; answer: number }
  | { mode: "part5"; word: Word; sentence: string; choices: string[]; answer: number; why: string }
  | { mode: "cloze"; word: Word; cloze: Cloze }
  | { mode: "dictation"; word: Word }
  /** `meanings` là mã từ theo thứ tự hiển thị ở cột nghĩa. */
  | { mode: "match"; words: Word[]; meanings: string[] };

export type Random = () => number;

export function shuffle<T>(items: readonly T[], random: Random): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const topicOf = (word: Word) => word.id.split("/")[0];
const senses = (word: Word) => word.meaning.replace(/\([^)]*\)/g, "").toLowerCase().split(/[,;]/).map((s) => s.trim()).filter(Boolean);

/** Nghĩa sai để làm nhiễu: ưu tiên cùng chủ đề và cùng loại từ, không bao giờ trùng nghĩa hoặc định nghĩa với đáp án. */
export function pickDistractors(word: Word, pool: readonly Word[], count: number, random: Random): Word[] {
  const taken = new Set(senses(word));
  const rank = (w: Word) => (w.pos === word.pos ? 0 : 2) + (topicOf(w) === topicOf(word) ? 0 : 1);
  const defined = new Set([word.definition]);
  const picked: Word[] = [];
  // Chia rổ theo độ ưu tiên thay vì sắp xếp, vì bộ từ có hàng nghìn từ.
  const baskets: Word[][] = [[], [], [], []];
  for (const w of shuffle(pool, random)) baskets[rank(w)].push(w);
  for (const candidate of baskets.flat()) {
    if (picked.length === count) break;
    const own = senses(candidate);
    if (candidate.id === word.id || (candidate.definition && defined.has(candidate.definition)) || own.some((s) => taken.has(s))) continue;
    own.forEach((s) => taken.add(s));
    defined.add(candidate.definition);
    picked.push(candidate);
  }
  return picked;
}

/** Số lần thêm, bớt, đổi chữ cái để từ này thành từ kia. */
function editDistance(a: string, b: string) {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    row = next;
  }
  return row[b.length];
}

/** Từ viết gần giống, để người học phải nghe kỹ. Bỏ những từ cũng có mặt trong câu. */
export function similarWords(word: Word, pool: readonly Word[], count: number): Word[] {
  const sentence = word.examples[0].en.toLowerCase();
  // Collocation chỉ so với collocation: từ đơn không gây nhầm được với cả cụm.
  return pool.filter((w) => w.id !== word.id && !w.key === !word.key && !sentence.includes(w.word.slice(0, 4).toLowerCase()))
    .map((w) => ({ w, distance: editDistance(w.word, word.word) / Math.max(w.word.length, word.word.length) }))
    .sort((a, b) => a.distance - b.distance).slice(0, count).map(({ w }) => w);
}

export type Cloze = { before: string; target: string; after: string; translation: string };

/** Tạo câu điền từ từ câu ví dụ có chứa đúng dạng gốc của từ. */
export function makeCloze(word: Word, random: Random): Cloze {
  // Collocation chỉ che phần hay sai, phần còn lại của cụm là gợi ý.
  if (word.key && word.question) {
    const [before, after] = word.question.sentence.split("___");
    const { en, vi } = word.examples[0];
    return { before, target: en.slice(before.length, en.length - after.length), after, translation: vi };
  }
  const pattern = new RegExp(`(?<!\\p{L})${word.word}(?!\\p{L})`, "iu");
  for (const { en, vi } of shuffle(word.examples, random)) {
    const found = pattern.exec(en);
    if (found) {
      return { before: en.slice(0, found.index), target: found[0], after: en.slice(found.index + found[0].length), translation: vi };
    }
  }
  throw new Error(`Không có câu ví dụ chứa đúng từ: ${word.word}`);
}

/** Bỏ qua khác biệt hoa thường, dấu và khoảng trắng thừa khi so câu trả lời gõ tay. */
export function normalizeAnswer(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim().replace(/\s+/g, " ");
}
export const sameWord = (typed: string, target: string) => normalizeAnswer(typed) === normalizeAnswer(target);

export type LetterDiff = { letter: string; kind: "ok" | "wrong" | "missing" }[];

/** So từng chữ cái: `wrong` là chữ gõ thừa hoặc sai, `missing` là chữ còn thiếu. */
export function diffLetters(typed: string, target: string): LetterDiff {
  const a = [...normalizeAnswer(typed)];
  const b = [...normalizeAnswer(target)];
  // Dãy con chung dài nhất, tính từ cuối lên.
  const length = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) {
    for (let j = b.length - 1; j >= 0; j--) {
      length[i][j] = a[i] === b[j] ? length[i + 1][j + 1] + 1 : Math.max(length[i + 1][j], length[i][j + 1]);
    }
  }
  const out: LetterDiff = [];
  let i = 0;
  let j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      out.push({ letter: a[i], kind: "ok" });
      i++;
      j++;
    } else if (i < a.length && (j === b.length || length[i + 1][j] >= length[i][j + 1])) {
      out.push({ letter: a[i++], kind: "wrong" });
    } else {
      out.push({ letter: b[j++], kind: "missing" });
    }
  }
  return out;
}

/** Gợi ý tăng dần cho bài điền từ. */
export function clozeHint(word: Word, target: string, level: number): string {
  if (level <= 0) return "";
  const letters = [...target];
  const shape = `${letters[0]}${" _".repeat(letters.length - 1)}`;
  if (level === 1) return `Bắt đầu bằng chữ "${letters[0]}"`;
  if (level === 2) return `${letters.length} chữ cái: ${shape}`;
  return `${letters.length} chữ cái: ${shape}. Nghĩa: ${word.meaning}`;
}
export const MAX_HINT = 3;

// ---------- Tạo bài ----------

function choiceExercise(mode: "mcq" | "listen", word: Word, pool: readonly Word[], random: Random): Exercise {
  const options = shuffle([word, ...pickDistractors(word, pool, 3, random)], random);
  return { mode, word, choices: options.map((w) => w.meaning), answer: options.indexOf(word) };
}

function singleExercise(mode: Exclude<Mode, "match">, word: Word, pool: readonly Word[], random: Random): Exercise {
  if (mode === "flashcard") return { mode, word, intro: false };
  if (mode === "cloze") return { mode, word, cloze: makeCloze(word, random) };
  if (mode === "dictation") return { mode, word };
  if (mode === "sentence") {
    const options = shuffle([word, ...similarWords(word, pool, 3)], random);
    return { mode, word, choices: options.map((w) => w.word), answer: options.indexOf(word) };
  }
  if (mode === "part5") {
    if (!word.question) throw new Error(`Từ chưa có câu kiểu Part 5: ${word.word}`);
    const { sentence, options, why } = word.question;
    const choices = shuffle(options, random);
    return { mode, word, sentence, choices, answer: choices.indexOf(options[0]), why };
  }
  return choiceExercise(mode, word, pool, random);
}

const MATCH_MAX = 6;
const sameSense = (a: Word, b: Word) => senses(a).some((s) => senses(b).includes(s));

/** Chia đều để không lượt nào chỉ có một, hai cặp. Hai từ cùng nghĩa (submit, hand in) không nằm chung một lượt. */
function matchRounds(words: readonly Word[], random: Random): Exercise[] {
  const count = Math.ceil(words.length / MATCH_MAX);
  const rounds: Word[][] = Array.from({ length: count }, () => []);
  for (const word of words) {
    const bySize = [...rounds].sort((a, b) => a.length - b.length);
    const free = bySize.find((round) => round.length < MATCH_MAX && !round.some((w) => sameSense(w, word)));
    if (free) free.push(word);
    else rounds.push([word]);
  }
  return rounds.map((round) => {
    return { mode: "match", words: round, meanings: shuffle(round, random).map((w) => w.id) };
  });
}

/** Luyện một dạng bài với một danh sách từ. */
export function buildPractice(mode: Mode, words: readonly Word[], pool: readonly Word[], random: Random): Exercise[] {
  const order = shuffle(words.filter((w) => supports(mode, w)), random);
  return mode === "match" ? matchRounds(order, random) : order.map((w) => singleExercise(mode, w, pool, random));
}

/** Bài kiểm tra đầu vào: lấy lần lượt mỗi chủ đề một từ cho đến khi đủ, để phủ đều. */
export function buildPlacement(topics: readonly (readonly Word[])[], count: number, pool: readonly Word[], random: Random) {
  const piles = topics.map((words) => shuffle(words, random));
  const picked: Word[] = [];
  for (let round = 0; picked.length < count && piles.some((p) => p.length > round); round++) {
    for (const pile of piles) if (pile[round] && picked.length < count) picked.push(pile[round]);
  }
  return picked.map((word) => {
    const options = shuffle([word, ...pickDistractors(word, pool, 3, random)], random);
    return { word, choices: options.map((w) => w.meaning), answer: options.indexOf(word) };
  });
}

const MAX_REVIEWS = 15;
const MAX_NEW = 10;
/** Một phiên khoảng chừng này lượt trả lời; từ mới tính hai lượt (xem rồi chọn nghĩa). */
const SESSION_LOAD = 24;
const MIN_MATCH = 4;

/**
 * Phiên học hằng ngày: ôn những gì đến hạn trước, rồi thêm từ mới nếu còn chỗ.
 * `due` xếp theo thứ tự cần ôn; mỗi từ chỉ xuất hiện một lần dù nhiều kỹ năng cùng đến hạn.
 */
export function buildDailySession(input: {
  due: { word: Word; skill: Skill }[]; fresh: readonly Word[]; pool: readonly Word[]; random: Random;
}): Exercise[] {
  const { fresh, pool, random } = input;
  const seen = new Set<string>();
  const due = input.due.filter(({ word }) => !seen.has(word.id) && seen.add(word.id)).slice(0, MAX_REVIEWS);
  const meaning = due.filter((d) => d.skill === "meaning");
  const matched = meaning.length >= MIN_MATCH ? meaning.slice(0, MATCH_MAX) : [];
  const rest = due.filter((d) => !matched.includes(d));
  const reviews: Exercise[] = [
    ...matchRounds(matched.map((d) => d.word), random),
    ...rest.map((d) => {
      const modes = REVIEW_MODES[d.skill].filter((mode) => supports(mode, d.word));
      return singleExercise(modes[Math.floor(random() * modes.length)], d.word, pool, random);
    }),
  ];
  const room = Math.min(MAX_NEW, Math.max(0, Math.floor((SESSION_LOAD - due.length) / 2)));
  const learning = fresh.filter((w) => !seen.has(w.id)).slice(0, room);
  const lessons: Exercise[] = [];
  // Học từng cụm năm từ: xem cả cụm, rồi kiểm tra ngay theo thứ tự khác.
  for (let i = 0; i < learning.length; i += 5) {
    const batch = learning.slice(i, i + 5);
    lessons.push(...batch.map((word) => ({ mode: "flashcard" as const, word, intro: true })));
    lessons.push(...shuffle(batch, random).map((word) => choiceExercise("mcq", word, pool, random)));
  }
  return [...reviews, ...lessons];
}

// ---------- Trạng thái của từ ----------

export const STATUSES = ["new", "learning", "remembered", "fading", "skipped"] as const;
export type WordStatus = (typeof STATUSES)[number];
export const STATUS_LABEL: Record<WordStatus, string> = {
  new: "Chưa học", learning: "Đang học", remembered: "Đã nhớ", fading: "Sắp quên", skipped: "Đã biết sẵn",
};
/** Trí nhớ về nghĩa dự kiến giữ được từ chừng này ngày thì coi là đã nhớ. */
const REMEMBERED_DAYS = 7;

export function wordStatus(states: { skill: Skill; stability: number; dueAt: Date }[], skipped: boolean, now: Date): WordStatus {
  if (skipped) return "skipped";
  if (!states.length) return "new";
  const meaning = states.find((s) => s.skill === "meaning");
  if (!meaning || meaning.stability < REMEMBERED_DAYS) return "learning";
  return meaning.dueAt <= now ? "fading" : "remembered";
}
