"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AUDIO_DAYS, MIN_SECONDS, SPEAKING_TASKS, THINK_SECONDS } from "@/lib/speaking-rubric";
import type { SpeakingPart } from "@/lib/taxonomy";
import { encodeWav, loudness, SAMPLE_RATE, SILENCE } from "@/lib/wav";

type Step = "ready" | "asking" | "preparing" | "listening" | "thinking" | "speaking" | "converting" | "review" | "sending";

/** Mọi thứ đang giữ micro. Dọn hết khi xong hoặc rời trang. */
type Live = { stream: MediaStream; context: AudioContext; analyser: AnalyserNode; questions: (AudioBuffer | null)[]; answers: Blob[]; recorder?: MediaRecorder; frame?: number };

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

/** Phát qua AudioContext vì Safari chặn thẻ audio tự phát khi không có lần bấm. */
function playBuffer(context: AudioContext, buffer: AudioBuffer) {
  return new Promise<void>((resolve) => {
    const source = context.createBufferSource();
    source.buffer = buffer;
    source.connect(context.destination);
    source.onended = () => resolve();
    source.start();
  });
}

async function loadQuestion(context: AudioContext, url: string | null) {
  if (!url) return null;
  try {
    const response = await fetch(url);
    return response.ok ? await context.decodeAudioData(await response.arrayBuffer()) : null;
  } catch {
    return null;
  }
}

/** Đổi bản ghi của trình duyệt (WebM hoặc MP4) sang định dạng dùng để chấm. */
async function toSamples(recording: Blob, context: AudioContext, limit: number) {
  if (!recording.size) return new Float32Array(0);
  const decoded = await context.decodeAudioData(await recording.arrayBuffer());
  const seconds = Math.min(decoded.duration, limit);
  const offline = new OfflineAudioContext(1, Math.max(1, Math.floor(seconds * SAMPLE_RATE)), SAMPLE_RATE);
  const source = offline.createBufferSource();
  source.buffer = decoded;
  source.connect(offline.destination);
  source.start();
  return (await offline.startRendering()).getChannelData(0);
}

type Props = {
  questionId: string; part: SpeakingPart; remaining: number; dailyLimit: number;
  /** Website đã có khóa dịch vụ để chấm chưa. */
  ready: boolean;
  questions: { text: string; audio: string | null }[];
};

export function Recorder({ questionId, part, questions, remaining, dailyLimit, ready }: Props) {
  const task = SPEAKING_TASKS[part];
  const many = task.answers.length > 1;
  // Đề thật chỉ đọc câu hỏi về bảng thông tin chứ không in ra.
  const spokenOnly = part === "speaking_information";
  const router = useRouter();
  const [step, setStep] = useState<Step>("ready");
  const [turn, setTurn] = useState(0);
  const [left, setLeft] = useState(0);
  const [level, setLevel] = useState(0);
  const [shown, setShown] = useState(false);
  const [error, setError] = useState("");
  const [take, setTake] = useState<{ wav: Blob; url: string; marks: number[] } | null>(null);
  const live = useRef<Live | null>(null);
  const playback = useRef<HTMLAudioElement>(null);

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

  // Đồng hồ chung cho lúc chuẩn bị, lúc nghĩ và lúc nói.
  const total = step === "preparing" ? task.prepare : step === "thinking" ? THINK_SECONDS : step === "speaking" ? task.answers[turn] : 0;
  const nextStep = useRef<() => void>(() => {});
  useEffect(() => {
    nextStep.current = step === "preparing" ? afterPrepare : step === "thinking" ? speak : finish;
  });
  useEffect(() => {
    if (!total) return;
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
  }, [total, step, turn]);

  async function begin() {
    setError("");
    setTake(null);
    setTurn(0);
    setShown(false);
    setStep("asking");
    try {
      // Tạo AudioContext ngay trong lần bấm, nếu không Safari sẽ tắt tiếng.
      const context = new AudioContext();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true } });
      await context.resume();
      const analyser = context.createAnalyser();
      context.createMediaStreamSource(stream).connect(analyser);
      live.current = { stream, context, analyser, questions: await Promise.all(questions.map((q) => loadQuestion(context, q.audio))), answers: [] };
      if (task.prepare) {
        setLeft(task.prepare);
        setStep("preparing");
      } else void ask(0);
    } catch (e) {
      release();
      setError(microphoneMessage(e));
      setStep("ready");
    }
  }

  function afterPrepare() {
    if (many) void ask(0);
    else speak();
  }

  async function ask(index: number) {
    const current = live.current;
    if (!current) return;
    setTurn(index);
    const buffer = current.questions[index];
    // Không có audio thì hiện chữ để vẫn làm được bài.
    setShown(!spokenOnly || !buffer);
    setStep("listening");
    const times = spokenOnly && index === questions.length - 1 ? 2 : 1;
    for (let i = 0; buffer && i < times; i++) {
      await playBuffer(current.context, buffer);
      if (live.current !== current) return;
    }
    setLeft(THINK_SECONDS);
    setStep("thinking");
  }

  function speak() {
    const current = live.current;
    if (!current || current.recorder?.state === "recording") return;
    beep(current.context);
    const chunks: Blob[] = [];
    const recorder = new MediaRecorder(current.stream);
    current.recorder = recorder;
    recorder.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
    recorder.onstop = () => {
      if (current.frame) cancelAnimationFrame(current.frame);
      current.answers.push(new Blob(chunks, { type: recorder.mimeType }));
      if (current.answers.length < task.answers.length) void ask(current.answers.length);
      else void convert(current);
    };
    const data = new Float32Array(current.analyser.fftSize);
    const draw = () => {
      current.analyser.getFloatTimeDomainData(data);
      setLevel(Math.min(1, loudness(data) * 6));
      current.frame = requestAnimationFrame(draw);
    };
    draw();
    recorder.start();
    setLeft(task.answers[turn]);
    setStep("speaking");
  }

  function finish() {
    if (live.current?.recorder?.state === "recording") live.current.recorder.stop();
  }

  /** Nối các câu trả lời thành một file, kèm giây bắt đầu của từng câu. */
  async function convert(current: Live) {
    setStep("converting");
    try {
      const pieces = [];
      for (const [i, answer] of current.answers.entries()) pieces.push(await toSamples(answer, current.context, task.answers[i]));
      const samples = new Float32Array(pieces.reduce((n, p) => n + p.length, 0));
      const marks: number[] = [];
      let at = 0;
      for (const piece of pieces) {
        marks.push(Math.floor((at / SAMPLE_RATE) * 100) / 100);
        samples.set(piece, at);
        at += piece.length;
      }
      if (samples.length / SAMPLE_RATE < MIN_SECONDS) throw new Error("Bài nói quá ngắn. Hãy thu lại và nói lâu hơn.");
      if (loudness(samples) < SILENCE) throw new Error("Micro gần như không thu được tiếng. Hãy kiểm tra micro rồi thu lại.");
      const wav = new Blob([encodeWav(samples)], { type: "audio/wav" });
      setTake({ wav, url: URL.createObjectURL(wav), marks });
      setStep("review");
    } catch (e) {
      setError(e instanceof Error && !(e instanceof DOMException) ? e.message : "Không đọc được bản ghi âm. Hãy thu lại.");
      setStep("ready");
    }
    release();
  }

  async function send() {
    if (!take) return;
    setError("");
    setStep("sending");
    try {
      const response = await fetch(`/api/ghi-am/${questionId}`, {
        method: "POST", headers: { "content-type": "audio/wav", ...(many && { "x-moc": take.marks.join(",") }) }, body: take.wav,
      });
      const result = await response.json();
      if (response.ok) return router.push(`/bai-noi/${result.id}`);
      setError(result.error);
    } catch {
      setError("Chưa nộp được. Bài ghi âm vẫn còn ở đây, hãy kiểm tra mạng rồi nộp lại.");
    }
    setStep("review");
  }

  function jump(seconds: number) {
    if (!playback.current) return;
    playback.current.currentTime = seconds;
    void playback.current.play();
  }

  const active = step === "preparing" || step === "listening" || step === "thinking" || step === "speaking";
  const status = { preparing: "Đang chuẩn bị", listening: "Hãy nghe câu hỏi", thinking: "Chuẩn bị trả lời", speaking: part === "speaking_read" ? "Hãy đọc bây giờ" : "Hãy nói bây giờ" };
  return (
    <section aria-label="Ghi âm" className="mt-6">
      {(step === "ready" || step === "asking") && (
        <>
          <p className="max-w-prose">{task.directions} Sau tiếng bíp thì bắt đầu nói.{ready && " Nộp bài hay không là do bạn chọn sau khi nghe lại."}</p>
          <button type="button" className="btn mt-4" disabled={step === "asking"} onClick={begin}>
            {step === "asking" ? "Đang mở micro…" : "Mở micro và bắt đầu"}
          </button>
        </>
      )}

      {active && (
        <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
          {many && step !== "preparing" && (
            <div className="mb-4 border-b border-line pb-4">
              <p className="font-semibold text-muted">Câu {turn + 1} / {task.answers.length}</p>
              {shown
                ? <p lang="en" className="mt-1 text-lg">{questions[turn].text}</p>
                : <button type="button" className="mt-1 min-h-11 text-brand underline underline-offset-4" onClick={() => setShown(true)}>Hiện chữ của câu hỏi</button>}
            </div>
          )}
          <p className="flex items-baseline justify-between gap-4">
            <span role="status" className="text-lg font-bold">{status[step]}</span>
            {step !== "listening" && <span className="text-3xl font-bold tabular-nums"><span className="sr-only">Còn </span>{left}<span className="text-base font-medium"> giây</span></span>}
          </p>
          {step === "speaking" && (
            <div aria-hidden className="mt-4 h-3 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left rounded-full bg-success" style={{ transform: `scaleX(${level})` }} />
            </div>
          )}
          {step === "preparing" && <button type="button" className="btn mt-5" onClick={afterPrepare}>{many ? "Nghe câu hỏi ngay" : "Nói ngay"}</button>}
          {step === "speaking" && <button type="button" className="btn mt-5" onClick={finish}>{turn < task.answers.length - 1 ? "Xong câu này" : "Dừng ghi âm"}</button>}
        </div>
      )}

      {step === "converting" && <p role="status" className="text-lg font-medium">Đang xử lý bản ghi âm…</p>}

      {(step === "review" || step === "sending") && take && (
        <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
          <h2 className="text-lg font-bold">Nghe lại bài nói</h2>
          <audio ref={playback} controls src={take.url} className="mt-3 w-full max-w-md" />
          {many && <div className="mt-3 flex flex-wrap gap-2">{take.marks.map((m, i) => <button key={i} type="button" className="chip" onClick={() => jump(m)}>Nghe câu {i + 1}</button>)}</div>}
          <div className="mt-4 flex flex-wrap gap-3">
            {ready && (
              <button type="button" className="btn-cta" disabled={step === "sending" || remaining === 0} onClick={send}>
                {step === "sending" ? "Đang nộp…" : "Nộp bài để AI chấm"}
              </button>
            )}
            <button type="button" className={ready ? "btn-quiet" : "btn"} disabled={step === "sending"} onClick={begin}>Thu lại từ đầu</button>
          </div>
        </div>
      )}

      <p role="alert" className="mt-3 text-danger">{error}</p>
      <p className="mt-3 max-w-prose text-sm text-muted">
        {!ready ? "Phần chấm bằng AI chưa được bật. Bạn vẫn thu âm, nghe lại và tự chấm bằng bài mẫu bên dưới. Bản thu chỉ nằm trên thiết bị của bạn."
          : <>{remaining === 0 ? "Bạn đã hết lượt chấm nói hôm nay, nhưng vẫn có thể thu và nghe lại để tự luyện." : `Hôm nay bạn còn ${remaining} / ${dailyLimit} lượt chấm nói.`}{" "}
            Khi nộp, giọng nói được gửi tới dịch vụ AI để chấm. File ghi âm bị xóa sau {AUDIO_DAYS} ngày.</>}
      </p>
    </section>
  );
}
