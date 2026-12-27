"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useTransition } from "react";
import { buildUnits, type ExamKind, hasBothSections, isListening, READING_MINUTES } from "@/lib/exam";
import type { Step } from "@/lib/listening-steps";
import type { PublicQuestion } from "@/lib/public-question";
import { beginReading, finishExam, saveProgress } from "../actions";
import { ListeningRoom } from "./listening-room";
import { ReadingRoom } from "./reading-room";

type Props = {
  id: string; kind: ExamKind; questions: PublicQuestion[]; saved: (number | null)[]; script: Step[][]; cursor: number; readingLeftMs: number | null;
};
export type Choices = (number | null)[];
const SAVE_DELAY_MS = 3000;

const isRedirect = (e: unknown) => Boolean(e && typeof e === "object" && "digest" in e && String(e.digest).startsWith("NEXT_"));

/** Giữ câu trả lời, lưu lên máy chủ và trên thiết bị, rồi chuyển giữa hai phần thi. */
export function ExamRoom({ id, kind, questions, saved, script, cursor, readingLeftMs }: Props) {
  const storageKey = `thi-thu:${id}`;
  const [choices, setChoices] = useState<Choices>(saved);
  const [offline, setOffline] = useState(false);
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();
  const latest = useRef({ choices: saved, cursor });
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const units = useMemo(() => buildUnits(questions), [questions]);
  const reading = readingLeftMs !== null;

  // Bản trên thiết bị có thể mới hơn bản trên máy chủ nếu mất mạng giữa chừng.
  useEffect(() => {
    try {
      const local: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "null");
      if (Array.isArray(local) && local.length === saved.length) {
        const merged = saved.map((c, i) => (Number.isInteger(local[i]) && local[i] >= 0 && local[i] <= 3 ? Number(local[i]) : c));
        latest.current.choices = merged;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage chỉ có ở trình duyệt
        setChoices(merged);
      }
    } catch {
      // Không có bản lưu trên thiết bị.
    }
  }, [saved, storageKey]);

  const save = useCallback(async () => {
    clearTimeout(timer.current);
    timer.current = undefined;
    try {
      await saveProgress(id, latest.current.choices, latest.current.cursor);
      setOffline(false);
    } catch (e) {
      if (isRedirect(e)) throw e;
      setOffline(true);
    }
  }, [id]);

  useEffect(() => {
    const flush = () => { if (document.visibilityState === "hidden" && timer.current) void save(); };
    document.addEventListener("visibilitychange", flush);
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => {
      document.removeEventListener("visibilitychange", flush);
      window.removeEventListener("beforeunload", warn);
      clearTimeout(timer.current);
    };
  }, [save]);

  function choose(position: number, value: number) {
    const next = latest.current.choices.with(position, value);
    latest.current.choices = next;
    setChoices(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
    } catch {
      // Chỉ còn bản lưu trên máy chủ.
    }
    timer.current ??= setTimeout(save, SAVE_DELAY_MS);
  }

  const move = useCallback((next: number) => {
    latest.current.cursor = next;
    void save();
  }, [save]);

  const send = useCallback((action: () => Promise<{ error: string } | void>, clear: boolean) => {
    clearTimeout(timer.current);
    timer.current = undefined;
    setError("");
    startTransition(async () => {
      try {
        const result = await action();
        if (result?.error) setError(result.error);
      } catch (e) {
        if (isRedirect(e)) {
          if (clear) try { localStorage.removeItem(storageKey); } catch { /* không có gì để xóa */ }
          throw e;
        }
        setError("Chưa gửi được. Câu trả lời vẫn được giữ, hãy kiểm tra mạng rồi bấm lại.");
      }
    });
  }, [storageKey]);
  const finish = useCallback(() => send(() => finishExam(id, latest.current.choices), true), [id, send]);
  const toReading = () => send(() => beginReading(id, latest.current.choices), false);

  const listeningUnits = units.filter((u) => isListening(u.part));
  const common = { choices, choose, pending };
  return (
    <>
      {reading
        ? <ReadingRoom {...common} units={units.filter((u) => !isListening(u.part))} leftMs={readingLeftMs} onFinish={finish} />
        : <ListeningRoom {...common} units={listeningUnits} script={script} startAt={cursor} onMove={move} onDone={hasBothSections(kind) ? toReading : finish} last={!hasBothSections(kind)} readingMinutes={READING_MINUTES[kind]} />}
      <div role="status" className="mx-auto mt-4 max-w-2xl">
        {offline && <p className="text-danger">Đang mất kết nối. Câu trả lời được giữ trên thiết bị này và sẽ được lưu khi có mạng lại.</p>}
        {error && <p className="text-danger">{error}</p>}
      </div>
    </>
  );
}
