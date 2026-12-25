import "server-only";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/db";
import * as schema from "@/db/schema";

const { GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET } = process.env;
export const googleEnabled = Boolean(GOOGLE_CLIENT_ID && GOOGLE_CLIENT_SECRET);

// Lúc phát triển: chấp nhận máy này và điện thoại cùng mạng Wi-Fi. Khi chạy thật phải đặt BETTER_AUTH_URL.
const devHosts = ["localhost:*", "127.0.0.1:*", "192.168.*:*"];

export const auth = betterAuth({
  baseURL:
    process.env.BETTER_AUTH_URL ||
    (process.env.NODE_ENV === "development" ? { allowedHosts: devHosts, protocol: "http" } : undefined),
  database: drizzleAdapter(db, { provider: "pg", schema }),
  emailAndPassword: { enabled: true, minPasswordLength: 8 },
  socialProviders: googleEnabled
    ? { google: { clientId: GOOGLE_CLIENT_ID!, clientSecret: GOOGLE_CLIENT_SECRET! } }
    : {},
  user: {
    additionalFields: {
      // input: false để người dùng không thể tự đăng ký thành quản trị viên.
      role: { type: "string", required: false, defaultValue: "learner", input: false },
    },
  },
  // Email chưa được xác minh, nên không tự gộp tài khoản Google vào tài khoản mật khẩu trùng email.
  account: { accountLinking: { enabled: false } },
  // Lưu ở database để giới hạn vẫn đúng khi website chạy trên nhiều máy chủ.
  rateLimit: { storage: "database" },
  plugins: [nextCookies()],
});
