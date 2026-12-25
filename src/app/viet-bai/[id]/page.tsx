import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { PromptText } from "@/components/prompt-text";
import { SelfCheck } from "@/components/self-check";
import { questionById } from "@/lib/questions";
import { requireUser } from "@/lib/session";
import { DAILY_LIMIT, gradingReady, remainingToday } from "@/lib/submissions";
import { isWriting, PARTS } from "@/lib/taxonomy";
import { WRITING_TASKS } from "@/lib/writing-rubric";
import { Editor } from "./editor";

export const metadata: Metadata = { title: "Viết bài", robots: { index: false } };
/** Việc chấm chạy nền trong thời hạn này (giây). */
export const maxDuration = 300;

export default async function WritingPage({ params }: PageProps<"/viet-bai/[id]">) {
  const user = await requireUser();
  const { id } = await params;
  const question = z.uuid().safeParse(id).success ? await questionById(id) : undefined;
  if (!question || !isWriting(question.part) || question.status !== "published") notFound();
  const { part, prompt, imageUrl } = question;
  if (part === "writing_sentence" && !imageUrl) notFound();
  const task = WRITING_TASKS[part];
  return (
    <>
      <Link href={`/luyen-tap/${PARTS[part].slug}`} className="text-brand underline underline-offset-4">Chọn đề khác</Link>
      <h1 className="mt-4 text-3xl font-bold">{task.title}</h1>
      <p className="mt-2 max-w-prose text-muted">{task.directions}</p>
      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <section aria-label="Đề bài" className="self-start rounded-2xl border border-line bg-paper p-5 sm:p-6">
          {part === "writing_sentence" && (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào */}
              <img src={imageUrl!} alt="Ảnh đề bài" className="mb-4 max-h-96 w-full rounded-lg object-contain" />
            </>
          )}
          {part === "writing_sentence" ? <p lang="en" className="text-center text-xl font-bold">{prompt}</p> : <PromptText text={prompt} />}
        </section>
        <div>
        <Editor key={question.id} questionId={question.id} part={part} prompt={prompt} ready={gradingReady("writing")} remaining={await remainingToday(user.id, "writing")} dailyLimit={DAILY_LIMIT.writing} />
        <SelfCheck question={question} checklist={task.checklist} />
        </div>
      </div>
    </>
  );
}
