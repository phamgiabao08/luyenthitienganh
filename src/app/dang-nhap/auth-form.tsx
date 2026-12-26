"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Photo } from "@/components/photo";
import { authClient } from "@/lib/auth-client";
import type { nextPage } from "@/lib/next-page";

const HOME = "/bang-dieu-khien";

function messageFor(error: { code?: string; status: number }, google = false) {
  if (error.status === 429) return "Bạn đã thử quá nhiều lần. Hãy đợi một phút rồi thử lại.";
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD": return google ? "Email hoặc mật khẩu không đúng. Quên mật khẩu thì bấm Tiếp tục với Google bằng đúng email này, tiến độ học vẫn còn." : "Email hoặc mật khẩu không đúng.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL": return "Email này đã có tài khoản. Hãy đăng nhập.";
    case "INVALID_EMAIL": return "Email chưa đúng định dạng.";
    case "PASSWORD_TOO_SHORT": return "Mật khẩu cần ít nhất 8 ký tự.";
    default: return "Chưa thực hiện được. Hãy kiểm tra kết nối mạng rồi thử lại.";
  }
}

/** Biểu tượng bốn màu theo hướng dẫn thương hiệu của Google. */
function GoogleLogo() {
  return (
    <svg aria-hidden viewBox="0 0 48 48" className="size-5 shrink-0">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

export function AuthForm({ signUp, googleEnabled, emailEnabled, next, embedded, failed }: {
  signUp: boolean; googleEnabled: boolean; emailEnabled: boolean; next: ReturnType<typeof nextPage>;
  embedded: boolean; failed: boolean;
}) {
  const router = useRouter();
  const home = next?.href ?? HOME;
  const [shown, setShown] = useState(false);
  const [error, setError] = useState("");
  const [googleError, setGoogleError] = useState(failed);
  const [toGoogle, setToGoogle] = useState(false);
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
        router.push(home);
        router.refresh();
        return;
      }
      setError(messageFor(result.error, googleEnabled));
    } catch {
      setError(messageFor({ status: 0 }));
    }
    setPending(false);
  }

  async function continueWithGoogle() {
    setToGoogle(true);
    setGoogleError(false);
    const back = `/dang-nhap${next ? `?tiep=${next.id}` : ""}`;
    const result = await authClient.signIn.social({ provider: "google", callbackURL: home, errorCallbackURL: back }).catch(() => null);
    if (result && !result.error) return;
    setGoogleError(true);
    setToGoogle(false);
  }

  return (
    <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-line bg-paper md:grid-cols-2">
      <Photo eager src="/images/giao-dien/dang-nhap.webp" className="hidden h-full w-full md:block" />
      <div className="mx-auto w-full max-w-md p-6 sm:p-10">
      <h1 className="mb-6 text-3xl font-bold">{signUp ? "Tạo tài khoản" : "Đăng nhập"}</h1>
        <p className="-mt-4 mb-6 text-muted">{next ? `${next.reason}${signUp ? " Tạo tài khoản miễn phí." : ""}` : signUp ? "Miễn phí. Lưu lại kết quả, câu sai và từ đã học." : "Học tiếp từ chỗ bạn đã dừng."}</p>
      {googleEnabled && (
        <div className="mb-6">
          {embedded && <p className="mb-3 rounded-lg bg-wash px-4 py-3">Google không cho đăng nhập ngay trong Zalo, Facebook hay Instagram. Hãy mở website bằng Chrome hoặc Safari.</p>}
          <button type="button" className="btn-quiet w-full gap-3" disabled={toGoogle} onClick={continueWithGoogle}>
            <GoogleLogo />{toGoogle ? "Đang mở Google…" : "Tiếp tục với Google"}
          </button>
          {googleError && <p role="alert" className="mt-2 text-danger">Chưa đăng nhập được bằng Google. Hãy thử lại.</p>}
          <p className="mt-2 text-sm text-muted">Đã có tài khoản cùng email thì tiến độ học được giữ nguyên, và từ đó bạn đăng nhập bằng Google thay cho mật khẩu cũ.</p>
          <p className="mt-6 flex items-center gap-3 text-sm text-muted before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">hoặc dùng email</p>
        </div>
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
          <input className="field" id="password" name="password" type={shown ? "text" : "password"} required minLength={signUp ? 8 : 1}
            autoComplete={signUp ? "new-password" : "current-password"} aria-describedby={signUp ? "pw-hint" : undefined} />
          {signUp && <p id="pw-hint" className="mt-1.5 text-sm text-muted">Ít nhất 8 ký tự.{!emailEnabled && !googleEnabled && " Website chưa hỗ trợ lấy lại mật khẩu, nên hãy ghi lại ở nơi an toàn."}</p>}
          <label className="mt-1 inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm">
            <input type="checkbox" className="size-5 accent-brand" checked={shown} onChange={(e) => setShown(e.target.checked)} />
            Hiện mật khẩu
          </label>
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
        <Link href={{ pathname: "/dang-nhap", query: { ...(!signUp && { "che-do": "dang-ky" }), ...(next && { tiep: next.id }) } }}
          className="inline-block py-2 font-medium text-brand underline underline-offset-4">
          {signUp ? "Đăng nhập" : "Tạo tài khoản"}
        </Link>
      </p>
      </div>
    </div>
  );
}
