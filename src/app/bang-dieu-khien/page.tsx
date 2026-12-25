import type { Metadata } from "next";
import { eq } from "drizzle-orm";
import Link from "next/link";
import { after } from "next/server";
import { db } from "@/db";
import { profiles } from "@/db/schema";
import { Icon, type IconName, IconTile } from "@/components/icon";
import { HistoryList } from "@/components/history-list";
import { claimGuestAttempts } from "@/lib/guest";
import { WORDS } from "@/content/vocabulary";
import { countStatuses, vocabProgress } from "@/lib/vocab-progress";
import { answerTotals, recentAttempts } from "@/lib/attempts";
import { todayPlan } from "@/lib/learning";
import { daysUntil } from "@/lib/goal";
import { requireUser } from "@/lib/session";
import { purgeRecordings, recentSubmissions } from "@/lib/submissions";
import { MAX_SPEAKING_SCORE } from "@/lib/speaking-rubric";
import { MAX_SCORE } from "@/lib/writing-rubric";
import { GoalForm } from "./goal-form";

export const metadata: Metadata = { title: "Của tôi" };

const SHORTCUTS: { href: string; label: string; icon: IconName }[] = [
  { href: "/so-loi-sai", label: "Sổ lỗi sai", icon: "repeat" }, { href: "/tu-vung/tu-sai", label: "Sổ từ sai", icon: "cards" },
  { href: "/chep-chinh-ta", label: "Chép chính tả", icon: "headphones" }, { href: "/lich-su", label: "Lịch sử làm bài", icon: "clock" }, { href: "/tai-khoan", label: "Quản lý tài khoản", icon: "check" },
];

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
  await claimGuestAttempts(user.id);
  const [[profile], history, writings, plan, progress, answered] = await Promise.all([
    db.select().from(profiles).where(eq(profiles.userId, user.id)),
    recentAttempts(user.id),
    recentSubmissions(user.id),
    todayPlan(user.id),
    vocabProgress(user.id),
    answerTotals(user.id),
  ]);
  const words = countStatuses(WORDS, progress);
  const stats: { icon: IconName; value: string; label: string }[] = [
    { icon: "cards", value: (words.remembered + words.fading + words.skipped).toLocaleString("vi-VN"), label: "từ đã nhớ" },
    { icon: "repeat", value: words.learning.toLocaleString("vi-VN"), label: "từ đang học" },
    { icon: "choose", value: answered.total.toLocaleString("vi-VN"), label: "câu đã làm" },
    { icon: "target", value: answered.total ? `${Math.round((answered.right / answered.total) * 100)}%` : "–", label: "tỷ lệ đúng" },
  ];
  return (
    <>
      <section className="rounded-3xl bg-hero p-6 text-white sm:p-8">
        <h1 className="text-3xl font-bold text-white wrap-anywhere">Chào {user.name}</h1>
        <p className="mt-1 text-lg">{countdown(profile?.examDate)}{profile?.targetScore && ` Mục tiêu ${profile.targetScore} điểm.`}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="relative flex flex-col-reverse rounded-xl bg-white px-4 py-3 text-navy"><Icon name={s.icon} className="absolute top-3 right-3 size-6 text-hero" /><dt className="text-sm">{s.label}</dt><dd className="text-2xl font-bold text-hero tabular-nums">{s.value}</dd></div>
          ))}
        </dl>
      </section>
      <section className="mt-10">
        <h2 className="mb-4 text-xl font-bold">Hôm nay nên làm</h2>
        <ol className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
          {plan.map((step, i) => (
            <li key={step.href}>
              <Link href={step.href} className="card flex h-full flex-col p-5">
                <span className="grid size-8 place-items-center rounded-full bg-accent font-bold text-navy tabular-nums">{i + 1}</span>
                <span className="mt-3 text-lg font-bold text-brand">{step.title}</span>
                <span className="mt-1 text-muted">{step.reason}</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_20rem] lg:items-start">
        <div>
      <h2 className="mb-4 text-xl font-bold">Bài đã làm gần đây</h2>
      {history.length ? (
        <>
          <HistoryList history={history} />
          <Link href="/lich-su" className="mt-2 inline-flex min-h-11 items-center font-medium text-brand underline underline-offset-4">Xem toàn bộ lịch sử</Link>
        </>
      ) : (
        <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-paper p-5 sm:p-6"><IconTile name="paper" className="bg-select text-brand" /><p className="flex-1 basis-52 text-muted">Bạn chưa nộp bài nào. Kết quả sẽ hiện ở đây sau bài đầu tiên.</p><Link href="/luyen-tap" className="btn">Làm bài đầu tiên</Link></div>
      )}
      {writings.length > 0 && (
        <>
          <h2 className="mt-10 mb-4 text-xl font-bold">Bài nói và viết gần đây</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {writings.map((w) => (
              <li key={w.id}>
                <Link href={`/${w.skill === "speaking" ? "bai-noi" : "bai-viet"}/${w.id}`} className="flex flex-wrap justify-between gap-x-6 px-5 py-3.5 hover:bg-wash">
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
        </div>
        <aside className="space-y-4">
      <section className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
        <h2 className="mb-4 text-xl font-bold">Mục tiêu</h2>
        <GoalForm targetScore={profile?.targetScore ?? null} examDate={profile?.examDate ?? null} />
      </section>
          <nav aria-label="Lối tắt" className="rounded-2xl border border-line bg-paper p-2">
            {SHORTCUTS.map((s) => (
              <Link key={s.href} href={s.href} className="flex min-h-12 items-center gap-3 rounded-xl px-3 font-medium hover:bg-select hover:text-brand"><Icon name={s.icon} className="size-5 text-brand" />{s.label}</Link>
            ))}
          </nav>
        </aside>
      </div>
    </>
  );
}
