import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { z } from "zod";
import { questionById } from "@/lib/questions";
import { requireAdmin } from "@/lib/session";
import { QuestionForm } from "../question-form";

export const metadata: Metadata = { title: "Sửa câu hỏi" };

export default async function EditQuestionPage({ params }: PageProps<"/quan-tri/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const question = z.uuid().safeParse(id).success ? await questionById(id) : undefined;
  if (!question) notFound();
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Sửa câu hỏi</h1>
      <QuestionForm question={question} />
    </>
  );
}
