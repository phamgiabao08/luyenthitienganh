import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { groupById, questionById } from "@/lib/questions";
import { requireAdmin } from "@/lib/session";
import { Passage } from "@/components/passage";
import { QuestionForm } from "../question-form";

export const metadata: Metadata = { title: "Sửa câu hỏi" };

export default async function EditQuestionPage({ params }: PageProps<"/quan-tri/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const question = z.uuid().safeParse(id).success ? await questionById(id) : undefined;
  if (!question) notFound();
  const group = question.groupId ? await groupById(question.groupId) : undefined;
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Sửa câu hỏi</h1>
      {group && (
        <details className="mb-8 max-w-2xl rounded-xl bg-wash px-5 py-3">
          <summary className="min-h-9 cursor-pointer font-semibold">{group.audioUrl ? "Lời thoại chung" : "Bài đọc chung"}</summary>
          <div className="py-3"><Passage text={group.passage} /></div>
          <Link href={`/quan-tri/bai/${group.id}`} className="btn-quiet mb-2">Sửa bài này</Link>
        </details>
      )}
      <QuestionForm question={question} />
    </>
  );
}
