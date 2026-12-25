"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { after } from "next/server";
import { z } from "zod";
import { questionById } from "@/lib/questions";
import { requireUser } from "@/lib/session";
import {
  createSubmission, DAILY_LIMIT, gradeSubmission, gradingReady, rateFeedback, type Refusal, restartSubmission,
} from "@/lib/submissions";
import { isWriting } from "@/lib/taxonomy";
import { responseText } from "@/lib/writing-rubric";

const MESSAGE: Record<Refusal, string> = {
  limit: `Bạn đã dùng hết ${DAILY_LIMIT.writing} lượt chấm hôm nay. Bài viết vẫn được giữ trên thiết bị này, hãy nộp lại vào ngày mai.`,
  busy: "Hôm nay website đã hết lượt chấm. Bài viết vẫn được giữ trên thiết bị này, hãy nộp lại vào ngày mai.",
  missing: "Không tìm thấy bài này. Hãy quay lại danh sách và chọn đề khác.",
};

export async function submitWriting(questionId: string, text: string): Promise<{ error: string }> {
  const user = await requireUser();
  const question = z.uuid().safeParse(questionId).success ? await questionById(questionId) : undefined;
  if (!question || !isWriting(question.part)) return { error: MESSAGE.missing };
  const parsed = responseText(question.part).safeParse(text);
  if (!parsed.success) return { error: parsed.error.issues[0].message };
  if (!gradingReady("writing")) return { error: "Phần chấm bằng AI chưa được bật. Bài viết vẫn được giữ trên thiết bị này." };
  const result = await createSubmission(user.id, questionId, parsed.data);
  if ("refused" in result) return { error: MESSAGE[result.refused] };
  after(() => gradeSubmission(result.id));
  redirect(`/bai-viet/${result.id}`);
}

export async function retryGrading(id: string): Promise<{ error: string } | void> {
  const user = await requireUser();
  if (!z.uuid().safeParse(id).success) return { error: MESSAGE.missing };
  const result = await restartSubmission(user.id, id);
  if ("refused" in result) {
    return { error: result.refused === "missing" ? MESSAGE.missing : "Hôm nay đã hết lượt chấm. Hãy thử lại vào ngày mai." };
  }
  after(() => gradeSubmission(result.id));
  revalidatePath("/", "layout");
}

export async function sendRating(id: string, helpful: boolean) {
  const user = await requireUser();
  if (!z.uuid().safeParse(id).success || typeof helpful !== "boolean") return;
  await rateFeedback(user.id, id, helpful);
  revalidatePath("/", "layout");
}
