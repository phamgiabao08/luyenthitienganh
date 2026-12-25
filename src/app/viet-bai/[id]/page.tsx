import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { PromptText } from "@/components/prompt-text";
import { questionById } from "@/lib/questions";
import { requireUser } from "@/lib/session";
import { DAILY_LIMIT, remainingToday } from "@/lib/submissions";
import { PARTS } from "@/lib/taxonomy";
import { Editor } from "./editor";

export const metadata: Metadata = { title: "Viết bài", robots: { index: false } };
/** Việc chấm chạy nền trong thời hạn này (giây). */
export const maxDuration = 300;

export default async function WritingPage({ params }: PageProps<"/viet-bai/[id]">) {
  const user = await requireUser();
  const { id } = await params;
  const question = z.uuid().safeParse(id).success ? await questionById(id) : undefined;
  if (question?.part !== "writing_email" || question.status !== "published") notFound();
  const part = PARTS.writing_email;
  return (
    <>
      <Link href={`/luyen-tap/${part.slug}`} className="text-brand underline underline-offset-4">Chọn đề khác</Link>
      <h1 className="mt-4 text-3xl font-bold">{part.skill} {part.name}</h1>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <section aria-label="Đề bài" className="rounded-xl border border-line bg-paper p-5 sm:p-6"><PromptText text={question.prompt} /></section>
        <Editor questionId={question.id} remaining={await remainingToday(user.id, "writing")} dailyLimit={DAILY_LIMIT.writing} />
      </div>
    </>
  );
}
