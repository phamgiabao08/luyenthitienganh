/**
 * Các lựa chọn đã phát hành rồi được viết lại. Mỗi dòng ghi lựa chọn CŨ; bản mới lấy từ ngân hàng.
 * Lúc triển khai, câu nào trong database còn đúng bản cũ thì được thay; câu quản trị viên đã sửa thì giữ nguyên.
 * Phải giữ nguyên vị trí đáp án đúng, vì bài làm cũ lưu theo số thứ tự lựa chọn. Tạo lại audio cùng lúc.
 *
 * Tháng 12/2026: Part 2 có quá nhiều câu mà đáp án đúng là câu dài nhất, nên viết lại đáp án sai.
 */
export const REVISED_OPTIONS: Record<string, string[]> = {
  "p2-03": ["To the third floor.", "A different supplier.", "Didn't you see the e-mail this morning?"],
  "p2-04": ["Before five o'clock.", "On Mr. Hall's desk, please.", "He signed the lease."],
  "p2-05": ["Because of the heavy snow.", "At platform six.", "A round-trip ticket."],
  "p2-06": ["It's a savings account.", "No, count them again.", "Yes, we had lunch yesterday."],
  "p2-07": ["Sure, just give me a minute.", "It was a moving speech.", "In the top drawer."],
  "p2-12": ["Alphabetical order.", "The one with the metal legs.", "He's sitting by the window."],
  "p2-13": ["To Singapore.", "It was very improved.", "The finance director did."],
  "p2-15": ["Last Tuesday.", "It's on the shared drive.", "He's a personal trainer."],
  "p2-17": ["Really well, I think.", "By subway.", "It's a great view."],
  "p2-18": ["For twelve months.", "It depends on your age.", "About fifty members."],
  "p2-22": ["Either day works for me.", "Yes, I would.", "The meeting was long."],
  "p2-31": ["Every Friday.", "On your computer.", "Less than an hour."],
  "p2-32": ["The driver was late.", "No, I'm taking the train.", "It was a good conference."],
  "p2-34": ["He's coming at three.", "A pair of pliers.", "Yes, I hear it, too."],
  "p2-38": ["At least twice.", "There's a sign by the gate.", "No, he wanted to read it again."],
  "p2-39": ["In room twelve.", "Let me check the list.", "It lasts two hours."],
  "p2-41": ["The tires were replaced.", "At the end of the year.", "They haven't decided yet."],
  "p2-45": ["Here's your change.", "A dental clinic.", "Sure, what day works for you?"],
  "p2-51": ["On the shelf by the window.", "They're thirty cents each.", "An older version."],
  "p2-52": ["At ten o'clock.", "Ms. Alvarado, I believe.", "Yes, the door is open."],
  "p2-55": ["On the third floor.", "Yes, I take it daily.", "It's only one floor up."],
  "p2-58": ["It was a great result.", "In the main lobby.", "As soon as they're checked."],
  "p2-60": ["At this hour, the subway.", "Twenty platforms.", "It leaves at noon."],
  "p2-61": ["It's a secure Web site.", "Have you looked in your car?", "Badly damaged."],
  "p2-66": ["They want a week to decide.", "He's an accountant.", "Officially, it's blue."],
  "p2-67": ["It's in a good position.", "I'll be here until six.", "From a former colleague."],
  "p2-72": ["Fine, I'll see you there.", "Because it was closed.", "No, I don't eat meat."],
  "p2-74": ["Take your time.", "It seats fifty.", "No, please sit down."],
  "p2-75": ["It's been postponed.", "I bought it yesterday.", "Around the budget table."],
};
