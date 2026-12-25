import type { PoolConfig } from "pg";
import { SUPABASE_CA } from "./supabase-ca";

export const LOCAL_DB_PORT = 54329;

export function databaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("Thiếu biến môi trường DATABASE_URL. Xem .env.example.");
  }
  return `postgres://postgres:postgres@127.0.0.1:${LOCAL_DB_PORT}/postgres?sslmode=disable`;
}

/**
 * Cách kết nối cho mọi nơi dùng database. Chuỗi mà Supabase đưa ra không bật mã hóa,
 * nên với Supabase luôn bật và kiểm tra chứng chỉ, bất kể chuỗi ghi gì.
 */
export function connectionConfig(raw: string): Pick<PoolConfig, "connectionString" | "ssl"> {
  const url = new URL(raw);
  if (!/\.supabase\.(co|com)$/.test(url.hostname)) return { connectionString: raw };
  // Tham số ssl trong chuỗi sẽ ghi đè tùy chọn `ssl`, nên phải bỏ đi.
  for (const name of [...url.searchParams.keys()]) if (name.startsWith("ssl")) url.searchParams.delete(name);
  return { connectionString: url.href, ssl: { ca: SUPABASE_CA } };
}

/**
 * Database cục bộ (PGlite) chỉ có một phiên làm việc, nên nhiều kết nối cùng lúc sẽ lẫn truy vấn của nhau.
 * Postgres thật thì không bị giới hạn này.
 */
export function poolSize(url: string) {
  return new URL(url).port === String(LOCAL_DB_PORT) ? 1 : 5;
}
