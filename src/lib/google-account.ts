import "server-only";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { account, session, user } from "@/db/schema";

/**
 * Google vừa xác nhận người đang đăng nhập là chủ của email này.
 *
 * Website không xác minh email khi tạo tài khoản bằng mật khẩu, nên tài khoản trùng email có thể do người khác lập trước.
 * Vì vậy trước khi gộp, xóa mật khẩu và mọi phiên đăng nhập cũ: chủ email giữ được tiến độ học, còn người lạ hết đường vào.
 * Sau bước này email đã xác minh, nên Better Auth tự gộp tài khoản Google theo thiết lập an toàn mặc định của nó.
 */
export async function claimEmailForGoogle(email: string, verified: boolean) {
  if (!verified) return;
  await db.transaction(async (tx) => {
    const [owner] = await tx.update(user).set({ emailVerified: true })
      .where(and(eq(user.email, email.toLowerCase()), eq(user.emailVerified, false))).returning({ id: user.id });
    if (!owner) return;
    await tx.delete(account).where(and(eq(account.userId, owner.id), eq(account.providerId, "credential")));
    await tx.delete(session).where(eq(session.userId, owner.id));
  });
}
