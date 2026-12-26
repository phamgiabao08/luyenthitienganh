import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { after } from "next/server";
import { db } from "@/db";
import * as schema from "@/db/schema";
import { claimEmailForGoogle } from "./google-account";
import { emailEnabled, sendEmail } from "./email";
import { SITE_NAME } from "./site";

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;
export const googleEnabled = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

// Lúc phát triển: chấp nhận máy này và điện thoại cùng mạng Wi-Fi. Khi chạy thật phải đặt BETTER_AUTH_URL.
const devHosts = ["localhost:*", "127.0.0.1:*", "192.168.*:*"];

/** Địa chỉ website: tự đặt, hoặc lấy tên miền chính mà Vercel cấp. */
const { BETTER_AUTH_URL, VERCEL_PROJECT_PRODUCTION_URL } = process.env;
const siteUrl = BETTER_AUTH_URL || (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`);

export const auth = betterAuth({
  baseURL:
    siteUrl ||
    (process.env.NODE_ENV === "development" ? { allowedHosts: devHosts, protocol: "http" } : undefined),
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
    revokeSessionsOnPasswordReset: true,
    sendResetPassword: emailEnabled
      ? ({ user, url }) => sendEmail({
        to: user.email,
        subject: `Đặt lại mật khẩu ${SITE_NAME}`,
        text: `Bạn vừa yêu cầu đặt lại mật khẩu trên ${SITE_NAME}. Mở liên kết sau trong vòng 1 giờ:\n\n${url}\n\nNếu không phải bạn yêu cầu, hãy bỏ qua email này. Mật khẩu của bạn không thay đổi.`,
      })
      : undefined,
  },
  // Gửi email sau khi đã trả lời, để thời gian chờ không tiết lộ email nào có tài khoản.
  advanced: { backgroundTasks: { handler: (promise) => after(() => promise) } },
  socialProviders: googleEnabled
    ? {
      google: {
        clientId: GOOGLE_CLIENT_ID!, clientSecret: GOOGLE_CLIENT_SECRET!, prompt: "select_account",
        // Chạy sau khi Google đã xác nhận và trước khi tìm tài khoản. Ảnh đại diện không dùng đến nên không lưu.
        mapProfileToUser: async (profile) => {
          await claimEmailForGoogle(profile.email, profile.email_verified);
          return { image: undefined };
        },
      },
    }
    : {},
  user: {
    deleteUser: { enabled: true },
    additionalFields: {
      // input: false để người dùng không thể tự đăng ký thành quản trị viên.
      role: { type: "string", required: false, defaultValue: "learner", input: false },
    },
  },
  // Chỉ dùng Google để đăng nhập, không gọi dịch vụ nào của Google thay người học, nên không giữ các mã truy cập.
  account: { updateAccountOnSignIn: false },
  databaseHooks: {
    account: {
      create: {
        before: async (account) => ({ data: { ...account, accessToken: null, refreshToken: null, idToken: null, accessTokenExpiresAt: null, refreshTokenExpiresAt: null } }),
      },
    },
  },
  // Lưu ở database để giới hạn vẫn đúng khi website chạy trên nhiều máy chủ.
  rateLimit: { storage: "database" },
  plugins: [nextCookies()],
});
