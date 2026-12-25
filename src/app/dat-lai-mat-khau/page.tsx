import type { Metadata } from "next";
import Link from "next/link";
import { ResetForm } from "./reset-form";

export const metadata: Metadata = { title: "Đặt lại mật khẩu", robots: { index: false }, referrer: "no-referrer" };

export default async function ResetPasswordPage({ searchParams }: PageProps<"/dat-lai-mat-khau">) {
  const { token } = await searchParams;
  if (typeof token === "string" && token) return <ResetForm token={token} />;
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">Liên kết không còn dùng được</h1>
      <p className="mt-3 text-muted">Mỗi liên kết chỉ dùng một lần, trong vòng 1 giờ.</p>
      <Link href="/quen-mat-khau" className="btn mt-6">Gửi liên kết mới</Link>
    </div>
  );
}
