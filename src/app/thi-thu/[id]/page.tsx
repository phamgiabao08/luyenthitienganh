import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { attemptQuestions } from "@/lib/attempts";
import { buildUnits } from "@/lib/exam";
import { listeningSteps } from "@/lib/listening-steps";
import { getExam, readingDeadline, savedChoices } from "@/lib/exams";
import { requireUser } from "@/lib/session";
import { ExamRoom } from "./exam-room";

export const metadata: Metadata = { title: "Phòng thi", robots: { index: false } };

export default async function ExamPage({ params }: PageProps<"/thi-thu/[id]">) {
  const user = await requireUser();
  const exam = await getExam((await params).id, user.id);
  if (!exam) notFound();
  if (exam.submittedAt) redirect(`/thi-thu/${exam.id}/ket-qua`);
  const [questions, choices] = await Promise.all([attemptQuestions(exam.id), savedChoices(exam.id)]);
  const deadline = readingDeadline(exam);
  const script = deadline ? [] : listeningSteps(buildUnits(questions), { kind: exam.examKind, numbered: exam.examNumber !== null });
  return (
    <ExamRoom key={deadline ? "reading" : "listening"} id={exam.id} kind={exam.examKind} questions={questions} saved={choices} script={script}
      cursor={exam.listeningCursor}
      // eslint-disable-next-line react-hooks/purity -- trang luôn dựng ở máy chủ theo từng lượt xem
      readingLeftMs={deadline && Math.max(0, deadline.getTime() - Date.now())} />
  );
}
