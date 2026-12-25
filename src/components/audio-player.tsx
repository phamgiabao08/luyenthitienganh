"use client";

import { useRef, useState } from "react";

const SPEEDS = [0.75, 1, 1.25];

export function AudioPlayer({ src }: { src: string }) {
  const ref = useRef<HTMLAudioElement>(null);
  const [speed, setSpeed] = useState(1);
  const [failed, setFailed] = useState(false);
  return (
    <div className="max-w-md">
      <audio ref={ref} controls preload="metadata" src={src} className="w-full" onError={() => setFailed(true)}
        onPlay={(e) => { e.currentTarget.playbackRate = speed; }} />
      {failed && <p role="alert" className="mt-2 text-danger">Không tải được audio. Hãy kiểm tra mạng rồi tải lại trang.</p>}
      <div role="group" aria-label="Tốc độ nghe" className="mt-2 flex items-center gap-2 text-sm">
        <span className="text-muted">Tốc độ</span>
        {SPEEDS.map((value) => (
          <button key={value} type="button" aria-pressed={speed === value}
            className="min-h-11 rounded-lg border border-line bg-paper px-3 font-medium hover:bg-wash aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:text-on-brand"
            onClick={() => {
              setSpeed(value);
              if (ref.current) ref.current.playbackRate = value;
            }}>
            {String(value).replace(".", ",")}x
          </button>
        ))}
      </div>
    </div>
  );
}
