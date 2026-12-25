import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { databaseUrl, poolSize } from "./url";
import * as schema from "./schema";

// Giữ một pool duy nhất khi Next.js nạp lại mã lúc phát triển.
const store = globalThis as unknown as { db?: NodePgDatabase<typeof schema> };

export const db = (store.db ??= connect());

function connect() {
  const connectionString = databaseUrl();
  return drizzle(new Pool({ connectionString, max: poolSize(connectionString) }), { schema });
}
