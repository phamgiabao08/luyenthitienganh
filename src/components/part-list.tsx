import Link from "next/link";
import { publishedCounts } from "@/lib/questions";
import { PART_IDS, PARTS } from "@/lib/taxonomy";

export async function PartList() {
  const counts = await publishedCounts();
  return (
    <ul className="divide-y divide-line border-y border-line">
      {PART_IDS.map((id) => {
        const part = PARTS[id];
        const n = counts[id] ?? 0;
        return (
          <li key={id}>
            <Link href={`/luyen-tap/${part.slug}`}
              className="grid gap-x-6 gap-y-1 px-2 py-5 hover:bg-wash sm:grid-cols-[7rem_1fr_auto] sm:items-baseline">
              <span className="font-semibold text-brand">{part.skill}</span>
              <span>
                <span className="block text-lg font-semibold">{part.name}</span>
                <span className="text-muted">{part.summary}</span>
              </span>
              <span className="text-sm text-muted">{n ? `${n} ${part.optionCount ? "câu" : "đề"}` : "Đang soạn"}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
