import type { Metadata } from "next";
import Link from "next/link";
import { Practice } from "@/components/vocab/practice";
import { SpeakButton } from "@/components/vocab/speak-button";
import { SpokenWord } from "@/components/vocab/spoken-word";
import { WORDS } from "@/content/vocabulary";
import { requireUser } from "@/lib/session";
import { buildPractice, SKILL_LABEL, SKILLS } from "@/lib/vocab";
import { wrongWords } from "@/lib/vocab-progress";

export const metadata: Metadata = { title: "Sổ từ sai" };

/** Dạng bài để sửa đúng kỹ năng đã sai. */
const FIX_MODE = { meaning: "mcq", listening: "listen", usage: "cloze", spelling: "dictation" } as const;
const MAX_WORDS = 20;

export default async function WrongWordsPage({ searchParams }: PageProps<"/tu-vung/tu-sai">) {
  const user = await requireUser();
  const wrong = await wrongWords(user.id);
  const { luyen } = await searchParams;
  const skill = SKILLS.find((s) => s === luyen);

  if (skill) {
    const words = wrong.filter((w) => w.skill === skill).slice(0, MAX_WORDS).map((w) => w.word);
    return (
      <div className="mx-auto max-w-3xl">
        <h1 className="text-2xl font-bold">Sửa từ sai: {SKILL_LABEL[skill].toLowerCase()}</h1>
        <Practice key={crypto.randomUUID()} exercises={buildPractice(FIX_MODE[skill], words, WORDS, Math.random)} signedIn
          again="Luyện tiếp" back={{ href: "/tu-vung/tu-sai", label: "Về sổ từ sai" }} />
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/tu-vung" className="text-brand underline underline-offset-4">Phần Từ vựng</Link>
      <h1 className="mt-4 text-3xl font-bold">Sổ từ sai</h1>
      <p className="mt-2 max-w-prose text-muted">
        Từ được xếp theo kỹ năng bạn làm sai. Trả lời đúng ở kỹ năng đó thì từ tự ra khỏi sổ.
      </p>
      {wrong.length === 0 && <p className="mt-6 rounded-lg bg-wash px-4 py-6">Hiện không có từ nào sai. <Link href="/on-tu" className="text-brand underline underline-offset-4">Học từ hôm nay</Link></p>}
      {SKILLS.map((s) => {
        const rows = wrong.filter((w) => w.skill === s);
        if (!rows.length) return null;
        return (
          <section key={s} className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold">{SKILL_LABEL[s]} <span className="font-normal text-muted">({rows.length})</span></h2>
              <Link href={`/tu-vung/tu-sai?luyen=${s}`} className="btn">Luyện lại</Link>
            </div>
            <ul className="mt-3 divide-y divide-line rounded-2xl border border-line bg-paper px-5">
              {rows.map(({ word, typed, times }) => (
                <li key={word.id} className="flex items-center justify-between gap-4 py-3">
                  <div className="min-w-0">
                    <p><SpokenWord word={word} className="text-lg" /> <span className="text-muted">{word.ipa}</span></p>
                    <p>{word.meaning}</p>
                    <p className="text-sm text-muted">Đã sai {times} lần{typed && <>, lần gần nhất gõ <span lang="en" className="font-medium">{typed}</span></>}</p>
                  </div>
                  <SpeakButton word={word} />
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
