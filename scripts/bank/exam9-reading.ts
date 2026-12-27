import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ chín: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam9Part5 = [
  p5(241, "The manager was pleased with the ------- of the new sales team.", "perform|performed|performer|performance", 3, "word_form", 1, "Giữa \"the\" và \"of\" cần danh từ chỉ kết quả làm việc."),
  p5(242, "All visitors must be ------- registered at the reception desk.", "official|officially|office|officiate", 1, "word_form", 1, "Bổ nghĩa cho \"registered\" nên cần trạng từ."),
  p5(243, "The company offers ------- prices on office supplies.", "competitive|competition|competitively|compete", 0, "word_form", 1, "Đứng trước danh từ \"prices\" nên cần tính từ."),
  p5(244, "Ms. Renner's ------- to the project team was announced on Monday.", "appoint|appointed|appointment|appointing", 2, "word_form", 1, "Sau sở hữu cách cần danh từ: việc bổ nhiệm."),
  p5(245, "Please check the figures ------- before you submit the report.", "thorough|more thorough|thoroughness|thoroughly", 3, "word_form", 2, "Bổ nghĩa cho động từ \"check\" nên cần trạng từ."),
  p5(246, "The finance department ------- all expense claims on the last Friday of each month.", "process|processes|to process|processing", 1, "tense", 1, "Việc lặp lại hằng tháng: hiện tại đơn, chủ ngữ số ít."),
  p5(247, "By the time the auditors arrive, we ------- all of the documents.", "will have prepared|prepared|prepare|have prepared", 0, "tense", 3, "\"By the time\" + hiện tại đơn chỉ tương lai: vế chính dùng tương lai hoàn thành."),
  p5(248, "Mr. Sato ------- the Osaka branch for three years before he moved to Berlin.", "manages|has managed|had managed|is managing", 2, "tense", 2, "Việc xong trước một mốc quá khứ: quá khứ hoàn thành."),
  p5(249, "The contract must ------- by both parties before work can begin.", "sign|be signed|have signed|be signing", 1, "voice", 1, "Hợp đồng được ký, có \"by\"."),
  p5(250, "Customers ------- by e-mail as soon as their orders are ready.", "notify|are notifying|will notify|are notified", 3, "voice", 1, "Khách được báo: bị động hiện tại đơn."),
  p5(251, "The list of approved suppliers ------- updated every six months.", "are|is|have been|were", 1, "agreement", 2, "Chủ ngữ là \"the list\", số ít."),
  p5(252, "Several members of the committee ------- against the proposal.", "is|was|were|has been", 2, "agreement", 1, "\"Several members\" là số nhiều."),
  p5(253, "The director agreed ------- the deadline by one week.", "to extend|extending|extend|extended", 0, "gerund_infinitive", 1, "\"Agree\" đi với \"to\" + động từ."),
  p5(254, "Ms. Okoye is considering ------- for the position in Toronto.", "apply|to apply|applied|applying", 3, "gerund_infinitive", 1, "\"Consider\" đi với danh động từ."),
  p5(255, "The revised schedule, ------- on the notice board, takes effect on June 1.", "posting|posted|posts|to post", 1, "participle", 2, "Rút gọn của \"which is posted\"."),
  p5(256, "Employees found the new expense system rather -------.", "confused|confuse|confusing|confusion", 2, "participle", 1, "Hệ thống gây rối nên dùng đuôi -ing."),
  p5(257, "The warehouse is ------- walking distance of the railway station.", "within|inside|among|beneath", 0, "preposition", 1, "Cụm cố định \"within walking distance of\"."),
  p5(258, "The order was shipped ------- schedule despite the bad weather.", "at|in|by|on", 3, "preposition", 2, "\"On schedule\": đúng lịch."),
  p5(259, "Mr. Dietrich will act as department head ------- Ms. Lopes is on leave.", "during|while|due to|along", 1, "conjunction", 1, "Theo sau là mệnh đề nên dùng \"while\"."),
  p5(260, "The software is easy to use; -------, it is available in twelve languages.", "otherwise|however|moreover|nevertheless", 2, "conjunction", 2, "Thêm một ưu điểm nữa: \"moreover\"."),
  p5(261, "Refunds cannot be given ------- the original receipt is presented.", "unless|so that|because|as well as", 0, "conjunction", 2, "Trừ khi có hóa đơn gốc."),
  p5(262, "The consultant ------- we hired last year has written a book on leadership.", "whose|which|what|whom", 3, "relative_clause", 2, "Thay cho người, làm tân ngữ của \"hired\"."),
  p5(263, "The interns completed the survey entirely by -------.", "they|themselves|them|their", 1, "pronoun", 1, "\"By themselves\": tự mình làm."),
  p5(264, "Of all the candidates, Mr. Pereira has the ------- experience in logistics.", "much|more|most|very", 2, "comparison", 1, "\"Of all the candidates\" và có \"the\": so sánh nhất."),
  p5(265, "If the supplier had warned us, we ------- another company.", "would have contacted|will contact|contacted|had contacted", 0, "conditional", 2, "Vế \"if\" dùng quá khứ hoàn thành, vế chính dùng \"would have\" + quá khứ phân từ."),
  p5(266, "------- of the two proposals was accepted by the board.", "Every|All|Both|Neither", 3, "determiner", 2, "Hai đề xuất, động từ số ít \"was\": \"neither\"."),
  p5(267, "The new policy will take ------- at the beginning of the fiscal year.", "affect|effect|effort|affair", 1, "vocabulary", 2, "Cụm cố định \"take effect\": có hiệu lực."),
  p5(268, "The hotel can ------- up to three hundred guests.", "accompany|accomplish|accommodate|accumulate", 2, "vocabulary", 2, "\"Accommodate\": có đủ chỗ cho."),
  p5(269, "Please ------- to page four for a list of our branch offices.", "refer|prefer|infer|defer", 0, "vocabulary", 1, "\"Refer to\": xem, tham khảo."),
  p5(270, "The two companies signed an agreement to ------- on medical research.", "correspond|collect|collide|collaborate", 3, "vocabulary", 1, "\"Collaborate on\": hợp tác về."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam9Reading = [
  // ---------- Part 6 ----------
  text("p6-33", `
To: Department heads
From: Corinne Hadley, Human Resources
Date: October 6
Subject: Performance reviews

This year's performance reviews will take place between November 3 and November 21. As in previous years, each employee should ---(1)--- a self-evaluation form before the meeting.

The form has been shortened. ---(2)--- We hope that this will leave more time for conversation.

Please arrange a quiet room and allow at least forty-five minutes ---(3)--- employee. Your written summaries must reach me ---(4)--- later than November 28.

If you are new to this process, a short training session will be held on October 20 at 10 A.M.`, [
    ["Chỗ trống (1)", "completed | completes | complete | completion", 2, "word_form", "", "Sau \"should\" dùng động từ nguyên mẫu."],
    ["Chỗ trống (2)", "It now has six questions instead of fifteen. | Most employees take their vacation in August. | The training room is on the ground floor. | Forms were first used by the company in 1998.", 0, "sentence_choice", "", "Giải thích mẫu đơn được rút ngắn ra sao."],
    ["Chỗ trống (3)", "each of | all | every one | per", 3, "vocabulary", "", "\"Forty-five minutes per employee\": cho mỗi người."],
    ["Chỗ trống (4)", "not | no | none | never", 1, "vocabulary", "", "Cụm cố định \"no later than\"."],
  ]),
  text("p6-34", `
Dear Mr. Whitlock,

Thank you for your order of November 12. We regret to inform you that the desk lamps (item 774) are ---(1)--- out of stock. Our supplier expects to deliver more in the second week of December.

The rest of your order was shipped this morning and ---(2)--- arrive within three working days. ---(3)---

If you would rather not wait for the lamps, we can offer you a similar model at the same price. A picture is ---(4)--- for your information. Please let us know which option you prefer.

Yours sincerely,
Delia Marsh
Customer Service, Brightway Office`, [
    ["Chỗ trống (1)", "temporary | temporarily | temporariness | temporal", 1, "word_form", "", "Bổ nghĩa cho \"out of stock\" nên cần trạng từ."],
    ["Chỗ trống (2)", "ought | must have | had to | should", 3, "tense", "", "Dự kiến hàng sẽ tới trong ba ngày: \"should\"."],
    ["Chỗ trống (3)", "You have been charged only for the items that were sent. | Our company was founded by two brothers. | Desk lamps use very little electricity compared with ceiling lights. | Working days are Monday to Friday.", 0, "sentence_choice", "", "Hàng mới gửi một phần nên khách chỉ trả tiền phần đã gửi."],
    ["Chỗ trống (4)", "enclosing | enclose | enclosed | to enclose", 2, "voice", "", "Hình được gửi kèm: \"is enclosed\"."],
  ]),
  text("p6-35", `
RIVERTON (April 8) — The Riverton Convention Center will close on May 1 for a renovation that is expected to ---(1)--- eight months.

The main hall will receive new lighting and a larger stage. Fourteen meeting rooms will be added on the upper floor, ---(2)--- the total to thirty. According to center director Paul Amadi, the changes were badly needed. "Last year, we had to turn away more than sixty events," he said. ---(3)---

Events that were booked for the summer ---(4)--- to the university's lecture halls. The center plans to open again in January with a trade fair for the travel industry.`, [
    ["Chỗ trống (1)", "last | continue on | spend | remain", 0, "vocabulary", "", "\"Last eight months\": kéo dài tám tháng."],
    ["Chỗ trống (2)", "brought | brings | bringing | has brought", 2, "word_form", "", "Mệnh đề rút gọn chỉ kết quả: \"bringing the total to thirty\"."],
    ["Chỗ trống (3)", "\"The stage is made of wood.\" | \"The travel industry is growing slowly.\" | \"The university is not far from here.\" | \"We simply did not have enough space.\"", 3, "sentence_choice", "", "Giải thích vì sao phải từ chối hơn sáu mươi sự kiện."],
    ["Chỗ trống (4)", "to move | have been moved | moving | had moved", 1, "voice", "", "Các sự kiện đã được chuyển đi: bị động hiện tại hoàn thành."],
  ]),
  text("p6-36", `
NOTICE TO CUSTOMERS

Thank you for shopping at Farnham Hardware. Items may be returned within thirty days ---(1)--- purchase. Please bring the receipt and the original packaging.

Paint that has been mixed to your order and wood that has been cut cannot be returned. ---(2)--- Our staff will be happy to help you measure.

Power tools are covered by a two-year guarantee. If a tool stops working during this period, we will repair it or replace it free of ---(3)---.

---(4)--- your satisfaction is important to us, we also welcome comments. Forms are available at the front desk.`, [
    ["Chỗ trống (1)", "for | since | of | until", 2, "vocabulary", "", "\"Within thirty days of purchase\": trong ba mươi ngày kể từ khi mua."],
    ["Chỗ trống (2)", "We therefore advise you to check sizes and colors carefully. | Wood comes from many different countries, including Finland and Canada. | The store will be closed on Sunday. | Paint should be kept away from children.", 0, "sentence_choice", "", "Không trả lại được nên khuyên kiểm tra kỹ, câu sau nói nhân viên giúp đo."],
    ["Chỗ trống (3)", "charging | charge | charged | charges", 1, "word_form", "", "Cụm cố định \"free of charge\"."],
    ["Chỗ trống (4)", "Although | Unless | Whether | Because", 3, "linking", "", "Nêu lý do: vì sự hài lòng của khách quan trọng."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-121", `
MEETING ROOM 4

This room is reserved today:
9:00–10:30 Sales team
11:00–12:00 Interviews (please keep the hallway quiet)
2:00–4:30 Visitors from Kobe

To reserve the room, use the calendar on the company network. Reservations that are not used within fifteen minutes will be canceled automatically.
For problems with the screen, call extension 212.`, [
    ["When is the room free?", "At 9:30 A.M. | At 11:15 A.M. | At 1:00 P.M. | At 3:00 P.M.", 2, "inference", "", "Từ 12:00 đến 2:00 không có ai đặt."],
    ["What happens if a group arrives twenty minutes late?", "It loses its reservation. | It must pay a fee. | It has to call extension 212. | It can use another room.", 0, "detail", "", "Quá mười lăm phút không dùng thì lịch đặt tự hủy."],
  ]),
  text("p7-122", `
Ingrid Moe, 10:14 A.M.
Hi, Dev. I'm at the client's office, and they're asking about delivery times. Do we still say ten days?

Dev Malhotra, 10:16 A.M.
It was ten. Since the new warehouse opened, it's been six.

Ingrid Moe, 10:17 A.M.
Six! Can I put that in the contract?

Dev Malhotra, 10:19 A.M.
I'd leave a little room. The holidays are coming.

Ingrid Moe, 10:20 A.M.
Good point. Eight, then.

Dev Malhotra, 10:21 A.M.
Perfect. Good luck!`, [
    ["What is Ms. Moe most likely doing?", "Opening a warehouse | Discussing an agreement | Planning a vacation abroad | Checking a delivery", 1, "inference", "", "Cô đang ở chỗ khách và hỏi điều sẽ ghi vào hợp đồng."],
    ["At 10:19 A.M., what does Mr. Malhotra suggest when he writes, \"I'd leave a little room\"?", "Finding a larger office for the client | Ending the meeting soon | Asking for a higher price | Promising a longer delivery time", 3, "speaker_intent", "", "Nên hứa lâu hơn sáu ngày một chút để phòng dịp lễ."],
  ]),
  text("p7-123", `
CLEARWATER OFFICE SUPPLIES
Spring offers for business customers (March 1 to March 31)

• Printer paper: buy five boxes, get one free
• Desk chairs: $20 off each when you order four or more
• Ink: 15% off all colors
• Free delivery on orders over $100

Orders can be placed online or by telephone. Offers cannot be combined. Business customers need an account number, which can be requested free of charge at www.clearwater.example.`, [
    ["What is required to receive the offers?", "An account number | A printed coupon | An order of at least $100 | A visit to the store", 0, "detail", "", "\"Business customers need an account number.\""],
    ["What is stated about the offers?", "They are available all year. | They include free delivery on every order. | They are for new customers only. | They cannot be used together.", 3, "not_true", "", "\"Offers cannot be combined.\""],
  ]),
  text("p7-124", `
To: Patrick Dunne
From: Mirela Popescu, Lakeside Conference Hotel
Date: August 14
Subject: Your event on September 9

Dear Mr. Dunne,

Thank you for choosing our hotel for your sales conference. I am writing to confirm a few details.

You have reserved the Birch Hall for 80 people from 8:30 A.M. to 5 P.M. Coffee will be served outside the hall at 10:15 and at 3. Lunch will be in the lakeside restaurant at 12:30.

You asked whether participants could check in to their rooms before the conference begins. Unfortunately, rooms are normally not ready until 2 P.M., but luggage can be left safely at the front desk.

Finally, please send me the number of vegetarian meals by September 2. The kitchen orders its vegetables a week in advance.

Kind regards,
Mirela Popescu`, [
    ["What is the purpose of the e-mail?", "To cancel a reservation | To request a payment | To confirm arrangements | To recommend a restaurant", 2, "main_idea", "", "\"I am writing to confirm a few details.\""],
    ["What can participants do in the morning?", "Go to their rooms | Leave their bags at the hotel | Have breakfast at the lakeside restaurant | Take a tour of the kitchen", 1, "detail", "", "Phòng sau 2 giờ mới có, nhưng gửi hành lý được."],
    ["What must Mr. Dunne do by September 2?", "Provide some information about meals | Pay for the hall | Send a list of speakers | Choose a different room for the conference", 0, "detail", "", "Gửi số suất ăn chay."],
  ]),
  text("p7-125", `
TRAVEL POLICY: A SHORT GUIDE

Before you travel
Ask your manager to approve the trip. Then book your flight and hotel through our travel desk (travel@orwell.example). Tickets that you buy yourself will not be paid back.

While you are away
Keep all receipts. You may spend up to $60 a day on meals. Alcohol is not covered. Use public transportation when it is available; taxis are allowed before 7 A.M. and after 9 P.M.

When you return
Send your expense report within two weeks. Photographs of receipts are accepted as long as the date and the amount can be read clearly. Money will be paid into your bank account with your next salary.`, [
    ["How should employees book their hotels?", "Through a manager | On any travel Web site | By calling the hotel | Through the travel desk", 3, "detail", "", "\"Book your flight and hotel through our travel desk.\""],
    ["When may an employee take a taxi?", "At 6:30 A.M. | At noon | At 5 P.M. | At 8 P.M.", 0, "detail", "", "Được đi taxi trước 7 giờ sáng và sau 9 giờ tối."],
    ["What is stated about receipts?", "They are not needed for meals. | They must be sent by mail. | Clear pictures of them can be used. | They should be given to the bank with a form.", 2, "detail", "", "\"Photographs of receipts are accepted.\""],
  ]),
  text("p7-126", `
PEOPLE ON THE MOVE

Hartwell Logistics has named Simone Achterberg as its new head of operations. She will begin on October 1 and will be based in the company's Rotterdam office.

Ms. Achterberg started her career as a truck driver for a small family business. She studied in the evenings, earned a degree in engineering and later managed a distribution center with 400 employees. For the past seven years, she has been with Nordfreight, where she reduced the number of late deliveries by half.

"She has seen this industry from every side," said Hartwell's chief executive, Leonard Boyd. "She also knows what a driver thinks when head office sends a new form."

Ms. Achterberg replaces Victor Hahn, who is retiring after twenty-eight years with the company. He will stay until the end of the year to help with the change.`, [
    ["What is the article about?", "The opening of an office in Rotterdam | A new senior employee | A company's history | A change in delivery prices", 1, "main_idea", "", "Bổ nhiệm giám đốc vận hành mới."],
    ["What was Ms. Achterberg's first job?", "She drove a truck. | She managed a center. | She taught engineering. | She worked for Mr. Boyd.", 0, "detail", "", "\"Started her career as a truck driver.\""],
    ["What will Mr. Hahn do until December?", "Work at Nordfreight | Look for a new job | Move to the office in Rotterdam for a year | Assist the person who takes his position", 3, "detail", "", "\"He will stay until the end of the year to help with the change.\""],
  ]),
  text("p7-127", `
To: All staff, Building C
From: Facilities Management
Date: June 3
Subject: New access cards

From Monday, June 16, the old plastic keys will no longer open the doors in Building C. --[1]-- Every employee will receive a new access card with a photograph.

Pictures will be taken in Room C12 on June 5 and June 6 between 9 A.M. and 4 P.M. It takes about two minutes, and no appointment is needed. --[2]--

Cards can be collected from the security desk from June 12. Please bring your old key with you, as we must account for every one of them. --[3]--

The new cards also work in the cafeteria. You can add money to your card at the machine by the entrance. --[4]--`, [
    ["Why should employees go to Room C12?", "To collect a card | To return an old plastic key | To have a photograph taken | To report a problem", 2, "detail", "", "\"Pictures will be taken in Room C12.\""],
    ["What is one advantage of the new cards?", "They can be used to pay for food. | They never have to be replaced. | They open every building. | They are made of recycled plastic.", 0, "detail", "", "\"The new cards also work in the cafeteria.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"If you are away on both of these days, please call us to arrange another time.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "\"Both of these days\" là ngày 5 và 6 tháng 6, ngày chụp ảnh.", 2],
  ]),
  text("p7-128", `
THE RETURN OF THE LUNCH BREAK

According to a survey published this week, the average office worker now takes thirty-four minutes for lunch, up from twenty-two minutes five years ago. The survey asked 3,200 people in eleven countries.

The researchers were surprised by the reason. It was not that people were hungrier or less busy. Many of the companies in the survey had introduced a rule that no meetings may be held between noon and 1 P.M. Once the rule was in place, people began to leave their desks.

Companies seem to benefit as well. In firms with the rule, employees reported fewer mistakes in the afternoon, and they were less likely to look for another job. "It costs nothing," said Dr. Hanne Vester, who led the study. "But somebody at the top has to go to lunch first."`, [
    ["What did the survey show?", "People are eating less at work. | Lunch breaks have become longer. | Office workers have more meetings. | Fewer people work in offices.", 1, "main_idea", "", "Từ 22 phút tăng lên 34 phút."],
    ["According to the researchers, what caused the change?", "A company rule about meetings | Better food in cafeterias | Shorter working days | A new law in eleven countries", 0, "detail", "", "Quy định không họp từ 12 giờ đến 1 giờ."],
    ["What does Dr. Vester suggest?", "The rule is too expensive. | Employees should eat together. | More research on the subject is needed. | Managers should set an example.", 3, "inference", "", "\"Somebody at the top has to go to lunch first.\"", 2],
  ]),
  text("p7-129", `
Tamara Voss (1:05 P.M.) Hi, both. The Ellison contract has to be with the client by five. Where are we?

Neil Garrity (1:07 P.M.) The legal team sent it back an hour ago. They want us to change the paragraph about payment.

Tamara Voss (1:08 P.M.) Is it a big change?

Neil Garrity (1:09 P.M.) One sentence. Thirty days instead of sixty.

Jia Lin (1:11 P.M.) That's what the client asked for in the first place.

Tamara Voss (1:12 P.M.) Then nobody will be unhappy. Neil, can you make the change now?

Neil Garrity (1:13 P.M.) Already done. But it needs Mr. Ellery's signature, and he's in a meeting until three.

Jia Lin (1:15 P.M.) I'm sitting next to his assistant. I'll ask her to put it in front of him the moment he comes out.

Tamara Voss (1:16 P.M.) You're wonderful. I'll book a courier for half past three.

Neil Garrity (1:17 P.M.) Make it four. Mr. Ellery reads everything twice.`, [
    ["What are the people trying to do?", "Finish a document on time | Hire a legal adviser | Arrange a client's visit | Plan a long meeting", 0, "main_idea", "", "Hợp đồng phải tới tay khách trước năm giờ."],
    ["What was changed in the contract?", "The name of the client | The planned length of the project | The time allowed for payment | The total price", 2, "detail", "", "Ba mươi ngày thay vì sáu mươi."],
    ["What will Ms. Lin do?", "Call a courier | Speak with an assistant | Sign the contract for Mr. Ellery | Join a meeting", 1, "detail", "", "\"I'll ask her to put it in front of him.\""],
    ["At 1:17 P.M., why does Mr. Garrity most likely write, \"Mr. Ellery reads everything twice\"?", "To praise a colleague | To explain a mistake | To suggest a different kind of client | To recommend allowing more time", 3, "speaker_intent", "", "Nên đặt người giao lúc bốn giờ vì ông Ellery đọc lâu."],
  ]),
  text("p7-130", `
FROM GARAGE TO GLOBAL: TWENTY YEARS OF PELLWORM INSTRUMENTS

When Annika Reuter and Tom Falk built their first thermometer in 2005, they had one customer, a cheese maker who was tired of guessing. Today, Pellworm Instruments sells measuring devices in fifty-one countries and employs 640 people. --[1]--

The company's growth has not been without difficulties. In 2011, a faulty part made it necessary to recall nine thousand devices. "We called every customer ourselves," remembers Ms. Reuter. "It took three weeks. We lost money, but we did not lose a single customer." --[2]--

That experience changed the way the company works. Every device is now tested three times by three different people, and each of them signs a card that goes into the box. --[3]-- A hospital in Chile once wrote to thank all three by name.

Last year, a competitor offered to buy the company for a sum that neither founder will reveal. --[4]-- They turned it down. "We thought about it for one evening," says Mr. Falk. "Then the cheese maker called to order a new thermometer."`, [
    ["What does Pellworm Instruments make?", "Cheese | Hospital furniture | Measuring equipment | Car parts", 2, "detail", "", "\"Sells measuring devices in fifty-one countries.\""],
    ["What does Ms. Reuter say about the events of 2011?", "The company kept its customers. | The company had to close for three weeks. | A supplier was to blame. | Nine thousand customers complained.", 0, "detail", "", "\"We did not lose a single customer.\""],
    ["What is suggested about the founders?", "They will soon retire. | They have already sold part of the company. | They disagree about the future. | They do not want to sell their business.", 3, "inference", "", "Họ từ chối lời đề nghị mua công ty."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Customers like to know who has checked their instrument.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Nối tiếp câu về tấm thẻ có chữ ký của ba người kiểm tra.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-131", `
[Text 1: Job posting]
ASSISTANT STORE MANAGER
Merriweather Home, Kingsport

Merriweather Home is looking for an assistant manager for its newest store.

Duties:
• Prepare the weekly work schedule for a team of 25
• Train new employees
• Handle customer complaints
• Take charge of the store when the manager is away

Requirements:
• Three years of retail experience, at least one of them in a supervisory role
• Good computer skills
• Willingness to work two Saturdays a month

We offer a salary of $46,000, 22 days of vacation and a staff discount of 30 percent. Apply by April 15 to jobs@merriweather.example. The store opens on June 2.

[Text 2: Cover letter]
April 9

Dear Hiring Manager,

I would like to apply for the position of assistant store manager in Kingsport.

I have worked at Dalton's Department Store for five years. For the last two, I have been the supervisor of the kitchen department, where I lead a team of nine. I prepare their schedules, and last year I trained six new colleagues. When Dalton's introduced a new cash register system, I wrote the user guide that is now used in all of its stores.

I am available to work on any day except Sunday. I must give my employer four weeks' notice, so I could be with you well before the store opens.

My résumé is attached. I look forward to hearing from you.

Sincerely,
Graham Oduro`, [
    ["What is indicated about the store in Kingsport?", "It has not opened yet. | It is closing in June. | It is the company's oldest store. | It has nine employees.", 0, "detail", "", "\"Its newest store\", mở cửa ngày 2 tháng 6."],
    ["What is NOT mentioned as a benefit of the job?", "A staff discount | Paid vacation | A company car | A fixed salary", 2, "not_true", "", "Có lương, 22 ngày nghỉ và giảm giá 30%, không nói gì về xe."],
    ["Which duty has Mr. Oduro NOT mentioned having experience with?", "Making weekly work schedules | Dealing with complaints | Training staff | Supervising a team", 1, "cross_reference", "", "Thư kể việc xếp lịch, đào tạo, dẫn dắt nhóm; không nói tới xử lý khiếu nại.", 3],
    ["What does Mr. Oduro say he wrote?", "A job posting | A customer survey | A weekly newsletter for staff | Instructions for a system", 3, "detail", "", "\"I wrote the user guide.\""],
    ["What is suggested about Mr. Oduro?", "He meets the experience requirement. | He is not able to work on most Saturdays. | He lives in Kingsport. | He has already left his job.", 0, "cross_reference", "", "Năm năm bán lẻ, hai năm giám sát: vượt yêu cầu ba năm và một năm.", 2],
  ]),
  text("p7-132", `
[Text 1: Invoice]
GREENACRE LANDSCAPING
Invoice 2208 — May 30

Customer: Barlow Dental Group, 18 Station Avenue

Cutting grass (4 visits at $55): $220
Trimming hedges: $140
Planting flower beds at the front entrance: $310
Removing one tree: $450
Total: $1,120

Please pay within 14 days. A discount of 5 percent applies to invoices that are paid within 7 days.

[Text 2: E-mail]
To: office@greenacre.example
From: Yvette Barlow
Date: June 2
Subject: Invoice 2208

Hello,

Thank you for the invoice and for your work in May. The flower beds look wonderful, and several patients have mentioned them.

I have two questions. The invoice lists four visits for cutting the grass. According to our caretaker, your team came three times, because the visit on May 21 was canceled on account of the rain. Could you please check this?

Second, the branches from the tree are still behind the building. When will they be collected? They are blocking two parking spaces.

As soon as I receive a corrected invoice, I will pay it the same day.

Best regards,
Yvette Barlow`, [
    ["What type of business is Greenacre?", "A dental office | A parking company | A garden service | A flower shop", 2, "main_idea", "", "Cắt cỏ, tỉa hàng rào, trồng hoa."],
    ["What does Ms. Barlow say about the flower beds?", "They were damaged by rain. | People have noticed them. | They cost too much. | They are in the wrong place.", 1, "detail", "", "\"Several patients have mentioned them.\""],
    ["How much will most likely be taken off the invoice?", "$55 | $140 | $220 | $450", 0, "cross_reference", "", "Tính dư một lần cắt cỏ, mỗi lần 55 đô la.", 2],
    ["What problem does Ms. Barlow mention?", "The grass has not been cut since last month. | The caretaker is ill. | A tree has fallen on a car. | Something is blocking parking spaces.", 3, "detail", "", "Cành cây chưa dọn chắn hai chỗ đỗ xe."],
    ["What is suggested about Ms. Barlow's payment?", "It will include a tip for the workers. | It was sent on May 30. | It will be made in cash. | It could qualify for a discount.", 3, "cross_reference", "", "Trả trong 7 ngày được giảm 5%; cô viết ngày 2 tháng 6 và hứa trả ngay trong ngày.", 3],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-133", `
[Text 1: Web page]
SUMMIT LANGUAGE SERVICES
Prices for translation

Standard (5 working days): $0.12 a word
Express (2 working days): $0.18 a word
Same day (up to 1,000 words): $0.25 a word

Certified translations for official use: add $30 per document
New business customers: 10 percent off the first order
All translations are checked by a second translator.

[Text 2: E-mail]
To: orders@summitlanguage.example
From: Karim Bensaid, Atlas Olive Oil
Date: Monday, March 3
Subject: Product brochure

Hello,

My company would like to have a brochure translated from French into Japanese. It has 2,000 words. We have not worked with you before, but your services were recommended to me by a colleague at the Chamber of Commerce.

We need the translation by Thursday, March 6, because the printer in Osaka requires two weeks. The brochure is for a food fair that begins on March 24.

It does not need to be certified. However, I would like to speak with the translator, as some of our terms are difficult. For example, there are eleven words for the taste of olive oil.

Kind regards,
Karim Bensaid

[Text 3: E-mail]
To: Karim Bensaid
From: Hiroko Endo, Summit Language Services
Date: Monday, March 3
Subject: Re: Product brochure

Dear Mr. Bensaid,

Thank you for your inquiry. We can deliver the translation by the end of Wednesday, March 5.

Your translator will be Mr. Kudo. He worked for a food importer for ten years, so he knows several of your eleven words already. He will call you tomorrow at 10 A.M. unless another time suits you better.

Please send us the brochure as a text file, not as a picture. We will send you the invoice with the finished translation.

Best regards,
Hiroko Endo`, [
    ["What is indicated about Summit's translations?", "They are always certified. | They are reviewed by another person. | They are available only in Japanese. | They are done by a computer.", 1, "detail", "", "\"All translations are checked by a second translator.\""],
    ["How much will Mr. Bensaid most likely pay?", "$216 | $240 | $360 | $324", 3, "cross_reference", "", "2.000 từ × 0,18 = 360, khách mới giảm 10% còn 324 đô la.", 3],
    ["Why does Mr. Bensaid need the brochure by March 6?", "It must be printed in time for an event. | A colleague is leaving. | The food fair in Osaka begins on that day. | His company is moving to Osaka.", 0, "detail", "", "Nhà in cần hai tuần, hội chợ mở ngày 24."],
    ["Why was Mr. Kudo probably chosen?", "He lives in Osaka. | He speaks French and ten other languages. | He has experience in the food business. | He knows Mr. Bensaid.", 2, "cross_reference", "", "Anh từng làm cho công ty nhập khẩu thực phẩm mười năm.", 2],
    ["What will happen on March 4?", "An invoice will be sent. | A telephone call will take place. | The translation will be finished. | A fair will open.", 1, "cross_reference", "", "Thư viết ngày 3 tháng 3: \"He will call you tomorrow at 10 A.M.\"", 2],
  ]),
  text("p7-134", `
[Text 1: Memo]
To: All staff
From: Bettina Krol, Chief Executive
Date: September 1
Subject: Office move

As many of you know, our lease on Mill Street ends on December 31. I am pleased to announce that we have found new offices at 5 Harbor Square. We will move over the weekend of November 29.

The new building has a cafeteria, bicycle parking and, at last, enough meeting rooms. It does not have its own car park, but the public one on Quay Road is two minutes away. The company will pay for monthly passes.

Each department should name one person to help plan the move. Please send me the names by September 12.

[Text 2: Floor plan]
5 HARBOR SQUARE

Ground floor: Reception, cafeteria
First floor: Sales, Marketing
Second floor: Finance, Human Resources
Third floor: Design, Meeting rooms

[Text 3: E-mail]
To: Bettina Krol
From: Samuel Osei
Date: September 10
Subject: The move

Dear Ms. Krol,

Our department would like to put forward Maya Lindström. She planned the move at her last company, and she already has a list with forty-one points.

We have one concern about the floor plan. Our department receives large samples of fabric and wallpaper almost every day. There is only one small elevator, and it would be difficult to carry everything up to the top floor. Would it be possible to exchange floors with Sales and Marketing?

I have spoken with both department heads. They like the idea, because the view from the top is better, and their visitors would be close to the meeting rooms.

Best regards,
Samuel Osei`, [
    ["What is the main purpose of the memo?", "To close an office | To introduce a new employee | To give information about a move | To describe a new cafeteria menu", 2, "main_idea", "", "Thông báo chuyển văn phòng."],
    ["What does the memo say about parking?", "The company will cover the cost. | There are spaces under the building. | Only bicycles are allowed. | It is not available nearby.", 0, "detail", "", "\"The company will pay for monthly passes.\""],
    ["Which department does Mr. Osei most likely work in?", "Finance | Sales | Marketing | Design", 3, "cross_reference", "", "Phòng ở tầng trên cùng, nhận mẫu vải và giấy dán tường: Design.", 3],
    ["Why did Mr. Osei's department choose Ms. Lindström?", "She knows Ms. Krol. | She has done similar work before. | She asked for the job. | She works close to Harbor Square now.", 1, "detail", "", "\"She planned the move at her last company.\""],
    ["Where would Mr. Osei like his department to be?", "On the first floor | On the ground floor | On the second floor | On the third floor", 0, "cross_reference", "", "Muốn đổi với Sales và Marketing, hiện ở tầng một.", 2],
  ]),
  text("p7-135", `
[Text 1: Schedule]
REGIONAL TOURISM CONFERENCE
Thursday, May 22, Hotel Meridian

8:30 Registration and coffee
9:15 Opening speech: Tourism in 2030 — Dr. Lena Forsberg
10:30 Workshop A: Attracting Winter Visitors — Pedro Almeida
10:30 Workshop B: Working with Online Reviews — Grace Tan
12:30 Lunch
2:00 Panel: Small Towns, Big Ideas
3:30 Closing remarks

[Text 2: E-mail]
To: Grace Tan
From: Milos Hruby, Conference Office
Date: May 19
Subject: Thursday

Dear Ms. Tan,

We have a small problem, and I hope that you can help. Dr. Forsberg's flight has been changed, and she will not arrive until noon. Would you be willing to take her place in the morning? You would speak at 9:15 in the main hall instead of giving your workshop, and she would give her speech after lunch, together with the panel.

I know that a speech to three hundred people is different from a workshop with thirty. If you would rather not, I will ask Mr. Almeida.

Please let me know by tomorrow at noon, as we have to print the program again.

Kind regards,
Milos Hruby

[Text 3: E-mail]
To: Milos Hruby
From: Grace Tan
Date: May 20
Subject: Re: Thursday

Dear Mr. Hruby,

I am happy to help. I gave a similar talk in Vienna last month, so the slides are ready.

There is just one thing. In my workshop, I had planned to look at real reviews in small groups. That will not work with three hundred people, so I will show a few examples on the screen instead. Could you make sure that there is a large one? I would also need a microphone that leaves my hands free.

I will come at 8:15 to test everything.

Best wishes,
Grace Tan`, [
    ["What is the reason for the change to the program?", "A room is too small. | A speaker's flight has been changed. | A workshop on reviews has been canceled. | Too few people have registered.", 1, "detail", "", "\"Dr. Forsberg's flight has been changed.\""],
    ["What topic will Ms. Tan most likely speak about at 9:15?", "Tourism in 2030 | Winter visitors | Online reviews | Small towns", 2, "cross_reference", "", "Cô nói về chủ đề của mình: đánh giá trên mạng.", 2],
    ["Why did Mr. Hruby ask for a reply by noon on May 20?", "He has to order lunch. | He is leaving for Vienna. | He must reserve a hotel room for her. | He needs to print a new schedule.", 3, "detail", "", "\"We have to print the program again.\""],
    ["What will Ms. Tan do differently from her original plan?", "She will not use group work. | She will speak for a shorter time. | She will use new slides. | She will invite Mr. Almeida.", 0, "detail", "", "Thay hoạt động nhóm bằng ví dụ chiếu lên màn hình."],
    ["When will Ms. Tan arrive at the hotel?", "At noon | After lunch | Before registration begins | During the opening speech", 2, "cross_reference", "", "Cô đến lúc 8:15, đăng ký bắt đầu 8:30.", 2],
  ]),
];
