/**
 * Ôn ngắt quãng theo hộp Leitner: nhớ thì lên một hộp và nghỉ lâu hơn, quên thì về hộp đầu.
 * Ôn đúng lúc sắp quên giúp nhớ lâu hơn học dồn.
 */
const DAYS = [0, 1, 3, 7, 14, 30, 60];
export const LAST_BOX = DAYS.length - 1;
const FORGOT_MINUTES = 10;
/** Từ hộp này trở lên (đã nhớ qua ít nhất ba lần cách nhau) thì coi là đã thuộc. */
export const KNOWN_BOX = 3;
export const SESSION_SIZE = 10;

export function review(box: number, remembered: boolean, now = new Date()) {
  const next = remembered ? Math.min(box + 1, LAST_BOX) : 0;
  const wait = remembered ? DAYS[next] * 86_400_000 : FORGOT_MINUTES * 60_000;
  return { box: next, dueAt: new Date(now.getTime() + wait) };
}
