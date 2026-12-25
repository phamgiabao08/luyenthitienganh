import type { questions } from "../../src/db/schema";

export type NewQuestion = typeof questions.$inferInsert & { key: string };

export const sourceNote = "Câu mẫu tự soạn cho bản thử nghiệm, chưa qua giáo viên duyệt";

export const p5 = (
  key: string, prompt: string, options: string[], correctIndex: number, tag: string, difficulty: number, explanation: string,
): NewQuestion => ({
  key, part: "reading_5", status: "published", prompt, options, correctIndex, tags: [tag], difficulty, explanation, sourceNote,
});

/** File audio nằm ở public/audio, tạo bằng scripts/make-audio.py. */
export const p2 = (
  audio: string, prompt: string, options: string[], correctIndex: number, tags: string[], explanation: string,
): NewQuestion => ({
  key: audio, part: "listening_2", status: "published", prompt, options, correctIndex, tags, explanation,
  audioUrl: `/audio/${audio}.mp3`,
  sourceNote: `${sourceNote}. Audio: giọng máy Kokoro (Apache 2.0)`,
});

const email = (key: string, tag: string, prompt: string, sampleAnswer: string, explanation: string): NewQuestion => ({
  key, part: "writing_email", status: "published", prompt, sampleAnswer, explanation, tags: [tag], difficulty: 2, sourceNote,
});

export const firstQuestions: NewQuestion[] = [
  p5("p5-001", "The warehouse team must inspect every pallet ------- before it is loaded onto the truck.",
    ["care", "careful", "carefully", "carefulness"], 2, "word_form", 1,
    "Cần một trạng từ bổ nghĩa cho động từ \"inspect\". \"Carefully\" (một cách cẩn thận) là trạng từ."),
  p5("p5-002", "Ms. Ortega ------- the regional office twice since the renovation was completed.",
    ["has visited", "visits", "will visit", "was visiting"], 0, "tense", 2,
    "\"Since\" + mốc quá khứ đi với thì hiện tại hoàn thành: \"has visited\"."),
  p5("p5-003", "All travel receipts must be submitted ------- Friday so that the accounting team can process them on time.",
    ["until", "by", "during", "among"], 1, "preposition", 2,
    "\"By\" chỉ hạn chót (muộn nhất là thứ Sáu). \"Until\" chỉ hành động kéo dài đến một thời điểm."),
  p5("p5-004", "------- the shipment arrived two days late, the store opened on schedule.",
    ["Despite", "Because", "Unless", "Although"], 3, "conjunction", 2,
    "Hai vế tương phản và sau chỗ trống là một mệnh đề nên dùng \"Although\". \"Despite\" đi với danh từ."),
  p5("p5-005", "The new parking permits ------- to employees at the front desk tomorrow morning.",
    ["will distribute", "distributed", "will be distributed", "are distributing"], 2, "voice", 2,
    "Giấy phép \"được phát\" nên cần bị động; \"tomorrow\" cho biết là tương lai: \"will be distributed\"."),
  p5("p5-006", "The consultant ------- prepared our marketing plan will present it to the board next week.",
    ["who", "which", "whose", "whom"], 0, "relative_clause", 1,
    "Đại từ thay cho người (\"consultant\") và làm chủ ngữ của \"prepared\" nên dùng \"who\"."),
  p5("p5-007", "The hotel offers a shuttle service that is ------- than taking a taxi from the airport.",
    ["economical", "more economical", "most economical", "economically"], 1, "comparison", 1,
    "\"Than\" báo hiệu so sánh hơn; tính từ dài dùng \"more economical\"."),
  p5("p5-008", "Mr. Tanaka suggested ------- the training session until the new equipment is installed.",
    ["postpone", "to postpone", "postponed", "postponing"], 3, "gerund_infinitive", 2,
    "\"Suggest\" đi với danh động từ: \"suggested postponing\"."),
  p5("p5-009", "Each of the department managers ------- responsible for approving overtime requests.",
    ["are", "is", "be", "have been"], 1, "agreement", 2,
    "Chủ ngữ là \"each\" (số ít) nên động từ là \"is\", dù ngay trước đó là danh từ số nhiều."),
  p5("p5-010", "Customers who are not satisfied with a purchase may request a full ------- within thirty days.",
    ["refund", "receipt", "discount", "invoice"], 0, "vocabulary", 1,
    "Khách không hài lòng thì yêu cầu hoàn tiền: \"a full refund\"."),
  p5("p5-011", "Our technicians will contact you as soon as the replacement parts -------.",
    ["will arrive", "arrive", "arriving", "arrived"], 1, "tense", 2,
    "Sau \"as soon as\" nói về tương lai, dùng thì hiện tại đơn: \"arrive\"."),
  p5("p5-012", "The committee was impressed by the ------- of Ms. Lindqvist's proposal.",
    ["original", "originally", "originate", "originality"], 3, "word_form", 2,
    "Giữa \"the\" và \"of\" cần một danh từ: \"originality\" (tính độc đáo)."),
  p5("p5-013", "Passengers are reminded to keep ------- belongings with them at all times.",
    ["their", "them", "they", "theirs"], 0, "pronoun", 1,
    "Trước danh từ \"belongings\" cần tính từ sở hữu: \"their\"."),
  p5("p5-014", "If the client ------- the revised budget, construction will begin in March.",
    ["approved", "approving", "approves", "will approve"], 2, "conditional", 2,
    "Câu điều kiện loại 1: mệnh đề \"if\" dùng hiện tại đơn, mệnh đề chính dùng \"will\"."),
  p5("p5-015", "Employees ------- in the leadership program should register by the end of the month.",
    ["interest", "interested", "interesting", "interests"], 1, "participle", 2,
    "Rút gọn của \"who are interested in\". Người có cảm xúc nên dùng phân từ quá khứ \"interested\"."),
  p5("p5-016", "The museum is open to visitors ------- day except Monday.",
    ["all", "several", "few", "every"], 3, "determiner", 1,
    "\"Day\" là danh từ số ít nên đi với \"every\". Ba từ còn lại đi với danh từ số nhiều."),
  p5("p5-017", "The factory reduced its energy costs ------- installing solar panels on the roof.",
    ["by", "for", "with", "to"], 0, "preposition", 2,
    "\"By\" + danh động từ diễn tả cách thức: giảm chi phí bằng cách lắp pin mặt trời."),
  p5("p5-018", "Neither the manager nor her assistants ------- aware of the schedule change yesterday.",
    ["was", "is", "were", "has been"], 2, "agreement", 3,
    "Với \"neither... nor...\", động từ chia theo chủ ngữ gần nhất (\"assistants\", số nhiều); \"yesterday\" nên dùng \"were\"."),
  p5("p5-019", "Because the conference room was -------, the interview was held in the cafeteria.",
    ["vacant", "occupied", "spacious", "portable"], 1, "vocabulary", 2,
    "Phải phỏng vấn ở chỗ khác vì phòng đang có người dùng: \"occupied\". \"Vacant\" có nghĩa ngược lại."),
  p5("p5-020", "The report must be proofread ------- it is sent to the shareholders.",
    ["before", "prior", "ahead", "early"], 0, "conjunction", 1,
    "Sau chỗ trống là một mệnh đề nên cần liên từ \"before\". \"Prior\" phải đi với \"to\" và danh từ."),
  p5("p5-021", "Mr. Osei has decided ------- the position at the Nairobi branch.",
    ["accepting", "accept", "accepted", "to accept"], 3, "gerund_infinitive", 1,
    "\"Decide\" đi với động từ nguyên mẫu có \"to\": \"decided to accept\"."),
  p5("p5-022", "Of the three designs submitted, Ms. Kaya's is the -------.",
    ["more practical", "practically", "most practical", "practicality"], 2, "comparison", 1,
    "So sánh trong nhóm ba bản thiết kế và có \"the\" nên dùng so sánh nhất: \"most practical\"."),
  p5("p5-023", "The bakery, ------- opened only last year, has already won two regional awards.",
    ["that", "which", "where", "what"], 1, "relative_clause", 2,
    "Mệnh đề quan hệ có dấu phẩy, cần chủ ngữ cho \"opened\": \"which\". \"That\" không dùng sau dấu phẩy."),
  p5("p5-024", "The lobby ------- while the hotel remained open to guests last summer.",
    ["was renovated", "renovated", "has renovated", "is renovating"], 0, "voice", 2,
    "Sảnh \"được sửa sang\" nên cần bị động; \"last summer\" là quá khứ: \"was renovated\"."),
  p2("p2-01", "Who's going to lead the safety workshop on Monday?",
    ["In the main conference room.", "I think Ms. Patel is.", "Yes, it was very useful."], 1, ["wh_who"],
    "Hỏi \"Who\" nên đáp án nêu tên người. (A) trả lời cho \"Where\"; câu hỏi Wh- không trả lời bằng \"Yes\"."),
  p2("p2-02", "Should we print the brochures here or send them to a print shop?",
    ["The shop will be cheaper.", "About two hundred pages.", "She's a graphic designer."], 0, ["choice_question"],
    "Câu hỏi lựa chọn: (A) nghiêng về phương án gửi ra tiệm in kèm lý do."),
  p2("p2-03", "When will the new laptops be delivered?",
    ["To the third floor.", "A different supplier.", "Didn't you see the e-mail this morning?"], 2,
    ["wh_when", "indirect_answer"],
    "Đáp án gián tiếp: ngày giao đã có trong email. (A) trả lời cho \"Where\"."),
  p2("p2-04", "Where should I leave these signed contracts?",
    ["Before five o'clock.", "On Mr. Hall's desk, please.", "He signed the lease."], 1, ["wh_where"],
    "Hỏi \"Where\" nên chọn nơi chốn. (A) trả lời cho \"When\"; (C) lặp lại từ \"signed\" để gây nhiễu."),
  p2("p2-05", "Why was the train to Osaka delayed?",
    ["Because of the heavy snow.", "At platform six.", "A round-trip ticket."], 0, ["wh_why"],
    "Hỏi \"Why\" nên chọn lý do. (B) và (C) chỉ liên quan đến chủ đề tàu xe."),
  p2("p2-06", "You've met the new accountant, haven't you?",
    ["It's a savings account.", "No, count them again.", "Yes, we had lunch yesterday."], 2, ["tag_question"],
    "Câu hỏi đuôi được trả lời như câu hỏi Yes/No. (A) và (B) dùng từ có âm gần giống \"accountant\"."),
  p2("p2-07", "Could you help me move this cabinet?",
    ["Sure, just give me a minute.", "It was a moving speech.", "In the top drawer."], 0, ["request_offer"],
    "Lời nhờ giúp đỡ: (A) đồng ý giúp. (B) dùng \"moving\" với nghĩa khác (cảm động)."),
  p2("p2-08", "How often do you update the client list?",
    ["Nearly three hundred names.", "By sending an e-mail.", "Usually once a month."], 2, ["wh_how"],
    "\"How often\" hỏi tần suất: \"once a month\". (A) trả lời cho \"How many\"."),
  p2("p2-09", "The printer on the second floor is out of ink again.",
    ["Yes, on both sides.", "I'll order some more today.", "She's a skilled painter."], 1, ["statement"],
    "Câu trần thuật nêu một vấn đề, đáp án hợp lý là cách giải quyết. (C) dùng \"painter\" gần âm với \"printer\"."),
  p2("p2-10", "Didn't the caterers bring enough chairs?",
    ["No, we need ten more.", "He chairs the committee.", "The food was delicious."], 0, ["negative_question"],
    "Với câu hỏi phủ định, \"No\" nghĩa là không đủ, và phần sau bổ sung là cần thêm mười chiếc."),
  {
    key: "sp-01", part: "speaking_picture", status: "draft",
    prompt: "Describe the picture in as much detail as you can.",
    tags: ["office"], difficulty: 2, sourceNote,
    explanation: "Trình tự gợi ý: nơi chốn, người chính và hành động, chi tiết xung quanh, nhận xét chung.",
  },
  {
    key: "we-01", part: "writing_email", status: "published",
    prompt: `From: Dana Whitfield, Events Coordinator
To: Workshop participants
Subject: Saturday's customer service workshop

Thank you for signing up for our customer service workshop this Saturday. The session will run from 9 A.M. to 3 P.M., and lunch will be provided. Please let us know if you have any questions before the event.

Directions: Respond to the e-mail as a participant. In your e-mail, ask TWO questions and make ONE request.`,
    sampleAnswer: `Dear Ms. Whitfield,

Thank you for the information about Saturday's workshop. I am looking forward to attending, but I have two questions. First, is there free parking near the venue? Second, will participants receive a certificate at the end of the session?

I would also like to make a request. As I am a vegetarian, could you please arrange a meal without meat for me?

Thank you for your help. I look forward to seeing you on Saturday.

Best regards,
Minh Tran`,
    explanation: "Bài đạt yêu cầu khi có đúng hai câu hỏi và một đề nghị rõ ràng, kèm lời chào và lời kết phù hợp.",
    tags: ["ask_information"], difficulty: 2, sourceNote,
  },
  email("we-02", "complaint",
    `From: Victor Almeida, Customer Relations, Brightline Office Supplies
To: Customers with recent orders
Subject: How was your delivery?

We noticed that your order was delivered last week. We would like to know whether everything arrived as expected. If anything went wrong, please tell us so that we can put it right.

Directions: Respond to the e-mail as a customer. In your e-mail, describe TWO problems with your order and ask for ONE solution.`,
    `Dear Mr. Almeida,

Thank you for checking on my order. Unfortunately, there were two problems with the delivery. First, one of the three desk lamps was broken when I opened the box. Second, I ordered black notebooks, but I received blue ones.

Could you please send me a new lamp and the correct notebooks before the end of this week? We need them for a client meeting on Monday.

I look forward to your reply.

Sincerely,
Hoa Le`,
    "Nêu rõ hai vấn đề khác nhau (hỏng hàng, sai màu) rồi đề nghị một cách giải quyết cụ thể có thời hạn."),
  email("we-03", "scheduling",
    `From: Priya Raman, Human Resources
To: All staff
Subject: Annual health check

The annual health check will take place in our office next month. Each employee needs a 30-minute appointment. Please let me know when you would be available, and tell me if there is anything we should know in advance.

Directions: Respond to the e-mail as an employee. In your e-mail, give TWO times when you are available and ask ONE question.`,
    `Dear Ms. Raman,

Thank you for organizing the health check. I would be available on Tuesday the 8th between 9 and 11 A.M., or on Thursday the 10th any time after 2 P.M. Either time is fine for me, so please choose the one that suits your schedule.

I also have a question. Should I avoid eating breakfast before the appointment?

Thank you for your help.

Best regards,
Quang Vo`,
    "Đưa ra hai thời điểm cụ thể (ngày và giờ), không chỉ nói chung chung, và đặt đúng một câu hỏi liên quan."),
  email("we-04", "suggestion",
    `From: Grace Holloway, Office Manager
To: All departments
Subject: Making our break room better

We have a small budget to improve the employee break room this spring. Before we decide how to spend it, we would like to hear from the people who use the room every day.

Directions: Respond to the e-mail as an employee. In your e-mail, make TWO suggestions and give ONE reason for each.`,
    `Dear Ms. Holloway,

Thank you for asking for our ideas about the break room. I have two suggestions.

First, I think we should buy a second microwave. There is often a long line at noon, so many people do not have enough time to eat. Second, it would be nice to add some comfortable chairs near the window, because the current ones are hard and people prefer to stay at their desks.

I hope these ideas are useful. Please let me know if you need more details.

Best regards,
Linh Pham`,
    "Mỗi đề xuất phải đi kèm lý do riêng. Dùng because, so, since để nối đề xuất với lý do."),
];

