"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { goalInput, todayInVietnam } from "@/lib/goal";
import { requireUser } from "@/lib/session";

export type GoalState = { ok: boolean; message: string } | null;

export async function saveGoal(_: GoalState, form: FormData): Promise<GoalState> {
  const user = await requireUser();
  const parsed = goalInput.safeParse({ targetScore: form.get("targetScore"), examDate: form.get("examDate"), minutesPerDay: form.get("minutesPerDay") });
  if (!parsed.success) {
    return { ok: false, message: "Điểm mục tiêu phải từ 10 đến 990, chia hết cho 5, và ngày thi phải hợp lệ." };
  }
  const [current] = await db.select().from(profiles).where(eq(profiles.userId, user.id));
  // Chỉ đổi mốc bắt đầu khi đổi ngày thi; đổi điểm hay số phút thì giữ nguyên các giai đoạn.
  const sameDate = current?.planStart && current.examDate === parsed.data.examDate;
  const values = { ...parsed.data, planStart: sameDate ? current.planStart : todayInVietnam() };
  await db.insert(profiles).values({ userId: user.id, ...values })
    .onConflictDoUpdate({ target: profiles.userId, set: { ...values, updatedAt: new Date() } });
  revalidatePath("/bang-dieu-khien");
  revalidatePath("/lo-trinh");
  return { ok: true, message: "Đã lưu mục tiêu." };
}
