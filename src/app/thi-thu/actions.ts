"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { EXAM_KINDS } from "@/lib/exam";
import { EXAM_COUNT } from "@/lib/exam-sets";
import { createExam, saveExam, startReading, submitExam, unfinishedExam } from "@/lib/exams";
import { getUser, requireUser } from "@/lib/session";

const choicesInput = z.array(z.number().int().min(0).max(3).nullable()).max(200);
const cursorInput = z.number().int().min(0).max(200);
type Choices = (number | null)[];

export async function beginExam(form: FormData) {
  const user = await getUser();
  // Khách bấm vào thi thường chưa có tài khoản, nên đưa thẳng đến chỗ tạo rồi quay lại phòng thi.
  if (!user) redirect("/dang-nhap?che-do=dang-ky&tiep=thi-thu");
  const kind = z.enum(EXAM_KINDS).safeParse(form.get("kind"));
  if (!kind.success) redirect("/thi-thu");
  // Bấm từ trang khác khi còn bài dở: về phòng chờ để chọn thi tiếp hay bỏ, thay vì xóa mất bài đó.
  if (form.get("from") !== "lobby" && await unfinishedExam(user.id)) redirect("/thi-thu");
  const number = z.coerce.number().int().min(1).max(EXAM_COUNT).safeParse(form.get("number"));
  const result = await createExam(user.id, kind.data, number.success ? number.data : null);
  redirect("id" in result ? `/thi-thu/${result.id}` : `/thi-thu?thieu=${result.missing}`);
}

/** Lưu giữa chừng. Trả về false nếu bài không còn nhận câu trả lời (đã nộp hoặc hết giờ). */
export async function saveProgress(id: string, choices: Choices, cursor: number): Promise<boolean> {
  const user = await requireUser();
  const parsed = z.tuple([z.uuid(), choicesInput, cursorInput]).safeParse([id, choices, cursor]);
  return parsed.success && saveExam(...[parsed.data[0], user.id, parsed.data[1], parsed.data[2]] as const);
}

export async function beginReading(id: string, choices: Choices) {
  const user = await requireUser();
  const parsed = z.tuple([z.uuid(), choicesInput]).safeParse([id, choices]);
  if (parsed.success) await startReading(parsed.data[0], user.id, parsed.data[1]);
  redirect(`/thi-thu/${encodeURIComponent(id)}`);
}

export async function finishExam(id: string, choices: Choices) {
  const user = await requireUser();
  const parsed = z.tuple([z.uuid(), choicesInput]).safeParse([id, choices]);
  if (!parsed.success || !(await submitExam(parsed.data[0], user.id, parsed.data[1]))) return { error: "Không tìm thấy bài thi này." };
  redirect(`/thi-thu/${parsed.data[0]}/ket-qua`);
}
