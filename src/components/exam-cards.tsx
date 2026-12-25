import { Icon, type IconName } from "@/components/icon";
import { StartButton } from "@/components/start-button";
import { beginExam } from "@/app/thi-thu/actions";
import { EXAM_INFO, EXAM_KINDS, type ExamKind, examSize } from "@/lib/exam";
import { examTotals } from "@/lib/exams";

const NAME: Record<ExamKind, string> = {
  full: "Thi thử trọn bộ", mini: "Thi thử rút gọn", listening: "Thi riêng phần Nghe", reading: "Thi riêng phần Đọc",
};
const COLOR: Record<ExamKind, string> = {
  full: "bg-hero text-white", mini: "bg-accent text-navy", listening: "bg-listening-wash text-listening", reading: "bg-reading-wash text-reading",
};

const ICON: Record<ExamKind, IconName> = { full: "target", mini: "bolt", listening: "headphones", reading: "book" };

/** Lưới thẻ đề thi. Mỗi lần bấm, website ghép một đề, ưu tiên câu người học chưa làm. */
export async function ExamCards({ lobby = false }: { lobby?: boolean }) {
  const totals = await examTotals();
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {EXAM_KINDS.map((kind) => {
        const taken = totals.get(kind) ?? 0;
        return (
          <li key={kind} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-paper">
            <div className={`flex items-center justify-between px-5 py-4 ${COLOR[kind]}`}>
              <p className="font-bold">{EXAM_INFO[kind].badge} ({EXAM_INFO[kind].minutes} phút)</p>
              <Icon name={ICON[kind]} className="size-7" />
            </div>
            <div className="flex flex-1 flex-col p-5">
            <h3 className="text-xl font-bold">{NAME[kind]}</h3>
            <p className="mt-1 text-muted">{EXAM_INFO[kind].detail}</p>
            <p className="mt-auto pt-4 pb-4 font-medium tabular-nums">{examSize(kind)} câu{taken > 0 && <span className="font-normal text-muted">, {taken.toLocaleString("vi-VN")} lượt thi</span>}</p>
            <form action={beginExam} className="[&_button]:w-full">
              <input type="hidden" name="kind" value={kind} />
              {lobby && <input type="hidden" name="from" value="lobby" />}
              <StartButton cta>Vào thi ngay <span aria-hidden className="ml-1.5">→</span></StartButton>
            </form>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
