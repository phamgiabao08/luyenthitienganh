"use server";

import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/db";
import { questionGroups, questions } from "@/db/schema";
import { type FieldErrors, fieldErrors, questionInput } from "@/lib/question-input";
import { requireAdmin } from "@/lib/session";
import { PARTS } from "@/lib/taxonomy";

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
    const updated = await db.update(questions).set({
      ...parsed.data,
      // Đổi lựa chọn hay đáp án thì nhãn bẫy cũ không còn khớp.
      traps: sql`case when to_jsonb(${questions.options}) = ${JSON.stringify(parsed.data.options)}::jsonb and ${questions.correctIndex} is not distinct from ${parsed.data.correctIndex ?? null}::smallint then ${questions.traps} else '{}'::text[] end`,
    })
      .where(and(eq(questions.id, id), eq(questions.part, parsed.data.part))).returning({ id: questions.id });
    if (!updated.length) return { errors: {}, message: "Không tìm thấy câu hỏi này." };
  } else {
    if (PARTS[parsed.data.part].grouped) return { errors: {}, message: "Dạng bài này cần có bài đọc hoặc bài nghe chung." };
    await db.insert(questions).values({ ...parsed.data, createdBy: admin.id });
  }
  revalidatePath("/", "layout");
  redirect("/quan-tri?da-luu=1");
}

export async function saveGroup(id: string, form: FormData) {
  await requireAdmin();
  const passage = String(form.get("passage") ?? "").replace(/\r\n?/g, "\n").trim().slice(0, 20_000);
  if (z.uuid().safeParse(id).success && passage) {
    const graphic = String(form.get("graphic") ?? "").replace(/\r\n?/g, "\n").trim().slice(0, 5000) || null;
    await db.update(questionGroups).set({ passage, graphic }).where(eq(questionGroups.id, id));
  }
  revalidatePath("/", "layout");
  redirect("/quan-tri?da-luu=1");
}
