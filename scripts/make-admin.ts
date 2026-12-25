/** Cấp quyền quản trị cho tài khoản đã đăng ký: npm run make-admin -- email@example.com */
import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/node-postgres";
import { Client } from "pg";
import { user } from "../src/db/schema";
import { connectionConfig, databaseUrl } from "../src/db/url";

async function main() {
  try {
    process.loadEnvFile(".env.local");
  } catch {
    // Không có .env.local thì dùng database cục bộ.
  }
  const email = process.argv[2]?.trim().toLowerCase();
  if (!email) throw new Error("Thiếu email. Ví dụ: npm run make-admin -- email@example.com");

  const client = new Client(connectionConfig(databaseUrl()));
  await client.connect();
  try {
    const rows = await drizzle(client).update(user).set({ role: "admin" })
      .where(eq(user.email, email)).returning({ id: user.id });
    if (!rows.length) throw new Error(`Chưa có tài khoản ${email}. Hãy đăng ký trên website trước.`);
    console.log(`${email} đã là quản trị viên.`);
  } finally {
    await client.end();
  }
}

main().catch((error) => {
  console.error(error.code === "ECONNREFUSED" ? "Không kết nối được database. Hãy chạy `npm run dev` trước." : error.message);
  process.exit(1);
});
