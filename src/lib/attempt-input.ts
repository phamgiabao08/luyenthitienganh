import { z } from "zod";
import { PART_IDS, PARTS } from "./taxonomy";

export const SIZES = [5, 10, 20] as const;
export const GUEST_SIZE = 5;
export const REVIEW_SIZE = 10;

export const startInput = z
  .object({
    part: z.enum(PART_IDS).refine((p) => PARTS[p].optionCount > 0),
    mode: z.enum(["practice", "review"]),
    size: z.coerce.number().refine((n) => (SIZES as readonly number[]).includes(n)).catch(SIZES[1]),
    tag: z.string().catch(""),
  })
  .transform((v) => ({ ...v, tag: v.tag in PARTS[v.part].tags ? v.tag : null }));

/** Câu trả lời theo thứ tự câu; null là bỏ qua. */
export const choicesInput = z.array(z.number().int().min(0).max(3).nullable()).max(50);

export function formatDuration(ms: number) {
  const total = Math.max(0, Math.round(ms / 1000));
  const h = Math.floor(total / 3600);
  const mm = Math.floor((total % 3600) / 60);
  const ss = String(total % 60).padStart(2, "0");
  return h ? `${h}:${String(mm).padStart(2, "0")}:${ss}` : `${mm}:${ss}`;
}

/** Số câu đúng theo từng nhãn, nhãn yếu nhất lên đầu. */
export function scoreByTag(items: { tags: string[]; correct: boolean }[]) {
  const map = new Map<string, { right: number; total: number }>();
  for (const { tags, correct } of items) {
    for (const tag of tags) {
      const row = map.get(tag) ?? { right: 0, total: 0 };
      row.total += 1;
      if (correct) row.right += 1;
      map.set(tag, row);
    }
  }
  return [...map].map(([tag, row]) => ({ tag, ...row }))
    .sort((a, b) => a.right / a.total - b.right / b.total || b.total - a.total);
}
