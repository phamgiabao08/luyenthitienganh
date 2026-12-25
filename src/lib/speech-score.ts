/** Gộp kết quả đo phát âm của từng đoạn thành một kết quả cho cả bài. Không gọi mạng, để dễ kiểm tra. */

/** Phần kết quả của Azure mà website dùng, cho một đoạn nói liền mạch. */
export type SpeechSegment = {
  text: string;
  /** Độ dài đoạn nói, tính bằng giây. */
  seconds: number;
  fluency: number;
  prosody: number | null;
  words: { word: string; accuracy: number }[];
};

export type SpeechResult = {
  transcript: string;
  /** Các điểm từ 0 đến 100. */
  accuracy: number;
  fluency: number;
  prosody: number | null;
  wordsPerMinute: number;
  /** Từ phát âm chưa rõ, từ yếu nhất trước, không lặp. */
  weakWords: { word: string; accuracy: number }[];
  /** Lời nói của từng câu trả lời, khi một bài có nhiều câu. */
  answers?: string[];
};

/** Azure coi dưới 60 là phát âm sai. */
const WEAK = 60;
const MAX_WEAK_WORDS = 8;

export function combineSpeech(segments: SpeechSegment[], recordedSeconds: number): SpeechResult | null {
  const words = segments.flatMap((s) => s.words);
  if (!words.length) return null;
  // Đoạn dài ảnh hưởng nhiều hơn đoạn ngắn.
  const weighted = (pick: (s: SpeechSegment) => number | null) => {
    const usable = segments.filter((s) => s.words.length && pick(s) !== null);
    const weight = usable.reduce((sum, s) => sum + s.words.length, 0);
    return weight ? Math.round(usable.reduce((sum, s) => sum + pick(s)! * s.words.length, 0) / weight) : null;
  };
  const weakest = new Map<string, number>();
  for (const { word, accuracy } of words) {
    const key = word.toLowerCase();
    if (accuracy < WEAK) weakest.set(key, Math.min(accuracy, weakest.get(key) ?? 100));
  }
  return {
    transcript: segments.map((s) => s.text.trim()).filter(Boolean).join(" "),
    accuracy: Math.round(words.reduce((sum, w) => sum + w.accuracy, 0) / words.length),
    fluency: weighted((s) => s.fluency) ?? 0,
    prosody: weighted((s) => s.prosody),
    wordsPerMinute: Math.round(words.length / Math.max(recordedSeconds, 1) * 60),
    weakWords: [...weakest].map(([word, accuracy]) => ({ word, accuracy: Math.round(accuracy) }))
      .sort((a, b) => a.accuracy - b.accuracy).slice(0, MAX_WEAK_WORDS),
  };
}
