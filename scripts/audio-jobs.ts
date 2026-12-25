/** In ra danh sách audio cần tạo, dạng JSON, cho scripts/make-audio.py. */
import { audioPath, sentencePath, WORDS } from "../src/content/vocabulary";
import { dictationAudio } from "../src/content/dictation";
import { splitSentences } from "../src/lib/dictation";
import { questionAudio } from "../src/lib/speaking-rubric";
import { groups, questions } from "./bank";

/** `misread`: từ mà máy đọc sai, kèm phiên âm đúng để sửa. */
type Segment = { text: string; voice: string; pause: number; misread?: { word: string; ipa: string } };
type Job = { file: string; segments: Segment[] };

/** Hai người nói khác nhau, luân phiên giọng Mỹ và Anh. */
const PAIRS = [
  { man: "am_michael", woman: "af_heart" }, { man: "bm_george", woman: "af_bella" },
  { man: "am_puck", woman: "bf_emma" }, { man: "bm_fable", woman: "af_nicole" },
];

/** Từ mở rộng mà bộ phiên âm tự động đọc sai trọng âm hoặc sai nghĩa (ví dụ "resume" là hồ sơ xin việc). */
const MISREAD = new Set([
  "record", "detail", "conduct", "interrupt", "resume", "nominee", "seniority", "increase", "export", "compact", "recall",
  "transfer", "decrease", "escort", "update", "download", "upload", "complex", "insert", "rehabilitation", "refill",
  "frustrated", "gratuity", "culinary", "duplicate", "capsule", "coordinate", "live", "niche", "tear down", "drowsy", "outgoing",
]);

/** Gần giới hạn độ dài, mô hình đọc dồn và nuốt chữ, nên bài nói dài được chia thành từng cụm câu. */
function chunks(text: string, limit = 200): string[] {
  const out: string[] = [];
  for (const sentence of text.split(/(?<=[.!?])(?<!\b(?:Dr|Mr|Ms|Mrs|[AP]\.M)\.) /)) {
    const last = out.at(-1);
    if (last && last.length + sentence.length < limit) out[out.length - 1] = `${last} ${sentence}`;
    else out.push(sentence);
  }
  return out;
}

const jobs: Job[] = [];

questions.filter((q) => q.part === "listening_1").forEach((q, i) => {
  const pair = PAIRS[i % PAIRS.length];
  jobs.push({
    file: q.audioUrl!,
    segments: q.options!.map((option, k) => ({ text: `${"ABCD"[k]}. ${option}`, voice: i % 2 ? pair.man : pair.woman, pause: 0.7 })),
  });
});

questions.filter((q) => q.part === "listening_2").forEach((q, i) => {
  const pair = PAIRS[i % PAIRS.length];
  const [asker, answerer] = i % 2 ? [pair.woman, pair.man] : [pair.man, pair.woman];
  jobs.push({
    file: q.audioUrl!,
    segments: [
      { text: q.prompt, voice: asker, pause: 1 },
      ...q.options!.map((option, k) => ({ text: `${"ABC"[k]}. ${option}`, voice: answerer, pause: 0.6 })),
    ],
  });
});

questions.filter((q) => q.part === "speaking_picture").forEach((q, i) => {
  jobs.push({ file: q.audioUrl!, segments: [{ text: q.sampleAnswer!, voice: i % 2 ? PAIRS[0].woman : PAIRS[0].man, pause: 0.3 }] });
});

// Các dạng nói còn lại: bài mẫu, và với bài có câu hỏi thì mỗi câu hỏi một file do người khác giới đọc.
questions.filter((q) => ["speaking_read", "speaking_questions", "speaking_information", "speaking_opinion"].includes(q.part)).forEach((q, i) => {
  const pair = PAIRS[i % PAIRS.length];
  const [speaker, caller] = i % 2 ? [pair.woman, pair.man] : [pair.man, pair.woman];
  jobs.push({ file: q.audioUrl!, segments: q.sampleAnswer!.split("\n\n").flatMap((answer) => chunks(answer).map((text, k, all) => ({ text, voice: speaker, pause: k === all.length - 1 ? 0.9 : 0.35 }))) });
  q.options?.forEach((text, k) => jobs.push({ file: questionAudio(q.audioUrl!, k)!, segments: [{ text, voice: caller, pause: 0.2 }] }));
});

groups.filter((g) => g.audio).forEach((g, i) => {
  const pair = PAIRS[i % PAIRS.length];
  jobs.push({
    file: `/audio/${g.audio}.mp3`,
    segments: g.passage.split("\n").flatMap((line) => {
      const [, who, second, text] = line.match(/^(Man|Woman)( 2)?: (.+)$/)!;
      // Người thứ hai cùng giới dùng giọng của cặp kế tiếp.
      const { man, woman } = second ? PAIRS[(i + 1) % PAIRS.length] : pair;
      return chunks(text).map((chunk) => ({ text: chunk, voice: who === "Man" ? man : woman, pause: 0.4 }));
    }),
  });
});

// Chép chính tả: mỗi câu một file, cùng giọng với bài nghe gốc.
groups.filter((g) => g.audio).forEach((g, i) => {
  splitSentences(g.passage).forEach(({ speaker, text }, index) => {
    const { man, woman } = PAIRS[(speaker.endsWith("2") ? i + 1 : i) % PAIRS.length];
    jobs.push({ file: dictationAudio(g.key, index), segments: [{ text, voice: speaker.startsWith("Man") ? man : woman, pause: 0.15 }] });
  });
});

WORDS.forEach((word, i) => {
  const misread = word.id.startsWith("mo-rong") && MISREAD.has(word.word) ? { word: word.word, ipa: word.ipa } : undefined;
  jobs.push({ file: audioPath(word, "us"), segments: [{ text: word.word, voice: "af_heart", pause: 0.1, misread }] });
  jobs.push({ file: audioPath(word, "uk"), segments: [{ text: word.word, voice: "bf_emma", pause: 0.1, misread }] });
  // Câu ví dụ luân phiên tám giọng, để quen với nhiều người nói như trong đề thi.
  const pair = PAIRS[i % PAIRS.length];
  jobs.push({ file: sentencePath(word), segments: [{ text: word.examples[0].en, voice: i % 8 < 4 ? pair.woman : pair.man, pause: 0.2, misread }] });
});

console.log(JSON.stringify(jobs));
