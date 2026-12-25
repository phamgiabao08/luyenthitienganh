import "server-only";
import { and, inArray, isNull } from "drizzle-orm";
import { cookies } from "next/headers";
import { z } from "zod";
import { db } from "@/db";
import { attempts } from "@/db/schema";

const COOKIE = "bai-khach";
const MAX = 20;
const DAYS = 7;

async function guestIds() {
  const raw = (await cookies()).get(COOKIE)?.value.split(".") ?? [];
  return raw.filter((id) => z.uuid().safeParse(id).success).slice(-MAX);
}

/** Nhớ trên trình duyệt này những bài làm khi chưa đăng nhập. Cookie httpOnly, chỉ chứa mã bài. */
export async function rememberGuestAttempt(id: string) {
  const ids = [...await guestIds(), id].slice(-MAX);
  (await cookies()).set(COOKIE, ids.join("."), { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: DAYS * 86_400, path: "/" });
}

/** Sau khi đăng nhập: chuyển những bài đó vào tài khoản. Bài đã có chủ thì không đụng tới. */
export async function claimGuestAttempts(userId: string) {
  const ids = await guestIds();
  if (ids.length) await db.update(attempts).set({ userId }).where(and(inArray(attempts.id, ids), isNull(attempts.userId)));
}
