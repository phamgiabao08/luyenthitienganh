import type { Metadata } from "next";
import { and, eq } from "drizzle-orm";
import Link from "next/link";
import { db } from "@/db";
import { account } from "@/db/schema";
import { requireUser } from "@/lib/session";
import { DeleteAccount } from "./delete-account";

export const metadata: Metadata = { title: "Tài khoản" };

export default async function AccountPage() {
  const user = await requireUser();
  const [password] = await db.select({ id: account.id }).from(account)
    .where(and(eq(account.userId, user.id), eq(account.providerId, "credential")));
  return (
    <div className="mx-auto max-w-lg">
      <h1 className="text-3xl font-bold">Tài khoản</h1>
      <dl className="mt-6 divide-y divide-line rounded-2xl border border-line bg-paper px-5">
        <div className="py-3"><dt className="text-sm text-muted">Tên</dt><dd className="font-medium wrap-anywhere">{user.name}</dd></div>
        <div className="py-3"><dt className="text-sm text-muted">Email</dt><dd className="font-medium wrap-anywhere">{user.email}</dd></div>
      </dl>
      <p className="mt-3"><Link href="/quyen-rieng-tu" className="inline-block py-2 font-medium text-brand underline underline-offset-4">Website lưu những gì về bạn</Link></p>
      <section className="mt-10">
        <h2 className="text-xl font-bold">Xóa tài khoản</h2>
        <p className="mt-2 mb-4 text-muted">Kết quả luyện tập, từ vựng đã học, bài viết và bản ghi âm sẽ bị xóa ngay và không khôi phục được.</p>
        <DeleteAccount hasPassword={Boolean(password)} />
      </section>
    </div>
  );
}
