/** Nhận xét ngắn cho tỷ lệ đúng của một phần. */
export function partLevel(right: number, total: number) {
  const percent = total ? Math.round((right / total) * 100) : 0;
  if (percent >= 75) return { percent, label: "Tốt", text: "text-success", bar: "bg-success" };
  if (percent >= 60) return { percent, label: "Khá", text: "text-brand", bar: "bg-brand" };
  return { percent, label: "Cần luyện thêm", text: "text-speaking", bar: "bg-speaking" };
}
