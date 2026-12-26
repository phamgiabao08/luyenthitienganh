import type { Metadata } from "next";
import Link from "next/link";
import { GoalForm } from "@/app/bang-dieu-khien/goal-form";
import { Icon } from "@/components/icon";
import { TaskCards } from "@/components/task-cards";
import { daysUntil } from "@/lib/goal";
import { examDay, minutesNeeded, neededRate, PHASE_INFO, phases, weakParts, weekPlan, wordsPerDay } from "@/lib/plan";
import { planState } from "@/lib/plan-state";
import { claimGuestAttempts } from "@/lib/guest";
import { requireUser } from "@/lib/session";
import { PARTS } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Lộ trình của tôi" };

const weekday = new Intl.DateTimeFormat("vi-VN", { timeZone: "UTC", weekday: "long" });
/** "2026-12-26" thành "26/12". Bộ định dạng vi-VN cho ra "26-12", dễ đọc nhầm khi ghép hai ngày. */
const show = (date: string) => date.slice(5, 10).split("-").reverse().join("/");

export default async function PlanPage() {
  const user = await requireUser("lo-trinh");
  await claimGuestAttempts(user.id);
  const state = await planState(user.id);
  const { today, target, level, examDate } = state;
  const past = examDate !== null && examDate < today;
  const isExamDay = examDate === today;
  const left = daysUntil(examDay(state), today);
  const stages = phases(state);
  const current = stages.find((p) => today >= p.from && today <= p.to)?.id;
  const week = weekPlan(state);
  const pace = wordsPerDay(state);
  const needed = minutesNeeded(state);
  const gap = target !== null && level !== null ? target - level : null;
  const headline = isExamDay ? "Hôm nay là ngày thi" : past ? "Ngày thi đã qua" : examDate ? `Còn ${left} ngày đến kỳ thi` : "Lộ trình 12 tuần";
  return (
    <>
      <section className="rounded-3xl bg-hero p-6 text-white sm:p-8">
        <p className="font-medium">Lộ trình của tôi</p>
        <h1 className="mt-1 text-3xl font-bold text-white">{headline}</h1>
        <p className="mt-2 max-w-prose text-lg">
          {isExamDay ? "Chúc bạn làm bài tốt!" : past ? "Đặt ngày thi mới để lập lại lộ trình." : !examDate ? "Bạn chưa đặt ngày thi nên lộ trình tạm tính cho 12 tuần." : gap === null ? "Mỗi ngày website xếp lại việc theo kết quả mới nhất của bạn." : gap > 0 ? `Bạn đang ở khoảng ${level} điểm, còn cách mục tiêu ${gap} điểm.` : `Bạn đang ở khoảng ${level} điểm, đã chạm mục tiêu ${target}. Giờ là lúc giữ phong độ.`}
        </p>
      </section>

      <section className="mt-6 rounded-2xl border border-line bg-paper p-5 sm:p-6">
        <h2 className="mb-4 text-xl font-bold">Mục tiêu</h2>
        <GoalForm wide targetScore={target} examDate={examDate} minutes={state.minutes} />
      </section>

      {level === null && !isExamDay && (
        <section className="mt-6 flex flex-wrap items-center gap-4 rounded-2xl bg-select p-5 sm:p-6">
          <Icon name="target" className="size-8 shrink-0 text-brand" />
          <p className="flex-1 basis-64"><span className="block font-semibold">Chưa biết trình độ hiện tại của bạn</span><span className="text-muted">Làm một Mini Test 30 phút để lộ trình sát hơn. Nếu mới bắt đầu học, bạn cứ học vài tuần rồi làm sau.</span></p>
          <Link href="/thi-thu" className="btn">Đến phòng thi thử</Link>
        </section>
      )}

      {!isExamDay && (
        <>
          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold">Hôm nay</h2>
            <TaskCards tasks={week[0].tasks} />
          </section>

          <section className="mt-10">
            <h2 className="mb-4 text-xl font-bold">Các giai đoạn</h2>
            <ol className="grid gap-4 md:grid-cols-[repeat(auto-fit,minmax(14rem,1fr))]">
              {stages.map((p) => {
                const over = p.to < today;
                return (
                  <li key={p.id} aria-current={p.id === current ? "step" : undefined} className={`rounded-2xl border-2 bg-paper p-5 ${p.id === current ? "border-brand" : "border-line"}`}>
                    <p className="flex items-center justify-between gap-3 text-sm font-medium text-muted"><span className="tabular-nums">{show(p.from)} – {show(p.to)}</span>{p.id === current ? <span className="rounded-md bg-hero px-2 py-0.5 text-white">Đang ở đây</span> : over && <span>Đã qua</span>}</p>
                    <h3 className="mt-2 text-lg font-bold">{PHASE_INFO[p.id].label}</h3>
                    <p className="mt-1 text-muted">{PHASE_INFO[p.id].goal}</p>
                  </li>
                );
              })}
            </ol>
          </section>

          {week.length > 1 && (
            <section className="mt-10">
              <h2 className="text-xl font-bold">Những ngày tới</h2>
              <p className="mt-1 mb-4 text-muted">Dự kiến. Lịch được xếp lại mỗi ngày, nên lỡ một buổi cũng không bị dồn việc.</p>
              <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
                {week.slice(1).map((day) => (
                  <li key={day.date} className="grid gap-x-6 gap-y-1 px-5 py-4 sm:grid-cols-[9rem_1fr_auto]">
                    <p className="font-semibold first-letter:uppercase">{weekday.format(new Date(day.date))} <span className="font-normal text-muted tabular-nums">{show(day.date)}</span></p>
                    <p>{day.tasks.map((t) => t.title).join(", ") || "Nghỉ"}</p>
                    <p className="text-muted tabular-nums">{day.tasks.reduce((n, t) => n + t.minutes, 0)} phút</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-10 grid gap-4 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
              <h2 className="text-xl font-bold">Khối lượng còn lại</h2>
              <ul className="mt-3 space-y-2">
                <li>{state.lessonsLeft.length ? `${state.lessonsLeft.length} bài ngữ pháp nên học` : "Đã học hết ngữ pháp"}</li>
                <li>{state.words.fresh ? `${state.words.fresh.toLocaleString("vi-VN")} từ cơ bản và trọng tâm chưa học${left > 7 ? `, khoảng ${pace} từ mỗi ngày` : ""}` : "Đã học hết từ cơ bản và trọng tâm"}</li>
                <li>{state.mistakes ? `${state.mistakes} câu sai chưa sửa` : "Sổ lỗi sai đang trống"}</li>
              </ul>
              {left > 14 && needed > state.minutes && <p className="mt-4 rounded-xl bg-wash p-4">Với {state.minutes} phút mỗi ngày, bạn khó học hết phần này trước ngày thi. Muốn học hết thì cần khoảng {needed} phút. Nếu không thêm được giờ, lộ trình vẫn ưu tiên từ và phần thi kéo điểm nhiều nhất.</p>}
            </div>
            <div className="rounded-2xl border border-line bg-paper p-5 sm:p-6">
              <h2 className="text-xl font-bold">Nên ưu tiên</h2>
              <ul className="mt-3 space-y-2">
                {(["listening", "reading"] as const).map((side) => {
                  const id = weakParts(state, side, current ?? "practice")[0];
                  const stat = state.parts[id];
                  return <li key={side}><Link href={`/luyen-tap/${PARTS[id].slug}`} className="font-medium text-brand underline underline-offset-4">{PARTS[id].name}</Link>{stat && stat.total >= 10 && `, gần đây đúng ${Math.round(stat.right / stat.total * 100)}%`}</li>;
                })}
              </ul>
              {target !== null && <p className="mt-4 text-muted">Để đạt {target} điểm, ước tính bạn cần đúng khoảng {Math.round(neededRate(target, "listening") * 100)}% phần Nghe và {Math.round(neededRate(target, "reading") * 100)}% phần Đọc, nếu hai phần đều nhau.</p>}
            </div>
          </section>
          <p className="mt-6 max-w-prose text-muted">Điểm và tỷ lệ cần đúng là ước lượng, vì ETS không công bố bảng quy đổi. Lộ trình giúp bạn học đều và đúng chỗ yếu, không phải cam kết đạt điểm.</p>
        </>
      )}
    </>
  );
}
