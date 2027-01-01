/** In ra danh sách audio cần tạo, dạng JSON, cho scripts/make-audio.py. */
import { audioPath, sentencePath, WORDS } from "../src/content/vocabulary";
import { confusedId, ONLY_IN_PAIRS } from "../src/content/confused-words";
import { dictationAudio } from "../src/content/dictation";
import { splitSentences } from "../src/lib/dictation";
import { questionAudio } from "../src/lib/speaking-rubric";
import { KOKORO_PAIRS, listeningPair, pictureVoice, speakerVoice } from "../src/content/voices";
import {
  DIRECTION_SCRIPT, directionAudio, type DirectedPart, END_SCRIPT, endAudio, introAudio, NARRATOR, numberAudio, passageKind, pictureNumberAudio,
  SOUND_CHECK, soundCheckAudio, spokenQuestionAudio,
} from "../src/content/listening-script";
import { BLUEPRINT } from "../src/lib/exam";
import { EXAM_NUMBERS, examKeys } from "../src/lib/exam-sets";
import { groups, questions } from "./bank";

/** `misread`: từ mà máy đọc sai, kèm phiên âm đúng để sửa. */
/** `speed`: chỉ ghi khi phải đọc chậm hơn bình thường (0,95) mới nghe rõ. */
type Segment = { text: string; voice: string; pause: number; speed?: number; misread?: { word: string; ipa: string } };
type Job = { file: string; segments: Segment[] };

/** Bài nói mẫu và câu ví dụ chỉ dùng giọng Mỹ, Anh. */
const PAIRS = KOKORO_PAIRS;

/** Từ mở rộng mà bộ phiên âm tự động đọc sai trọng âm hoặc sai nghĩa (ví dụ "resume" là hồ sơ xin việc). */
const MISREAD = new Set([
  "record", "detail", "conduct", "interrupt", "resume", "nominee", "seniority", "increase", "export", "compact", "recall",
  "transfer", "decrease", "escort", "update", "download", "upload", "complex", "insert", "rehabilitation", "refill",
  "frustrated", "gratuity", "culinary", "duplicate", "capsule", "coordinate", "live", "niche", "tear down", "drowsy", "outgoing",
]);

/** Tương tự với bộ thông dụng: từ vừa là danh từ vừa là động từ, máy hay chọn nhầm cách đọc. */
const COMMON_MISREAD = new Set(["alternate", "outright", "exploit", "outsource", "affiliate", "suspect", "advocate", "close", "tear", "construct", "extract"]);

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

/** Câu hỏi mà ở tốc độ thường máy đọc dính chữ. */
const SLOWER: Record<string, number> = {
  "p3-148-2": 0.76, "p3-181-2": 0.76, "p3-188-2": 0.76, "p3-217-2": 0.76, "p3-237-2": 0.76, "p3-254-2": 0.76, "p4-116-3": 0.76, "p4-223-3": 0.76, "p4-39-3": 0.76, "p4-92-3": 0.76,
  "p4-104-3": 0.82, "p4-34-2": 0.82, "p4-67-1": 0.82,
  "p3-52-1": 0.88, "p4-103-1": 0.88, "p4-108-1": 0.88, "p4-133-1": 0.88, "p4-146-2": 0.88, "p4-172-3": 0.88,
};

const jobs: Job[] = [];
const numberJobs = new Set<string>();

questions.filter((q) => q.part === "listening_1").forEach((q, i) => {
  const voice = pictureVoice(i);
  jobs.push({
    file: q.audioUrl!,
    segments: q.options!.map((option, k) => ({ text: `${"ABCD"[k]}. ${option}`, voice, pause: 0.7 })),
  });
});

questions.filter((q) => q.part === "listening_2").forEach((q, i) => {
  // p2-60: giọng Canada đọc "At this hour" không rõ, nên dùng cặp giọng kế tiếp.
  const pair = listeningPair(q.key === "p2-60" ? i + 1 : i);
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
  jobs.push({
    file: `/audio/${g.audio}.mp3`,
    segments: g.passage.split("\n").flatMap((line) => {
      const [, speaker, text] = line.match(/^((?:Man|Woman)(?: 2)?): (.+)$/)!;
      return chunks(text).map((chunk) => ({ text: chunk, voice: speakerVoice(i, speaker), pause: 0.4 }));
    }),
  });
});

// Người dẫn trong phòng thi: hướng dẫn, số câu, lời giới thiệu và ba câu hỏi của mỗi bài nghe Part 3, 4.
const narrate = (file: string, text: string, pause = 0.3, speed?: number) => jobs.push({ file, segments: [{ text, voice: NARRATOR, pause, speed }] });
for (const [part, { say }] of Object.entries(DIRECTION_SCRIPT)) {
  jobs.push({ file: directionAudio(part as DirectedPart), segments: say.map((s) => ({ text: s.text, voice: s.voice ?? NARRATOR, pause: s.pause })) });
}
narrate(endAudio, END_SCRIPT, 1);
narrate(soundCheckAudio, SOUND_CHECK);
const intros = new Set<string>();
const introduce = (first: number, kind: string) => {
  const file = introAudio(first, kind);
  if (intros.has(file)) return;
  intros.add(file);
  narrate(file, `Questions ${first} through ${first + 2} refer to the following ${kind}.`, 0.5);
};
for (const blueprint of [BLUEPRINT.listening, BLUEPRINT.mini]) {
  let number = 1;
  for (const { part, count } of blueprint) {
    const start = number;
    number += count;
    if (part === "listening_1") for (let n = start; n < number; n++) numberJobs.add(`anh ${n}`);
    if (part === "listening_2" || part === "listening_3" || part === "listening_4") for (let n = start; n < number; n++) numberJobs.add(`so ${n}`);
    if (part === "listening_3" || part === "listening_4") for (let n = start; n < number; n += 3) introduce(n, part === "listening_3" ? "conversation" : "talk");
  }
}
numberJobs.forEach((job) => {
  const [type, n] = job.split(" ");
  if (type === "anh") narrate(pictureNumberAudio(Number(n)), `Number ${n}. Look at the picture marked number ${n} on your screen.`, 0.6);
  else narrate(numberAudio(Number(n)), `Number ${n}.`, 0.35);
});
for (const exam of EXAM_NUMBERS) {
  examKeys(exam, "listening_3").forEach((key, i) => introduce(32 + 3 * i, passageKind(key)));
  examKeys(exam, "listening_4").forEach((key, i) => introduce(71 + 3 * i, passageKind(key)));
}
groups.filter((g) => g.audio).forEach((g) => g.questions.forEach((q, i) => narrate(spokenQuestionAudio(g.key, i), q.prompt, 0.2, SLOWER[`${g.key}-${i + 1}`])));

// Chép chính tả: mỗi câu một file, cùng giọng với bài nghe gốc.
groups.filter((g) => g.audio).forEach((g, i) => {
  splitSentences(g.passage).forEach(({ speaker, text }, index) => {
    jobs.push({ file: dictationAudio(g.key, index), segments: [{ text, voice: speakerVoice(i, speaker), pause: 0.15 }] });
  });
});

WORDS.forEach((word, i) => {
  const wrong = word.id.startsWith("mo-rong") ? MISREAD : word.id.startsWith("thong-dung") ? COMMON_MISREAD : null;
  const misread = wrong?.has(word.word) ? { word: word.word, ipa: word.ipa } : undefined;
  jobs.push({ file: audioPath(word, "us"), segments: [{ text: word.word, voice: "af_heart", pause: 0.1, misread }] });
  jobs.push({ file: audioPath(word, "uk"), segments: [{ text: word.word, voice: "bf_emma", pause: 0.1, misread }] });
  // Câu ví dụ luân phiên tám giọng, để quen với nhiều người nói như trong đề thi.
  const pair = PAIRS[i % PAIRS.length];
  jobs.push({ file: sentencePath(word), segments: [{ text: word.examples[0].en, voice: i % 8 < 4 ? pair.woman : pair.man, pause: 0.2, misread }] });
});

for (const word of ONLY_IN_PAIRS) {
  jobs.push({ file: audioPath({ id: confusedId(word) }, "us"), segments: [{ text: word, voice: "af_heart", pause: 0.1 }] });
  jobs.push({ file: audioPath({ id: confusedId(word) }, "uk"), segments: [{ text: word, voice: "bf_emma", pause: 0.1 }] });
}

console.log(JSON.stringify(jobs));
