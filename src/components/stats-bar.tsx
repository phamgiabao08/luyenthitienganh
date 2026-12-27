import Link from "next/link";
import { type IconName, IconTile } from "@/components/icon";
import { LESSONS } from "@/content/grammar";
import { WORDS } from "@/content/vocabulary";
import { publishedCounts } from "@/lib/questions";

const number = (n: number) => n.toLocaleString("vi-VN");

/**
 * Bốn con số nổi bật dưới phần đầu trang chủ. Mọi số đều đếm từ dữ liệu thật, tự cập nhật.
 * Chỉ thêm số học viên hay mức tăng điểm khi đo được thật.
 */
export async function StatsBar() {
  const questions = Object.values(await publishedCounts()).reduce((sum, n) => sum + (n ?? 0), 0);
  const stats: { value: string; icon: IconName; label: string }[] = [
    { value: number(WORDS.length), icon: "cards", label: "từ và cụm từ có phát âm Mỹ và Anh" },
    { value: number(questions), icon: "choose", label: "câu và đề luyện, có lời giải hoặc bài mẫu" },
    { value: number(LESSONS.length), icon: "book", label: "bài ngữ pháp bằng tiếng Việt" },
  ];
  return (
    <section aria-label="Website có gì" className="rounded-2xl bg-select px-5 py-6 sm:px-8">
      <ul className="grid grid-cols-2 gap-x-6 gap-y-6 lg:grid-cols-4">
        {stats.map((s) => (
          <li key={s.label} className="flex items-start gap-3"><IconTile name={s.icon} className="bg-paper text-brand" /><div><p className="text-3xl font-bold text-brand tabular-nums sm:text-4xl">{s.value}</p><p className="mt-1 text-sm sm:text-base">{s.label}</p></div></li>
        ))}
        <li className="flex items-start gap-3">
          <IconTile name="check" className="bg-paper text-brand" />
          <div>
          <p className="text-3xl font-bold text-brand sm:text-4xl">2026</p>
          <p className="mt-1 text-sm sm:text-base"><Link href="/cau-truc-de-thi" className="underline underline-offset-4">Cấu trúc đề đối chiếu tài liệu của IIG</Link></p>
          </div>
        </li>
      </ul>
    </section>
  );
}
