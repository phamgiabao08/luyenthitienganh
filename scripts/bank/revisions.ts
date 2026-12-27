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
  // Rà lại đáp án toàn bộ 23 đề: những lựa chọn sai mà vẫn có thể coi là đúng.
  "p5-040": ["of", "at", "on", "from"],
  "p5-066": ["set", "have set", "had set", "will set"],
  "p5-052": ["would not go", "will not go", "would not have gone", "did not go"],
  "p5-127": ["offers", "is offering", "offer", "offered"],
  "p5-137": ["at", "to", "by", "of"],
  "p5-146": ["will not miss", "did not miss", "would not miss", "would not have missed"],
  "p5-148": ["enter", "insure", "ensure", "ensue"],
  "p5-165": ["froze", "freezing", "frozen", "freeze"],
  "p5-218": ["opens", "open", "opening", "is opened up"],
  "p5-246": ["process", "processes", "has processed", "processing"],
  "p5-265": ["would have contacted", "will contact", "would contact", "had contacted"],
  "p5-266": ["None", "All", "Both", "Neither"],
  "p5-287": ["of", "by", "at", "from"],
  "p5-367": ["leaving", "leave", "has left", "leaves"],
  "p5-419": ["advantage", "experience", "permission", "opportunity"],
  "p5-439": ["between", "by", "from", "at"],
  "p5-539": ["arrival", "journey", "departure", "delivery"],
  "p5-598": ["protective", "probable", "productive", "profitable"],
  "p2-130": ["Just press the green button.", "No, I'll have tea instead, thank you.", "It was used by the whole team."],
  "p2-424": ["He works at the airport.", "It's still in excellent condition.", "I'll call the maintenance team."],
  "p2-521": ["I don't mind at all.", "It's a very cold day.", "At what time?"],
  "p2-533": ["Please fill in this form.", "The color's a bit too bright.", "I'll think about it tonight."],
  "p2-544": ["No, there's one more question.", "The sign is rather hard to read from here.", "I'll contact them later."],
  "p2-548": ["The boss is in a meeting.", "My bicycle is faster.", "It takes quite a lot of time."],
  "p2-573": ["The conference was canceled.", "It went to the wrong address.", "The mail usually comes at ten."],
  "p6-29-3": ["before", "until", "without", "unless"],
  "p6-34-2": ["can", "must have", "had to", "should"],
  "p6-35-4": ["move", "have been moved", "are moving", "had moved"],
  "p6-39-1": ["completed", "to complete", "will be completed", "is completing"],
  "p6-53-1": ["at", "by", "on", "in"],
  "p6-57-4": ["sound", "smell", "taste", "color"],
  "p6-72-4": ["what", "when", "whose", "which"],
  "p1-65": ["A laptop computer is on a desk.", "The curtains are being washed.", "A telephone is ringing in a hallway.", "The drawers have been left open."],
  "p7-161-2": ["None", "One", "Two", "Three"],
};

/** Lời giải thích CŨ của những câu phải sửa cả lời giải thích. */
export const REVISED_WHY: Record<string, string> = {
  "p1-65": "Máy tính xách tay đặt trên bàn, cạnh bàn phím và điện thoại. Các ngăn kéo đều đóng.",
  "p1-131": "Chất lỏng màu nâu được đổ vào chiếc chậu kim loại đặt trên thùng gỗ. Thùng nằm yên, không ai lăn.",
  "p5-148": "\"Ensure\": bảo đảm. \"Insure\" là mua bảo hiểm.",
  "p7-161-2": "Dụng cụ bằng gỗ và bao bì không dùng nhựa: hai nhóm.",
};

/** Câu hỏi CŨ của những câu phải viết lại cả câu hỏi. */
export const REVISED_PROMPTS: Record<string, string> = {
  "p7-161-2": "How many of the product groups in the announcement does Nordbirk match?",
};

/** Bài đọc có một đoạn được viết lại: [đoạn CŨ, đoạn mới]. */
export const REVISED_PASSAGES: Record<string, [string, string]> = {
  "p7-135": [
    "Would you be willing to exchange times with her? You would speak at 9:15 in the main hall, and she would take your workshop time but give her speech after lunch, together with the panel.",
    "Would you be willing to take her place in the morning? You would speak at 9:15 in the main hall instead of giving your workshop, and she would give her speech after lunch, together with the panel.",
  ],
};
