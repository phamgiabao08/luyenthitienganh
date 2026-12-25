import type { Metadata } from "next";
import { requireAdmin } from "@/lib/session";
import { QuestionForm } from "../question-form";

export const metadata: Metadata = { title: "Thêm câu hỏi" };

export default async function NewQuestionPage() {
  await requireAdmin();
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Thêm câu hỏi</h1>
      <QuestionForm />
    </>
  );
}
