import "server-only";

const { RESEND_API_KEY, EMAIL_FROM } = process.env;
/** Chưa cấu hình email thì website vẫn chạy, chỉ thiếu phần quên mật khẩu. */
export const emailEnabled = Boolean(RESEND_API_KEY && EMAIL_FROM);

export async function sendEmail(message: { to: string; subject: string; text: string }) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { authorization: `Bearer ${RESEND_API_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ from: EMAIL_FROM, to: [message.to], subject: message.subject, text: message.text }),
    signal: AbortSignal.timeout(10_000),
  });
  // Không ghi địa chỉ người nhận vào nhật ký.
  if (!response.ok) console.error(`Không gửi được email: Resend trả về ${response.status}`);
}
