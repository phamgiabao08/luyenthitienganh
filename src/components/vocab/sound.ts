import { useSyncExternalStore } from "react";
import { type Accent, audioPath, type Word } from "@/content/word";

const KEY = "giong-doc";
const listeners = new Set<() => void>();
let current: HTMLAudioElement | undefined;

function readAccent(): Accent {
  try {
    return localStorage.getItem(KEY) === "uk" ? "uk" : "us";
  } catch {
    return "us";
  }
}

export function setAccent(accent: Accent) {
  try {
    localStorage.setItem(KEY, accent);
  } catch {
    // Trình duyệt chặn localStorage: giữ giọng mặc định.
  }
  listeners.forEach((notify) => notify());
}

export function useAccent(): Accent {
  return useSyncExternalStore((notify) => {
    listeners.add(notify);
    return () => listeners.delete(notify);
  }, readAccent, () => "us");
}

export const play = (word: Pick<Word, "id">, rate = 1) => playFile(audioPath(word, readAccent()), rate);

/** Phát một file; dừng âm đang phát trước đó. Trả về false nếu trình duyệt không phát được. */
export async function playFile(src: string, rate = 1) {
  current?.pause();
  current = new Audio(src);
  current.playbackRate = rate;
  try {
    await current.play();
    return true;
  } catch (error) {
    // AbortError chỉ có nghĩa là đã bấm phát từ khác.
    return error instanceof DOMException && error.name === "AbortError";
  }
}
export const SLOW = 0.7;
