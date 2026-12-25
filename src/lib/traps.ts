/** Các loại bẫy của đáp án sai. Mỗi lựa chọn của câu hỏi có thể gắn một loại, theo thứ tự lựa chọn. */
export const TRAPS = {
  wrong_action: { label: "Đúng vật, sai hành động", tip: "Nghe kỹ động từ. Hỏi lại: người trong ảnh có thật sự đang làm việc đó không?" },
  absent_object: { label: "Nhắc vật không có trong ảnh", tip: "Nhìn ảnh trước và đếm nhanh những gì có. Nghe tới vật lạ thì loại ngay." },
  wrong_state: { label: "Sai vị trí hoặc trạng thái", tip: "Để ý giới từ và các từ như all, empty: chỉ một chi tiết sai là cả câu sai." },
  similar_sound: { label: "Từ nghe gần giống", tip: "Từ nghe quen tai thường là mồi nhử. Chọn theo nghĩa của cả câu." },
  repeated_word: { label: "Lặp lại từ trong câu hỏi", tip: "Lặp từ không có nghĩa là trả lời. Kiểm tra xem câu đó có đáp lại câu hỏi không." },
  wrong_kind: { label: "Trả lời sai loại thông tin", tip: "Bắt từ để hỏi đầu tiên. Hỏi khi nào thì không chọn nơi chốn." },
  yes_no: { label: "Yes/No cho câu hỏi không cần Yes/No", tip: "Câu hỏi có who, when, where, why, how hoặc cho chọn giữa hai thứ thì loại Yes và No." },
  related_idea: { label: "Cùng chủ đề nhưng không trả lời", tip: "Từ cùng chủ đề dễ làm mình yên tâm. Hỏi lại: câu này có trả lời điều được hỏi không?" },
  mentioned: { label: "Có từ trong bài nhưng sai ý", tip: "Thấy từ quen trong lựa chọn thì quay lại xem bài nói gì về nó. Đáp án đúng thường dùng từ khác." },
  wrong_person: { label: "Nhầm người nói", tip: "Gạch chân man hay woman trong câu hỏi trước khi nghe." },
  not_stated: { label: "Suy đoán điều bài không nói", tip: "Chỉ chọn điều có bằng chứng trong bài, dù lựa chọn nghe rất hợp lý." },
  common_meaning: { label: "Chọn nghĩa quen của từ", tip: "Thay từng lựa chọn vào đúng câu trong bài, đừng chọn theo nghĩa hay gặp nhất." },
} as const;
export type Trap = keyof typeof TRAPS;
export const isTrap = (value: string | undefined): value is Trap => value !== undefined && value in TRAPS;

/** Bẫy mà người học đã mắc ở một câu, hoặc null nếu làm đúng, bỏ qua hay câu chưa có nhãn. */
export function trapHit(q: { traps: string[]; correctIndex: number | null }, chosenIndex: number | null): Trap | null {
  if (chosenIndex === null || chosenIndex === q.correctIndex) return null;
  const trap = q.traps[chosenIndex];
  return isTrap(trap) ? trap : null;
}

/** Đếm và xếp bẫy hay mắc nhất lên đầu. */
export function countTraps(hits: (Trap | null)[]) {
  const map = new Map<Trap, number>();
  for (const hit of hits) if (hit) map.set(hit, (map.get(hit) ?? 0) + 1);
  return [...map].map(([trap, n]) => ({ trap, n })).sort((a, b) => b.n - a.n);
}
