/** In ra danh sách audio cần tạo, dạng JSON, cho scripts/make-audio.py. */
import { audioPath, sentencePath, WORDS } from "../src/content/vocabulary";
import { groups, questions } from "./bank";

type Segment = { text: string; voice: string; pause: number };
type Job = { file: string; segments: Segment[] };

/** Hai người nói khác nhau, luân phiên giọng Mỹ và Anh. */
const PAIRS = [
  { man: "am_michael", woman: "af_heart" }, { man: "bm_george", woman: "af_bella" },
  { man: "am_puck", woman: "bf_emma" }, { man: "bm_fable", woman: "af_nicole" },
];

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

groups.filter((g) => g.audio).forEach((g, i) => {
  const pair = PAIRS[i % PAIRS.length];
  jobs.push({
    file: `/audio/${g.audio}.mp3`,
    segments: g.passage.split("\n").map((line) => {
      const [, who, second, text] = line.match(/^(Man|Woman)( 2)?: (.+)$/)!;
      // Người thứ hai cùng giới dùng giọng của cặp kế tiếp.
      const { man, woman } = second ? PAIRS[(i + 1) % PAIRS.length] : pair;
      return { text, voice: who === "Man" ? man : woman, pause: 0.4 };
    }),
  });
});

WORDS.forEach((word, i) => {
  jobs.push({ file: audioPath(word, "us"), segments: [{ text: word.word, voice: "af_heart", pause: 0.1 }] });
  jobs.push({ file: audioPath(word, "uk"), segments: [{ text: word.word, voice: "bf_emma", pause: 0.1 }] });
  // Câu ví dụ luân phiên tám giọng, để quen với nhiều người nói như trong đề thi.
  const pair = PAIRS[i % PAIRS.length];
  jobs.push({ file: sentencePath(word), segments: [{ text: word.examples[0].en, voice: i % 8 < 4 ? pair.woman : pair.man, pause: 0.2 }] });
});

console.log(JSON.stringify(jobs));
