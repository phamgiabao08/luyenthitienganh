import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { InfoCard } from "@/components/info-card";
import { PromptText } from "@/components/prompt-text";
import { SelfCheck } from "@/components/self-check";
import { questionById } from "@/lib/questions";
import { requireUser } from "@/lib/session";
import { questionAudio, SPEAKING_TASKS } from "@/lib/speaking-rubric";
import { DAILY_LIMIT, gradingReady, remainingToday } from "@/lib/submissions";
import { isSpeaking, PARTS } from "@/lib/taxonomy";
import { Recorder } from "./recorder";

export const metadata: Metadata = { title: "Luyện nói", robots: { index: false } };

export default async function SpeakingPage({ params }: PageProps<"/noi/[id]">) {
  const user = await requireUser();
  const { id } = await params;
  const question = z.uuid().safeParse(id).success ? await questionById(id) : undefined;
  if (!question || !isSpeaking(question.part) || question.status !== "published") notFound();
  const { part, prompt, imageUrl, options, audioUrl } = question;
  if (part === "speaking_picture" && !imageUrl) notFound();
  const task = SPEAKING_TASKS[part];
  return (
    <div className="mx-auto max-w-2xl">
      <Link href={`/luyen-tap/${PARTS[part].slug}`} className="text-brand underline underline-offset-4">Chọn đề khác</Link>
      <h1 className="mt-4 text-3xl font-bold">{task.title}</h1>
      <div className="mt-5">
        {part === "speaking_picture"
          // eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào
          ? <img src={imageUrl!} alt="Ảnh đề bài cần mô tả" className="max-h-[28rem] w-full rounded-lg object-contain" />
          : part === "speaking_information" ? <InfoCard text={prompt} />
            : <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6"><PromptText text={prompt} /></div>}
      </div>
      <Recorder key={question.id} questionId={question.id} part={part} ready={gradingReady("speaking")}
        questions={options.map((text, i) => ({ text, audio: questionAudio(audioUrl, i) }))}
        remaining={await remainingToday(user.id, "speaking")} dailyLimit={DAILY_LIMIT.speaking} />
      <SelfCheck question={question} checklist={task.checklist} />
    </div>
  );
}
