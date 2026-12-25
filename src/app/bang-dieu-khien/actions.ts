"use server";

import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { goalInput } from "@/lib/goal";
import { requireUser } from "@/lib/session";

export type GoalState = { ok: boolean; message: string } | null;

export async function saveGoal(_: GoalState, form: FormData): Promise<GoalState> {
  const user = await requireUser();
  const parsed = goalInput.safeParse({ targetScore: form.get("targetScore"), examDate: form.get("examDate") });
  if (!parsed.success) {
    return { ok: false, message: "Điểm mục tiêu phải từ 10 đến 990, chia hết cho 5, và ngày thi phải hợp lệ." };
  }
  await db.insert(profiles).values({ userId: user.id, ...parsed.data })
    .onConflictDoUpdate({ target: profiles.userId, set: { ...parsed.data, updatedAt: new Date() } });
  revalidatePath("/bang-dieu-khien");
  return { ok: true, message: "Đã lưu mục tiêu." };
}
