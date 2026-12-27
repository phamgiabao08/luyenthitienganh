import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam10Part5 = [
  p5(271, "The new software allows teams to share documents -------.", "efficient|efficiently|efficiency|more efficient", 1, "word_form", 1, "Bổ nghĩa cho động từ \"share\" nên cần trạng từ."),
  p5(272, "Mr. Alvarez is responsible for the ------- of all factory equipment.", "maintenance|maintain|maintained|maintainable", 0, "word_form", 1, "Giữa \"the\" và \"of\" cần danh từ."),
  p5(273, "The survey results were more ------- than the team had expected.", "encourage|encouragement|encouragingly|encouraging", 3, "word_form", 2, "Sau \"were more\" cần tính từ: đáng khích lệ."),
  p5(274, "All employees must wear ------- identification while in the building.", "visibly|visibility|visible|vision", 2, "word_form", 1, "Đứng trước danh từ \"identification\" nên cần tính từ."),
  p5(275, "The ------- for the position of lab assistant will be interviewed next week.", "applies|application|applying|applicants", 3, "word_form", 2, "Người được phỏng vấn là ứng viên: \"applicants\"."),
  p5(276, "The accounting office ------- to the fourth floor two months ago.", "moves|moved|has moved|will move", 1, "tense", 1, "\"Two months ago\" đi với quá khứ đơn."),
  p5(277, "Since the merger, the company ------- its product range considerably.", "expands|expanded|has expanded|is expanding", 2, "tense", 2, "\"Since the merger\" đi với hiện tại hoàn thành."),
  p5(278, "Ms. Duarte ------- the keynote speech at next month's conference in Seoul.", "will be giving|gave|has given|had given", 0, "tense", 1, "\"Next month's\" là tương lai."),
  p5(279, "Your payment ------- on March 3, and a receipt was sent to you by e-mail.", "receives|received|is receiving|was received", 3, "voice", 1, "Khoản tiền được nhận, có mốc quá khứ: quá khứ đơn bị động."),
  p5(280, "The conference room is ------- at the moment, so please use the lounge.", "cleaning|being cleaned|cleaned up by|to clean", 1, "voice", 2, "Phòng đang được dọn: hiện tại tiếp diễn bị động."),
  p5(281, "The equipment that was ordered in May ------- not yet arrived.", "have|are|has|were", 2, "agreement", 2, "\"Equipment\" không đếm được nên dùng \"has\"."),
  p5(282, "Neither of the printers on the second floor ------- working properly.", "is|are|were|have been", 0, "agreement", 3, "\"Neither of\" + danh từ số nhiều đi với động từ số ít trong văn viết."),
  p5(283, "The board refused ------- the increase in advertising costs.", "approving|approve|approved|to approve", 3, "gerund_infinitive", 1, "\"Refuse\" đi với \"to\" + động từ."),
  p5(284, "The consultant recommended ------- the number of weekly reports.", "reduce|reducing|to reduce|reduced", 1, "gerund_infinitive", 2, "\"Recommend\" đi với danh động từ."),
  p5(285, "Passengers ------- to London should proceed to Gate 14.", "traveled|travel|traveling|to be traveled", 2, "participle", 2, "Rút gọn của \"who are traveling\"."),
  p5(286, "The staff were ------- by the sudden change in the schedule.", "surprised|surprising|surprise|surprisingly", 0, "participle", 1, "Nhân viên bị bất ngờ nên dùng đuôi -ed."),
  p5(287, "The application form can be downloaded ------- our Web site.", "of|by|into|from", 3, "preposition", 1, "\"Download from\": tải từ."),
  p5(288, "Ms. Ito has worked in customer service ------- more than a decade.", "since|for|during|by", 1, "preposition", 1, "\"For\" + khoảng thời gian."),
  p5(289, "The seminar was canceled ------- low enrollment.", "because|although|due to|in spite", 2, "preposition", 1, "Theo sau là cụm danh từ, nêu lý do: \"due to\"."),
  p5(290, "------- the invoice has been approved, payment will be made within ten days.", "Once|Despite|During|Whereas", 0, "conjunction", 2, "\"Once\" + mệnh đề: ngay khi đã."),
  p5(291, "The hotel was fully booked, ------- we stayed in a guesthouse nearby.", "or|but|for|so", 3, "conjunction", 1, "Vế sau là kết quả."),
  p5(292, "You will not be able to enter the site ------- you wear a safety helmet.", "if|unless|because|while", 1, "conjunction", 2, "Trừ khi đội mũ bảo hộ."),
  p5(293, "The company, ------- headquarters are in Oslo, employs 3,000 people worldwide.", "which|that|whose|who", 2, "relative_clause", 2, "Theo sau là danh từ \"headquarters\", chỉ sở hữu."),
  p5(294, "Mr. Novak prepared the entire presentation -------.", "himself|he|his|him", 0, "pronoun", 1, "Đại từ phản thân nhấn mạnh: tự mình."),
  p5(295, "The new model is ------- lighter than the previous one.", "very|so|too|significantly", 3, "comparison", 2, "Bổ nghĩa cho so sánh hơn dùng \"significantly\", không dùng \"very\", \"so\", \"too\"."),
  p5(296, "If you ------- any questions about the contract, please contact our legal team.", "had|have|will have|having", 1, "conditional", 1, "Điều kiện có thể xảy ra: vế \"if\" dùng hiện tại đơn."),
  p5(297, "------- information in this document is confidential.", "Many|Every|All|Few", 2, "determiner", 2, "\"Information\" không đếm được, động từ số ít: \"all\"."),
  p5(298, "The factory will increase ------- to meet the growing demand.", "production|promotion|protection|provision", 0, "vocabulary", 1, "\"Increase production\": tăng sản lượng."),
  p5(299, "Ms. Weber was asked to ------- the minutes of the last meeting.", "disturb|dissolve|dismiss|distribute", 3, "vocabulary", 2, "\"Distribute the minutes\": phát biên bản họp."),
  p5(300, "Applications received after the deadline will not be -------.", "concerned|considered|contained|convinced", 1, "vocabulary", 1, "\"Be considered\": được xem xét."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam10Reading = [
  // ---------- Part 6 ----------
  text("p6-37", `
To: All sales staff
From: Donovan Pierce
Date: March 2
Subject: New expense system

Beginning on April 1, all travel expenses must be submitted ---(1)--- our new online system. Paper forms will no longer be accepted.

The system is simple to use. You take a picture of each receipt with your phone, and the amount is entered automatically. ---(2)---

A training video is available on the company network. ---(3)--- you prefer to learn in person, two short sessions will be held on March 18 and March 25.

We expect that the new system will ---(4)--- the time needed for payment from three weeks to five days.`, [
    ["Chỗ trống (1)", "among | through | against | beneath", 1, "vocabulary", "", "\"Through our system\": qua hệ thống."],
    ["Chỗ trống (2)", "You then need only to choose the purpose of the expense. | Our sales have risen for the third year in a row, by six percent. | Phones may not be used during meetings. | The old forms were printed on yellow paper.", 0, "sentence_choice", "", "Bước tiếp theo sau khi chụp ảnh hóa đơn."],
    ["Chỗ trống (3)", "Even | Whether | Unless | If", 3, "linking", "", "Nếu thích học trực tiếp thì có hai buổi."],
    ["Chỗ trống (4)", "reducing | reduced | reduce | reduction", 2, "word_form", "", "Sau \"will\" dùng động từ nguyên mẫu."],
  ]),
  text("p6-38", `
Dear Ms. Lombardi,

Thank you for your interest in the position of junior architect. We were impressed by your portfolio and would like to invite you ---(1)--- an interview.

The interview will take place on Tuesday, June 10, at 2 P.M. at our main office. It will last about an hour and will be ---(2)--- by a tour of our studio. ---(3)---

Please bring two examples of recent projects. If the date does not suit you, call Ms. Haines at 555-0170 so that we can ---(4)--- another time.

We look forward to meeting you.

Marcus Feld
Feld and Associates`, [
    ["Chỗ trống (1)", "for | at | by | with", 0, "vocabulary", "", "\"Invite someone for an interview\"."],
    ["Chỗ trống (2)", "following | followed | follow | follows", 1, "voice", "", "\"Be followed by\": tiếp theo là."],
    ["Chỗ trống (3)", "The studio was painted last summer. | Most architects work long hours. | Ms. Haines has been with us since 2012 and knows the city well. | You will also have a chance to meet some of the team.", 3, "sentence_choice", "", "\"Also\" thêm một hoạt động trong buổi hẹn."],
    ["Chỗ trống (4)", "arrive | arouse | arrange | arrest", 2, "vocabulary", "", "\"Arrange another time\": sắp xếp giờ khác."],
  ]),
  text("p6-39", `
BRAMFORD (May 14) — Kestrel Foods announced yesterday that it will build a second factory in Bramford. Construction is scheduled to begin in September and ---(1)--- in about eighteen months.

The factory will produce frozen vegetables, a market that has grown ---(2)--- in recent years. According to the company, 220 jobs will be created. ---(3)---

"We considered four other towns," said chief executive Ruth Danso. "Bramford offered us the best connection to the railway, and we already know how good the people here are."

The town council has welcomed the news. It plans to improve the road to the site ---(4)--- the first machines arrive.`, [
    ["Chỗ trống (1)", "completed | completing | will be completed | is completing", 2, "tense", "", "Sẽ hoàn thành trong tương lai, bị động."],
    ["Chỗ trống (2)", "rapidly | rapid | rapidness | more rapid", 0, "word_form", "", "Bổ nghĩa cho \"has grown\" nên cần trạng từ."],
    ["Chỗ trống (3)", "Frozen food should always be kept below zero degrees. | Hiring will start in the summer of next year. | The railway was built in 1890. | Ms. Danso studied in another town.", 1, "sentence_choice", "", "Nói tiếp về việc làm: khi nào bắt đầu tuyển."],
    ["Chỗ trống (4)", "despite | that | during | before", 3, "linking", "", "Sửa đường trước khi máy móc tới; theo sau là mệnh đề."],
  ]),
  text("p6-40", `
Thank you for purchasing the Aria coffee machine. Please read these instructions ---(1)--- before using your machine for the first time.

Fill the tank with cold water and run the machine twice without coffee. This removes any dust ---(2)--- may have collected during storage.

Clean the milk container after every use. ---(3)--- The other parts can be washed in a dishwasher.

If the red light flashes, the machine needs to be cleaned from the inside. ---(4)--- this at least once every two months will keep your coffee tasting fresh.`, [
    ["Chỗ trống (1)", "careful | care | caring | carefully", 3, "word_form", "", "Bổ nghĩa cho \"read\" nên cần trạng từ."],
    ["Chỗ trống (2)", "that | who | what | it", 0, "linking", "", "Đại từ quan hệ thay cho \"dust\"."],
    ["Chỗ trống (3)", "Coffee was first grown in Ethiopia. | The machine is available in three colors. | Use warm water and a soft cloth. | Our service center is closed on Sundays.", 2, "sentence_choice", "", "Hướng dẫn cách rửa bình sữa."],
    ["Chỗ trống (4)", "Do | Doing | Done | Did", 1, "word_form", "", "Danh động từ làm chủ ngữ của \"will keep\"."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-136", `
WESTFIELD DRY CLEANING
Pick-up ticket 5518

Name: A. Okonkwo
Items: 2 suits, 3 shirts
Ready: Thursday after 4 P.M.
Paid: $41.50

Items that are not collected within 60 days will be given to charity.
Need your clothes sooner? Ask about our three-hour service ($5 extra per item).`, [
    ["When can the customer collect the clothes?", "On Wednesday morning | On Thursday at noon | On Thursday evening | At any time within three hours", 2, "detail", "", "\"Ready: Thursday after 4 P.M.\""],
    ["What is indicated about the order?", "It has already been paid for. | It includes a coat. | It will be delivered. | It was done in three hours.", 0, "detail", "", "\"Paid: $41.50.\""],
  ]),
  text("p7-137", `
Soren Dahl, 1:47 P.M.
Hi, Beth. I'm at the front desk. The visitors from Marubeni are here, but I can't find their badges.

Beth Coleman, 1:48 P.M.
They're not in the top drawer?

Soren Dahl, 1:49 P.M.
Only the ones for tomorrow.

Beth Coleman, 1:50 P.M.
Oh! I took them upstairs to add the company logo. They're still on the printer.

Soren Dahl, 1:51 P.M.
Shall I send the visitors up?

Beth Coleman, 1:52 P.M.
Security won't let them through. Give them some coffee. I'm on the stairs already.`, [
    ["What is Mr. Dahl looking for?", "Some visitors from Japan | A company logo | A printer | Some name badges", 3, "detail", "", "\"I can't find their badges.\""],
    ["At 1:52 P.M., what does Ms. Coleman mean when she writes, \"I'm on the stairs already\"?", "She has hurt herself. | She is bringing the badges. | She is waiting for the visitors upstairs. | She cannot use the elevator.", 1, "speaker_intent", "", "Cô đang mang thẻ xuống."],
  ]),
  text("p7-138", `
SUBSCRIBE TO BUSINESS WEEKLY

One year (50 issues): $95
Two years (100 issues): $160
Students: $60 a year (proof of enrollment required)

Every subscriber receives:
• full access to our Web site and archive
• a monthly report on one industry
• invitations to our online interviews with business leaders

Subscribe before October 31 and receive a leather notebook. You may cancel within the first four weeks and get all of your money back.`, [
    ["What is NOT offered to every subscriber?", "Use of the magazine's archive | A report each month | Invitations to interviews | A printed student guide", 3, "not_true", "", "Không nhắc đến cuốn hướng dẫn cho sinh viên."],
    ["What will people who subscribe in September receive?", "A gift | A lower price | Two extra issues | A free ticket", 0, "inference", "", "Đăng ký trước 31 tháng 10 được tặng sổ da."],
  ]),
  text("p7-139", `
To: Hannah Roth
From: Gilbert Moreau, Moreau Interiors
Date: February 18
Subject: Your reception area

Dear Ms. Roth,

It was a pleasure to meet you on Monday. As promised, I am sending you three designs for your reception area.

The first uses light wood and would cost about $9,000. The second includes a wall of plants. It is my personal favorite, but someone would have to water them, or you could pay us $80 a month to do it. The third is the simplest: new furniture, new lighting and a coat of paint, for under $6,000.

All three can be completed in two weeks. Since your office closes for the spring holiday from April 10 to April 24, that would be an ideal time.

Please let me have your decision by March 10 so that the furniture can be ordered in time.

Best regards,
Gilbert Moreau`, [
    ["What is the purpose of the e-mail?", "To thank a customer for a payment | To arrange a first meeting | To present some options | To announce a holiday", 2, "main_idea", "", "Gửi ba phương án thiết kế."],
    ["What is mentioned about the second design?", "It requires regular care. | It is the cheapest. | It uses light wood. | It takes the longest to build.", 0, "detail", "", "Phải có người tưới cây hoặc trả 80 đô la mỗi tháng."],
    ["Why does Mr. Moreau recommend working in April?", "Prices are lower then. | The office will be empty. | The plants will be in flower. | His team has no other work.", 1, "inference", "", "Văn phòng nghỉ lễ từ 10 đến 24 tháng 4."],
  ]),
  text("p7-140", `
SAFETY IN THE WAREHOUSE

Every month, we remind our team of one important rule. This month: the yellow lines.

The yellow lines on the floor show where forklifts drive. Please do not walk, stand or leave boxes between them, not even for a moment. Last month, a forklift had to stop suddenly because of a box, and part of its load fell. Fortunately, nobody was hurt.

If you must cross, use the marked crossings near doors 3 and 7. Look both ways, and make sure that the driver has seen you.

Drivers: use your horn at every corner, and never carry a load that is higher than your eyes.

Questions? Speak to your shift leader or to Marianne Voss, our safety officer (extension 330).`, [
    ["What do the yellow lines show?", "Where to store boxes | Where vehicles travel | Where visitors may walk | Where the exits are", 1, "detail", "", "\"The yellow lines on the floor show where forklifts drive.\""],
    ["What happened last month?", "A worker was injured. | A new forklift was bought. | A crossing was painted. | Some goods fell.", 3, "detail", "", "\"Part of its load fell.\""],
    ["What are drivers told to do?", "Make a sound at corners | Avoid doors 3 and 7 | Carry only one box | Call extension 330 every day", 0, "detail", "", "\"Use your horn at every corner.\""],
  ]),
  text("p7-141", `
MERIDIAN BANK OPENS TRAINING CENTER

Meridian Bank opened a training center in Leeds on Monday. The center, which cost $4 million, will offer courses to the bank's 6,000 employees and, from January, to small businesses in the region.

"We used to send our people to London," said Oona Farrell, the bank's head of personnel. "It was expensive, and those with young children often could not go."

The center has eight classrooms, a library and a copy of a bank branch, where new employees can practice serving customers. Actors are hired to play the customers. "Some of them are quite difficult," Ms. Farrell admits. "That is the idea."

Courses for businesses will include bookkeeping, online security and how to write a business plan. The first three months will be free. Companies can register at www.meridianbank.example/training from November 15.`, [
    ["Why did the bank build the center?", "To attract customers from London | To make training easier to attend | To replace an old branch | To earn money from courses", 1, "inference", "", "Đi London tốn kém, người có con nhỏ thường không đi được."],
    ["What is unusual about the copy of a bank branch?", "It is open to the public. | It is larger than a real one. | Actors take part in the training. | It was built by the bank's own employees.", 2, "detail", "", "\"Actors are hired to play the customers.\""],
    ["What is stated about the courses for businesses?", "They will be free at first. | They begin in November. | They are taught in London. | They are only for large companies.", 0, "detail", "", "\"The first three months will be free.\""],
  ]),
  text("p7-142", `
To: Members of the Harbor Business Club
From: Ellen Strand, Secretary
Date: August 25
Subject: Autumn program

Dear members,

I hope that you had a restful summer. Our monthly meetings will start again on September 9. --[1]--

As several of you suggested, we will meet for breakfast instead of dinner this season. Meetings will begin at 7:30 A.M. and will end promptly at 9. --[2]-- The Harbor Hotel will provide coffee and pastries for $12 a person.

Our first guest will be Theo Marchetti, who built a chain of thirty bicycle shops from a single repair stand. --[3]-- He will speak about hiring people who know more than you do.

Please register by September 5, as the hotel needs to know how many of us to expect. --[4]-- New members are always welcome, so feel free to bring a colleague.

Ellen Strand`, [
    ["What will change this season?", "The day of the week | The price of membership | The time of the meetings | The name of the club", 2, "detail", "", "Họp vào bữa sáng thay vì bữa tối."],
    ["Who is Mr. Marchetti?", "A business owner | A hotel manager | The club's secretary | A cooking teacher", 0, "detail", "", "Ông xây dựng chuỗi ba mươi cửa hàng xe đạp."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"This will allow everyone to be at work on time.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Nối tiếp câu buổi họp kết thúc đúng 9 giờ.", 2],
  ]),
  text("p7-143", `
WHY GOOD MAPS MATTER

In 2019, the port of Aldermouth asked a small company called Northline to find out why trucks were waiting so long at its gates. The port's managers expected to hear that they needed more staff or a wider road.

Northline's two researchers spent a week riding in the trucks. They discovered that the drivers, most of whom came from abroad, were using a map that had been printed before the port was extended. Nearly a third of them went to the wrong gate, turned around and joined the line a second time.

The solution cost less than a thousand dollars. A new map was drawn, with pictures instead of words, and was handed out at the last three rest stops before the port. Waiting times fell by forty percent within a month.

The port had set aside two million dollars for the project. It used part of the money to build showers for the drivers.`, [
    ["What was the original problem?", "The port did not have enough gates. | The trucks were too large. | The drivers had to wait too long. | The road was being repaired.", 2, "detail", "", "\"Why trucks were waiting so long at its gates.\""],
    ["How did the researchers find the cause?", "By traveling with the drivers | By sending out a survey | By studying photographs | By asking the port's managers", 0, "detail", "", "\"Spent a week riding in the trucks.\""],
    ["What is suggested about the solution?", "It took several years. | It was suggested by one of the drivers. | It required new staff. | It was much cheaper than expected.", 3, "inference", "", "Chưa tới một nghìn đô la, trong khi dự trù hai triệu.", 2],
  ]),
  text("p7-144", `
Ivan Petrov (10:20 A.M.) Morning, all. The customer in Lyon says that twelve of the glass doors arrived broken.

Mei Wong (10:22 A.M.) Twelve? How many did we send?

Ivan Petrov (10:23 A.M.) Sixty. They need them by Friday for the opening of the hotel.

Rosa Klein (10:25 A.M.) I have twenty in stock. We could send replacements today.

Mei Wong (10:26 A.M.) By truck, they'd arrive on Thursday evening at the earliest. That's cutting it close.

Ivan Petrov (10:27 A.M.) The customer would pay for air freight, as long as we share the cost.

Mei Wong (10:29 A.M.) Then let's do that. Rosa, can you use the wooden crates this time? I'm sure that it was the cardboard that caused the problem.

Rosa Klein (10:30 A.M.) Of course. They'll be ready to leave by two.

Ivan Petrov (10:31 A.M.) And I'll ask the customer for photographs. We'll need them for the insurance company.`, [
    ["What is the problem?", "Some goods were damaged. | A hotel has closed. | An order was too small. | A truck has been stolen.", 0, "main_idea", "", "Mười hai cửa kính bị vỡ khi đến nơi."],
    ["At 10:26 A.M., what does Ms. Wong mean when she writes, \"That's cutting it close\"?", "The doors are the wrong size. | The price is almost too high. | There would be very little time to spare. | The hotel is located very near to the airport.", 2, "speaker_intent", "", "Tối thứ Năm mới tới mà thứ Sáu đã cần: quá sát giờ."],
    ["What will be different about the new shipment?", "It will be sent by truck. | It will contain sixty doors. | It will be completely free for the customer. | It will be packed in another material.", 3, "detail", "", "Dùng thùng gỗ thay cho bìa cứng."],
    ["Why does Mr. Petrov need photographs?", "To show them to a designer | To make an insurance claim | To advertise the hotel | To choose a new supplier", 1, "detail", "", "\"We'll need them for the insurance company.\""],
  ]),
  text("p7-145", `
THE FOUR-DAY FACTORY

When Halden Tools announced in 2021 that its factory would close on Fridays, its competitors laughed. The company makes hand tools, and most of its 180 employees stand at machines. "You can answer e-mail faster," said one rival. "You cannot make a hammer faster." --[1]--

It turned out that you can. Before the change, the machines had to be warmed up every morning and cleaned every evening, which took ninety minutes a day. By working four longer days, the factory saved one full round of warming up and cleaning each week. --[2]--

Pay stayed the same, and so did the number of tools. What changed was the number of people who wanted to work there. In 2020, Halden received eleven applications for every open position. Last year, it was ninety-four. --[3]--

The plan has its critics. Some older employees find the ten-hour days tiring, and the company now lets them start later. Customers were also unhappy at first when nobody answered the phone on Fridays. --[4]-- Two people now share that job, and each has every second Friday off.

"We did not do it to be nice," says plant manager Gudrun Moe. "We did it because the numbers were right. Being nice was free."`, [
    ["How did the factory save time?", "By buying faster machines | By preparing the machines less often | By hiring more people | By making fewer different kinds of tools", 1, "detail", "", "Bớt một lượt làm nóng và vệ sinh máy mỗi tuần."],
    ["What happened after the change?", "Salaries were reduced. | Fewer tools were made. | The factory became a more popular employer. | Several competitors in the region did the same.", 2, "detail", "", "Từ 11 đơn lên 94 đơn cho mỗi vị trí."],
    ["What did the company do for some older employees?", "It allowed them to begin later. | It gave them Fridays off. | It paid them more. | It moved them to jobs in the office.", 0, "detail", "", "\"The company now lets them start later.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"That added up to an hour and a half of extra production.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Nối tiếp phần tính thời gian tiết kiệm mỗi tuần (90 phút).", 3],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-146", `
[Text 1: Notice]
CITY OF WARREN: PARKING PERMITS FOR RESIDENTS

From July 1, a permit will be needed to park on the streets in Zones A to D between 8 A.M. and 6 P.M., Monday to Saturday.

Zone A (city center): $20 a month
Zone B (station): $15 a month
Zones C and D: $8 a month

Each household may have two permits. The second one costs twice as much as the first. Visitors can use a day pass, which costs $3 and is sold at the town hall and at newsstands.

Apply online with a copy of your vehicle registration and proof of address.

[Text 2: E-mail]
To: permits@warren.example
From: Dolores Quintero
Date: June 12
Subject: Question about permits

Hello,

My husband and I live at 88 Alder Street, which is in Zone C. We each have a car, so we will need two permits.

I filled out the online form yesterday, but the page would not accept our proof of address. I tried to send our water bill as a picture. Is there another way to send it?

My second question is about my mother. She visits us every Sunday and usually stays from noon until the evening. Does she need a day pass?

Thank you for your help,
Dolores Quintero`, [
    ["What is the notice about?", "A new parking garage | A rule for parking on streets | A change in the city's bus routes | A sale of used cars", 1, "main_idea", "", "Cần giấy phép đỗ xe trên phố từ ngày 1 tháng 7."],
    ["How much will the Quinteros pay each month for their permits?", "$8 | $16 | $30 | $24", 3, "cross_reference", "", "Khu C: giấy thứ nhất 8, giấy thứ hai gấp đôi là 16, tổng 24 đô la.", 3],
    ["Where can day passes be bought?", "At newsstands | At the station | On the Web site | At police stations", 0, "detail", "", "\"Sold at the town hall and at newsstands.\""],
    ["What problem did Ms. Quintero have?", "She lost her registration. | Her form was late. | A document could not be sent. | Her street is not in any zone.", 2, "detail", "", "Trang web không nhận giấy chứng minh địa chỉ."],
    ["What will Ms. Quintero most likely be told about her mother?", "She does not need a pass on Sundays. | She must park at the town hall. | She should buy a monthly permit. | She may stay for only three hours.", 0, "cross_reference", "", "Quy định chỉ áp dụng thứ Hai đến thứ Bảy.", 3],
  ]),
  text("p7-147", `
[Text 1: Product description]
TRAILMASTER 40 BACKPACK

• 40 liters, weighs 1.1 kilograms
• Waterproof cover included
• Separate pocket for a laptop of up to 15 inches
• Back length can be adjusted
• Colors: forest green, slate gray, sunset orange
• Price: $129

Five-year guarantee on all seams and zippers. The guarantee does not cover damage caused by animals or by machine washing.

[Text 2: Customer review]
★★★☆☆
Good bag, slow delivery
Posted by Emeka O. on May 3

I bought this backpack for a two-week trip to Scotland. It rained on eleven of the fourteen days, and everything inside stayed dry. It is so light that I sometimes forgot that I was wearing it.

There are two reasons for the three stars. First, the delivery. I had ordered the gray one on March 20 and was promised it within a week. It arrived on April 9, the day before I left, and it was orange.

Second, my laptop does not fit into the pocket. It has a 16-inch screen, so I suppose that this is my own fault, but the picture on the Web site is misleading.

I have decided to keep the orange one. My friends say that they could always see me in the fog.`, [
    ["What is included with the backpack?", "A laptop | A cover for rain | A map of Scotland | A repair kit", 1, "detail", "", "\"Waterproof cover included.\""],
    ["What did Emeka like about the backpack?", "Its price | Its color choices | Its low weight | Its many pockets", 2, "detail", "", "\"It is so light ...\""],
    ["What mistake did the company make?", "It sent the wrong color. | It charged too much. | It lost the order. | It forgot to send the cover.", 0, "detail", "", "Đặt màu xám mà nhận màu cam."],
    ["Why does Emeka's laptop not fit?", "The pocket is broken. | The bag can contain only 40 liters in total. | The back length cannot be changed. | The screen is larger than the limit.", 3, "cross_reference", "", "Ngăn chỉ chứa máy tối đa 15 inch, máy của anh 16 inch.", 2],
    ["What does Emeka suggest about the orange color?", "It gets dirty easily. | It turned out to be useful. | It looks different on the Web site. | It is no longer sold.", 1, "inference", "", "Bạn bè luôn nhìn thấy anh trong sương mù."],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-148", `
[Text 1: Web page]
FERNWOOD CONFERENCE CENTER

Half day (4 hours) / Full day (8 hours)
Oak Room, up to 20 people: $120 / $200
Elm Room, up to 45 people: $180 / $320
Ash Hall, up to 120 people: $400 / $700

Extras: projector $25, video camera with operator $150, coffee and tea $4 per person
Organizations that book for the first time get 15 percent off the room price.
Cancellations are free up to 14 days before the event.

[Text 2: E-mail]
To: events@fernwood.example
From: Tobias Engel, Rhine Medical Supplies
Date: October 1
Subject: Room for October 22

Hello,

We would like to hold a training day for our sales team on Wednesday, October 22, from 9 A.M. to 5 P.M. There will be 32 participants and two trainers.

We need a projector, and coffee in the morning for everybody. We have used your center twice before and were always very satisfied.

One of our trainers uses a wheelchair. Is the room on the ground floor?

Best regards,
Tobias Engel

[Text 3: E-mail]
To: Tobias Engel
From: Simone Arndt, Fernwood Conference Center
Date: October 2
Subject: Re: Room for October 22

Dear Mr. Engel,

It is good to hear from you again. The room is available on that day, and I have reserved it for you.

It is on the first floor, but there is an elevator next to the main entrance, and the doors are wide enough for a wheelchair.

On the same day, there will be a job fair in the Ash Hall, so parking may be difficult after 10 A.M. I would advise your team to arrive early or to come by tram. The stop is two minutes away.

Kind regards,
Simone Arndt`, [
    ["Which room will Mr. Engel's group most likely use?", "The Oak Room | The Elm Room | The Ash Hall | The main entrance hall", 1, "cross_reference", "", "34 người: phòng Oak (20) quá nhỏ, Elm (45) vừa đủ.", 2],
    ["Why will Mr. Engel NOT receive a discount?", "He needs extra equipment. | He is booking too late. | His company has used the center before. | His group is too small for a discount on rooms.", 2, "cross_reference", "", "Giảm 15% chỉ cho đơn vị đặt lần đầu, còn công ty anh đã dùng hai lần.", 2],
    ["How much will the company pay for the room and the projector?", "$345 | $205 | $320 | $425", 0, "cross_reference", "", "Elm cả ngày 320 + máy chiếu 25 = 345 đô la.", 3],
    ["What does Ms. Arndt say about the room?", "It is on the ground floor. | It has its own parking area. | It is being repaired. | It can be reached by elevator.", 3, "detail", "", "\"There is an elevator next to the main entrance.\""],
    ["Why does Ms. Arndt recommend coming by tram?", "The center has no parking area. | Another event will take place. | The road will be closed. | Parking is expensive.", 1, "detail", "", "Hội chợ việc làm ở Ash Hall cùng ngày nên khó đỗ xe."],
  ]),
  text("p7-149", `
[Text 1: Memo]
To: All employees of Castell Publishing
From: Rosalind Mayer, Director
Date: April 3
Subject: Our new series

Our "Ten Minute" series of small guidebooks will start in the autumn with four titles: *Ten Minute Lunches*, *Ten Minute Repairs*, *Ten Minute Stretches* and *Ten Minute Gardens*.

We are still looking for authors for the last two. If you know someone who writes clearly and really understands the subject, please send the name to Hugo Lang by April 20. If your suggestion leads to a contract, you will receive a bonus of $300.

[Text 2: E-mail]
To: Hugo Lang
From: Ines Carvalho
Date: April 11
Subject: An author for you

Hi, Hugo,

I have someone for the series. My neighbor, Bastian Roth, has been a physiotherapist for twenty years. He writes a column for our local newspaper called "Stand Up!", and it is the first thing that I read on Saturdays.

He is a little shy about writing a whole book. I told him that the books have only ninety-six pages, and that half of that is pictures. He said that he could manage the other half.

I have attached three of his columns. Shall I give you his number?

Ines

[Text 3: Magazine review]
*Ten Minute Stretches* by Bastian Roth
Castell, 96 pages, $12

Most books about exercise make the reader feel guilty. This one makes the reader laugh and then, somehow, stand up. Mr. Roth explains twenty-four simple exercises that can be done in office clothes and without equipment. The drawings by Lola Finch are a joy.

If there is a weakness, it is the order. The exercises for the back, which most readers will want first, come at the very end.

The other three books in the series appeared at the same time, but this is the one that I have already bought twice. The first copy never came back from my colleague's desk.`, [
    ["What is the purpose of the memo?", "To announce a prize for readers | To ask for suggestions | To explain a delay | To introduce a new director", 1, "main_idea", "", "Nhờ nhân viên giới thiệu tác giả."],
    ["What is Mr. Roth's profession?", "He is a gardener. | He is a newspaper journalist. | He is a physiotherapist. | He is an illustrator.", 2, "detail", "", "\"Has been a physiotherapist for twenty years.\""],
    ["What did Ms. Carvalho most likely receive?", "An extra payment | A free book | A new contract | A newspaper column", 0, "cross_reference", "", "Gợi ý của cô thành hợp đồng, sách đã in: thưởng 300 đô la.", 3],
    ["What does the reviewer criticize?", "The price | The drawings | The length of the exercises | The arrangement of the book", 3, "detail", "", "\"If there is a weakness, it is the order.\""],
    ["When was *Ten Minute Lunches* most likely published?", "In the spring | At the same time as Mr. Roth's book | A year after Mr. Roth's book | It has not been published yet.", 1, "cross_reference", "", "\"The other three books in the series appeared at the same time.\"", 2],
  ]),
  text("p7-150", `
[Text 1: Advertisement]
BRIGHT START CLEANING

Offices, shops and medical practices
• Daily, weekly or one-time cleaning
• We bring our own equipment and use only products that are safe for people with allergies
• All of our staff are insured and have been checked

Up to 100 square meters: $60 per visit
101 to 250 square meters: $95 per visit
Over 250 square meters: please ask for an offer
Windows: $40 extra
Contracts of six months or longer: every tenth visit is free

[Text 2: E-mail]
To: office@brightstart.example
From: Dr. Amina Farah
Date: January 9
Subject: Cleaning for our practice

Hello,

I run a medical practice with two other doctors. We have 180 square meters on the second floor of 40 Linden Road. Our present cleaner is retiring at the end of the month.

We need somebody three times a week, on Mondays, Wednesdays and Fridays. It has to be after 7 P.M., when the last patients have left. We would like to sign a contract for one year.

The windows need to be cleaned only once a month.

Several of our patients have asthma, so I was very pleased to read about your products.

Kind regards,
Amina Farah

[Text 3: Note]
Friday, February 7

Dear Dr. Farah,

This is just to let you know that I found a gold earring under a chair in the waiting room this evening. I have put it in an envelope in the top drawer at reception.

The light in the small kitchen flickers. It is not dangerous, but you may want to call an electrician.

I will do the windows on Monday, if that is all right. The forecast says rain until Sunday.

Have a good weekend,
Teodor (Bright Start)`, [
    ["What is stated about Bright Start's employees?", "They have insurance. | They work only at night. | They bring keys to every office. | They are trained as nurses.", 0, "detail", "", "\"All of our staff are insured and have been checked.\""],
    ["What price will Dr. Farah most likely pay for a normal visit?", "$40 | $60 | $135 | $95", 3, "cross_reference", "", "180 mét vuông thuộc mức 101 đến 250: 95 đô la.", 2],
    ["Why did Dr. Farah find Bright Start's products suitable?", "They are inexpensive. | They work quickly. | Some of her patients have a health condition. | They are produced locally by a company in the city.", 2, "cross_reference", "", "Bệnh nhân bị hen, sản phẩm an toàn cho người dị ứng.", 2],
    ["What benefit will Dr. Farah's practice receive because of its contract?", "Free window cleaning | Some visits at no cost | A lower price per month | A cleaner who is a specialist", 1, "cross_reference", "", "Hợp đồng từ sáu tháng: cứ mười lần có một lần miễn phí.", 3],
    ["What did Teodor find?", "A piece of jewelry | A broken chair | An envelope with money | A key to a drawer", 0, "detail", "", "\"I found a gold earring under a chair.\""],
  ]),
];
