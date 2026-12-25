/**
 * Chạy trước mỗi lần Vercel dựng website (xem vercel.json): tạo hoặc cập nhật bảng, rồi nạp câu hỏi mới.
 * Đặt PUBLISH_CONTENT=1 để câu mới hiển thị ngay; nếu không, câu mới nằm ở dạng bản nháp chờ duyệt.
 */
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { Client } from "pg";
import { connectionConfig } from "../src/db/url";
import { importContent } from "./import-content";

async function main() {
  const { DATABASE_URL, VERCEL_ENV, PUBLISH_CONTENT } = process.env;
  if (VERCEL_ENV && VERCEL_ENV !== "production") {
    console.log("Bản xem thử: không đụng vào database.");
    return;
  }
  if (!DATABASE_URL) throw new Error("Thiếu biến môi trường DATABASE_URL. Xem mục Đưa lên mạng trong README.md.");
  const client = new Client({ ...connectionConfig(DATABASE_URL), connectionTimeoutMillis: 15_000 });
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

main().catch((error) => {
  console.error(`Chưa chuẩn bị được database: ${error.message}`);
  process.exit(1);
});
