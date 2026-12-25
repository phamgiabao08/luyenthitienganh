// File này dùng cả ở trình duyệt. Lời nhắc cho AI nằm ở speaking-prompt.ts.

export const PREPARE_SECONDS = 45;
export const SPEAK_SECONDS = 30;
/** Ngắn hơn mức này thì không đủ để chấm. */
export const MIN_SECONDS = 3;
/** 31 giây WAV 16 kHz, 16 bit, cộng phần đầu file. */
export const MAX_AUDIO_BYTES = 31 * 32_000 + 44;
export const MAX_SPEAKING_SCORE = 3;
/** Số ngày giữ file ghi âm. Nhận xét và bản ghi lời nói được giữ lâu dài. */
export const AUDIO_DAYS = 3;

export const SPEAKING_CRITERIA = {
  content: "Nội dung bức ảnh",
  grammar: "Ngữ pháp",
  vocabulary: "Từ vựng",
  cohesion: "Liên kết ý",
} as const;
