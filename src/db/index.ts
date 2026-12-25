import "server-only";
import { attachDatabasePool } from "@vercel/functions";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { connectionConfig, databaseUrl, poolSize } from "./url";
import * as schema from "./schema";

// Giữ một pool duy nhất khi Next.js nạp lại mã lúc phát triển.
const store = globalThis as unknown as { db?: NodePgDatabase<typeof schema> };

export const db = (store.db ??= connect());

function connect() {
  const url = databaseUrl();
  const pool = new Pool({ ...connectionConfig(url), max: poolSize(url), idleTimeoutMillis: 5000 });
  // Trên Vercel: đóng kết nối rảnh trước khi máy chủ tạm ngủ. Ở nơi khác không làm gì.
  attachDatabasePool(pool);
  return drizzle(pool, { schema });
}
