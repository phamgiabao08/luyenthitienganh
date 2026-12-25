import type { SpeakingPart } from "./taxonomy";

// File này dùng cả ở trình duyệt. Lời nhắc cho AI nằm ở speaking-prompt.ts.
// Thời gian và thang điểm theo TOEIC Speaking and Writing Examinee Handbook của ETS.

export type SpeakingTask = {
  title: string;
  /** Giây chuẩn bị trước khi bắt đầu. */
  prepare: number;
  /** Giây nói cho từng câu trả lời. */
  answers: number[];
  /** Điểm cao nhất của cả bài. */
  max: number;
  /** Điểm cao nhất của mỗi tiêu chí. */
  criterionMax: number;
  criteria: Record<string, string>;
  directions: string;
  /** Để tự chấm khi không dùng AI. */
  checklist: string[];
  again: string;
};

const LANGUAGE = { grammar: "Ngữ pháp", vocabulary: "Từ vựng" };

export const SPEAKING_TASKS: Record<SpeakingPart, SpeakingTask> = {
  speaking_read: {
    title: "Đọc to đoạn văn", prepare: 45, answers: [45], max: 6, criterionMax: 3,
    criteria: { pronunciation: "Phát âm", intonation: "Ngữ điệu và trọng âm" },
    directions: "Bạn có 45 giây xem trước và 45 giây để đọc to đoạn văn. Trong lúc chuẩn bị nên đọc thử thành tiếng.",
    checklist: ["Đọc hết đoạn, không bỏ chữ nào.", "Rõ âm cuối: -s, -ed, -t, -d, -k.", "Nghỉ ở dấu phẩy và dấu chấm, không nghỉ giữa cụm từ.", "Lên giọng khi liệt kê và ở câu hỏi Yes/No, xuống giọng ở cuối câu kể."],
    again: "Đọc lại đoạn này",
  },
  speaking_picture: {
    title: "Mô tả bức ảnh", prepare: 45, answers: [30], max: 3, criterionMax: 3,
    criteria: { content: "Nội dung bức ảnh", ...LANGUAGE, cohesion: "Liên kết ý" },
    directions: "Bạn có 45 giây chuẩn bị và 30 giây để nói, giống đề thi.",
    checklist: ["Câu đầu nói ảnh chụp ở đâu hoặc có gì.", "Tả ít nhất hai người hoặc vật, kèm vị trí.", "Dùng is, are + -ing cho hành động.", "Nói gần đủ 30 giây."],
    again: "Nói lại ảnh này",
  },
  speaking_questions: {
    title: "Trả lời câu hỏi", prepare: 0, answers: [15, 15, 30], max: 9, criterionMax: 3,
    criteria: { content: "Trả lời đúng câu hỏi", ...LANGUAGE },
    directions: "Bạn sẽ nghe ba câu hỏi. Sau mỗi câu có 3 giây chuẩn bị, rồi trả lời trong 15, 15 và 30 giây.",
    checklist: ["Trả lời đủ mọi ý trong câu hỏi, ví dụ cả how often và who.", "Dùng đúng thì của câu hỏi.", "Câu thứ ba có lý do và một ví dụ.", "Nói thành câu hoàn chỉnh."],
    again: "Trả lời lại",
  },
  speaking_information: {
    title: "Trả lời dựa trên thông tin", prepare: 45, answers: [15, 15, 30], max: 9, criterionMax: 3,
    criteria: { content: "Thông tin đúng và đủ", ...LANGUAGE },
    directions: "Bạn có 45 giây đọc bảng. Sau đó người gọi hỏi ba câu, câu cuối được đọc hai lần. Mỗi câu có 3 giây chuẩn bị, rồi trả lời trong 15, 15 và 30 giây.",
    checklist: ["Giờ, ngày, tên và giá đúng như trong bảng.", "Câu thứ hai: sửa lại nếu người gọi nói sai.", "Câu thứ ba: kể đủ các mục được hỏi, theo thứ tự.", "Thêm giới từ và động từ, không đọc nguyên ghi chú trong bảng."],
    again: "Trả lời lại",
  },
  speaking_opinion: {
    title: "Nêu ý kiến", prepare: 45, answers: [60], max: 5, criterionMax: 5,
    criteria: { content: "Ý kiến và lý do", organization: "Tổ chức ý", ...LANGUAGE },
    directions: "Bạn có 45 giây chuẩn bị và 60 giây để nêu ý kiến.",
    checklist: ["Câu đầu nói rõ ý kiến.", "Có hai lý do, mỗi lý do một ví dụ hoặc giải thích.", "Có từ nối: first, another reason, for example.", "Câu cuối nhắc lại ý kiến."],
    again: "Nói lại đề này",
  },
};

/** Giây chuẩn bị sau mỗi câu hỏi nghe được. */
export const THINK_SECONDS = 3;
export const speakingSeconds = (part: SpeakingPart) => SPEAKING_TASKS[part].answers.reduce((n, s) => n + s, 0);
/** Ngắn hơn mức này thì không đủ để chấm. */
export const MIN_SECONDS = 3;
/** Dạng dài nhất là 60 giây; thêm 2 giây dự phòng. WAV 16 kHz, 16 bit, cộng phần đầu file. */
export const MAX_AUDIO_BYTES = 62 * 32_000 + 44;
/** Số ngày giữ file ghi âm. Nhận xét và bản ghi lời nói được giữ lâu dài. */
export const AUDIO_DAYS = 3;

/** Audio đọc câu hỏi thứ `index`, đặt cạnh audio bài mẫu. */
export const questionAudio = (audioUrl: string | null, index: number) => audioUrl?.replace(/\.mp3$/, `-q${index + 1}.mp3`) ?? null;
