import type { Metadata } from "next";
import Link from "next/link";
import { CONFUSED_PAIRS } from "@/content/confused-words";
import { PairQuiz } from "./pair-quiz";

export const metadata: Metadata = { title: "Cặp từ dễ nhầm", description: "Những cặp từ tiếng Anh dễ nhầm trong đề TOEIC, kèm mẹo phân biệt và câu luyện." };

export default function ConfusedPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/tu-vung" className="text-brand underline underline-offset-4">Phần Từ vựng</Link>
      <h1 className="mt-4 text-3xl font-bold">Cặp từ dễ nhầm</h1>
      <p className="mt-2 max-w-prose text-muted">Đọc mẹo phân biệt, rồi chọn từ đúng cho hai câu bên dưới mỗi cặp.</p>
      <ul className="mt-6 divide-y divide-line border-t border-line">
        {CONFUSED_PAIRS.map((pair) => (
          <li key={pair.slug} id={pair.slug} className="scroll-mt-4 py-8">
            <h2 lang="en" className="text-2xl font-bold">{pair.words[0].word} <span lang="vi" className="font-normal text-muted">và</span> {pair.words[1].word}</h2>
            <dl className="mt-2">
              {pair.words.map((w) => (
                <div key={w.word} className="flex flex-wrap gap-x-2"><dt lang="en" className="font-semibold">{w.word}:</dt><dd>{w.meaning}</dd></div>
              ))}
            </dl>
            <p className="mt-2 max-w-prose text-muted">{pair.tip}</p>
            <PairQuiz pair={pair} />
          </li>
        ))}
      </ul>
    </div>
  );
}
