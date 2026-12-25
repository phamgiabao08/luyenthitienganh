"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export function ForgotForm() {
  const [state, setState] = useState<"idle" | "pending" | "sent">("idle");
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = String(new FormData(event.currentTarget).get("email"));
    setState("pending");
    setError("");
    const result = await authClient.requestPasswordReset({ email, redirectTo: "/dat-lai-mat-khau" }).catch(() => null);
    if (result && !result.error) return setState("sent");
    setError(result?.error?.status === 429 ? "Bạn đã thử quá nhiều lần. Hãy đợi một phút rồi thử lại." : "Chưa gửi được. Hãy kiểm tra kết nối mạng rồi thử lại.");
    setState("idle");
  }

  return (
    <div className="mx-auto max-w-sm">
      <h1 className="text-3xl font-bold">Quên mật khẩu</h1>
      {state === "sent" ? (
        <p role="status" className="mt-4 rounded-lg bg-wash px-4 py-3">Nếu email này có tài khoản, liên kết đặt lại mật khẩu đang được gửi đến. Hãy xem cả hộp thư rác. Liên kết dùng được trong 1 giờ.</p>
      ) : (
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label className="label" htmlFor="email">Email đã đăng ký</label>
            <input className="field" id="email" name="email" type="email" autoComplete="email" required />
          </div>
          {error && <p role="alert" className="text-danger">{error}</p>}
          <button className="btn w-full" disabled={state === "pending"}>{state === "pending" ? "Đang gửi…" : "Gửi liên kết"}</button>
        </form>
      )}
    </div>
  );
}
