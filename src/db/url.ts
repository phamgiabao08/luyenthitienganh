export const LOCAL_DB_PORT = 54329;

export function databaseUrl() {
  if (process.env.DATABASE_URL) return process.env.DATABASE_URL;
  if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") {
    throw new Error("Thiếu biến môi trường DATABASE_URL. Xem .env.example.");
  }
  return `postgres://postgres:postgres@127.0.0.1:${LOCAL_DB_PORT}/postgres?sslmode=disable`;
}

/**
 * Database cục bộ (PGlite) chỉ có một phiên làm việc, nên nhiều kết nối cùng lúc sẽ lẫn truy vấn của nhau.
 * Postgres thật thì không bị giới hạn này.
 */
export function poolSize(url: string) {
  return new URL(url).port === String(LOCAL_DB_PORT) ? 1 : 5;
}
