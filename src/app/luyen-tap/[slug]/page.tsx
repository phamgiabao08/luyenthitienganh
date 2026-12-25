import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { QuestionView } from "@/components/question-view";
import { publishedCounts, publishedQuestions } from "@/lib/questions";
import { partFromSlug, PARTS } from "@/lib/taxonomy";
import { StartForm } from "./start-form";

type Props = PageProps<"/luyen-tap/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = partFromSlug((await params).slug);
  return id ? { title: `${PARTS[id].skill} ${PARTS[id].name}`, description: PARTS[id].summary } : {};
}

export default async function PartPage({ params }: Props) {
  const id = partFromSlug((await params).slug);
  if (!id) notFound();
  const part = PARTS[id];
  const total = (await publishedCounts())[id] ?? 0;
  const items = part.optionCount ? [] : await publishedQuestions(id);
  return (
    <>
      <Link href="/luyen-tap" className="text-brand underline underline-offset-4">Tất cả dạng bài</Link>
      <h1 className="mt-4 text-3xl font-bold">{part.skill} {part.name}</h1>
      <p className="mt-2 text-muted">{part.summary}</p>
      {part.optionCount > 0 && total > 0 && <StartForm part={id} total={total} />}
      {(id === "listening_3" || id === "listening_4") && (
        <p className="mt-6">Muốn nghe kỹ từng câu? <Link href={`/chep-chinh-ta#part-${id.at(-1)}`} className="text-brand underline underline-offset-4">Chép chính tả các bài này</Link></p>
      )}
      {items.length > 0 && (
        <>
          <ol className="mt-4 divide-y divide-line">
            {items.map((q, i) => (
              <li key={q.id} className="py-7">
                <QuestionView question={q} number={i + 1} />
                {id === "speaking_picture" && <Link href={`/noi/${q.id}`} className="btn mt-5">Nói về bức ảnh này</Link>}
                {id === "writing_email" && <Link href={`/viet-bai/${q.id}`} className="btn mt-5">Viết bài này</Link>}
              </li>
            ))}
          </ol>
        </>
      )}
      {total === 0 && (
        <p className="mt-8 rounded-lg bg-wash px-4 py-6">
          Chưa có bài nào ở phần này. Bạn có thể xem <Link href="/luyen-tap/reading-part-5"
            className="text-brand underline underline-offset-4">Reading Part 5</Link> trước.
        </p>
      )}
    </>
  );
}
