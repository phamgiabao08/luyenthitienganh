"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AUDIO_DAYS, MIN_SECONDS, PREPARE_SECONDS, SPEAK_SECONDS } from "@/lib/speaking-rubric";
import { encodeWav, loudness, SAMPLE_RATE, SILENCE } from "@/lib/wav";

type Step = "ready" | "asking" | "preparing" | "speaking" | "converting" | "review" | "sending";

/** Mọi thứ đang giữ micro. Dọn hết khi xong hoặc rời trang. */
type Live = { stream: MediaStream; context: AudioContext; recorder?: MediaRecorder; frame?: number };

function microphoneMessage(error: unknown) {
  const name = error instanceof DOMException ? error.name : "";
  if (name === "NotAllowedError") return "Trình duyệt chưa được phép dùng micro. Hãy bấm biểu tượng ổ khóa cạnh địa chỉ web, cho phép Micro rồi thử lại.";
  if (name === "NotFoundError") return "Không tìm thấy micro. Hãy cắm tai nghe có micro hoặc dùng điện thoại.";
  return "Không mở được micro. Hãy đóng ứng dụng khác đang dùng micro rồi thử lại.";
}

function beep(context: AudioContext) {
  const tone = context.createOscillator();
  const volume = context.createGain();
  tone.frequency.value = 880;
  volume.gain.value = 0.15;
  tone.connect(volume).connect(context.destination);
  tone.start();
  tone.stop(context.currentTime + 0.25);
}

/** Đổi bản ghi của trình duyệt (WebM hoặc MP4) sang định dạng dùng để chấm. */
async function toSamples(recording: Blob, context: AudioContext) {
  const decoded = await context.decodeAudioData(await recording.arrayBuffer());
  const seconds = Math.min(decoded.duration, SPEAK_SECONDS);
  const offline = new OfflineAudioContext(1, Math.max(1, Math.floor(seconds * SAMPLE_RATE)), SAMPLE_RATE);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start();
  return (await offline.startRendering()).getChannelData(0);
}

export function Recorder({ questionId, remaining, dailyLimit }: { questionId: string; remaining: number; dailyLimit: number }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("ready");
  const [left, setLeft] = useState(PREPARE_SECONDS);
  const [level, setLevel] = useState(0);
  const [error, setError] = useState("");
  const [take, setTake] = useState<{ wav: Blob; url: string } | null>(null);
  const live = useRef<Live | null>(null);

  function release() {
    const current = live.current;
    live.current = null;
    if (!current) return;
    if (current.frame) cancelAnimationFrame(current.frame);
    if (current.recorder?.state === "recording") {
      current.recorder.onstop = null;
      current.recorder.stop();
    }
    current.stream.getTracks().forEach((track) => track.stop());
    void current.context.close();
  }

  useEffect(() => release, []);
  useEffect(() => () => { if (take) URL.revokeObjectURL(take.url); }, [take]);

  // Đồng hồ chung cho lúc chuẩn bị và lúc nói.
  const running = step === "preparing" || step === "speaking";
  const nextStep = useRef<() => void>(() => {});
  useEffect(() => {
    nextStep.current = step === "preparing" ? speak : finish;
  });
  useEffect(() => {
    if (!running) return;
    const total = step === "preparing" ? PREPARE_SECONDS : SPEAK_SECONDS;
    const end = Date.now() + total * 1000;
    const timer = setInterval(() => {
      const seconds = Math.ceil((end - Date.now()) / 1000);
      setLeft(Math.max(0, seconds));
      if (seconds <= 0) {
        clearInterval(timer);
        nextStep.current();
      }
    }, 200);
    return () => clearInterval(timer);
  }, [running, step]);

  async function begin() {
    setError("");
    setTake(null);
    setStep("asking");
    try {
      // Tạo AudioContext ngay trong lần bấm, nếu không Safari sẽ tắt tiếng.
      const context = new AudioContext();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      await context.resume();
      live.current = { stream, context };
      setLeft(PREPARE_SECONDS);
      setStep("preparing");
    } catch (e) {
      setError(microphoneMessage(e));
      setStep("ready");
    }
  }

  function speak() {
    const current = live.current;
    if (!current || current.recorder) return;
    const { stream, context } = current;
    beep(context);
    const chunks: Blob[] = [];
    const recorder = new MediaRecorder(stream);
    current.recorder = recorder;
    recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    recorder.onstop = async () => {
      setStep("converting");
      try {
        const samples = await toSamples(new Blob(chunks, { type: recorder.mimeType }), context);
        if (samples.length / SAMPLE_RATE < MIN_SECONDS) throw new Error("Bài nói quá ngắn. Hãy thu lại và nói lâu hơn.");
        if (loudness(samples) < SILENCE) throw new Error("Micro gần như không thu được tiếng. Hãy kiểm tra micro rồi thu lại.");
        const wav = new Blob([encodeWav(samples)], { type: "audio/wav" });
        setTake({ wav, url: URL.createObjectURL(wav) });
        setStep("review");
      } catch (e) {
        setError(e instanceof Error && !(e instanceof DOMException) ? e.message : "Không đọc được bản ghi âm. Hãy thu lại.");
        setStep("ready");
      }
      release();
    };
    const analyser = context.createAnalyser();
    context.createMediaStreamSource(stream).connect(analyser);
    const data = new Float32Array(analyser.fftSize);
    const draw = () => {
      analyser.getFloatTimeDomainData(data);
      setLevel(Math.min(1, loudness(data) * 6));
      current.frame = requestAnimationFrame(draw);
    };
    draw();
    recorder.start();
    setLeft(SPEAK_SECONDS);
    setStep("speaking");
  }

  function finish() {
    if (live.current?.recorder?.state === "recording") live.current.recorder.stop();
  }

  async function send() {
    if (!take) return;
    setError("");
    setStep("sending");
    try {
      const response = await fetch(`/api/ghi-am/${questionId}`, { method: "POST", headers: { "content-type": "audio/wav" }, body: take.wav });
      const result = await response.json();
      if (response.ok) return router.push(`/bai-noi/${result.id}`);
      setError(result.error);
    } catch {
      setError("Chưa nộp được. Bài ghi âm vẫn còn ở đây, hãy kiểm tra mạng rồi nộp lại.");
    }
    setStep("review");
  }

  return (
    <section aria-label="Ghi âm" className="mt-6">
      {(step === "ready" || step === "asking") && (
        <>
          <p className="max-w-prose">
            Bạn có {PREPARE_SECONDS} giây chuẩn bị và {SPEAK_SECONDS} giây để nói, giống đề thi. Sau tiếng bíp thì bắt đầu nói. Nộp bài hay không là do bạn chọn sau khi nghe lại.
          </p>
          <button type="button" className="btn mt-4" disabled={step === "asking"} onClick={begin}>
            {step === "asking" ? "Đang mở micro…" : "Mở micro và bắt đầu"}
          </button>
        </>
      )}

      {running && (
        <div className="rounded-xl bg-wash p-5">
          <p className="flex items-baseline justify-between gap-4">
            <span role="status" className="text-lg font-bold">{step === "preparing" ? "Đang chuẩn bị" : "Hãy nói bây giờ"}</span>
            <span className="text-3xl font-bold tabular-nums"><span className="sr-only">Còn </span>{left}<span className="text-base font-medium"> giây</span></span>
          </p>
          {step === "speaking" && (
            <div aria-hidden className="mt-4 h-3 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left rounded-full bg-success" style={{ transform: `scaleX(${level})` }} />
            </div>
          )}
          <button type="button" className="btn mt-5" onClick={step === "preparing" ? speak : finish}>
            {step === "preparing" ? "Nói ngay" : "Dừng ghi âm"}
          </button>
        </div>
      )}

      {step === "converting" && <p role="status" className="text-lg font-medium">Đang xử lý bản ghi âm…</p>}

      {(step === "review" || step === "sending") && take && (
        <div className="rounded-xl bg-wash p-5">
          <h2 className="text-lg font-bold">Nghe lại bài nói</h2>
          <audio controls src={take.url} className="mt-3 w-full max-w-md" />
          <div className="mt-4 flex flex-wrap gap-3">
            <button type="button" className="btn-cta" disabled={step === "sending" || remaining === 0} onClick={send}>
              {step === "sending" ? "Đang nộp…" : "Nộp bài để AI chấm"}
            </button>
            <button type="button" className="btn-quiet" disabled={step === "sending"} onClick={begin}>Thu lại từ đầu</button>
          </div>
        </div>
      )}

      <p role="alert" className="mt-3 text-danger">{error}</p>
      <p className="mt-3 max-w-prose text-sm text-muted">
        {remaining === 0 ? "Bạn đã hết lượt chấm nói hôm nay, nhưng vẫn có thể thu và nghe lại để tự luyện." : `Hôm nay bạn còn ${remaining} / ${dailyLimit} lượt chấm nói.`}{" "}
        Khi nộp, giọng nói được gửi tới dịch vụ AI để chấm. File ghi âm bị xóa sau {AUDIO_DAYS} ngày.
      </p>
    </section>
  );
}
