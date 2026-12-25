import { StartButton } from "@/components/start-button";
import { beginExam } from "@/app/thi-thu/actions";
import { EXAM_INFO, EXAM_KINDS, type ExamKind, examSize } from "@/lib/exam";
import { examTotals } from "@/lib/exams";

const NAME: Record<ExamKind, string> = {
  full: "Thi thử trọn bộ", mini: "Thi thử rút gọn", listening: "Thi riêng phần Nghe", reading: "Thi riêng phần Đọc",
};
const COLOR: Record<ExamKind, string> = {
  full: "bg-navy text-white", mini: "bg-mark text-navy", listening: "bg-listening-wash text-listening", reading: "bg-reading-wash text-reading",
};

/** Lưới thẻ đề thi. Mỗi lần bấm, website ghép một đề, ưu tiên câu người học chưa làm. */
export async function ExamCards({ lobby = false }: { lobby?: boolean }) {
  const totals = await examTotals();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {EXAM_KINDS.map((kind) => {
        const taken = totals.get(kind) ?? 0;
        return (
          <li key={kind} className="flex flex-col rounded-2xl border border-line bg-paper p-5">
            <p className={`self-start rounded-md px-2.5 py-1 text-sm font-bold ${COLOR[kind]}`}>{EXAM_INFO[kind].badge} ({EXAM_INFO[kind].minutes} phút)</p>
            <h3 className="mt-4 text-xl font-bold">{NAME[kind]}</h3>
            <p className="mt-1 text-muted">{EXAM_INFO[kind].detail}</p>
            <p className="mt-auto pt-4 pb-4 font-medium tabular-nums">{examSize(kind)} câu{taken > 0 && <span className="font-normal text-muted">, {taken.toLocaleString("vi-VN")} lượt thi</span>}</p>
            <form action={beginExam} className="[&_button]:w-full">
              <input type="hidden" name="kind" value={kind} />
              {lobby && <input type="hidden" name="from" value="lobby" />}
              <StartButton quiet={kind !== "full"}>Vào thi ngay <span aria-hidden className="ml-1.5">→</span></StartButton>
            </form>
          </li>
        );
      })}
    </ul>
  );
}
