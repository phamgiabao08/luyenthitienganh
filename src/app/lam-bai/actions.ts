"use server";

import { redirect } from "next/navigation";
import { choicesInput, GUEST_SIZE, REVIEW_SIZE, startInput } from "@/lib/attempt-input";
import { createAttempt, getAttempt, submitChoices } from "@/lib/attempts";
import { rememberGuestAttempt } from "@/lib/guest";
import { getUser } from "@/lib/session";
import { PARTS } from "@/lib/taxonomy";

export async function startAttempt(form: FormData) {
  const parsed = startInput.safeParse(Object.fromEntries(form));
  if (!parsed.success) redirect("/luyen-tap");
  const { part, mode, tag, size } = parsed.data;
  const user = await getUser();
  if (mode === "review" && !user) redirect("/dang-nhap");
  const id = await createAttempt({
    userId: user?.id ?? null, part, mode, tag,
    size: mode === "review" ? REVIEW_SIZE : user ? size : GUEST_SIZE,
  });
  if (id && !user) await rememberGuestAttempt(id);
  redirect(id ? `/lam-bai/${id}` : mode === "review" ? "/so-loi-sai" : `/luyen-tap/${PARTS[part].slug}`);
}

export async function submitAttempt(id: string, choices: (number | null)[]) {
  const user = await getUser();
  const parsed = choicesInput.safeParse(choices);
  const attempt = await getAttempt(String(id), user?.id ?? null);
  if (!attempt || attempt.mode === "exam" || !parsed.success) {
    return { error: "Không tìm thấy bài làm này. Nếu bạn vừa đăng xuất, hãy đăng nhập lại rồi nộp." };
  }
  await submitChoices(attempt.id, parsed.data);
  redirect(`/ket-qua/${attempt.id}`);
}
