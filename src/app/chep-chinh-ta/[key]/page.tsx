import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DICTATION_SETS, dictationSet } from "@/content/dictation";
import { LEVEL_INFO, LEVELS } from "@/lib/dictation";
import { getUser } from "@/lib/session";
import { Dictation } from "./dictation";

type Props = PageProps<"/chep-chinh-ta/[key]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const set = dictationSet((await params).key);
  return set ? { title: `Chép chính tả: ${set.title}` } : {};
}

export default async function DictationPage({ params, searchParams }: Props) {
  const set = dictationSet((await params).key);
  if (!set) notFound();
  const { muc } = await searchParams;
  const level = LEVELS.find((l) => l === muc) ?? "dien-tu";
  const user = await getUser();
  const next = DICTATION_SETS[DICTATION_SETS.indexOf(set) + 1];
  return (
    <div className="mx-auto max-w-3xl">
      <Link href="/chep-chinh-ta" className="text-brand underline underline-offset-4">Tất cả bài chép</Link>
      <h1 className="mt-4 text-2xl font-bold">{set.title}</h1>
      <p className="text-muted">Part {set.part}, bài {set.number}</p>
      <nav aria-label="Mức độ" className="mt-4 flex flex-wrap gap-2">
        {LEVELS.map((l) => <Link key={l} href={`/chep-chinh-ta/${set.key}?muc=${l}`} replace aria-current={l === level ? "true" : undefined} className="chip aria-[current=true]:border-brand aria-[current=true]:bg-brand aria-[current=true]:text-on-brand">{LEVEL_INFO[l].label}</Link>)}
      </nav>
      <Dictation key={`${set.key}-${level}`} set={set} level={level} signedIn={user !== null} next={next && { href: `/chep-chinh-ta/${next.key}?muc=${level}`, title: next.title }} />
    </div>
  );
}
