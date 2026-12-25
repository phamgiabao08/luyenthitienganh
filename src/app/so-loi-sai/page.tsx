import type { Metadata } from "next";
import Link from "next/link";
import { startAttempt } from "@/app/lam-bai/actions";
import { AnswerReview, GroupReview } from "@/components/answer-review";
import { StartButton } from "@/components/start-button";
import { REVIEW_SIZE } from "@/lib/attempt-input";
import { listMistakes } from "@/lib/attempts";
import { requireUser } from "@/lib/session";
import { PART_IDS, PARTS, tagLabel } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Sổ lỗi sai" };

const chip = "inline-flex min-h-11 items-center rounded-lg border border-line px-3 text-sm font-medium hover:bg-wash aria-[current=true]:border-brand aria-[current=true]:bg-brand aria-[current=true]:text-white";

export default async function MistakesPage({ searchParams }: PageProps<"/so-loi-sai">) {
  const user = await requireUser();
  const params = await searchParams;
  const all = await listMistakes(user.id);
  const parts = PART_IDS.filter((id) => all.some((m) => m.question.part === id));
  const part = parts.find((id) => id === params.part) ?? parts[0];

  if (!part) {
    return (
      <>
        <h1 className="text-3xl font-bold">Sổ lỗi sai</h1>
        <p className="my-4 max-w-prose text-muted">
          Hiện không có câu nào cần ôn. Câu bạn làm sai hoặc bỏ qua sẽ tự vào đây, và tự ra khi bạn làm đúng lại.
        </p>
        <Link href="/luyen-tap" className="btn">Chọn bài luyện tập</Link>
      </>
    );
  }

  const inPart = all.filter((m) => m.question.part === part);
  const tagCounts = Object.keys(PARTS[part].tags)
    .map((tag) => ({ tag, n: inPart.filter((m) => m.question.tags.includes(tag)).length }))
    .filter((t) => t.n).sort((a, b) => b.n - a.n);
  const tag = tagCounts.find((t) => t.tag === params.nhan)?.tag;
  const items = tag ? inPart.filter((m) => m.question.tags.includes(tag)) : inPart;

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Sổ lỗi sai</h1>
      <p className="mt-2 text-muted">Làm đúng lại câu nào, câu đó tự ra khỏi sổ.</p>
      {parts.length > 1 && (
        <nav aria-label="Dạng bài" className="mt-6 flex flex-wrap gap-2">
          {parts.map((id) => (
            <Link key={id} href={`/so-loi-sai?part=${id}`} aria-current={id === part} className={chip}>
              {PARTS[id].skill} {PARTS[id].name.split(":")[0]}
            </Link>
          ))}
        </nav>
      )}
      <nav aria-label="Nhãn" className="mt-3 flex flex-wrap gap-2">
        <Link href={`/so-loi-sai?part=${part}`} aria-current={!tag} className={chip}>Tất cả ({inPart.length})</Link>
        {tagCounts.map((t) => (
          <Link key={t.tag} href={`/so-loi-sai?part=${part}&nhan=${t.tag}`} aria-current={t.tag === tag} className={chip}>
            {tagLabel(part, t.tag)} ({t.n})
          </Link>
        ))}
      </nav>
      <form action={startAttempt} className="mt-6">
        <input type="hidden" name="part" value={part} />
        <input type="hidden" name="mode" value="review" />
        <input type="hidden" name="tag" value={tag ?? ""} />
        <StartButton>Làm lại {Math.min(items.length, REVIEW_SIZE)} câu</StartButton>
      </form>
      <ol className="mt-6 divide-y divide-line border-t border-line">
        {items.map((m, i) => (
          <li key={m.question.id} className="py-7">
            {m.group && m.group.id !== items[i - 1]?.group?.id && <GroupReview group={m.group} collapsed />}
            <AnswerReview question={m.question} chosenIndex={m.chosenIndex} title={`Câu ${i + 1}`} />
          </li>
        ))}
      </ol>
    </div>
  );
}
