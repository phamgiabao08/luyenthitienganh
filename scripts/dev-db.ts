/** Database cục bộ cho lúc phát triển. Dữ liệu nằm trong .data/pg; xóa thư mục đó để làm lại từ đầu. */
import { mkdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { LOCAL_DB_PORT } from "../src/db/url";
import { importContent } from "./import-content";

async function main() {
  mkdirSync(".data", { recursive: true });
  const client = await PGlite.create(".data/pg");
  const db = drizzle(client);
  await migrate(db, { migrationsFolder: "drizzle" });
  const added = await importContent(db, "published");
  if (added) console.log(`Đã nạp ${added} câu hỏi mới`);

  const server = new PGLiteSocketServer({ db: client, host: "127.0.0.1", port: LOCAL_DB_PORT, maxConnections: 20 });
  await server.start();
  console.log(`Database cục bộ đã sẵn sàng ở cổng ${LOCAL_DB_PORT}`);

  let stopping = false;
  const stop = async () => {
    if (stopping) return;
    stopping = true;
    await server.stop();
    await client.close();
    process.exit(0);
  };
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
