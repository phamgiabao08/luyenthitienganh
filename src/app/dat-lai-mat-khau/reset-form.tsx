"use client";

import Link from "next/link";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function ResetForm({ token }: { token: string }) {
  const [state, setState] = useState<"idle" | "pending" | "done">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const newPassword = String(new FormData(event.currentTarget).get("password"));
    setState("pending");
    setError("");
    const result = await authClient.resetPassword({ newPassword, token }).catch(() => null);
    if (result && !result.error) return setState("done");
    setError(result?.error?.code === "INVALID_TOKEN" ? "Liên kết đã hết hạn hoặc đã được dùng. Hãy yêu cầu liên kết mới." : "Chưa đổi được mật khẩu. Hãy kiểm tra kết nối mạng rồi thử lại.");
    setState("idle");
  }

  if (state === "done") {
    return (
      <div className="mx-auto max-w-sm">
        <h1 className="text-3xl font-bold">Đã đổi mật khẩu</h1>
        <p className="mt-3 text-muted">Mọi thiết bị đang đăng nhập đã được đăng xuất.</p>
        <Link href="/dang-nhap" className="btn mt-6">Đăng nhập</Link>
      </div>
    );
  }
  return (
    <div className="mx-auto max-w-sm">
      <h1 className="mb-6 text-3xl font-bold">Đặt lại mật khẩu</h1>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="password">Mật khẩu mới</label>
          <input className="field" id="password" name="password" type="password" required minLength={8} maxLength={128} autoComplete="new-password" aria-describedby="pw-hint" />
          <p id="pw-hint" className="mt-1.5 text-sm text-muted">Ít nhất 8 ký tự.</p>
        </div>
        {error && <p role="alert" className="text-danger">{error}</p>}
        <button className="btn w-full" disabled={state === "pending"}>{state === "pending" ? "Đang lưu…" : "Lưu mật khẩu mới"}</button>
      </form>
    </div>
  );
}
