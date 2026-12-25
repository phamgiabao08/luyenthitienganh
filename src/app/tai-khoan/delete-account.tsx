"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const CONFIRM_WORD = "XÓA";

function messageFor(error: { code?: string; status: number } | null | undefined) {
  if (error?.status === 429) return "Bạn đã thử quá nhiều lần. Hãy đợi một phút rồi thử lại.";
  if (error?.code === "INVALID_PASSWORD") return "Mật khẩu không đúng.";
  if (error?.code === "SESSION_EXPIRED" || error?.code === "SESSION_NOT_FRESH") return "Để an toàn, hãy đăng xuất, đăng nhập lại rồi xóa tài khoản.";
  return "Chưa xóa được. Hãy kiểm tra kết nối mạng rồi thử lại.";
}

export function DeleteAccount({ hasPassword }: { hasPassword: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = String(new FormData(event.currentTarget).get("confirm"));
    if (!hasPassword && value.trim().normalize("NFC").toUpperCase() !== CONFIRM_WORD) return setError(`Hãy gõ đúng chữ ${CONFIRM_WORD}.`);
    setPending(true);
    setError("");
    const result = await authClient.deleteUser(hasPassword ? { password: value } : {}).catch(() => null);
    if (result && !result.error) {
      router.push("/");
      router.refresh();
      return;
    }
    setError(messageFor(result?.error));
    setPending(false);
  }

  if (!open) return <button type="button" className="btn-quiet text-danger" onClick={() => setOpen(true)}>Xóa tài khoản</button>;
  return (
    <form onSubmit={submit} className="space-y-4 rounded-xl bg-danger-wash p-5">
      <div>
        <label className="label" htmlFor="confirm">{hasPassword ? "Nhập mật khẩu để xác nhận" : `Gõ ${CONFIRM_WORD} để xác nhận`}</label>
        <input className="field" id="confirm" name="confirm" type={hasPassword ? "password" : "text"} autoComplete={hasPassword ? "current-password" : "off"} required autoFocus />
      </div>
      {error && <p role="alert" className="text-danger">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button className="btn-quiet text-danger" disabled={pending}>{pending ? "Đang xóa…" : "Xóa vĩnh viễn"}</button>
        <button type="button" className="btn-quiet" disabled={pending} onClick={() => setOpen(false)}>Giữ tài khoản</button>
      </div>
    </form>
  );
}
