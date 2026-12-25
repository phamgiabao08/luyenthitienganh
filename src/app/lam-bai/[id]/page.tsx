import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { attemptQuestions, getAttempt } from "@/lib/attempts";
import { getUser } from "@/lib/session";
import { PARTS } from "@/lib/taxonomy";
import { Player } from "./player";

export const metadata: Metadata = { title: "Làm bài", robots: { index: false } };

export default async function AttemptPage({ params }: PageProps<"/lam-bai/[id]">) {
  const user = await getUser();
  const attempt = await getAttempt((await params).id, user?.id ?? null);
  if (!attempt) notFound();
  if (attempt.mode === "exam" || !attempt.part) redirect(`/thi-thu/${attempt.id}`);
  if (attempt.submittedAt) redirect(`/ket-qua/${attempt.id}`);
  const part = PARTS[attempt.part];
  return (
    <Player id={attempt.id} title={`${part.skill} ${part.name}`} optionCount={part.optionCount}
      startedAt={attempt.createdAt.getTime()} questions={await attemptQuestions(attempt.id)} />
  );
}
