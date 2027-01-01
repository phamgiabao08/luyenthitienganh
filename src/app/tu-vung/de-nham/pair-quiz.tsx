"use client";

import { useState } from "react";
import { PromptText } from "@/components/prompt-text";
import { play } from "@/components/vocab/sound";
import type { ConfusedPair } from "@/content/confused-words";

export function PairQuiz({ pair, ids }: { pair: ConfusedPair; ids: string[] }) {
  const [chosen, setChosen] = useState<Record<number, number>>({});
  return (
    <ol className="mt-4 space-y-5">
      {pair.practice.map((q, i) => (
        <li key={i}>
          <PromptText text={q.sentence.replace("___", "-------")} />
          <div role="group" aria-label={`Lựa chọn câu ${i + 1}`} className="mt-2 flex flex-wrap items-center gap-2">
            {pair.words.map((w, k) => {
              const done = chosen[i] !== undefined;
              const mark = !done ? "border-field hover:bg-wash" : k === q.answer ? "border-success bg-success-wash text-success"
                : chosen[i] === k ? "border-danger bg-danger-wash text-danger" : "border-line opacity-60";
              return (
                <button key={w.word} type="button" lang="en" disabled={done} aria-pressed={chosen[i] === k} onClick={() => { void play({ id: ids[k] }); setChosen({ ...chosen, [i]: k }); }}
                  className={`min-h-11 rounded-lg border px-4 font-medium ${mark}`}>{w.word}</button>
              );
            })}
            <span role="status" className="font-semibold">
              {chosen[i] !== undefined && (chosen[i] === q.answer ? <span className="text-success">Đúng</span> : <span className="text-danger">Chưa đúng</span>)}
            </span>
          </div>
        </li>
      ))}
    </ol>
  );
}
