import Link from "next/link";
import type { recentAttempts } from "@/lib/attempts";
import { EXAM_INFO } from "@/lib/exam";
import { examName } from "@/lib/exam-sets";
import { PARTS } from "@/lib/taxonomy";

const dateFormat = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

/** Danh sách bài trắc nghiệm và thi thử đã nộp. */
export function HistoryList({ history }: { history: Awaited<ReturnType<typeof recentAttempts>> }) {
  return (
    <ul className="divide-y divide-line rounded-2xl border border-line bg-paper">
      {history.map((a) => (
        <li key={a.id}>
          <Link href={a.part ? `/ket-qua/${a.id}` : `/thi-thu/${a.id}/ket-qua`} className="flex flex-wrap justify-between gap-x-6 px-5 py-3.5 hover:bg-wash">
            <span>
              <span className="font-medium">{a.part ? `${PARTS[a.part].skill} ${PARTS[a.part].name}` : `Thi thử: ${examName(EXAM_INFO[a.examKind ?? "full"].label, a.examNumber)}`}</span>
              {a.mode === "review" && <span className="text-muted">, ôn câu sai</span>}
            </span>
            <span className="text-muted tabular-nums">Đúng {a.right} / {a.total}, {a.submittedAt && dateFormat.format(a.submittedAt)}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
