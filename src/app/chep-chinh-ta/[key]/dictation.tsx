"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { AudioPlayer } from "@/components/audio-player";
import { playFile, SLOW } from "@/components/vocab/sound";
import type { DictationSet } from "@/content/dictation";
import { ACCENT_LABEL } from "@/content/voices";
import { compareSentence, type DictationLevel, type DictationSentence, type DictationWord, type Heard, tokenize } from "@/lib/dictation";
import { finishDictation, saveMissed } from "../actions";

/** Mỗi câu chỉ đưa tối đa chừng này từ vào sổ, để sổ từ sai không ngập vì một câu khó. */
const MAX_MISSED = 5;
const inputProps = { lang: "en", autoComplete: "off", autoCorrect: "off", autoCapitalize: "none", spellCheck: false } as const;
const WHO: Record<string, string> = { Man: "Người nam", Woman: "Người nữ", "Man 2": "Người nam thứ hai", "Woman 2": "Người nữ thứ hai" };

type Missed = { word: DictationWord; typed?: string };
type Outcome = { heard: Heard; right: number; total: number; missed: Missed[] };

/** Chấm một câu: đếm đúng sai và tìm những từ nghe sót có trong kho từ vựng. */
function grade(sentence: DictationSentence, heard: Heard, counted: number[]): Outcome {
  const wrong = counted.filter((i) => !heard[i].ok);
  const missed = wrong.flatMap((i) => (sentence.words[i] ? [{ word: sentence.words[i], typed: heard[i].typed }] : []));
  return { heard, right: counted.length - wrong.length, total: counted.length, missed: [...new Map(missed.map((m) => [m.word.id, m])).values()] };
}

export function Dictation({ set, level, signedIn, next }: { set: DictationSet; level: DictationLevel; signedIn: boolean; next?: { href: string; title: string } }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState({ right: 0, total: 0 });
  const [missed, setMissed] = useState<Map<string, DictationWord>>(new Map());
  const [unsaved, setUnsaved] = useState(false);
  const sentence = set.sentences[index];

  function answered(o: Outcome, tried: boolean) {
    setScore((s) => ({ right: s.right + o.right, total: s.total + o.total }));
    // Bấm xem đáp án mà chưa gõ gì thì không biết sót từ nào, nên không đưa cả câu vào sổ.
    const fresh = tried ? o.missed.filter((m) => !missed.has(m.word.id)).slice(0, MAX_MISSED) : [];
    if (!fresh.length) return;
    setMissed((all) => new Map([...all, ...fresh.map((m): [string, DictationWord] => [m.word.id, m.word])]));
    if (signedIn) saveMissed(fresh.map((m) => ({ wordId: m.word.id, typed: m.typed?.slice(0, 100) }))).catch(() => setUnsaved(true));
  }
  function advance() {
    const following = set.sentences[index + 1];
    if (following) void playFile(following.audio);
    else if (signedIn && score.total) finishDictation({ key: set.key, level, percent: Math.round(score.right / score.total * 100) }).catch(() => setUnsaved(true));
    setIndex(index + 1);
  }
  function restart() {
    setIndex(0);
    setScore({ right: 0, total: 0 });
    setMissed(new Map());
  }

  if (!sentence) {
    const percent = score.total ? Math.round(score.right / score.total * 100) : 0;
    return (
      <div className="rise mt-6 rounded-2xl border border-line bg-paper p-6 sm:p-8">
        <h2 className="text-xl font-bold">Bạn nghe đúng {percent}%</h2>
        <p className="mt-1 text-muted">{score.right} / {score.total} chữ trong {set.sentences.length} câu.</p>
        {missed.size > 0 && (
          <div className="mt-6">
            <h3 className="font-bold">Từ nghe sót</h3>
            <ul className="mt-2 divide-y divide-line">
              {[...missed.values()].map((w) => <li key={w.id} className="py-2"><span lang="en" className="font-semibold">{w.word}</span> <span className="text-muted">{w.ipa}</span> {w.meaning}</li>)}
            </ul>
            <p className="mt-3 text-muted">{signedIn
              ? <>Các từ này đã vào <Link href="/tu-vung/tu-sai" className="text-brand underline underline-offset-4">Sổ từ sai</Link>.</>
              : <><Link href="/dang-nhap?che-do=dang-ky" className="text-brand underline underline-offset-4">Tạo tài khoản</Link> để lưu các từ này vào sổ từ sai và giữ kết quả.</>}</p>
          </div>
        )}
        {unsaved && <p role="alert" className="mt-3 text-danger">Có kết quả chưa lưu được do lỗi mạng.</p>}
        <div className="mt-6 flex flex-wrap gap-3">
          {next && <Link href={next.href} className="btn">Bài kế: {next.title}</Link>}
          <button type="button" className="btn-quiet" onClick={restart}>Làm lại bài này</button>
        </div>
        <div className="mt-8 border-t border-line pt-6">
          <h3 className="mb-3 font-bold">Nghe lại cả bài</h3>
          <AudioPlayer src={set.audio} />
          <div className="mt-4 space-y-2">
            {set.sentences.map((s, i) => (
              <p key={i}>{s.speaker !== set.sentences[i - 1]?.speaker && <span className="block pt-1 text-sm font-semibold text-muted">{WHO[s.speaker]}, giọng {ACCENT_LABEL[s.accent]}</span>}<span lang="en">{s.text}</span></p>
            ))}
          </div>
        </div>
      </div>
    );
  }
  return (
    <>
      <p className="mt-6 text-muted">Câu {index + 1} / {set.sentences.length}. <span className="font-medium text-ink">{WHO[sentence.speaker]}, giọng {ACCENT_LABEL[sentence.accent]}</span></p>
      <div aria-hidden className="mt-2 h-1.5 rounded-full bg-line">
        <div className="h-full rounded-full bg-accent transition-[width] duration-300" style={{ width: `${Math.round(index / set.sentences.length * 100)}%` }} />
      </div>
      <SentenceCard key={index} sentence={sentence} level={level} first={index === 0} last={index === set.sentences.length - 1} onAnswer={answered} onNext={advance} />
    </>
  );
}

function SentenceCard({ sentence, level, first, last, onAnswer, onNext }: {
  sentence: DictationSentence; level: DictationLevel; first: boolean; last: boolean; onAnswer: (o: Outcome, tried: boolean) => void; onNext: () => void;
}) {
  const tokens = useMemo(() => tokenize(sentence.text), [sentence.text]);
  const [typed, setTyped] = useState("");
  const [blanks, setBlanks] = useState<Record<number, string>>({});
  const [outcome, setOutcome] = useState<Outcome | null>(null);
  const [silent, setSilent] = useState(false);
  const nextButton = useRef<HTMLButtonElement>(null);
  const form = useRef<HTMLFormElement>(null);
  const filling = level === "dien-tu";
  const started = filling ? Object.values(blanks).some((v) => v.trim()) : typed.trim() !== "";

  // Sang câu mới thì đưa con trỏ về ô gõ; câu đầu thì không, để điện thoại chưa bật bàn phím ngay.
  useEffect(() => {
    if (!first) form.current?.querySelector<HTMLElement>("input, textarea")?.focus({ preventScroll: true });
  }, [first]);

  async function hear(rate = 1) {
    setSilent(!(await playFile(sentence.audio, rate)));
  }
  function check(tried: boolean) {
    const counted = filling ? sentence.blanks : tokens.flatMap((t, i) => (t.parts.length && !sentence.names.includes(i) ? [i] : []));
    const heard = filling
      ? tokens.map((t, i) => {
        if (!sentence.blanks.includes(i)) return { show: t.show, ok: true };
        const got = (blanks[i] ?? "").trim();
        return { ...compareSentence(got, t.show)[0], ...(got && { typed: got }), ok: tokenize(got).flatMap((x) => x.parts).join(" ") === t.parts.join(" ") };
      })
      : compareSentence(typed, sentence.text);
    const result = grade(sentence, heard, counted);
    setOutcome(result);
    onAnswer(result, tried);
    setTimeout(() => nextButton.current?.focus({ preventScroll: true }));
  }
  function submit(e: React.FormEvent) {
    e.preventDefault();
    if (started && !outcome) check(true);
  }

  return (
    <article className="rise mt-5 rounded-2xl border border-line bg-paper p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn" onClick={() => hear()}>Nghe</button>
        <button type="button" className="btn-quiet" onClick={() => hear(SLOW)}>Nghe chậm</button>
      </div>
      {silent && <p role="alert" className="mt-2 text-danger">Không phát được âm thanh. Hãy kiểm tra mạng hoặc loa.</p>}
      {!outcome ? (
        <form ref={form} onSubmit={submit} className="mt-5">
          {filling ? (
            <p lang="en" className="text-lg leading-[3.25rem]">
              {tokens.map((t, i) => {
                if (!sentence.blanks.includes(i)) return <span key={i}>{t.show} </span>;
                const [, before, after] = t.show.match(/^([^A-Za-z0-9]*).*?([^A-Za-z0-9]*)$/)!;
                return (
                  <span key={i} className="whitespace-nowrap">{before}
                    <input {...inputProps} maxLength={30} aria-label={`Chỗ trống ${sentence.blanks.indexOf(i) + 1}`} value={blanks[i] ?? ""} onChange={(e) => setBlanks({ ...blanks, [i]: e.target.value })}
                      style={{ width: `${Math.max(5, t.parts[0].length + 3)}ch` }} className="min-h-11 rounded-lg border border-field bg-paper px-2 text-center font-semibold" />
                    {after} </span>
                );
              })}
            </p>
          ) : (
            <>
              <label htmlFor="cau-nghe" className="label">Gõ lại câu bạn nghe được</label>
              <textarea {...inputProps} id="cau-nghe" rows={3} maxLength={400} className="field" value={typed} onChange={(e) => setTyped(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
                }} />
              {sentence.names.length > 0 && <p className="mt-2 text-muted">Tên riêng trong câu: <span lang="en" className="font-medium text-ink">{sentence.names.map((i) => tokens[i].show.replace(/[,.?!]$/, "")).join(" ")}</span></p>}
            </>
          )}
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn" disabled={!started}>Kiểm tra</button>
            <button type="button" className="btn-quiet" onClick={() => check(started)}>Xem đáp án</button>
          </div>
        </form>
      ) : (
        <div className="mt-5">
          <p role="status" className="font-semibold">{outcome.right === outcome.total ? "Đúng hết" : `Đúng ${outcome.right} / ${outcome.total} chữ`}</p>
          <p lang="en" className="mt-2 text-lg leading-loose">
            {outcome.heard.map((h, i) => {
              const counted = !sentence.names.includes(i);
              if (h.ok || !counted) return <span key={i} className={filling && sentence.blanks.includes(i) ? "font-bold text-success" : ""}>{h.show} </span>;
              return <span key={i}><span className="font-bold text-danger underline decoration-2 underline-offset-4">{h.show}</span>{h.typed && <span className="text-base text-muted"> (<span lang="vi">bạn gõ</span> {h.typed})</span>} </span>;
            })}
          </p>
          {!filling && typed.trim() && outcome.right < outcome.total && <p className="mt-2 text-muted">Bạn gõ: <span lang="en">{typed}</span></p>}
          {outcome.missed.length > 0 && (
            <ul className="mt-4 space-y-1 border-t border-line pt-4">
              {outcome.missed.map(({ word }) => <li key={word.id}><span lang="en" className="font-semibold">{word.word}</span> <span className="text-muted">{word.ipa}</span> {word.meaning}</li>)}
            </ul>
          )}
          <button ref={nextButton} type="button" className="btn mt-5" onClick={onNext}>{last ? "Xem kết quả" : "Câu tiếp"}</button>
        </div>
      )}
    </article>
  );
}
