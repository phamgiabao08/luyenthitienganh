type Q = {
  prompt: string; options: [string, string, string, string]; answer: number; tag: string; why: string; difficulty?: 1 | 2 | 3;
  /** Nhãn bẫy viết tắt, xem traps.ts. */
  trap?: string;
};
export type Group = {
  key: string;
  part: "listening_3" | "listening_4" | "reading_6" | "reading_7";
  /** Bài đọc, hoặc lời thoại của bài nghe. Lời thoại: mỗi lượt một dòng, bắt đầu bằng Man, Woman, Man 2 hoặc Woman 2 và dấu hai chấm. */
  passage: string;
  audio?: string;
  /** Bảng biểu in kèm bài nghe; dòng đầu là tiêu đề. */
  graphic?: string;
  questions: Q[];
};

export const firstGroups: Group[] = [
  // ---------- Part 3: hội thoại ----------
  {
    key: "p3-01", part: "listening_3", audio: "p3-01",
    passage: `Woman: Hi, I'm calling about the desk I ordered last week. I was told it would arrive yesterday, but it still hasn't come.
Man: I'm sorry about that. Could you give me your order number, please?
Woman: Sure, it's 4 7 2 9.
Man: Thank you. I see the problem. The color you chose is out of stock, so your order is on hold. We do have the same desk in dark brown.
Woman: Dark brown would be fine, actually. How soon could I have it?
Man: By Thursday. And because of the delay, I'll take off the delivery charge.`,
    questions: [
      { prompt: "Why is the woman calling?", options: ["To change her address", "To ask about a late delivery", "To return a damaged item", "To apply for a job"], answer: 1, tag: "main_idea", why: "Bàn đáng lẽ đến hôm qua nhưng \"it still hasn't come\"." },
      { prompt: "What problem does the man mention?", options: ["A truck has broken down.", "A payment was not received.", "An order number is incorrect.", "A color is not available."], answer: 3, tag: "detail", why: "\"The color you chose is out of stock.\"" },
      { prompt: "What does the man offer to do?", options: ["Remove a fee", "Send a catalog", "Speak to a manager", "Assemble the desk"], answer: 0, tag: "next_action", why: "\"I'll take off the delivery charge\": bỏ phí giao hàng." },
    ],
  },
  {
    key: "p3-02", part: "listening_3", audio: "p3-02",
    passage: `Man: Priya, do you have a minute? I'm putting together the schedule for Friday's client visit.
Woman: Of course. Are they still coming at nine?
Man: Their flight was changed, so it's eleven now. I was going to start with the factory tour, but that would run into lunch.
Woman: Why not have lunch first, then? The cafeteria is quiet before noon.
Man: That works. Could you reserve a table for eight?
Woman: I'll call them right now. And I'll let the plant manager know that the tour has moved to the afternoon.`,
    questions: [
      { prompt: "What are the speakers discussing?", options: ["A vacation request", "A restaurant review", "A schedule for visitors", "A hiring decision"], answer: 2, tag: "main_idea", why: "Người đàn ông đang lên lịch cho \"Friday's client visit\"." },
      { prompt: "Why has the arrival time changed?", options: ["A flight was rescheduled.", "A factory is closed.", "A client is ill.", "A road is being repaired."], answer: 0, tag: "detail", why: "\"Their flight was changed, so it's eleven now.\"" },
      { prompt: "What will the woman most likely do next?", options: ["Give a tour", "Drive to the airport", "Print a menu", "Make a phone call"], answer: 3, tag: "next_action", why: "\"I'll call them right now\": gọi cho nhà ăn để đặt bàn." },
    ],
  },
  {
    key: "p3-03", part: "listening_3", audio: "p3-03",
    passage: `Woman: Good morning. I have an appointment with Dr. Hanley at ten thirty. My name is Laura Mendes.
Man: Good morning, Ms. Mendes. Is this your first visit to our clinic?
Woman: Yes, it is. My coworker recommended it.
Man: Welcome. Please fill out this form while you wait. Dr. Hanley is running about fifteen minutes behind this morning.
Woman: That's all right. Oh, I left my insurance card in the car. Do you need it now?
Man: Any time before you leave is fine.`,
    questions: [
      { prompt: "Where most likely are the speakers?", options: ["At a medical office", "At a car repair shop", "At a bank", "At a hotel"], answer: 0, tag: "place_role", why: "Các từ \"appointment with Dr. Hanley\", \"clinic\", \"insurance card\"." },
      { prompt: "How did the woman learn about the business?", options: ["From an advertisement", "From a colleague", "From a Web site", "From a relative"], answer: 1, tag: "detail", why: "\"My coworker recommended it.\" Coworker đồng nghĩa với colleague." },
      { prompt: "What does the man imply about the insurance card?", options: ["It has expired.", "It must be copied twice.", "It is not needed immediately.", "It was sent by mail."], answer: 2, tag: "inference", why: "\"Any time before you leave is fine\": không cần đưa ngay." },
    ],
  },
  {
    key: "p3-04", part: "listening_3", audio: "p3-04",
    passage: `Man: Have you looked at the feedback from last month's cooking class?
Woman: I have. People loved the instructor, but a lot of them said that the kitchen was too crowded.
Man: I noticed that, too. We had twenty-four people in a room that was built for sixteen.
Woman: We could limit the number of places, but then we'd earn less.
Man: What if we offered the class twice, once on Saturday and once on Sunday?
Woman: I like that. Let me check whether the instructor is free on both days.`,
    questions: [
      { prompt: "What did participants dislike about the class?", options: ["The price was high.", "The room was too full.", "The instructor was late.", "The recipes were difficult."], answer: 1, tag: "detail", why: "\"The kitchen was too crowded\": phòng quá đông." },
      { prompt: "What does the man suggest?", options: ["Holding an additional session", "Hiring another instructor", "Buying new equipment", "Raising the fee"], answer: 0, tag: "detail", why: "Anh ấy đề xuất mở lớp hai lần, vào thứ Bảy và Chủ nhật." },
      { prompt: "What will the woman find out?", options: ["The size of a kitchen", "The cost of ingredients", "The results of a survey", "The availability of a teacher"], answer: 3, tag: "next_action", why: "\"Let me check whether the instructor is free on both days.\"" },
    ],
  },
  // ---------- Part 4: bài nói ----------
  {
    key: "p4-01", part: "listening_4", audio: "p4-01",
    passage: `Woman: Attention, passengers on Coastline Railway service 18 to Brighton Falls. Because of repair work on the track, this train will now leave from platform 6 instead of platform 2. The departure time is still 3:15. Please allow a few extra minutes, as the elevator to platform 6 is out of service. If you need help with your luggage, please speak to a staff member in a green vest. Thank you for your patience.`,
    questions: [
      { prompt: "What is the main purpose of the announcement?", options: ["To announce a cancellation", "To describe a new route", "To report a platform change", "To advertise a discount"], answer: 2, tag: "main_idea", why: "Tàu chuyển từ platform 2 sang platform 6." },
      { prompt: "Why should passengers allow extra time?", options: ["Tickets will be checked.", "An elevator is not working.", "The station is crowded.", "The train is full."], answer: 1, tag: "detail", why: "\"The elevator to platform 6 is out of service.\"" },
      { prompt: "How can passengers recognize staff members?", options: ["By their clothing", "By their name tags", "By their location", "By their radios"], answer: 0, tag: "detail", why: "Nhân viên mặc \"a green vest\": áo ghi lê xanh." },
    ],
  },
  {
    key: "p4-02", part: "listening_4", audio: "p4-02",
    passage: `Man: Hello, this message is for Ms. Kimura. This is Daniel from Fernwood Property Services. I have good news. The apartment on Alder Street that you visited on Monday is still available, and the owner has agreed to paint the kitchen before you move in. However, two other people are viewing it tomorrow afternoon. If you'd like to take it, I'd suggest signing the lease in the morning. Our office opens at eight thirty. You'll need to bring a photo ID and a deposit of one month's rent.`,
    questions: [
      { prompt: "Who most likely is the speaker?", options: ["A painter", "A bank clerk", "A moving company driver", "A real estate agent"], answer: 3, tag: "place_role", why: "Anh ấy làm ở công ty bất động sản và nói về hợp đồng thuê căn hộ." },
      { prompt: "What has the owner agreed to do?", options: ["Lower the rent", "Paint a room", "Replace some furniture", "Extend a lease"], answer: 1, tag: "detail", why: "\"The owner has agreed to paint the kitchen.\"" },
      { prompt: "Why does the speaker say, \"two other people are viewing it tomorrow afternoon\"?", options: ["To encourage a quick decision", "To explain a mistake", "To cancel an appointment", "To request some help"], answer: 0, tag: "speaker_intent", why: "Có người khác quan tâm nên anh ấy khuyên ký vào buổi sáng, tức là quyết định nhanh." },
    ],
  },
  {
    key: "p4-03", part: "listening_4", audio: "p4-03",
    passage: `Woman: Good morning, everyone, and thanks for coming in early. Before the store opens, I want to talk about our new checkout system. Starting next Monday, customers will be able to scan and pay for their own items at six new machines near the entrance. One of you will be there at all times to help, because some shoppers may find the machines confusing at first. We'll hold two short training sessions this week, on Wednesday and Thursday. Please write your name on the sheet in the break room to choose one.`,
    questions: [
      { prompt: "Who are the listeners?", options: ["Store customers", "Software designers", "Store employees", "Security guards"], answer: 2, tag: "place_role", why: "Họ đến trước giờ mở cửa và sẽ hỗ trợ khách ở quầy." },
      { prompt: "What will happen next Monday?", options: ["A sale will begin.", "New machines will be used.", "The store will close early.", "A manager will retire."], answer: 1, tag: "detail", why: "Từ thứ Hai, khách có thể tự quét và trả tiền ở sáu máy mới." },
      { prompt: "What are the listeners asked to do?", options: ["Sign up for training", "Clean the break room", "Move some shelves", "Test a scanner"], answer: 0, tag: "next_action", why: "Ghi tên vào tờ giấy trong phòng nghỉ để chọn một buổi tập huấn." },
    ],
  },
  // ---------- Part 6: hoàn thành đoạn văn ----------
  {
    key: "p6-01", part: "reading_6",
    passage: `To: All staff
From: Renata Silva, Facilities
Date: April 3
Subject: Parking area

The parking area behind the building will be closed from April 10 to April 14 while the surface is ---(1)---. During this time, employees may park at the Hillside Garage on Dover Road. ---(2)---, a shuttle will run between the garage and our main entrance every ten minutes from 7 A.M. to 7 P.M.

To park at the garage, you will need a temporary pass. Passes ---(3)--- at the reception desk beginning on April 8. ---(4)---

Thank you for your cooperation.`,
    questions: [
      { prompt: "Chỗ trống (1)", options: ["repair", "repairing", "being repaired", "to repair"], answer: 2, tag: "voice", why: "Bề mặt bãi xe \"đang được sửa\": is being repaired." },
      { prompt: "Chỗ trống (2)", options: ["In addition", "However", "Otherwise", "For example"], answer: 0, tag: "linking", why: "Câu sau bổ sung thêm một tiện ích nên dùng \"In addition\"." },
      { prompt: "Chỗ trống (3)", options: ["were available", "have been available", "being available", "will be available"], answer: 3, tag: "tense", why: "Thư viết ngày 3 tháng 4, thẻ có từ ngày 8 tháng 4 nên là tương lai." },
      { prompt: "Chỗ trống (4)", options: ["The garage was built ten years ago.", "Please bring your employee ID when you collect one.", "Our new office will open soon.", "The reception desk needs to be painted."], answer: 1, tag: "sentence_choice", why: "\"One\" thay cho thẻ gửi xe vừa nhắc; các câu khác không liên quan." },
    ],
  },
  {
    key: "p6-02", part: "reading_6",
    passage: `Dear Mr. Bennett,

Thank you for your interest in the position of assistant chef at the Harbor Grill. We were very ---(1)--- with your cooking demonstration last week, and we would like to offer you the job.

Your starting date will be June 1. You will work five days a week, ---(2)--- weekends. Your salary and benefits are described in the ---(3)--- document. Please read it carefully, sign the last page, and return it to me by May 15. ---(4)---

We look forward to having you on our team.

Sincerely,
Monique Laurent, Head Chef`,
    questions: [
      { prompt: "Chỗ trống (1)", options: ["impress", "impressive", "impression", "impressed"], answer: 3, tag: "word_form", why: "Người có cảm xúc: \"We were impressed with\"." },
      { prompt: "Chỗ trống (2)", options: ["including", "include", "includes", "inclusion"], answer: 0, tag: "word_form", why: "\"Including\" là giới từ: bao gồm cả cuối tuần." },
      { prompt: "Chỗ trống (3)", options: ["enclose", "enclosing", "enclosed", "enclosure"], answer: 2, tag: "word_form", why: "Tài liệu \"được gửi kèm\": enclosed." },
      { prompt: "Chỗ trống (4)", options: ["The restaurant seats eighty guests.", "If you have any questions, please call me at 555-0142.", "Your application was received late.", "The menu changes every season."], answer: 1, tag: "sentence_choice", why: "Sau yêu cầu ký và gửi lại, câu mời hỏi thêm là hợp lý nhất." },
    ],
  },
  {
    key: "p6-03", part: "reading_6",
    passage: `Riverside Library: Changes to Our Hours

Beginning September 1, Riverside Library will open one hour ---(1)--- on weekdays, at 8 A.M. The change was made ---(2)--- requests from students and people who work in the area. Weekend hours will remain the same.

We are also pleased to announce that the second-floor reading room has reopened. The room, ---(3)--- was closed for three months, now has new lighting and twice as many desks. ---(4)--- Reservations can be made on our Web site up to one week in advance.`,
    questions: [
      { prompt: "Chỗ trống (1)", options: ["early", "earlier", "earliest", "more early"], answer: 1, tag: "word_form", why: "So với giờ cũ nên dùng so sánh hơn: earlier." },
      { prompt: "Chỗ trống (2)", options: ["in response to", "in spite of", "on behalf of", "in case of"], answer: 0, tag: "vocabulary", why: "Thay đổi để đáp lại đề nghị: \"in response to\"." },
      { prompt: "Chỗ trống (3)", options: ["that", "where", "who", "which"], answer: 3, tag: "word_form", why: "Thay cho vật, sau dấu phẩy, làm chủ ngữ của \"was closed\": which." },
      { prompt: "Chỗ trống (4)", options: ["The library was founded in 1962.", "Books must be returned on time.", "It also has four small rooms for group study.", "The café is closed on Sundays."], answer: 2, tag: "sentence_choice", why: "Tiếp tục tả phòng đọc, và câu sau nói về việc đặt chỗ các phòng này." },
    ],
  },
  {
    key: "p6-04", part: "reading_6",
    passage: `Care Instructions for Your Alpine Wool Blanket

Your blanket is made from natural wool and will last for many years if you take care of it ---(1)---. Wash it by hand in cool water with a small ---(2)--- of mild soap. Do not use hot water, ---(3)--- it can make the wool shrink.

After washing, press the blanket gently between two towels to remove extra water. ---(4)--- Never hang a wet blanket, because its weight can stretch the fabric.`,
    questions: [
      { prompt: "Chỗ trống (1)", options: ["proper", "properly", "property", "properness"], answer: 1, tag: "word_form", why: "Bổ nghĩa cho \"take care of it\" nên cần trạng từ." },
      { prompt: "Chỗ trống (2)", options: ["amount", "number", "size", "count"], answer: 0, tag: "vocabulary", why: "\"Soap\" không đếm được nên dùng \"amount of\"." },
      { prompt: "Chỗ trống (3)", options: ["although", "unless", "until", "as"], answer: 3, tag: "linking", why: "\"As\" ở đây nghĩa là vì, nêu lý do." },
      { prompt: "Chỗ trống (4)", options: ["Wool has been used for centuries.", "The blanket comes in three colors.", "Then lay it flat to dry, away from direct sunlight.", "Add more soap if necessary."], answer: 2, tag: "sentence_choice", why: "Đây là bước tiếp theo sau khi ép nước, và khớp với câu sau: không treo khi ướt." },
    ],
  },
  // ---------- Part 7: đọc hiểu ----------
  {
    key: "p7-01", part: "reading_7",
    passage: `GREENLEAF GROCERY
Weekend Special: June 7 and 8

• All fresh bread: 30% off after 4 P.M.
• Buy two bags of coffee, get one free
• Free delivery on orders over $50

Greenleaf members receive an extra 5% off everything. Not a member? Join at any checkout counter. It takes two minutes and costs nothing.

Offers cannot be used for online orders.`,
    questions: [
      { prompt: "What is indicated about the bread discount?", options: ["It is for members only.", "It applies only at certain hours.", "It requires a coupon.", "It lasts for a week."], answer: 1, tag: "detail", why: "\"30% off after 4 P.M.\": chỉ áp dụng sau 4 giờ chiều.", difficulty: 1 },
      { prompt: "What is true about membership?", options: ["It is free.", "It must be renewed each year.", "It is available online.", "It includes free coffee."], answer: 0, tag: "not_true", why: "\"Costs nothing\" nghĩa là miễn phí.", difficulty: 1 },
    ],
  },
  {
    key: "p7-02", part: "reading_7",
    passage: `Lena Hoffman (10:02 A.M.)
Hi, Marcus. I'm at the print shop. They say our file has no page numbers. Did we leave them out on purpose?

Marcus Reid (10:04 A.M.)
Not at all. I must have sent the wrong version. Can they wait ten minutes?

Lena Hoffman (10:05 A.M.)
They can, but the brochures have to be printed by noon. The trade show opens tomorrow.

Marcus Reid (10:06 A.M.)
I'm on it. I'll e-mail the correct file straight to the shop and copy you.

Lena Hoffman (10:07 A.M.)
Perfect. I'll stay here and look it over before they start.`,
    questions: [
      { prompt: "What problem do the writers discuss?", options: ["A shop is closed.", "A trade show was canceled.", "A brochure is too long.", "An incorrect file was sent."], answer: 3, tag: "main_idea", why: "Marcus: \"I must have sent the wrong version.\"" },
      { prompt: "At 10:06 A.M., what does Mr. Reid most likely mean when he writes, \"I'm on it\"?", options: ["He is standing on a platform.", "He will deal with the matter now.", "He is listed in the brochure.", "He has arrived at the shop."], answer: 1, tag: "speaker_intent", why: "\"I'm on it\" nghĩa là tôi làm ngay đây; câu sau nói anh sẽ gửi file đúng." },
      { prompt: "What will Ms. Hoffman probably do next?", options: ["Return to the office", "Travel to the trade show", "Check a document", "Pay an invoice"], answer: 2, tag: "inference", why: "Cô ấy ở lại và \"look it over\": xem lại file." },
    ],
  },
  {
    key: "p7-03", part: "reading_7",
    passage: `To: tenants@maplecourt.example
From: office@maplecourt.example
Date: October 12
Subject: Water service

Dear Residents,

On Tuesday, October 17, workers will replace the main water pipe that serves Maple Court. --[1]-- Water will be turned off in all apartments from 9 A.M. until about 3 P.M.

We recommend that you fill a few containers with water the evening before. --[2]-- When service returns, the water may look slightly brown. This is harmless. --[3]-- Simply let the cold water run for a few minutes until it is clear.

The laundry room will be closed all day. --[4]-- It will reopen on Wednesday morning at the usual time.

We apologize for the inconvenience.

Maple Court Management`,
    questions: [
      { prompt: "What is the purpose of the e-mail?", options: ["To request payment for a repair", "To announce an interruption in service", "To introduce a new manager", "To advertise an apartment"], answer: 1, tag: "main_idea", why: "Thông báo cắt nước để thay ống." },
      { prompt: "What are residents advised to do before October 17?", options: ["Store some water", "Clean their pipes", "Do their laundry early", "Contact the office"], answer: 0, tag: "detail", why: "\"Fill a few containers with water the evening before.\"" },
      { prompt: "What is suggested about the laundry room?", options: ["It is being painted.", "It is on the second floor.", "It will be closed for a week.", "It will be open on October 18."], answer: 3, tag: "inference", why: "Mở lại sáng thứ Tư. Ngày 17 là thứ Ba nên thứ Tư là 18.", difficulty: 3 },
      { prompt: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"You will need it for drinking and cooking.\"", options: ["[1]", "[2]", "[3]", "[4]"], answer: 1, tag: "sentence_insertion", why: "\"It\" thay cho nước trữ sẵn, vừa nhắc ở câu trước vị trí [2].", difficulty: 3 },
    ],
  },
  {
    key: "p7-04", part: "reading_7",
    passage: `Local Bakery Rises Again

When a fire damaged Rosa's Bakery last winter, many people in Eastfield feared that the family business would not survive. Eleven months later, the shop on Mill Street is open once more, and it is busier than ever.

"Our neighbors saved us," said owner Rosa Delgado. A group of regular customers raised more than $20,000, and a nearby restaurant let her use its kitchen free of charge so that she could continue to fill large orders.

The new shop has room for thirty people to sit, up from only eight. Ms. Delgado has also hired four more bakers. She plans to thank the town with a free breakfast on Saturday, November 4.`,
    questions: [
      { prompt: "What is the article mainly about?", options: ["The opening of a new restaurant", "The history of a town", "The recovery of a small business", "The dangers of kitchen fires"], answer: 2, tag: "main_idea", why: "Tiệm bánh mở lại sau vụ cháy nhờ cộng đồng." },
      { prompt: "How did a restaurant help Ms. Delgado?", options: ["By lending her money", "By sharing its cooking space", "By hiring her staff", "By selling her bread"], answer: 1, tag: "detail", why: "\"Let her use its kitchen free of charge.\"" },
      { prompt: "What is NOT mentioned as a change at the bakery?", options: ["More seats", "Additional employees", "A larger number of customers", "Lower prices"], answer: 3, tag: "not_true", why: "Bài nêu thêm chỗ ngồi, thêm thợ, đông khách hơn; không nói giảm giá." },
      { prompt: "The word \"fill\" in paragraph 2 is closest in meaning to", options: ["complete", "load", "occupy", "repair"], answer: 0, tag: "vocabulary", why: "\"Fill orders\" nghĩa là hoàn thành đơn hàng.", difficulty: 3 },
    ],
  },
  {
    key: "p7-05", part: "reading_7",
    passage: `[Text 1: Advertisement]
TRAILHEAD TOURS: Lake Walks This Spring

Morning Walk: 2 hours, easy, $15
Forest Walk: 4 hours, moderate, $30, lunch included
Ridge Walk: 6 hours, difficult, $45, lunch included

Groups of eight or more save 10%. Tours leave from the visitor center. Bring water and comfortable shoes. To reserve, write to book@trailhead.example at least three days before your walk.

[Text 2: E-mail]
To: book@trailhead.example
From: Samir Haddad
Date: April 20
Subject: Group reservation

Hello,

I would like to reserve a walk for ten people from my office on Friday, April 26. Several of us have never been on a long walk, so we would prefer something that is not too hard, but we do want to have lunch together on the trail. Two people do not eat meat. Will that be a problem?

Also, could you tell us whether there is parking at the visitor center?

Thank you,
Samir Haddad`,
    questions: [
      { prompt: "What are participants asked to bring?", options: ["Lunch", "A map", "Water", "A ticket"], answer: 2, tag: "detail", why: "\"Bring water and comfortable shoes.\"", difficulty: 1 },
      { prompt: "Which walk would best suit Mr. Haddad's group?", options: ["The Forest Walk", "The Morning Walk", "The Ridge Walk", "None of the walks"], answer: 0, tag: "inference", why: "Cần có bữa trưa và không quá khó: chỉ Forest Walk (moderate, lunch included) đáp ứng.", difficulty: 3 },
      { prompt: "What is indicated about Mr. Haddad's group?", options: ["It has visited before.", "It will arrive by bus.", "It booked too late.", "It will receive a discount."], answer: 3, tag: "inference", why: "Nhóm 10 người, mà từ 8 người trở lên được giảm 10%.", difficulty: 3 },
      { prompt: "What does Mr. Haddad mention about some of his coworkers?", options: ["They live near the lake.", "They have special meal needs.", "They are experienced walkers.", "They cannot come on Friday."], answer: 1, tag: "detail", why: "\"Two people do not eat meat.\"" },
      { prompt: "What does Mr. Haddad ask about?", options: ["Parking", "The weather", "Payment methods", "The return time"], answer: 0, tag: "detail", why: "\"Whether there is parking at the visitor center.\"", difficulty: 1 },
    ],
  },
];
