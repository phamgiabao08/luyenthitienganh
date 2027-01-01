"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PromptText } from "@/components/prompt-text";
import { sentencePath, type Word } from "@/content/word";
import { clozeHint, diffLetters, type Exercise, MAX_HINT, type Mode, sameWord } from "@/lib/vocab";
import type { Result } from "./practice";
import { play, playFile, SLOW } from "./sound";
import { Photo } from "@/components/photo";
import { topicPhoto } from "@/content/topic-photos";
import { SpeakButton } from "./speak-button";
import { SpokenWord } from "./spoken-word";
import { WordDetails } from "./word-details";

type Shared = {
  onAnswer: (word: Word, mode: Mode, result: Result, typed?: string) => void;
  /** Sang câu kế; false thì câu này được làm lại ở cuối. */
  onNext: (right: boolean) => void;
};

const panel = "rise rounded-2xl border border-line bg-paper shadow-sm p-5 sm:p-6";

/** Phím tắt bằng chữ số. Từ tiếng Anh không chứa chữ số nên dùng được cả khi đang gõ. */
function useDigitKeys(onDigit: (digit: number) => boolean) {
  const handler = useRef(onDigit);
  useEffect(() => {
    handler.current = onDigit;
  });
  useEffect(() => {
    const listen = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || !/^\d$/.test(e.key)) return;
      if (handler.current(Number(e.key))) e.preventDefault();
    };
    window.addEventListener("keydown", listen);
    return () => window.removeEventListener("keydown", listen);
  }, []);
}

function WordHead({ word }: { word: Word }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <p><SpokenWord word={word} className="text-3xl" /></p>
        <p className="mt-1 text-muted">{word.ipa} <span className="ml-1">{word.pos}</span></p>
      </div>
      <SpeakButton word={word} />
    </div>
  );
}

/** Kết quả sau khi trả lời, có nút Tiếp đã được chọn sẵn để bấm Enter. */
function Outcome({ right, word, onNext, children }: { right: boolean; word: Word; onNext: () => void; children?: React.ReactNode }) {
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => button.current?.focus({ preventScroll: true }), []);
  return (
    <div className="mt-5 border-t border-line pt-4">
      <div role="status">
        <p className={`text-lg font-bold ${right ? "text-success" : "text-danger"}`}>{right ? "Đúng" : "Chưa đúng"}</p>
        {children}
      </div>
      <div className="mt-3"><WordHead word={word} /></div>
      <div className="mt-3"><WordDetails word={word} /></div>
      <button ref={button} type="button" className="btn mt-5 w-full sm:w-auto" onClick={onNext}>Tiếp</button>
    </div>
  );
}

export function FlashCard({ word, intro, onAnswer, onNext, onSkip }: Shared & { word: Word; intro: boolean; onSkip?: (word: Word) => void }) {
  const [open, setOpen] = useState(intro);
  const main = useRef<HTMLButtonElement>(null);
  useEffect(() => main.current?.focus({ preventScroll: true }), [open]);
  function grade(right: boolean) {
    onAnswer(word, "flashcard", right ? "right" : "wrong");
    onNext(right);
  }
  return (
    <article className="rise grid overflow-hidden rounded-2xl border border-line bg-paper shadow-sm md:grid-cols-[2fr_3fr]">
      <Photo eager src={topicPhoto(word.id.split("/")[0])} className="h-32 w-full md:h-full" />
      <div className="flex min-h-80 flex-col p-5 sm:p-7">
      <WordHead word={word} />
      <div aria-live="polite" className="mt-5 flex-1">{open && <WordDetails word={word} />}</div>
      <div className="mt-6 flex flex-wrap gap-3">
        {!open && <button ref={main} type="button" className="btn flex-1" onClick={() => setOpen(true)}>Xem nghĩa</button>}
        {open && intro && (
          <>
            <button ref={main} type="button" className="btn flex-1" onClick={() => onNext(true)}>Tiếp</button>
            {onSkip && <button type="button" className="btn-quiet" onClick={() => onSkip(word)}>Tôi đã biết từ này</button>}
          </>
        )}
        {open && !intro && (
          <>
            <button type="button" className="btn-quiet flex-1" onClick={() => grade(false)}>Chưa nhớ</button>
            <button ref={main} type="button" className="btn flex-1" onClick={() => grade(true)}>Đã nhớ</button>
          </>
        )}
      </div>
      </div>
    </article>
  );
}

type Choice = Extract<Exercise, { choices: string[] }>;

/** Mọi dạng chọn một trong bốn: chọn nghĩa, nghe từ, nghe câu, câu kiểu Part 5. */
export function ChoiceCard({ exercise, onAnswer, onNext }: Shared & { exercise: Choice }) {
  const { word, choices, answer, mode } = exercise;
  const listening = mode === "listen" || mode === "sentence";
  const [chosen, setChosen] = useState<number | null>(null);
  // Bài nghe: chỉ hiện lựa chọn sau khi đã nghe, để không đoán trước.
  const [heard, setHeard] = useState(!listening);
  const [silent, setSilent] = useState(false);
  const sound = useCallback((rate?: number) => (mode === "sentence" ? playFile(sentencePath(word), rate) : play(word, rate)), [mode, word]);

  async function hear(rate?: number) {
    setSilent(!(await sound(rate)));
    setHeard(true);
  }
  useEffect(() => {
    if (!listening) return;
    let stale = false;
    // Trình duyệt có thể chặn phát tự động; khi đó người học bấm nút Nghe.
    void sound().then((ok) => { if (ok && !stale) setHeard(true); });
    return () => { stale = true; };
  }, [listening, sound]);

  function choose(index: number) {
    if (chosen !== null || !heard) return;
    setChosen(index);
    onAnswer(word, mode, index === answer ? "right" : "wrong");
  }
  useDigitKeys((digit) => {
    if (digit === 0 && listening) void hear();
    else if (digit >= 1 && digit <= choices.length && chosen === null) choose(digit - 1);
    else return false;
    return true;
  });
  const english = mode === "sentence" || mode === "part5";

  return (
    <article className={panel}>
      {listening && (
        <>
          <p className="font-semibold">{mode === "sentence" ? "Nghe câu và chọn từ có trong câu" : "Nghe và chọn nghĩa đúng"}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn" onClick={() => hear()}>Nghe</button>
            <button type="button" className="btn-quiet" onClick={() => hear(SLOW)}>Nghe chậm</button>
          </div>
          {silent && <p role="alert" className="mt-2 text-danger">Không phát được âm thanh. Hãy kiểm tra mạng hoặc loa.</p>}
        </>
      )}
      {mode === "mcq" && <WordHead word={word} />}
      {mode === "part5" && (
        <>
          <p className="mb-3 font-semibold">Chọn từ đúng cho chỗ trống</p>
          <PromptText text={exercise.sentence.replace("___", "-------")} />
        </>
      )}
      {heard && (
        <div role="group" aria-label="Lựa chọn" className="mt-5 space-y-2">
          {choices.map((choice, i) => {
            const mark = chosen === null ? "border-field bg-paper hover:bg-select" : i === answer
              ? "border-success bg-success-wash" : i === chosen ? "border-danger bg-danger-wash" : "border-line bg-paper opacity-60";
            return (
              <button key={i} type="button" lang={english ? "en" : undefined} disabled={chosen !== null} aria-pressed={chosen === i} onClick={() => choose(i)}
                className={`flex min-h-12 w-full items-center gap-3 rounded-lg border px-4 py-2 text-left font-medium ${mark}`}>
                <span aria-hidden className="text-sm text-muted">{i + 1}</span>{choice}
              </button>
            );
          })}
        </div>
      )}
      {chosen === null
        ? <p className="mt-4 hidden text-sm text-muted sm:block">Phím tắt: 1 đến 4 để chọn{listening && ", 0 để nghe lại"}.</p>
        : (
          <Outcome right={chosen === answer} word={word} onNext={() => onNext(chosen === answer)}>
            {mode === "part5" && <p className="mt-1">{exercise.why}</p>}
          </Outcome>
        )}
    </article>
  );
}

const inputProps = { lang: "en", autoComplete: "off", autoCorrect: "off", autoCapitalize: "none", spellCheck: false, maxLength: 40 } as const;

function Letters({ typed, target }: { typed: string; target: string }) {
  return (
    <p className="mt-1 text-2xl font-semibold tracking-wide">
      <span className="sr-only">Bạn gõ {typed || "trống"}, đáp án là {target}.</span>
      <span aria-hidden>
        {diffLetters(typed, target).map((d, i) => (
          <span key={i} className={d.kind === "ok" ? "" : d.kind === "wrong" ? "text-danger line-through" : "text-success underline underline-offset-4"}>{d.letter}</span>
        ))}
      </span>
      <span aria-hidden className="block text-sm font-normal tracking-normal text-muted">Gạch ngang là chữ thừa hoặc sai, gạch chân là chữ còn thiếu.</span>
    </p>
  );
}

export function ClozeCard({ exercise, onAnswer, onNext }: Shared & { exercise: Extract<Exercise, { mode: "cloze" }> }) {
  const { word, cloze } = exercise;
  const [typed, setTyped] = useState("");
  const [hint, setHint] = useState(0);
  const [checked, setChecked] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => input.current?.focus({ preventScroll: true }), []);
  const right = sameWord(typed, cloze.target);

  function check(e: React.FormEvent) {
    e.preventDefault();
    if (checked) return onNext(right);
    if (!typed.trim()) return;
    setChecked(true);
    onAnswer(word, "cloze", !right ? "wrong" : hint ? "hinted" : "right", typed);
  }
  return (
    <article className={panel}>
      <form onSubmit={check}>
        <label htmlFor="dien-tu" className="font-semibold">Điền từ còn thiếu</label>
        <p lang="en" className="mt-3 text-xl leading-relaxed">
          {cloze.before}
          <span className="mx-0.5 inline-block min-w-24 border-b-2 border-ink text-center font-semibold">{checked ? cloze.target : <span className="sr-only">chỗ trống</span>}&nbsp;</span>
          {cloze.after}
        </p>
        <p className="mt-1 text-muted">{cloze.translation}</p>
        {word.definition && <p lang="en" className="mt-3 text-sm">{word.definition}</p>}
        <input {...inputProps} ref={input} id="dien-tu" className="field mt-4 max-w-sm" value={typed} readOnly={checked} onChange={(e) => setTyped(e.target.value)} />
        <p role="status" className="mt-2 min-h-6 text-muted">{!checked && clozeHint(word, cloze.target, hint)}</p>
        {!checked && (
          <div className="mt-2 flex flex-wrap gap-3">
            <button className="btn" disabled={!typed.trim()}>Kiểm tra</button>
            <button type="button" className="btn-quiet" disabled={hint >= MAX_HINT} onClick={() => { setHint(hint + 1); input.current?.focus(); }}>Gợi ý</button>
            <button type="button" className="btn-quiet" onClick={() => { setChecked(true); setTyped(""); onAnswer(word, "cloze", "wrong"); }}>Không nhớ</button>
          </div>
        )}
      </form>
      {checked && <Outcome right={right} word={word} onNext={() => onNext(right)}>{!right && <Letters typed={typed} target={cloze.target} />}</Outcome>}
    </article>
  );
}

export function DictationCard({ word, onAnswer, onNext }: Shared & { word: Word }) {
  const [typed, setTyped] = useState("");
  const [showMeaning, setShowMeaning] = useState(false);
  const [checked, setChecked] = useState(false);
  const [silent, setSilent] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const right = sameWord(typed, word.word);
  useEffect(() => {
    input.current?.focus({ preventScroll: true });
    void play(word);
  }, [word]);
  async function hear(rate?: number) {
    // Trả con trỏ về ô nhập ngay, không đợi phát xong: lúc đó có thể người học đã sang bước khác.
    if (!checked) input.current?.focus();
    setSilent(!(await play(word, rate)));
  }
  useDigitKeys((digit) => {
    if (digit !== 1 && digit !== 2) return false;
    void hear(digit === 2 ? SLOW : 1);
    return true;
  });
  function check(e: React.FormEvent) {
    e.preventDefault();
    if (checked) return onNext(right);
    if (!typed.trim()) return;
    setChecked(true);
    onAnswer(word, "dictation", right ? (showMeaning ? "hinted" : "right") : "wrong", typed);
  }
  return (
    <article className={panel}>
      <form onSubmit={check}>
        <label htmlFor="chinh-ta" className="font-semibold">Nghe rồi gõ lại từ</label>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className="btn" onClick={() => hear()}>Nghe</button>
          <button type="button" className="btn-quiet" onClick={() => hear(SLOW)}>Nghe chậm</button>
        </div>
        {silent && <p role="alert" className="mt-2 text-danger">Không phát được âm thanh. Hãy kiểm tra mạng hoặc loa.</p>}
        <input {...inputProps} ref={input} id="chinh-ta" className="field mt-4 max-w-sm" value={typed} readOnly={checked} onChange={(e) => setTyped(e.target.value)} />
        <p role="status" className="mt-2 min-h-6 text-muted">{showMeaning && !checked && `Nghĩa: ${word.meaning}`}</p>
        {!checked && (
          <>
            <div className="mt-2 flex flex-wrap gap-3">
              <button className="btn" disabled={!typed.trim()}>Kiểm tra</button>
              <button type="button" className="btn-quiet" disabled={showMeaning} onClick={() => { setShowMeaning(true); input.current?.focus(); }}>Hiện nghĩa</button>
              <button type="button" className="btn-quiet" onClick={() => { setChecked(true); setTyped(""); onAnswer(word, "dictation", "wrong"); }}>Xem đáp án</button>
            </div>
            <p className="mt-4 hidden text-sm text-muted sm:block">Phím tắt: 1 nghe lại, 2 nghe chậm, Enter kiểm tra.</p>
          </>
        )}
      </form>
      {checked && <Outcome right={right} word={word} onNext={() => onNext(right)}>{!right && <Letters typed={typed} target={word.word} />}</Outcome>}
    </article>
  );
}

export function MatchCard({ exercise, onAnswer, onNext }: Shared & { exercise: Extract<Exercise, { mode: "match" }> }) {
  const { words, meanings } = exercise;
  const byId = new Map(words.map((w) => [w.id, w]));
  const [picked, setPicked] = useState<{ side: "word" | "meaning"; id: string } | null>(null);
  const [done, setDone] = useState<string[]>([]);
  const [missed, setMissed] = useState<string[]>([]);
  const [clash, setClash] = useState<string[]>([]);
  const button = useRef<HTMLButtonElement>(null);
  const finished = done.length === words.length;
  useEffect(() => { if (finished) button.current?.focus({ preventScroll: true }); }, [finished]);

  function pick(side: "word" | "meaning", id: string) {
    setClash([]);
    if (side === "word") void play(byId.get(id)!);
    if (!picked || picked.side === side) return setPicked(picked?.id === id && picked.side === side ? null : { side, id });
    setPicked(null);
    if (picked.id === id) {
      setDone([...done, id]);
      const word = byId.get(id)!;
      onAnswer(word, "match", missed.includes(id) ? "wrong" : "right");
    } else {
      // Lỗi tính cho từ tiếng Anh đã chọn.
      const wrongWord = side === "word" ? id : picked.id;
      setMissed([...missed, wrongWord]);
      setClash([`word:${side === "word" ? id : picked.id}`, `meaning:${side === "meaning" ? id : picked.id}`]);
    }
  }
  const tile = (side: "word" | "meaning", id: string) => {
    const word = byId.get(id)!;
    const matched = done.includes(id);
    const active = picked?.side === side && picked.id === id;
    const wrong = clash.includes(`${side}:${id}`);
    return (
      <button key={id} type="button" lang={side === "word" ? "en" : undefined} disabled={matched} aria-pressed={active} onClick={() => pick(side, id)}
        className={`min-h-14 w-full rounded-lg border px-3 py-2 text-left leading-snug font-medium wrap-anywhere ${matched
          ? "border-success bg-success-wash text-success" : wrong ? "border-danger bg-danger-wash" : active ? "border-brand bg-select" : "border-field bg-paper hover:bg-select"}`}>
        {side === "word" ? word.word : word.meaning}
      </button>
    );
  };
  return (
    <article className={panel}>
      <p className="font-semibold">Chọn một từ, rồi chọn nghĩa của từ đó</p>
      <div className="mt-4 grid grid-cols-2 gap-2.5">
        <div role="group" aria-label="Từ" className="space-y-2.5">{words.map((w) => tile("word", w.id))}</div>
        <div role="group" aria-label="Nghĩa" className="space-y-2.5">{meanings.map((id) => tile("meaning", id))}</div>
      </div>
      <p role="status" className="mt-4 min-h-6 text-muted">
        {finished ? (missed.length ? "Đã ghép xong. Từ ghép nhầm sẽ được ôn lại sớm." : "Ghép đúng hết ngay lần đầu.")
          : clash.length ? <span className="text-danger">Chưa khớp, thử lại nhé.</span> : `Đã ghép ${done.length} / ${words.length}`}
      </p>
      {finished && <button ref={button} type="button" className="btn mt-3" onClick={() => onNext(true)}>Tiếp</button>}
    </article>
  );
}
