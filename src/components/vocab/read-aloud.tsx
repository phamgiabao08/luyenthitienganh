"use client";

import { useEffect, useRef, useState } from "react";
import { sentencePath, type Word } from "@/content/vocabulary";
import { playFile } from "./sound";

const MAX_SECONDS = 10;

/** Nghe câu mẫu, thu giọng mình đọc lại rồi so sánh. Bản thu chỉ nằm trong trình duyệt, không gửi đi đâu. */
export function ReadAloud({ word }: { word: Word }) {
  const [state, setState] = useState<"idle" | "asking" | "recording">("idle");
  const [mine, setMine] = useState<string | null>(null);
  const [error, setError] = useState("");
  const recorder = useRef<MediaRecorder | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const left = useRef(false);

  useEffect(() => {
    left.current = false;
    return () => {
      left.current = true;
      if (recorder.current?.state === "recording") recorder.current.stop();
    };
  }, []);
  useEffect(() => () => { if (mine) URL.revokeObjectURL(mine); }, [mine]);

  const stop = () => { if (recorder.current?.state === "recording") recorder.current.stop(); };

  async function record() {
    setError("");
    setState("asking");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const release = () => stream.getTracks().forEach((t) => t.stop());
      if (left.current) return release();
      const media = new MediaRecorder(stream);
      const chunks: Blob[] = [];
      recorder.current = media;
      media.ondataavailable = (e) => { if (e.data.size) chunks.push(e.data); };
      media.onstop = () => {
        clearTimeout(timer.current);
        release();
        if (left.current) return;
        const url = URL.createObjectURL(new Blob(chunks, { type: media.mimeType }));
        setMine(url);
        setState("idle");
        void playFile(url);
      };
      media.start();
      timer.current = setTimeout(stop, MAX_SECONDS * 1000);
      setState("recording");
    } catch {
      setError("Không mở được micro. Hãy cho phép trình duyệt dùng micro rồi thử lại.");
      setState("idle");
    }
  }

  return (
    <div className="mt-4 rounded-lg border border-line p-3">
      <p className="text-sm font-semibold">Luyện đọc câu này</p>
      <p lang="en" className="mt-1">{word.examples[0].en}</p>
      <div className="mt-2 flex flex-wrap gap-2">
        <button type="button" className="btn-quiet text-sm" disabled={state === "recording"} onClick={async () => { if (!(await playFile(sentencePath(word)))) setError("Không phát được câu mẫu."); }}>Nghe mẫu</button>
        {state === "recording"
          ? <button type="button" className="btn text-sm" onClick={stop}>Dừng thu</button>
          : <button type="button" className="btn-quiet text-sm" disabled={state === "asking"} onClick={record}>{mine ? "Thu lại" : "Thu giọng của bạn"}</button>}
        {mine && state === "idle" && <button type="button" className="btn-quiet text-sm" onClick={() => playFile(mine)}>Nghe giọng của bạn</button>}
      </div>
      <p role="status" className="mt-1 text-sm text-muted">{state === "recording" ? "Đang thu, hãy đọc câu trên." : mine ? "Bản thu chỉ nằm trên thiết bị này." : ""}</p>
      {error && <p role="alert" className="mt-1 text-sm text-danger">{error}</p>}
    </div>
  );
}
