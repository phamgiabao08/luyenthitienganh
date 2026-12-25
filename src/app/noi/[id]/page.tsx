import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { questionById } from "@/lib/questions";
import { requireUser } from "@/lib/session";
import { DAILY_LIMIT, remainingToday } from "@/lib/submissions";
import { PARTS } from "@/lib/taxonomy";
import { Recorder } from "./recorder";

export const metadata: Metadata = { title: "Nói về bức ảnh", robots: { index: false } };

export default async function SpeakingPage({ params }: PageProps<"/noi/[id]">) {
  const user = await requireUser();
  const { id } = await params;
  const question = z.uuid().safeParse(id).success ? await questionById(id) : undefined;
  if (question?.part !== "speaking_picture" || question.status !== "published" || !question.imageUrl) notFound();
  return (
    <div className="mx-auto max-w-2xl">
      <Link href={`/luyen-tap/${PARTS.speaking_picture.slug}`} className="text-brand underline underline-offset-4">Chọn ảnh khác</Link>
      <h1 className="mt-4 text-3xl font-bold">Mô tả bức ảnh</h1>
      {/* eslint-disable-next-line @next/next/no-img-element -- ảnh có thể đến từ bất kỳ kho lưu trữ nào */}
      <img src={question.imageUrl} alt="Ảnh đề bài cần mô tả" className="mt-5 max-h-[28rem] w-full rounded-lg object-contain" />
      <Recorder questionId={question.id} remaining={await remainingToday(user.id, "speaking")} dailyLimit={DAILY_LIMIT.speaking} />
    </div>
  );
}
