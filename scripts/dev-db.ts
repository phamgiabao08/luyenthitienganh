/** Database cục bộ cho lúc phát triển. Dữ liệu nằm trong .data/pg; xóa thư mục đó để làm lại từ đầu. */
import { mkdirSync } from "node:fs";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";
import { count } from "drizzle-orm";
import { drizzle } from "drizzle-orm/pglite";
import { migrate } from "drizzle-orm/pglite/migrator";
import { questions } from "../src/db/schema";
import { LOCAL_DB_PORT } from "../src/db/url";
import { sampleQuestions } from "./sample-questions";

async function main() {
  mkdirSync(".data", { recursive: true });
  const client = await PGlite.create(".data/pg");
  const db = drizzle(client);
  await migrate(db, { migrationsFolder: "drizzle" });
  const [{ n }] = await db.select({ n: count() }).from(questions);
  if (n === 0) await db.insert(questions).values(sampleQuestions);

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
