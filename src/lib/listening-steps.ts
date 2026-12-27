import {
  directionAudio, type DirectedPart, endAudio, introAudio, numberAudio, passageKind, pictureNumberAudio, spokenQuestionAudio,
} from "../content/listening-script";
import type { ExamKind, ExamUnit } from "./exam";
import { answerTime, isListening } from "./exam";

/** Một việc trong phòng thi nghe: phát một file, hoặc chờ. `question` là câu đang được đọc hay đang chờ trả lời, tính từ 0 trong bài. */
export type Step =
  | { play: string; show: "directions" | "narrator" | "passage" | "question" | "end"; question?: number }
  | { wait: number; show: "preview" | "answer"; question?: number };

/**
 * Thời gian đọc trước ba câu hỏi. IIG chỉ ghi "một khoảng thời gian ngắn", không nói bao nhiêu giây;
 * số này được chọn để cả phần nghe dài gần 45 phút như đề thật.
 */
export const PREVIEW_SECONDS = 10;

/** Trình tự "Thi như thật" của từng bài nghe. Không có đáp án hay lời thoại, nên gửi được cho người thi. */
export function listeningSteps(units: ExamUnit[], { kind, numbered }: { kind: ExamKind; numbered: boolean }): Step[][] {
  const listening = units.filter((u) => isListening(u.part));
  // Mini Test vốn để làm nhanh, nên bỏ lời hướng dẫn đầu mỗi Part.
  const withDirections = kind !== "mini";
  return listening.map((unit, i) => {
    const first = unit.start + 1;
    const audio = unit.questions[0].audioUrl;
    const steps: Step[] = [];
    if (withDirections && listening[i - 1]?.part !== unit.part) steps.push({ play: directionAudio(unit.part as DirectedPart), show: "directions" });
    if (unit.part === "listening_1" || unit.part === "listening_2") {
      steps.push({ play: unit.part === "listening_1" ? pictureNumberAudio(first) : numberAudio(first), show: "narrator" });
      if (audio) steps.push({ play: audio, show: "passage", question: 0 });
      steps.push({ wait: answerTime(unit.questions[0]), show: "answer", question: 0 });
    } else {
      // Chỉ bài trong ngân hàng, còn đủ ba câu, mới có giọng đọc câu hỏi đúng thứ tự.
      const key = unit.questions.length === 3 ? audio?.match(/^\/audio\/(p[34]-\d+)\.mp3$/)?.[1] : undefined;
      if (key) steps.push({ play: introAudio(first, numbered ? passageKind(key) : genericKind(unit.part)), show: "narrator" });
      steps.push({ wait: PREVIEW_SECONDS, show: "preview" });
      if (audio) steps.push({ play: audio, show: "passage" });
      unit.questions.forEach((q, n) => {
        if (key) steps.push({ play: numberAudio(first + n), show: "question", question: n }, { play: spokenQuestionAudio(key, n), show: "question", question: n });
        steps.push({ wait: answerTime(q), show: "answer", question: n });
      });
    }
    if (withDirections && i === listening.length - 1) steps.push({ play: endAudio, show: "end" });
    return steps;
  });
}

/** Đề trộn ngẫu nhiên: vị trí bài thay đổi, nên người dẫn chỉ nói tên chung. */
export const genericKind = (part: ExamUnit["part"]) => (part === "listening_3" ? "conversation" : "talk");
