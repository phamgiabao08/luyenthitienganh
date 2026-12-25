import * as sdk from "microsoft-cognitiveservices-speech-sdk";
import { combineSpeech, type SpeechResult, type SpeechSegment } from "./speech-score";
import { sliceWav, wavSeconds } from "./wav";

const TIME_LIMIT_MS = 60_000;

export class SpeechSetupError extends Error {
  name = "SpeechSetupError";
}

function speechConfig() {
  const { AZURE_SPEECH_KEY: key, AZURE_SPEECH_REGION: region, AZURE_SPEECH_ENDPOINT: endpoint } = process.env;
  if (!key || !(region || endpoint)) throw new SpeechSetupError("Thiếu AZURE_SPEECH_KEY hoặc AZURE_SPEECH_REGION");
  const config = endpoint ? sdk.SpeechConfig.fromEndpoint(new URL(endpoint), key) : sdk.SpeechConfig.fromSubscription(key, region!);
  config.speechRecognitionLanguage = "en-US";
  return config;
}

/** Thư viện có thể nhắc lại địa chỉ kèm khóa trong thông báo lỗi; không để khóa lọt vào log. */
function hideKey(message: string) {
  return message.replaceAll(process.env.AZURE_SPEECH_KEY || "\0", "***");
}

/** Nhận dạng và đo phát âm một đoạn ghi âm liền. `reference` là văn bản mẫu của bài đọc to; nói tự do thì để trống. */
async function listen(wav: Uint8Array, reference: string): Promise<SpeechSegment[]> {
  const recognizer = new sdk.SpeechRecognizer(speechConfig(), sdk.AudioConfig.fromWavFileInput(Buffer.from(wav)));
  const pronunciation = new sdk.PronunciationAssessmentConfig(
    reference, sdk.PronunciationAssessmentGradingSystem.HundredMark, sdk.PronunciationAssessmentGranularity.Word, false,
  );
  pronunciation.enableProsodyAssessment = true;
  pronunciation.applyTo(recognizer);

  const segments: SpeechSegment[] = [];
  let timer: NodeJS.Timeout | undefined;
  try {
    await new Promise<void>((resolve, reject) => {
      timer = setTimeout(() => reject(new Error("Azure Speech không trả lời kịp")), TIME_LIMIT_MS);
      recognizer.recognized = (_, { result }) => {
        if (result.reason !== sdk.ResultReason.RecognizedSpeech || !result.text) return;
        try {
          const scores = sdk.PronunciationAssessmentResult.fromResult(result);
          segments.push({
            text: result.text,
            seconds: result.duration / 10_000_000,
            fluency: scores.fluencyScore,
            prosody: scores.prosodyScore ?? null,
            words: (scores.detailResult.Words ?? []).map((w) => ({
              word: w.Word, accuracy: w.PronunciationAssessment?.AccuracyScore ?? 0,
            })),
          });
        } catch (error) {
          reject(error);
        }
      };
      recognizer.canceled = (_, event) => {
        if (event.reason !== sdk.CancellationReason.Error) return resolve();
        reject(event.errorCode === sdk.CancellationErrorCode.AuthenticationFailure
          ? new SpeechSetupError("Khóa Azure Speech sai hoặc sai vùng")
          : new Error(`Không kết nối được Azure Speech, hãy kiểm tra khóa và vùng. ${hideKey(event.errorDetails).slice(0, 200)}`));
      };
      recognizer.sessionStopped = () => resolve();
      recognizer.startContinuousRecognitionAsync(undefined, (error) => reject(new Error(`Azure Speech: ${hideKey(error)}`)));
    });
  } finally {
    clearTimeout(timer);
    recognizer.close();
  }
  return segments;
}

/**
 * Chuyển lời nói thành văn bản và đo phát âm. Trả về null nếu không nghe được từ nào.
 * Dùng chế độ liên tục vì người học hay ngừng giữa chừng, chế độ một câu sẽ dừng ở chỗ ngừng đầu tiên.
 * `marks` là giây bắt đầu của từng câu trả lời; mỗi câu được nhận dạng riêng để không lẫn vào nhau.
 */
export async function assessSpeech(wav: Uint8Array, options: { reference?: string; marks?: number[] | null } = {}): Promise<SpeechResult | null> {
  const seconds = wavSeconds(wav);
  if (seconds === null) throw new Error("File ghi âm sai định dạng");
  if (!options.marks?.length) return combineSpeech(await listen(wav, options.reference ?? ""), seconds);
  const parts: SpeechSegment[][] = [];
  // Lần lượt từng câu, vì gói miễn phí của Azure chỉ cho một yêu cầu cùng lúc.
  for (const [i, from] of options.marks.entries()) {
    const to = options.marks[i + 1] ?? seconds;
    parts.push(to - from < 0.5 ? [] : await listen(sliceWav(wav, from, to), ""));
  }
  const all = combineSpeech(parts.flat(), seconds);
  return all && { ...all, answers: parts.map((p) => p.map((s) => s.text.trim()).filter(Boolean).join(" ")) };
}
