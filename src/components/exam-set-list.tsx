import { beginExam } from "@/app/thi-thu/actions";
import { ExamSetButton } from "@/components/start-button";
import { EXAM_INFO } from "@/lib/exam";
import { EXAM_NUMBERS } from "@/lib/exam-sets";

const CHOICES = [["full", "Trọn bộ"], ["listening", "Nghe"], ["reading", "Đọc"]] as const;

/** Các đề đánh số, câu cố định. `best` là điểm ước lượng lần thi trọn bộ gần nhất của từng đề. */
export function ExamSetList({ best }: { best: Map<number, string> }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {EXAM_NUMBERS.map((n) => (
        <li key={n} className="rounded-2xl border border-line bg-paper p-5">
          <h3 className="text-xl font-bold">Đề {n}</h3>
          <p className="mt-0.5 text-muted tabular-nums">{best.has(n) ? `Lần gần nhất: khoảng ${best.get(n)}` : `200 câu, ${EXAM_INFO.full.minutes} phút`}</p>
          <form action={beginExam} aria-label={`Đề ${n}`} className="mt-4 flex flex-wrap gap-2">
            <input type="hidden" name="from" value="lobby" />
            <input type="hidden" name="number" value={n} />
            {CHOICES.map(([kind, label]) => <ExamSetButton key={kind} kind={kind} main={kind === "full"}>{label}</ExamSetButton>)}
          </form>
        </li>
      ))}
    </ul>
  );
}
