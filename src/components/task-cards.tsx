import Link from "next/link";
import { Icon } from "@/components/icon";
import type { Task } from "@/lib/plan";

/** Việc học hôm nay; việc đã xong được đánh dấu. */
export function TaskCards({ tasks }: { tasks: Task[] }) {
  if (!tasks.length) return <p className="rounded-2xl border border-line bg-paper p-5 text-muted">Hôm nay không còn việc nào. Bạn có thể nghỉ, hoặc <Link href="/luyen-tap" className="text-brand underline underline-offset-4">luyện thêm một phần</Link>.</p>;
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(13rem,1fr))]">
      {tasks.map((task, i) => (
        <li key={task.id}>
          <Link href={task.href} className="card flex h-full flex-col p-5">
            <span className="flex items-center justify-between gap-3">
              <span className={`grid size-8 place-items-center rounded-full font-bold tabular-nums ${task.done ? "bg-success-wash text-success" : "bg-accent text-navy"}`}>{task.done ? <Icon name="check" className="size-6" /> : i + 1}</span>
              <span className="text-sm font-medium text-muted">{task.done ? "Đã xong" : `${task.minutes} phút`}</span>
            </span>
            <span className={`mt-3 text-lg font-bold ${task.done ? "text-muted" : "text-brand"}`}>{task.title}</span>
            <span className="mt-1 text-muted">{task.reason}</span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
