"use server";

import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { questions } from "@/db/schema";
import { type FieldErrors, fieldErrors, questionInput } from "@/lib/question-input";
import { requireAdmin } from "@/lib/session";

export type SaveState = { errors: FieldErrors; message: string } | null;

export async function saveQuestion(id: string | null, _: SaveState, form: FormData): Promise<SaveState> {
  const admin = await requireAdmin();
  const text = (name: string) => String(form.get(name) ?? "");
  const correct = text("correctIndex");
  const parsed = questionInput.safeParse({
    part: text("part"),
    status: text("status"),
    prompt: text("prompt"),
    options: form.getAll("options").map(String),
    correctIndex: correct === "" ? null : Number(correct),
    explanation: text("explanation"),
    sampleAnswer: text("sampleAnswer"),
    audioUrl: text("audioUrl"),
    imageUrl: text("imageUrl"),
    difficulty: Number(text("difficulty")),
    tags: form.getAll("tags").map(String),
    sourceNote: text("sourceNote"),
  });
  if (!parsed.success) {
    return { errors: fieldErrors(parsed.error), message: "Chưa lưu. Hãy sửa các mục được đánh dấu." };
  }

  if (id) {
    if (!z.uuid().safeParse(id).success) return { errors: {}, message: "Không tìm thấy câu hỏi này." };
    const updated = await db.update(questions).set(parsed.data)
      .where(eq(questions.id, id)).returning({ id: questions.id });
    if (!updated.length) return { errors: {}, message: "Không tìm thấy câu hỏi này." };
  } else {
    await db.insert(questions).values({ ...parsed.data, createdBy: admin.id });
  }
  revalidatePath("/", "layout");
  redirect("/quan-tri?da-luu=1");
}
