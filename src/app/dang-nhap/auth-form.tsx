"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Photo } from "@/components/photo";
import { authClient } from "@/lib/auth-client";

const HOME = "/bang-dieu-khien";

function messageFor(error: { code?: string; status: number }) {
  if (error.status === 429) return "Bạn đã thử quá nhiều lần. Hãy đợi một phút rồi thử lại.";
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD": return "Email hoặc mật khẩu không đúng.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL": return "Email này đã có tài khoản. Hãy đăng nhập.";
    case "INVALID_EMAIL": return "Email chưa đúng định dạng.";
    case "PASSWORD_TOO_SHORT": return "Mật khẩu cần ít nhất 8 ký tự.";
    default: return "Chưa thực hiện được. Hãy kiểm tra kết nối mạng rồi thử lại.";
  }
}

export function AuthForm({ signUp, googleEnabled, emailEnabled }: { signUp: boolean; googleEnabled: boolean; emailEnabled: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email"));
    const password = String(form.get("password"));
    setPending(true);
    setError("");
    try {
      const result = signUp
        ? await authClient.signUp.email({ name: String(form.get("name")).trim(), email, password })
        : await authClient.signIn.email({ email, password });
      if (!result.error) {
        router.push(HOME);
        router.refresh();
        return;
      }
      setError(messageFor(result.error));
    } catch {
      setError(messageFor({ status: 0 }));
    }
    setPending(false);
  }

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-line bg-paper md:grid-cols-2">
      <Photo eager src="/images/giao-dien/dang-nhap.webp" className="hidden h-full w-full md:block" />
      <div className="mx-auto w-full max-w-md p-6 sm:p-10">
      <h1 className="mb-6 text-3xl font-bold">{signUp ? "Tạo tài khoản" : "Đăng nhập"}</h1>
        <p className="-mt-4 mb-6 text-muted">{signUp ? "Miễn phí. Lưu lại kết quả, câu sai và từ đã học." : "Học tiếp từ chỗ bạn đã dừng."}</p>
      {googleEnabled && (
        <button type="button" className="btn-quiet mb-6 w-full"
          onClick={() => authClient.signIn.social({ provider: "google", callbackURL: HOME })}>
          Tiếp tục với Google
        </button>
      )}
      <form onSubmit={submit} className="space-y-4">
        {signUp && (
          <div>
            <label className="label" htmlFor="name">Tên của bạn</label>
            <input className="field" id="name" name="name" autoComplete="name" required maxLength={100} />
          </div>
        )}
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input className="field" id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div>
          <label className="label" htmlFor="password">Mật khẩu</label>
          <input className="field" id="password" name="password" type="password" required minLength={signUp ? 8 : 1}
            autoComplete={signUp ? "new-password" : "current-password"} aria-describedby={signUp ? "pw-hint" : undefined} />
          {signUp && <p id="pw-hint" className="mt-1.5 text-sm text-muted">Ít nhất 8 ký tự.</p>}
        </div>
        {signUp && (
          <p className="text-sm text-muted">Khi tạo tài khoản, bạn đồng ý với <Link href="/quyen-rieng-tu" className="underline underline-offset-4">cách website dùng dữ liệu của bạn</Link>.</p>
        )}
        {error && <p role="alert" className="text-danger">{error}</p>}
        <button className="btn-cta w-full" disabled={pending}>
          {pending ? "Đang xử lý…" : signUp ? "Tạo tài khoản" : "Đăng nhập"}
        </button>
      </form>
      {!signUp && emailEnabled && <p className="mt-4"><Link href="/quen-mat-khau" className="inline-block py-2 font-medium text-brand underline underline-offset-4">Quên mật khẩu?</Link></p>}
      <p className="mt-6 text-muted">
        {signUp ? "Đã có tài khoản?" : "Chưa có tài khoản?"}{" "}
        <Link href={signUp ? "/dang-nhap" : "/dang-nhap?che-do=dang-ky"}
          className="inline-block py-2 font-medium text-brand underline underline-offset-4">
          {signUp ? "Đăng nhập" : "Tạo tài khoản"}
        </Link>
      </p>
      </div>
    </div>
  );
}
