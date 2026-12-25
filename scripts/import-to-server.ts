/**
 * Nạp ngân hàng câu hỏi vào database thật (DATABASE_URL trong .env.local).
 *   npm run content:import               mọi câu mới vào dạng bản nháp, chờ duyệt
 *   npm run content:import -- --publish  hiển thị ngay
 */
import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";
import { connectionConfig, databaseUrl } from "../src/db/url";
import { importContent } from "./import-content";

async function main() {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    // Không có .env.local thì dùng database cục bộ.
  }
  const publish = process.argv.includes("--publish");
  const client = new Client(connectionConfig(databaseUrl()));
  await client.connect();
  try {
    const added = await importContent(drizzle(client), publish ? "published" : "draft");
    console.log(`Đã nạp ${added} câu mới, ${publish ? "đang hiển thị" : "ở dạng bản nháp"}.`);
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
