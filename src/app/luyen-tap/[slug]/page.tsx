import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { publishedCounts, publishedQuestions } from "@/lib/questions";
import { DIFFICULTY_LABEL, isSpeaking, type PartId, partFromSlug, PARTS } from "@/lib/taxonomy";
import { StartForm } from "./start-form";

/** Vài dòng đầu của đề, bỏ phần mào đầu giống nhau. */
function preview(part: PartId, prompt: string) {
  if (part === "writing_email") return prompt.match(/^Subject: (.+)$/m)?.[1] ?? prompt;
  if (part === "speaking_information") return prompt.split("\n")[0];
  return prompt;
}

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
      {part.optionCount > 0 && (
        <p className="mt-6">Chưa quen phần này? <Link href={`/chien-thuat#part-${id.at(-1)}`} className="text-brand underline underline-offset-4">Xem cách làm và bẫy hay gặp</Link></p>
      )}
      {(id === "listening_3" || id === "listening_4") && (
        <p className="mt-3">Muốn nghe kỹ từng câu? <Link href={`/chep-chinh-ta#part-${id.at(-1)}`} className="text-brand underline underline-offset-4">Chép chính tả các bài này</Link></p>
      )}
      {items.length > 0 && (
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((q, i) => (
            <li key={q.id}>
              <Link href={`/${isSpeaking(id) ? "noi" : "viet-bai"}/${q.id}`} className="card flex h-full flex-col">
                {/* eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào */}
                {q.imageUrl && <img src={q.imageUrl} alt="" loading="lazy" className="h-44 w-full object-cover" />}
                <span className="flex flex-1 flex-col p-5">
                  <span className="text-sm text-muted">Bài {i + 1}, độ khó: {DIFFICULTY_LABEL[q.difficulty].toLowerCase()}</span>
                  <span lang={id === "speaking_picture" ? "vi" : "en"} className="mt-1 line-clamp-4 font-medium whitespace-pre-line">{id === "speaking_picture" ? "Mô tả bức ảnh này" : preview(id, q.prompt ?? "")}</span>
                  <span className="mt-auto pt-4 font-semibold text-brand">{isSpeaking(id) ? "Luyện nói" : "Viết bài"} →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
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
