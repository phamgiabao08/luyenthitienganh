import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { after } from "next/server";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { recentAttempts } from "@/lib/attempts";
import { EXAM_INFO } from "@/lib/exam";
import { todayPlan } from "@/lib/learning";
import { daysUntil } from "@/lib/goal";
import { requireUser } from "@/lib/session";
import { purgeRecordings, recentSubmissions } from "@/lib/submissions";
import { PARTS } from "@/lib/taxonomy";
import { MAX_SPEAKING_SCORE } from "@/lib/speaking-rubric";
import { MAX_SCORE } from "@/lib/writing-rubric";
import { GoalForm } from "./goal-form";

export const metadata: Metadata = { title: "Của tôi" };

const dateFormat = new Intl.DateTimeFormat("vi-VN", {
  timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric",
});

function countdown(examDate: string | null | undefined) {
  if (!examDate) return "Đặt ngày thi để biết bạn còn bao nhiêu thời gian.";
  const days = daysUntil(examDate);
  if (days < 0) return "Ngày thi đã qua. Hãy đặt ngày thi mới.";
  return days === 0 ? "Hôm nay là ngày thi. Chúc bạn làm bài tốt!" : `Còn ${days} ngày đến kỳ thi.`;
}

export default async function DashboardPage() {
  const user = await requireUser();
  after(purgeRecordings);
  const [[profile], history, writings, plan] = await Promise.all([
    db.select().from(profiles).where(eq(profiles.userId, user.id)),
    recentAttempts(user.id),
    recentSubmissions(user.id),
    todayPlan(user.id),
  ]);
  return (
    <>
      <h1 className="text-3xl font-bold wrap-anywhere">Chào {user.name}</h1>
      <p className="mt-2 text-lg text-muted">{countdown(profile?.examDate)}</p>
      <section className="mt-8">
        <h2 className="mb-3 text-xl font-bold">Hôm nay nên làm</h2>
        <ol className="divide-y divide-line border-y border-line">
          {plan.map((step) => (
            <li key={step.href}>
              <Link href={step.href} className="block px-2 py-4 hover:bg-wash">
                <span className="text-lg font-semibold text-brand">{step.title}</span>
                <span className="block text-muted">{step.reason}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section className="my-10 rounded-xl bg-wash p-5 sm:p-6">
        <h2 className="mb-4 text-xl font-bold">Mục tiêu</h2>
        <GoalForm targetScore={profile?.targetScore ?? null} examDate={profile?.examDate ?? null} />
      </section>
      <h2 className="mb-4 text-xl font-bold">Bài đã làm gần đây</h2>
      {history.length ? (
        <ul className="divide-y divide-line border-y border-line">
          {history.map((a) => (
            <li key={a.id}>
              <Link href={a.part ? `/ket-qua/${a.id}` : `/thi-thu/${a.id}/ket-qua`} className="flex flex-wrap justify-between gap-x-6 px-2 py-3.5 hover:bg-wash">
                <span>
                  <span className="font-medium">{a.part ? `${PARTS[a.part].skill} ${PARTS[a.part].name}` : `Thi thử: ${EXAM_INFO[a.examKind ?? "full"].label}`}</span>
                  {a.mode === "review" && <span className="text-muted">, ôn câu sai</span>}
                </span>
                <span className="text-muted">
                  Đúng {a.right} / {a.total}, {a.submittedAt && dateFormat.format(a.submittedAt)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted">Bạn chưa nộp bài nào. Kết quả sẽ hiện ở đây sau bài đầu tiên.</p>
      )}
      {writings.length > 0 && (
        <>
          <h2 className="mt-10 mb-4 text-xl font-bold">Bài nói và viết gần đây</h2>
          <ul className="divide-y divide-line border-y border-line">
            {writings.map((w) => (
              <li key={w.id}>
                <Link href={`/${w.skill === "speaking" ? "bai-noi" : "bai-viet"}/${w.id}`} className="flex flex-wrap justify-between gap-x-6 px-2 py-3.5 hover:bg-wash">
                  <span className="font-medium">{w.skill === "speaking" ? "Speaking Mô tả tranh" : "Writing Trả lời email"}</span>
                  <span className="text-muted">
                    {w.status === "done" ? `Ước lượng ${w.score} / ${w.skill === "speaking" ? MAX_SPEAKING_SCORE : MAX_SCORE}` : w.status === "failed" ? "Chưa chấm được" : "Đang chấm"},{" "}
                    {dateFormat.format(w.createdAt)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="mt-10"><Link href="/tai-khoan" className="inline-block py-2 font-medium text-brand underline underline-offset-4">Quản lý tài khoản</Link></p>
    </>
  );
}
