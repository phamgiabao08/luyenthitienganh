import { z } from "zod";

/** Ngày hôm nay theo giờ Việt Nam, dạng YYYY-MM-DD. */
export function todayInVietnam(now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Ho_Chi_Minh" }).format(now);
}

export function daysUntil(date: string, today = todayInVietnam()) {
  return Math.round((Date.parse(date) - Date.parse(today)) / 86_400_000);
}

const blankToNull = (v: unknown) => (v === "" || v === undefined ? null : v);

export const goalInput = z.object({
  targetScore: z.preprocess(blankToNull, z.coerce.number().int().min(10).max(990).multipleOf(5).nullable()),
  examDate: z.preprocess(blankToNull, z.iso.date().nullable()),
  minutesPerDay: z.preprocess(blankToNull, z.coerce.number().int().min(10).max(240).nullable()),
});
