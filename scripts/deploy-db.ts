/**
 * Chạy trước mỗi lần Vercel dựng website (xem vercel.json): tạo hoặc cập nhật bảng, rồi nạp câu hỏi mới.
 * Đặt PUBLISH_CONTENT=1 để câu mới hiển thị ngay; nếu không, câu mới nằm ở dạng bản nháp chờ duyệt.
 */
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client } from "pg";
import { configuredUrl, connectionConfig } from "../src/db/url";
import { connectionProblem, settingsProblem } from "./deploy-problems";
import { importContent } from "./import-content";

async function main() {
  const { VERCEL_ENV, PUBLISH_CONTENT } = process.env;
  if (VERCEL_ENV && VERCEL_ENV !== "production") {
    console.log("Bản xem thử: không đụng vào database.");
    return;
  }
  const problem = settingsProblem(process.env);
  const url = configuredUrl();
  if (problem || !url) return fail(problem ?? "Chưa có database.");
  const client = new Client({ ...connectionConfig(url), connectionTimeoutMillis: 15_000 });
  await client.connect();
  try {
    const db = drizzle(client);
    await migrate(db, { migrationsFolder: "drizzle" });
    const publish = PUBLISH_CONTENT === "1";
    const added = await importContent(db, publish ? "published" : "draft");
    console.log(`Database đã sẵn sàng. Câu hỏi mới: ${added}${added ? (publish ? ", đang hiển thị" : ", ở dạng bản nháp") : ""}.`);
  } finally {
    await client.end();
  }
}

function fail(reason: string) {
  console.error(`\nCHƯA TRIỂN KHAI ĐƯỢC: ${reason}\n`);
  process.exitCode = 1;
}

main().catch((error) => fail(connectionProblem(error.cause ?? error)));
