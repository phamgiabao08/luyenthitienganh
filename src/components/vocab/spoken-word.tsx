"use client";

import { useState } from "react";
import { Icon } from "@/components/icon";
import type { Word } from "@/content/word";
import { play } from "./sound";

/** Từ tiếng Anh bấm vào là nghe phát âm. Cỡ chữ lấy theo `className`. */
export function SpokenWord({ word, className = "" }: { word: Pick<Word, "id" | "word">; className?: string }) {
  const [failed, setFailed] = useState(false);
  return (
    <>
      <button type="button" title="Bấm để nghe phát âm" onClick={async () => setFailed(!(await play(word)))}
        className={`group/word -my-2 inline-flex max-w-full cursor-pointer items-center gap-1.5 py-2 text-left font-bold hover:text-brand ${className}`}>
        <span className="sr-only">Nghe phát âm </span>
        <span lang="en" className="min-w-0 wrap-anywhere">{word.word}</span>
        <Icon name="speaker" className="size-[1.1rem] shrink-0 text-muted group-hover/word:text-brand" />
      </button>
      {failed && <span role="alert" className="text-sm font-normal text-danger">Không phát được, thử lại</span>}
    </>
  );
}
