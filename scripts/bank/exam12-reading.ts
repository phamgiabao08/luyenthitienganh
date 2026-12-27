import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười hai: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam12Part5 = [
  p5(331, "The accountant found a ------- error in last month's figures.", "significance|significantly|significant|signify", 2, "word_form", 1, "Đứng trước danh từ \"error\" nên cần tính từ."),
  p5(332, "Employees are asked to wear ------- shoes in the laboratory.", "comfortable|comfort|comfortably|comforts", 0, "word_form", 1, "Trước danh từ \"shoes\" cần tính từ."),
  p5(333, "The new manager was welcomed ------- by the whole department.", "warm|warmth|warmer|warmly", 3, "word_form", 1, "Bổ nghĩa cho \"was welcomed\" nên cần trạng từ."),
  p5(334, "The ------- of the old theater will take about two years.", "restore|restoration|restored|restorable", 1, "word_form", 2, "Sau \"The\" và trước \"of\" cần danh từ."),
  p5(335, "Ms. Vidal is one of the most ------- lawyers in the city.", "respect|respectfully|respected|respecting", 2, "word_form", 2, "\"The most respected\": được kính trọng nhất."),
  p5(336, "By the time the guests arrived, the staff ------- the tables.", "had set|have set|sets|are setting", 0, "tense", 2, "Hành động xong trước một việc trong quá khứ: quá khứ hoàn thành."),
  p5(337, "The museum ------- free admission on the first Sunday of every month.", "offering|is offered|have offered|offers", 3, "tense", 1, "Việc lặp lại đều đặn: hiện tại đơn, chủ ngữ số ít."),
  p5(338, "While Mr. Okada ------- the report, the fire alarm went off.", "prepares|was preparing|has prepared|will prepare", 1, "tense", 2, "Hành động đang diễn ra thì việc khác xen vào: quá khứ tiếp diễn."),
  p5(339, "The package ------- by a signature on delivery.", "must confirm|must be confirmed|must have confirming|must be confirming", 1, "voice", 2, "Gói hàng được xác nhận: bị động sau \"must\"."),
  p5(340, "Lunch ------- in the garden if the weather is good.", "serves|is serving|has served|will be served", 3, "voice", 1, "Bữa trưa được phục vụ trong tương lai: \"will be served\"."),
  p5(341, "The list of approved suppliers ------- on our internal Web site.", "is|are|have been|being", 0, "agreement", 2, "Chủ ngữ là \"The list\", số ít."),
  p5(342, "Neither the director nor her assistants ------- available this afternoon.", "is|was|are|has been", 2, "agreement", 3, "\"Neither ... nor\": động từ hòa hợp với danh từ gần nhất, \"assistants\"."),
  p5(343, "The committee postponed ------- a decision until Friday.", "make|to make|made|making", 3, "gerund_infinitive", 2, "\"Postpone\" đi với danh động từ."),
  p5(344, "Our goal is ------- waste by thirty percent within two years.", "reduces|to reduce|reduced|reduction", 1, "gerund_infinitive", 1, "Sau \"Our goal is\" dùng \"to\" + động từ, vì phía sau có tân ngữ."),
  p5(345, "Anyone ------- to volunteer should speak to Ms. Barros.", "wishing|wishes|wished|wish", 0, "participle", 2, "Rút gọn của \"who wishes\"."),
  p5(346, "The results of the experiment were -------.", "disappoint|disappointed|disappointing|disappointment", 2, "participle", 1, "Kết quả gây thất vọng nên dùng đuôi -ing."),
  p5(347, "The library is located ------- the post office and the bank.", "among|across|along|between", 3, "preposition", 1, "\"Between ... and ...\": giữa hai thứ."),
  p5(348, "Orders are usually shipped ------- 24 hours.", "until|within|since|by", 1, "preposition", 1, "\"Within 24 hours\": trong vòng 24 giờ."),
  p5(349, "Ms. Rao was congratulated ------- her excellent presentation.", "on|by|at|to", 0, "preposition", 2, "\"Congratulate someone on\": chúc mừng về."),
  p5(350, "The road was closed ------- heavy snow.", "because|although|due to|while", 2, "conjunction", 1, "Theo sau là cụm danh từ nên dùng \"due to\"."),
  p5(351, "------- you have any questions, please call the front desk.", "Should|Do|Would|Unless", 0, "conditional", 3, "Đảo ngữ của \"If you should have any questions\"."),
  p5(352, "The hotel is small ------- very comfortable.", "or|so|for|but", 3, "conjunction", 1, "Hai ý đối lập: nhỏ nhưng thoải mái."),
  p5(353, "The engineer ------- designed this bridge also built the city hall.", "whom|who|which|whose", 1, "relative_clause", 1, "Chỉ người, làm chủ ngữ của \"designed\"."),
  p5(354, "The manager wrote the letter -------, without any help.", "he|his|himself|him", 2, "pronoun", 1, "Tự mình làm: đại từ phản thân."),
  p5(355, "This year's conference was ------- than we had expected.", "larger|large|largest|more large", 0, "comparison", 1, "Có \"than\" nên dùng so sánh hơn; \"large\" thêm -er."),
  p5(356, "------- employee will receive a copy of the new handbook.", "All|Few|Most|Every", 3, "determiner", 1, "\"Employee\" số ít nên dùng \"every\"."),
  p5(357, "The gallery plans to ------- the opening hours during the festival.", "attend|extend|intend|pretend", 1, "vocabulary", 1, "\"Extend the opening hours\": kéo dài giờ mở cửa."),
  p5(358, "Please keep your receipt as ------- of purchase.", "sample|reason|proof|answer", 2, "vocabulary", 1, "\"Proof of purchase\": bằng chứng đã mua hàng."),
  p5(359, "The two companies have reached an ------- on the price.", "agreement|argument|equipment|appointment", 0, "vocabulary", 1, "\"Reach an agreement\": đạt được thỏa thuận."),
  p5(360, "Because of its ------- location, the shop attracts many tourists.", "rapid|frequent|recent|central", 3, "vocabulary", 1, "\"Central location\": vị trí trung tâm."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam12Reading = [
  // ---------- Part 6 ----------
  text("p6-45", `
To: All tenants, Harborview Building
From: Lena Fischer, Building Management
Date: April 4
Subject: Window cleaning

The outside windows of the building will be cleaned from Monday, April 14, to Wednesday, April 16. The work ---(1)--- on the top floor and move down.

Please keep your windows closed on these days. ---(2)--- Any plants or other objects should also be removed from the balconies.

The cleaners will use ropes, not ladders, so you may see them outside your office. If you would prefer more ---(3)---, please close your blinds.

We apologize for the inconvenience and thank you for your ---(4)---.`, [
    ["Chỗ trống (1)", "will begin | began | has begun | beginning", 0, "tense", "", "Việc sẽ diễn ra vào ngày 14 tháng 4 nên dùng tương lai."],
    ["Chỗ trống (2)", "The building has twelve floors. | New windows are quite expensive these days. | Otherwise, water may enter your office. | The cleaners were very friendly.", 2, "sentence_choice", "", "Lý do phải đóng cửa sổ: nếu không nước sẽ vào phòng."],
    ["Chỗ trống (3)", "private | privately | privatize | privacy", 3, "word_form", "", "Sau \"more\", làm tân ngữ của \"prefer\" nên cần danh từ: sự riêng tư."],
    ["Chỗ trống (4)", "competition | cooperation | complaint | calculation", 1, "vocabulary", "", "\"Thank you for your cooperation\": cảm ơn sự hợp tác."],
  ]),
  text("p6-46", `
Dear Ms. Aldana,

We are writing to remind you that your subscription to Modern Office will end on June 30. ---(1)--- you renew before that date, you will continue to pay the current price of $48 a year.

Subscribers now also have access to our online archive. It contains every article that ---(2)--- since 1998.

To renew, simply return the enclosed card. ---(3)--- You may also do this on our Web site.

We hope that you have enjoyed ---(4)--- our magazine and look forward to another year with you.

Sincerely,
Subscriber Services`, [
    ["Chỗ trống (1)", "Unless | If | Whether | Although", 1, "linking", "", "Điều kiện để giữ giá cũ: \"if\"."],
    ["Chỗ trống (2)", "is publishing | publishes | will publish | has been published", 3, "voice", "", "Bài báo được đăng, \"since 1998\": hiện tại hoàn thành bị động."],
    ["Chỗ trống (3)", "No postage is necessary. | The archive is closed at present. | Our first issue appeared in 1998. | Many offices are modern.", 0, "sentence_choice", "", "Thông tin về tấm thẻ gửi lại: không cần dán tem."],
    ["Chỗ trống (4)", "read | to read | reading | reader", 2, "word_form", "", "\"Enjoy\" đi với danh động từ."],
  ]),
  text("p6-47", `
WESTPORT (October 9) — The Westport Ferry Company has introduced a mobile ticket, making it easier for passengers to travel. ---(1)--- standing in line at the counter, travelers can now buy their tickets by telephone.

The new system was tested for three months on the route to Gull Island. ---(2)--- "Most of them told us that they would never go back to paper," said company director Alan Reyes.

Passengers who do not own a smartphone need not worry. Paper tickets will ---(3)--- be sold at both harbors.

The company expects the change to ---(4)--- waiting times by half.`, [
    ["Chỗ trống (1)", "Instead of | In spite of | In addition | As soon as", 0, "linking", "", "Thay vì xếp hàng: \"instead of\" + -ing."],
    ["Chỗ trống (2)", "Gull Island has two restaurants. | The ferry was built in Norway. | Tickets were sold out in August. | More than 900 passengers took part.", 3, "sentence_choice", "", "\"Most of them\" ở câu sau chỉ những hành khách tham gia thử."],
    ["Chỗ trống (3)", "yet | still | already | ever", 1, "vocabulary", "", "Vé giấy vẫn tiếp tục được bán."],
    ["Chỗ trống (4)", "reduction | reducing | reduce | reduced", 2, "word_form", "", "\"Expect something to\" + động từ nguyên mẫu."],
  ]),
  text("p6-48", `
Thank you for your order from Birch and Bloom. Your plant has been packed with care, but it has had a long trip.

Take it out of the box as soon as possible and ---(1)--- it in a bright place. Do not worry if a few leaves have turned yellow. ---(2)---

Water the plant once a week, but never let it stand in water. Too much water is the most ---(3)--- reason why house plants die.

If your plant arrives in poor condition, send us a photograph within three days. We will replace it ---(4)---.`, [
    ["Chỗ trống (1)", "placed | placing | to place | place", 3, "word_form", "", "Song song với \"Take\": câu mệnh lệnh dùng động từ nguyên mẫu."],
    ["Chỗ trống (2)", "Yellow is a popular color. | This is normal and will stop after a week or two. | We also sell garden tools. | The box can be used again.", 1, "sentence_choice", "", "Trấn an về việc lá vàng vừa nói ở câu trước."],
    ["Chỗ trống (3)", "common | general | plain | normal", 0, "vocabulary", "", "\"The most common reason\": lý do thường gặp nhất."],
    ["Chỗ trống (4)", "for good | by chance | free of charge | in advance", 2, "vocabulary", "", "Đổi cây khác miễn phí."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-166", `
FOUND

A silver watch was found in the changing room on Tuesday, May 6. The initials "R. T." are on the back.

If it is yours, please ask at the reception desk and describe the strap. Items that are not collected by the end of the month are given to the police.

Elmwood Sports Center`, [
    ["What must the owner do to get the watch back?", "Pay a small fee | Give a description | Show a membership card | Contact the police", 1, "detail", "", "\"Describe the strap.\""],
    ["What will happen to the watch in June if nobody asks for it?", "It will be handed to the police. | It will be sold. | It will be kept in the changing room. | It will be thrown away.", 0, "detail", "", "Hết tháng không ai nhận thì giao cho cảnh sát."],
  ]),
  text("p7-167", `
Nadia Petrov, 8:31 A.M.
Hi, Colin. I'm at the print shop. They're asking whether we want the folders with or without pockets.

Colin Marsh, 8:33 A.M.
What did we have last time?

Nadia Petrov, 8:34 A.M.
Without. But people kept losing the price list.

Colin Marsh, 8:35 A.M.
Say no more. How much extra is it?

Nadia Petrov, 8:36 A.M.
Twenty cents each, so a hundred dollars for all of them.

Colin Marsh, 8:37 A.M.
That's fine. Ask for a receipt, please.`, [
    ["At 8:35 A.M., what does Mr. Marsh mean when he writes, \"Say no more\"?", "He is too busy to write. | He does not want to order any folders. | He agrees that pockets are needed. | He already knows the price.", 2, "speaker_intent", "", "Người ta hay làm mất bảng giá nên cần loại có túi."],
    ["How many folders are being ordered?", "20 | 100 | 200 | 500", 3, "inference", "", "Thêm 100 đô la, mỗi cái 20 xu: 500 cái.", 2],
  ]),
  text("p7-168", `
CITY OF LARKFIELD: FREE TREES

Would you like a tree in front of your house? The city will plant one for you at no cost.

• Choose from cherry, maple or lime
• Your house must have a front garden of at least four square meters
• You promise to water the tree for the first two summers

Apply at www.larkfield.example/trees by September 30. Trees will be planted in November.`, [
    ["What is required of people who want a tree?", "They must pay for the planting. | They must plant it themselves. | They must take care of it for a time. | They must live close to the city center.", 2, "detail", "", "Hứa tưới cây trong hai mùa hè đầu."],
    ["When will the trees be planted?", "In November | In September | In the spring | In two years", 0, "detail", "", "\"Trees will be planted in November.\""],
  ]),
  text("p7-169", `
To: Rachel Osgood
From: Dmitri Vasek, Vasek Violins
Date: March 3
Subject: Your violin

Dear Ms. Osgood,

I have finished examining your violin. The good news is that the crack in the front is not deep, and it can be repaired without replacing any wood. That will cost $220.

While I was working, I also looked at the bow. The hair is worn, and I would advise changing it. This costs $45, and I could do it at the same time.

As for your question about its age, I believe that the violin was made around 1910, probably in Bohemia. It is worth about $3,000. You may want to tell your insurance company.

If you agree to the work, both will be ready by March 14. I am closed on Mondays.

Kind regards,
Dmitri Vasek`, [
    ["What is true about the crack?", "It was caused by the bow. | It has already been repaired. | It is not very serious. | It is too expensive to fix.", 2, "detail", "", "\"The crack in the front is not deep.\""],
    ["How much will Ms. Osgood pay if she agrees to everything?", "$45 | $265 | $220 | $3,000", 1, "detail", "", "220 + 45 = 265 đô la."],
    ["What did Ms. Osgood most likely ask Mr. Vasek?", "When he is closed | Where to buy insurance | Whether he would buy her violin | How old her violin is", 3, "inference", "", "\"As for your question about its age...\""],
  ]),
  text("p7-170", `
HOW TO BOOK A COMPANY CAR

1. Check the calendar on the internal Web site. Cars shown in green are free.
2. Enter your name, your destination and the time at which you expect to return.
3. Collect the key from the front desk. Please bring your driver's license every time, even if we know you.

Before you leave, walk around the car and look for damage. If you see anything that is not in the logbook, take a photograph and tell the front desk.

When you return, fill the tank if it is less than half full. Pay with the fuel card in the glove box, not with your own money. Write the number of kilometers in the logbook.

Smoking is not allowed in any of our cars. Dogs may travel in the gray van only.`, [
    ["What must drivers show each time?", "A photograph | A fuel card | A logbook | A driver's license", 3, "detail", "", "\"Please bring your driver's license every time.\""],
    ["When should drivers buy fuel?", "When the tank is below half | Before every trip | Once a month | When the car is returned late", 0, "detail", "", "\"Fill the tank if it is less than half full.\""],
    ["What is NOT mentioned as something to write down?", "The destination | The price of the fuel | The distance driven | The time of return", 1, "not_true", "", "Không yêu cầu ghi giá xăng, chỉ trả bằng thẻ.", 2],
  ]),
  text("p7-171", `
THE SHOP WITHOUT A CASHIER

There is no one behind the counter at Lund's Farm Shop, and there never has been. Customers take their eggs, potatoes and jam, look at the price list and put their money in a wooden box. "People ask whether we lose a lot," says owner Birgit Lund. "We checked for a year. We had more money in the box than we should have had."

The shop opened in 2016 because the family could not afford an employee. It is open day and night, and a small lamp turns on when someone comes in. Since 2021, customers have also been able to pay with their telephones.

Similar shops have appeared in many villages in the region. Researchers from the university in Aarhus studied twelve of them and found that losses were lower than in ordinary supermarkets. Their explanation is simple. In a village, they say, somebody always knows somebody.`, [
    ["What is unusual about Lund's Farm Shop?", "It sells only eggs. | It has no staff. | It is open only at night. | It does not accept cash.", 1, "main_idea", "", "Không có ai đứng quầy, khách tự bỏ tiền vào hộp."],
    ["Why did the family choose this system?", "They wanted to save time. | They were advised by a university. | They could not pay a worker. | They trusted their neighbors.", 2, "detail", "", "\"The family could not afford an employee.\""],
    ["What did the researchers find out?", "Few goods are lost in these shops. | Village shops are cheaper. | Most of the customers pay by telephone. | Supermarkets are closing.", 0, "detail", "", "\"Losses were lower than in ordinary supermarkets.\""],
  ]),
  text("p7-172", `
To: Department heads
From: Ayumi Sato, Human Resources
Date: September 1
Subject: Mentor program

Dear colleagues,

From October, every new employee will have a mentor for the first six months. --[1]-- A mentor is not a supervisor. He or she is someone to have lunch with, and to ask the questions that feel too small for a meeting.

We are looking for thirty volunteers. --[2]-- They should have worked here for at least two years and should not be in the same department as the new employee. Mentors will be given two hours a week for this task, so please make sure that their other work is reduced.

There will be a half-day training course on September 24. --[3]-- It will be led by Paul Adeyemi, who started a similar program at his last company.

Please send me the names of interested people by September 15. --[4]--

Thank you,
Ayumi Sato`, [
    ["What is the role of a mentor?", "To give informal support | To check an employee's work | To lead meetings | To choose new employees", 0, "main_idea", "", "Người để ăn trưa cùng và hỏi những câu nhỏ."],
    ["What are department heads asked to do?", "Attend a course in October | Have lunch with Mr. Adeyemi in September | Give mentors less of their usual work | Train their own employees", 2, "detail", "", "\"Please make sure that their other work is reduced.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"No experience as a mentor is necessary.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Đi cùng các điều kiện dành cho người tình nguyện.", 2],
  ]),
  text("p7-173", `
A SECOND LIFE FOR HOTEL SOAP

A guest who stays in a hotel for one night uses about a tenth of a bar of soap. The rest is thrown away. In 2015, hotel cleaner Consuelo Prado began to collect it.

At first, she kept the bars in her garage. With the help of a chemistry teacher, she learned how to clean, grind and press them into new ones. Today, her organization, Second Wash, works with 340 hotels in four countries. It employs 26 people, most of whom used to be hotel cleaners themselves.

The new soap is not sold. It is sent to schools and hospitals in places where soap is hard to find. Hotels pay a small fee for every room, which covers the cost of collecting the bars. "It costs them less than throwing it away," Ms. Prado says, "and they can tell their guests about it."

Last year, Second Wash produced two million bars. Ms. Prado still does not like to hear the word "charity." "I'm a cleaner," she says. "I'm just finishing the job."`, [
    ["What did Ms. Prado do before starting her organization?", "She taught chemistry. | She cleaned hotel rooms. | She managed a factory. | She worked in a hospital.", 1, "detail", "", "\"Hotel cleaner Consuelo Prado.\""],
    ["How does Second Wash pay for its work?", "By selling soap | By asking guests for money | By working with schools | By charging hotels", 3, "detail", "", "\"Hotels pay a small fee for every room.\""],
    ["What does Ms. Prado suggest about hotels?", "They benefit from taking part. | They use too much water. | They should buy cheaper soap. | They do not tell guests the truth.", 0, "inference", "", "Rẻ hơn vứt đi, lại kể được với khách.", 2],
  ]),
  text("p7-174", `
Hugo Ferrand (1:15 P.M.) Hello, all. The client has moved the presentation from Thursday to tomorrow at ten.

Lin Zhao (1:17 P.M.) Tomorrow? I still don't have the sales numbers for Spain.

Hugo Ferrand (1:18 P.M.) Can we leave Spain out?

Lin Zhao (1:19 P.M.) It's a third of the story. I'll call Marta in Madrid. She has them, but she's on vacation.

Greta Holm (1:21 P.M.) Don't call her. She put everything in the shared folder before she left. It's under "August."

Lin Zhao (1:23 P.M.) Found it! Greta, I could hug you.

Greta Holm (1:24 P.M.) A coffee will do. Who's bringing the samples?

Hugo Ferrand (1:25 P.M.) I am. They're already in my car. Could somebody check that the client's screen works with our laptop?

Greta Holm (1:27 P.M.) I'll call their office now.`, [
    ["What is the problem?", "A client has canceled an important contract. | A presentation has been moved forward. | Some samples have been lost. | A laptop has been damaged.", 1, "main_idea", "", "Buổi thuyết trình dời từ thứ Năm lên ngày mai."],
    ["What does Ms. Zhao need?", "Information from Spain | A larger room | A ticket to Madrid | The address of a client", 0, "detail", "", "\"I still don't have the sales numbers for Spain.\""],
    ["At 1:24 P.M., what does Ms. Holm mean when she writes, \"A coffee will do\"?", "She would like to take a break. | She has no time to meet. | She prefers coffee to tea. | She was happy to help.", 3, "speaker_intent", "", "Lời cảm ơn nhỏ là đủ: cô vui vẻ giúp."],
    ["What will Ms. Holm do next?", "Bring some samples | Repair a screen | Contact the client | Look for a folder", 2, "detail", "", "\"I'll call their office now.\""],
  ]),
  text("p7-175", `
THE LONGEST LUNCH

On the last Saturday in August, the main street of Pietralba is closed to cars. By noon, a single table runs through it from one end to the other. It is 410 meters long, and 1,600 people sit down to eat. --[1]--

The tradition is younger than it looks. In 2009, the village had 900 residents, two shops and one restaurant, which was about to close. Its owner, Aldo Renzi, invited everybody to a last meal in the street. "I had forty chairs," he recalls. "Everyone else brought their own." --[2]--

The restaurant did not close. Visitors who had heard about the evening came the following week and asked for a table. The next summer, the village repeated the lunch, and a newspaper wrote about it. --[3]-- Now places are booked within an hour in February, and the village has four restaurants, a small hotel and a school that was saved from closing.

Tickets cost 35 euros. Half of the money pays for the food, and the other half goes to the village. This year, it was used to repair the church roof. --[4]--

Two rules have never changed. There is no head of the table, and you may not sit next to the person you came with.`, [
    ["What is the article mainly about?", "A restaurant that moved to a new place | An event that helped a village | A competition for cooks | A road that was closed", 1, "main_idea", "", "Bữa trưa dài trên phố đã vực dậy ngôi làng."],
    ["Why did Mr. Renzi hold the first meal?", "His restaurant was going to close. | A newspaper asked him to. | He wanted to repair a church. | He was celebrating his birthday.", 0, "detail", "", "Nhà hàng sắp đóng cửa nên ông mời mọi người bữa cuối."],
    ["What must guests do at the lunch?", "Bring their own chairs | Help to cook | Arrive before noon | Sit beside someone they did not come with", 3, "detail", "", "\"You may not sit next to the person you came with.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"After that, the telephone did not stop ringing.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Sau khi báo đăng bài thì điện thoại reo không ngừng; câu sau nói chỗ hết trong một giờ.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-176", `
[Text 1: Advertisement]
OFFICE SPACE FOR RENT: 12 QUAY STREET

• Second floor, 140 square meters, four rooms and a kitchen
• $2,100 a month, heating included
• Available from August 1
• Two parking spaces behind the building ($60 a month each)
• Five minutes on foot from Central Station
• Minimum contract: three years

The ground floor is occupied by a bakery.
Viewings: Tuesdays and Thursdays after 4 P.M.
Contact: Ruben Klee, 555-0126

[Text 2: E-mail]
To: Ruben Klee
From: Shirin Tavakoli
Date: June 11
Subject: 12 Quay Street

Dear Mr. Klee,

Thank you for showing us the office yesterday. My partners and I like it very much, especially the light and the smell of fresh bread.

We would like to take it, with one parking space. However, our current contract does not end until August 31, and we cannot pay for two offices at the same time. Would it be possible for us to start a month later than you advertised?

We would also like to paint the walls ourselves. At present, they are a rather sad green.

If you agree, we could sign the contract this week.

Kind regards,
Shirin Tavakoli
Tavakoli and Partners, Translators`, [
    ["What is included in the rent?", "Parking | Electricity | Heating | Furniture", 2, "detail", "", "\"$2,100 a month, heating included.\""],
    ["On which day did Ms. Tavakoli most likely see the office?", "On a Monday | On a Tuesday | On a Wednesday | On a Friday", 1, "cross_reference", "", "Chỉ cho xem thứ Ba và thứ Năm; trong các lựa chọn chỉ có thứ Ba.", 2],
    ["How much would Ms. Tavakoli's company pay each month?", "$2,040 | $2,100 | $2,220 | $2,160", 3, "cross_reference", "", "2.100 + một chỗ đỗ xe 60 = 2.160 đô la.", 2],
    ["When would Ms. Tavakoli like the contract to begin?", "On September 1 | On August 1 | On June 11 | On August 31", 0, "cross_reference", "", "Quảng cáo ghi 1 tháng 8, cô xin muộn hơn một tháng.", 2],
    ["What is indicated about the walls?", "They were painted recently. | They are damaged. | Ms. Tavakoli does not like their color. | Mr. Klee has already agreed to paint them.", 2, "inference", "", "\"They are a rather sad green.\""],
  ]),
  text("p7-177", `
[Text 1: Schedule]
NORTHLAND PUBLISHERS: TRAINING WEEK
October 6 to 10, all sessions from 9 A.M. to noon

Monday: Writing better e-mails (Room 2)
Tuesday: Photo editing for beginners (Room 5)
Wednesday: Speaking in front of a group (Hall)
Thursday: Working with spreadsheets (Room 5)
Friday: First aid (Hall)

Each employee may attend up to two sessions. Sign up with Bettina Krohn by September 26.
Room 5 has only twelve computers. If you have a laptop, please bring it.

[Text 2: E-mail]
To: Bettina Krohn
From: Femi Adebayo
Date: September 29
Subject: Training week

Hi, Bettina,

I'm sorry that I'm late. I've been at the book fair in Gothenburg, and I've only just seen your message.

Are there any places left? I'd love to do the session on Wednesday. I have to present our spring list to the booksellers in November, and my knees are already shaking.

If possible, I'd also like to join the one on Thursday. I have my own laptop.

By the way, I won't be able to stay until the end on Wednesday, because I have a dentist's appointment at noon on the other side of town. Would it be all right if I left half an hour early?

Thanks,
Femi`, [
    ["What is stated about the training week?", "It takes place in the afternoon. | Every employee must attend. | It is held in Gothenburg. | Employees can choose two sessions.", 3, "detail", "", "\"Each employee may attend up to two sessions.\""],
    ["Why does Mr. Adebayo apologize?", "He missed a deadline. | He canceled a presentation. | He forgot an appointment. | He lost a message.", 0, "cross_reference", "", "Hạn đăng ký là 26 tháng 9, anh viết ngày 29.", 2],
    ["What does Mr. Adebayo want to learn on Wednesday?", "How to edit photos | How to write e-mails | How to speak to an audience | How to help injured people", 2, "cross_reference", "", "Thứ Tư: nói trước đám đông.", 2],
    ["What is suggested about the session on Thursday?", "It has been moved to another day. | Participants will use computers. | It is held in the Hall. | It is only for beginners.", 1, "inference", "", "Bảng tính ở phòng 5 có mười hai máy tính."],
    ["What time does Mr. Adebayo want to leave on Wednesday?", "At 11:30 A.M. | At 12:00 P.M. | At 11:00 A.M. | At 9:30 A.M.", 0, "cross_reference", "", "Buổi học kết thúc 12 giờ, anh xin về sớm nửa tiếng.", 2],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-178", `
[Text 1: Web page]
COASTLINE BIKES: RENTALS

City bike: $15 a day
Touring bike: $25 a day
Electric bike: $40 a day
Child seat: $5 a day
Helmets and locks are free.

Rent for seven days or more and get 20 percent off the bikes.
We deliver to any hotel on the coast for $10.
Please bring an identity card. A deposit of $100 for each bike is returned when you bring it back.

[Text 2: E-mail]
To: hello@coastline.example
From: Magda Nowak
Date: July 2
Subject: Bikes for next week

Hello,

My husband and I would like to rent two touring bikes from July 8 to July 14, that is, for seven days. We are staying at the Hotel Miramar. Could you bring the bikes there on the morning of the 8th?

We plan to cycle north along the coast. Is there a map that shows which parts of the path are not paved? I had a bad experience last year.

Thank you,
Magda Nowak

[Text 3: Text message]
From: Coastline Bikes
To: Magda Nowak
July 11, 10:42 A.M.

Hi, Magda. We got your message. Sorry about the flat tire! Stay where you are, by the lighthouse café. Our colleague Pio is on his way with a new wheel and will be there in about half an hour. Your coffee is on us. Just tell the waiter our name.`, [
    ["What is free for every customer?", "Delivery | A child seat | A map | A helmet", 3, "detail", "", "\"Helmets and locks are free.\""],
    ["How much will Ms. Nowak pay for the two bikes before delivery?", "$350 | $175 | $280 | $290", 2, "cross_reference", "", "2 × 25 × 7 = 350, giảm 20% còn 280 đô la.", 3],
    ["What does Ms. Nowak want to know about the path?", "How long it is | Where the surface is rough | Whether it is safe at night | Where the cafés are", 1, "detail", "", "\"Which parts of the path are not paved?\""],
    ["When did the problem with the bike happen?", "During the rental period | Before the delivery | After the bikes were returned | On the first day", 0, "cross_reference", "", "Ngày 11 tháng 7 nằm trong khoảng 8 đến 14.", 2],
    ["What does Coastline Bikes offer Ms. Nowak?", "A lower price | A different hotel | A new bicycle | A free drink", 3, "detail", "", "\"Your coffee is on us.\""],
  ]),
  text("p7-179", `
[Text 1: Press release]
FOR IMMEDIATE RELEASE

OSTERMANN PAPER NAMES NEW CHIEF EXECUTIVE

KIEL, March 18 — Ostermann Paper announced today that Dr. Ingrid Falk will become its chief executive on June 1. She will replace Walter Ostermann, who is retiring after 31 years.

Dr. Falk, a chemist, joined the company in 2008 and has led its research department since 2015. Under her direction, the company developed a paper cup that can be recycled with newspapers. It now accounts for a quarter of all sales.

It is the first time in the company's 96-year history that it will not be led by a member of the family.

[Text 2: Article]
"I STILL HAVE MY LAB COAT"

by Jonas Brandt, Kiel Business Journal, September 4

Three months into her new job, Ingrid Falk has not moved into the big office on the top floor. She works at a desk near the machines and has turned the office into a room for the staff to eat lunch. "The view is wonderful," she says. "Why should only one person have it?"

Her first decision surprised many. She stopped the production of glossy paper, which her predecessor had introduced in the nineties. "It was his favorite," she says. "I called him first. He was quiet for a while. Then he said, 'I would have done it five years ago, if I'd had the courage.'"

[Text 3: Letter to the editor]
To the editor:

I enjoyed Mr. Brandt's article of September 4. One detail needs correcting, however. Glossy paper was not introduced by Walter, but by his father, in 1978. I know, because I operated the machine.

I also ate lunch in the new staff room last week, as a guest. The soup was good. The view is better.

Rolf Petersen
Employee of Ostermann Paper, 1971 to 2012`, [
    ["What is the purpose of the press release?", "To advertise a paper cup | To announce a change of leadership | To describe the history of a family | To invite people to a party", 1, "main_idea", "", "Bà Falk sẽ làm giám đốc điều hành từ 1 tháng 6."],
    ["What is indicated about Dr. Falk?", "She is not related to Mr. Ostermann. | She has worked for a newspaper in Kiel. | She started as a journalist. | She will retire in June.", 0, "inference", "", "Lần đầu công ty không do người trong gia đình lãnh đạo.", 2],
    ["What did Dr. Falk do with the big office?", "She sold it. | She made it her laboratory. | She kept it for Mr. Ostermann. | She gave it to the employees.", 3, "detail", "", "Biến thành phòng ăn trưa cho nhân viên."],
    ["What mistake does Mr. Petersen point out?", "The date of the article | The age of a machine | Who started making a product | How many people work at the company", 2, "cross_reference", "", "Giấy bóng do cha của Walter đưa vào năm 1978, không phải Walter.", 3],
    ["What is suggested about Mr. Petersen?", "He has visited the big office on the top floor. | He is Walter Ostermann's father. | He wrote the article. | He still operates a machine.", 0, "cross_reference", "", "Ông đã ăn trưa ở phòng nhân viên mới, tức văn phòng lớn cũ.", 3],
  ]),
  text("p7-180", `
[Text 1: Notice]
LANTERN BOOKS: READING EVENINGS THIS SPRING

March 12: Olivia Tran, *The Salt Road* (novel)
April 9: Marcus Bell, *Ten Rivers* (travel)
May 14: Hanne Lie, *Bread and Weather* (cooking)

All evenings begin at 7 P.M. in the shop. Tickets are $8, and members of our book club pay $5. A glass of wine or juice is included. After each reading, the author will sign books.

We have room for only 45 people, so please book early.

[Text 2: E-mail]
To: events@lanternbooks.example
From: Gareth Pugh
Date: April 2
Subject: Tickets for next week

Hello,

I'd like to reserve four tickets for the evening with Marcus Bell. Two of us, my wife and I, are members of your book club. The other two are friends from out of town.

One of our friends is a great fan of Mr. Bell's first book, *The Long Shore*. Do you have a copy that he could sign? If not, could you order one before the reading?

Best wishes,
Gareth Pugh

[Text 3: E-mail]
To: Gareth Pugh
From: Lantern Books
Date: April 3
Subject: Re: Tickets for next week

Dear Mr. Pugh,

Your four seats are reserved. Please pay at the door.

I'm sorry to say that *The Long Shore* is out of print. But I mentioned it to Mr. Bell on the telephone this morning, and he laughed. He has a box of them under his bed. He will bring one for your friend and refuses to take any money for it.

One small change: because so many people have asked for tickets, we have moved the evening to the town library, across the street. The time stays the same.

See you soon,
Wendy Achebe`, [
    ["What will happen after each reading?", "Dinner will be served. | A film will be shown. | A prize will be given. | Books will be signed.", 3, "detail", "", "\"The author will sign books.\""],
    ["What kind of book will be presented on April 9?", "A novel | A travel book | A cookbook | A history book", 1, "detail", "", "Marcus Bell, *Ten Rivers*, sách du lịch."],
    ["How much will Mr. Pugh pay for the tickets?", "$20 | $32 | $26 | $16", 2, "cross_reference", "", "Hai hội viên 5 × 2 + hai khách 8 × 2 = 26 đô la.", 3],
    ["What does Ms. Achebe say about *The Long Shore*?", "The author will bring a copy as a gift. | It will be printed again. | It can be ordered at the library. | It is Mr. Bell's newest book.", 0, "detail", "", "Ông Bell mang tặng một cuốn, không lấy tiền."],
    ["Why was the location changed?", "The shop is being repaired this month. | The library is cheaper. | More than 45 people want to come. | The author asked for it.", 2, "cross_reference", "", "Cửa hàng chỉ chứa 45 người mà quá nhiều người hỏi vé.", 2],
  ]),
];
