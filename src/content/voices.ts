/** Giọng đọc phần nghe: ai đọc bài nào và người đó nói giọng nước nào. Dùng khi tạo audio và khi hiện giọng cho người học. */
export type Accent = "us" | "uk" | "au" | "ca";
export const ACCENT_LABEL: Record<Accent, string> = { us: "Mỹ", uk: "Anh", au: "Úc", ca: "Canada" };

/**
 * Kokoro: af, am là nữ và nam Mỹ; bf, bm là nữ và nam Anh.
 * vctk:pXXX là người nói thật trong bộ VCTK; bộ này chỉ có nam Úc, không có nữ Úc. Nguồn và giấy phép ghi ở trang /nguon.
 * Đã thử giọng nữ Úc của MeloTTS nhưng máy nghe chép lại sai nhiều nên không dùng.
 */
const AUSTRALIAN = new Set(["vctk:p326", "vctk:p374"]);
export function accentOf(voice: string): Accent {
  if (voice.startsWith("vctk:")) return AUSTRALIAN.has(voice) ? "au" : "ca";
  return voice.startsWith("b") ? "uk" : "us";
}

export type Pair = { man: string; woman: string };

/** Hai người nói khác nhau, giọng Mỹ và Anh. */
export const KOKORO_PAIRS: Pair[] = [
  { man: "am_michael", woman: "af_heart" }, { man: "bm_george", woman: "af_bella" },
  { man: "am_puck", woman: "bf_emma" }, { man: "bm_fable", woman: "af_nicole" },
];
/** Các cặp có giọng Úc hoặc Canada, có cặp trộn với giọng Mỹ, Anh như trong đề thật. */
const MIXED_PAIRS: Pair[] = [
  { man: "vctk:p374", woman: "vctk:p303" }, { man: "vctk:p316", woman: "af_heart" }, { man: "vctk:p326", woman: "vctk:p317" }, { man: "vctk:p363", woman: "bf_emma" },
  { man: "bm_george", woman: "vctk:p303" }, { man: "vctk:p374", woman: "vctk:p307" }, { man: "vctk:p302", woman: "af_bella" }, { man: "vctk:p326", woman: "vctk:p312" },
  { man: "am_michael", woman: "vctk:p343" }, { man: "vctk:p374", woman: "vctk:p317" },
];

/** Bài chẵn dùng giọng Mỹ, Anh; bài lẻ có giọng Úc hoặc Canada. Vì vậy đề nào cũng gặp cả bốn giọng. */
export const listeningPair = (index: number): Pair =>
  (index % 2 ? MIXED_PAIRS[((index - 1) / 2) % MIXED_PAIRS.length] : KOKORO_PAIRS[index % KOKORO_PAIRS.length]);

/** Part 1 chỉ có một người đọc. */
export function pictureVoice(index: number) {
  const { man, woman } = listeningPair(index);
  return Math.floor(index / 2) % 2 ? man : woman;
}

/** Giọng của một người nói trong bài nghe Part 3, 4. `speaker` là Man, Woman, Man 2 hoặc Woman 2. */
export function speakerVoice(index: number, speaker: string) {
  const side = speaker.startsWith("Man") ? "man" : "woman";
  const first = listeningPair(index)[side];
  if (!speaker.endsWith("2")) return first;
  // Người thứ hai cùng giới dùng giọng của cặp kế tiếp, bỏ qua cặp trùng giọng với người thứ nhất.
  return [1, 2, 3].map((step) => listeningPair(index + step)[side]).find((voice) => voice !== first)!;
}
