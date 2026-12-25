import { configuredUrl } from "../src/db/url";

/** Dịch các lỗi triển khai hay gặp thành lời chỉ dẫn. Không bao giờ đưa giá trị của biến vào lời báo, vì nhật ký có thể bị chép đi nơi khác. */
const WHERE = "Sửa ở Vercel: Settings > Environment Variables, rồi vào Deployments bấm Redeploy.";
const COPY_AGAIN = "Vào Supabase, bấm Connect, chép lại chuỗi ở mục Transaction pooler rồi thay [YOUR-PASSWORD] bằng mật khẩu database.";

/** Kiểm tra trước khi kết nối. Trả về null nếu chưa thấy gì sai. */
export function settingsProblem(env: Record<string, string | undefined>): string | null {
  const secret = env.BETTER_AUTH_SECRET?.trim() ?? "";
  if (secret.length < 32) return `BETTER_AUTH_SECRET ${secret ? "quá ngắn, cần ít nhất 32 ký tự" : "chưa được đặt"}. ${WHERE}`;
  const raw = configuredUrl(env);
  if (!raw) return "Chưa có database. Trong project trên Vercel, mở Storage, tạo Supabase và nối với project này (hoặc tự đặt DATABASE_URL), rồi vào Deployments bấm Redeploy.";
  if (/YOUR[-_]PASSWORD/i.test(raw)) return `DATABASE_URL vẫn còn chữ [YOUR-PASSWORD]. Hãy thay cả dấu ngoặc vuông bằng mật khẩu database. ${WHERE}`;
  if (!/^postgres(ql)?:\/\//.test(raw)) return `DATABASE_URL phải bắt đầu bằng postgresql:// (không có dấu nháy, không có tên biến phía trước). ${COPY_AGAIN} ${WHERE}`;
  let url: URL;
  try {
    url = new URL(raw);
    decodeURIComponent(url.password);
  } catch {
    return `DATABASE_URL không đọc được, thường do mật khẩu có ký tự đặc biệt như # / ? %. Hãy đổi mật khẩu database thành chỉ gồm chữ và số (Supabase: Database > Settings > Reset database password). ${WHERE}`;
  }
  if (/^db\.[^.]+\.supabase\.co$/.test(url.hostname)) return `DATABASE_URL đang dùng kết nối trực tiếp, Vercel không nối tới được. ${COPY_AGAIN} ${WHERE}`;
  if (url.hostname.endsWith(".pooler.supabase.com") && !url.username.includes(".")) return `Tên người dùng trong DATABASE_URL phải có dạng postgres.<mã project>. ${COPY_AGAIN} ${WHERE}`;
  if (!url.password) return `DATABASE_URL chưa có mật khẩu. ${COPY_AGAIN} ${WHERE}`;
  return null;
}

/** Giải thích lỗi khi kết nối hoặc tạo bảng. */
export function connectionProblem(error: { code?: string; message: string }): string {
  const { code = "", message } = error;
  if (code === "28P01" || /password authentication failed/i.test(message)) return `Sai mật khẩu database. Có thể đặt lại ở Supabase: Database > Settings > Reset database password. ${WHERE}`;
  if (/tenant or user not found|tenant\/user/i.test(message)) return `Supabase không tìm thấy project này: sai mã project hoặc sai vùng trong chuỗi. ${COPY_AGAIN} ${WHERE}`;
  if (code === "ENOTFOUND") return `Không tìm thấy máy chủ database. ${COPY_AGAIN} ${WHERE}`;
  if (["ETIMEDOUT", "ECONNREFUSED", "ENETUNREACH", "EHOSTUNREACH", "ECONNRESET"].includes(code) || /timeout|terminated/i.test(message)) {
    return `Không nối được tới database (${code || "quá thời gian chờ"}). Hãy xem project Supabase có đang bị tạm dừng không, rồi kiểm tra lại chuỗi. ${COPY_AGAIN} ${WHERE}`;
  }
  if (/certificate|self.signed/i.test(message) || /CERT|SIGNATURE/.test(code)) return `Chứng chỉ của máy chủ database không khớp (${code || message}). Đây là lỗi trong mã nguồn, không phải do bạn: hãy gửi dòng này cho người viết mã.`;
  return `${message}${code ? ` (${code})` : ""}`;
}
