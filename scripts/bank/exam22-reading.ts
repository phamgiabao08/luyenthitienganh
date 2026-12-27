import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ hai mươi hai: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam22Part5 = [
  p5(631, "The new version of the software offers several ------- features.", "add|addition|additional|additionally", 2, "word_form", 1, "Đứng trước danh từ \"features\" nên cần tính từ."),
  p5(632, "Mr. Olsen spoke only ------- about his plans for the company.", "brief|briefly|brevity|briefer", 1, "word_form", 1, "Bổ nghĩa cho động từ \"spoke\" nên cần trạng từ."),
  p5(633, "We would like to thank you for your ------- in this matter.", "assist|assistant|assistance|assisted", 2, "word_form", 2, "Sau \"your\" cần danh từ; \"assistance\" là sự giúp đỡ, \"assistant\" là người trợ lý."),
  p5(634, "The apartment is small but very -------.", "practice|practical|practically|practicality", 1, "word_form", 1, "Sau \"is ... very\" cần tính từ."),
  p5(635, "The speaker's ------- was easy to understand, even for beginners.", "present|presentation|presenter|presented", 1, "word_form", 2, "Sau \"The speaker's\" cần danh từ chỉ bài thuyết trình."),
  p5(636, "The museum ------- more than a million visitors last year.", "welcomes|has welcomed|welcomed|will welcome", 2, "tense", 1, "\"Last year\" đi với quá khứ đơn."),
  p5(637, "Please call me when you ------- at the station.", "arrive|will arrive|arrived|arriving", 0, "tense", 2, "Sau \"when\" chỉ tương lai dùng hiện tại đơn."),
  p5(638, "By the time the doctor came, the patient ------- asleep.", "falls|has fallen|will fall|had fallen", 3, "tense", 2, "Việc xảy ra trước một việc trong quá khứ: quá khứ hoàn thành."),
  p5(639, "New employees ------- a laptop on their first day.", "give|are given|have given|are giving", 1, "voice", 1, "Nhân viên mới được phát máy tính: bị động."),
  p5(640, "The old factory is going to be ------- into apartments.", "turn|turning|turned|turns", 2, "voice", 1, "Nhà máy được biến thành căn hộ: \"be\" + quá khứ phân từ."),
  p5(641, "Ten kilometers ------- a long way to walk in this heat.", "is|are|were|have been", 0, "agreement", 3, "Một quãng đường được coi là một đơn vị nên dùng số ít."),
  p5(642, "Many of the houses in this street ------- built before 1900.", "was|is|has been|were", 3, "agreement", 1, "\"Many of the houses\" là số nhiều."),
  p5(643, "The company is thinking about ------- its logo.", "change|changed|to change|changing", 3, "gerund_infinitive", 1, "Sau giới từ \"about\" dùng danh động từ."),
  p5(644, "Ms. Moreno offered ------- the guests from the station.", "picking up|to pick up|pick up|picked up", 1, "gerund_infinitive", 1, "\"Offer\" đi với \"to\" + động từ."),
  p5(645, "Please find ------- the price list that you requested.", "enclose|enclosing|enclosure|enclosed", 3, "participle", 2, "\"Please find enclosed\": gửi kèm theo đây."),
  p5(646, "The ------- noise from the street made it hard to work.", "annoyed|annoyance|annoys|annoying", 3, "participle", 1, "Tiếng ồn gây khó chịu nên dùng đuôi -ing."),
  p5(647, "The manager is away ------- business this week.", "on|in|at|for", 0, "preposition", 2, "\"Away on business\": đi công tác."),
  p5(648, "The documents were sent to the wrong department ------- mistake.", "with|from|on|by", 3, "preposition", 1, "\"By mistake\": do nhầm lẫn."),
  p5(649, "The new rules come into force ------- immediate effect.", "with|by|at|for", 0, "preposition", 3, "\"With immediate effect\": có hiệu lực ngay."),
  p5(650, "We left the office early ------- avoid the traffic.", "so that|so as to|because of|in case", 1, "conjunction", 2, "\"So as to\" + động từ: để tránh kẹt xe."),
  p5(651, "Hardly had the meeting started ------- the telephone rang.", "when|than|then|that", 0, "conjunction", 3, "\"Hardly had ... when\": vừa mới ... thì."),
  p5(652, "The printer itself is cheap; -------, the ink is very expensive.", "therefore|besides|otherwise|however", 3, "conjunction", 1, "Hai ý trái ngược nhau: \"however\"."),
  p5(653, "Unfortunately, there is nothing ------- we can do about the delay.", "what|where|whose|that", 3, "relative_clause", 2, "Sau \"nothing\" dùng \"that\"."),
  p5(654, "Ms. Ito and ------- will represent the company at the fair.", "I|me|my|mine", 0, "pronoun", 1, "Làm chủ ngữ của câu nên dùng \"I\"."),
  p5(655, "The new printer works twice as ------- as the old one.", "quick|quickly|quicker|quickest", 1, "comparison", 2, "Bổ nghĩa cho động từ \"works\" nên cần trạng từ giữa \"as ... as\"."),
  p5(656, "Unless it ------- raining soon, the match will be canceled.", "will stop|stopped|stops|stopping", 2, "conditional", 2, "Sau \"unless\" chỉ tương lai dùng hiện tại đơn."),
  p5(657, "Mr. Cole has worked in ------- countries, including Japan and Chile.", "several|much|every|little", 0, "determiner", 1, "Trước danh từ số nhiều đếm được: \"several\"."),
  p5(658, "The company has decided to ------- its prices because of strong competition.", "lower|borrow|follow|allow", 0, "vocabulary", 1, "\"Lower its prices\": giảm giá."),
  p5(659, "The flight attendant asked passengers to ------- their seat belts.", "flatten|fasten|sharpen|soften", 1, "vocabulary", 1, "\"Fasten a seat belt\": thắt dây an toàn."),
  p5(660, "We are looking for someone with a good ------- of French.", "college|package|knowledge|message", 2, "vocabulary", 1, "\"A good knowledge of French\": vốn tiếng Pháp tốt."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam22Reading = [
  // ---------- Part 6 ----------
  text("p6-85", `
To: All employees
From: Grace Holm, Facilities
Date: December 8
Subject: Before you leave for the holidays

Our offices will be closed from December 23 to January 2. Please help us to get the building ready ---(1)--- the break.

Switch off your computer, your screen and your desk lamp before you go home on December 22. Last year, 64 screens were left on for ten days, ---(2)--- cost us more than $400.

Take all food out of the refrigerators. Anything that is still there at 4 P.M. ---(3)--- away.

---(4)--- Water them well, and move them away from the windows.

We wish you and your families happy holidays.`, [
    ["Chỗ trống (1)", "for | of | by | at", 0, "vocabulary", "", "\"Ready for the break\": sẵn sàng cho kỳ nghỉ."],
    ["Chỗ trống (2)", "what | which | that | who", 1, "linking", "", "Thay cho cả ý phía trước, sau dấu phẩy dùng \"which\"."],
    ["Chỗ trống (3)", "will throw | has thrown | is throwing | will be thrown", 3, "voice", "", "Đồ ăn sẽ bị vứt đi: bị động."],
    ["Chỗ trống (4)", "The canteen has a new menu. | Our screens are quite modern. | Do not forget your plants. | The holidays are a time for families.", 2, "sentence_choice", "", "\"Water them\" là tưới cây."],
  ]),
  text("p6-86", `
Dear Ms. Pereira,

I am a teacher at Ashfield High School, and I am organizing our Career Day on March 14. On this day, people from different professions ---(1)--- our students about their work.

One of our former students, Leon Baxter, told me that he had enjoyed his time in your laboratory very much. ---(2)--- Would you be willing to spend an hour with a group of about twenty teenagers?

You would not need to prepare a speech. The students will have questions, and they are especially ---(3)--- in what a normal day looks like. If you could bring something that they can touch, that would be ---(4)--- better.

I look forward to hearing from you.

Yours sincerely,
Bernadette Osgood`, [
    ["Chỗ trống (1)", "tell | telling | have told | to tell", 0, "tense", "", "Việc diễn ra vào ngày hội hằng năm: hiện tại đơn."],
    ["Chỗ trống (2)", "Our school was built in 1965. | He has two younger sisters. | Laboratories are often very clean. | I therefore thought of you.", 3, "sentence_choice", "", "Học sinh cũ khen phòng thí nghiệm nên cô nghĩ đến bà Pereira."],
    ["Chỗ trống (3)", "interest | interesting | interested | interestingly", 2, "word_form", "", "\"Be interested in\": quan tâm đến."],
    ["Chỗ trống (4)", "very | even | too | quite", 1, "vocabulary", "", "Trước so sánh hơn \"better\" dùng \"even\"."],
  ]),
  text("p6-87", `
HALVERTON (October 17) — The town's only cinema has been saved. More than 900 residents ---(1)--- shares at $50 each, and the previous owner agreed to sell the building to them on Friday.

The cinema had been losing money for years. The new owners want to show fewer action films and more films for families. ---(2)---, the hall will be available for concerts and school plays.

"None of us has ever run a cinema," admitted hairdresser Paula Quint, who started the campaign. "But we ---(3)--- how to make popcorn."

---(4)--- Until then, volunteers will repaint the walls and repair the seats.`, [
    ["Chỗ trống (1)", "buy | have bought | will buy | buying", 1, "tense", "", "Kết quả đến nay: hiện tại hoàn thành."],
    ["Chỗ trống (2)", "In addition | For example | Otherwise | Nevertheless", 0, "linking", "", "Kể thêm một kế hoạch nữa."],
    ["Chỗ trống (3)", "ask | forget | know | doubt", 2, "vocabulary", "", "Chưa điều hành rạp bao giờ nhưng biết làm bắp rang."],
    ["Chỗ trống (4)", "Popcorn is made from corn. | The previous owner lives in Halverton. | Action films are popular with teenagers. | The first film will be shown on December 1.", 3, "sentence_choice", "", "\"Until then\" là đến ngày chiếu phim đầu tiên."],
  ]),
  text("p6-88", `
STORING YOUR TIRES WITH US

From October to April, we will be happy to store your summer tires for you. The price is $40 for the whole period, ---(1)--- cleaning.

Each set is given a number. You will find the same number on the card that you receive from us. Please keep it in a safe place, ---(2)--- you will need it in the spring.

When we store your tires, we also check how worn they are. If they are no longer safe, we ---(3)--- you before we do anything. ---(4)---

To make an appointment for changing your tires, please call us at least a week in advance.`, [
    ["Chỗ trống (1)", "including | included | includes | inclusion", 0, "word_form", "", "\"Including cleaning\": đã gồm vệ sinh."],
    ["Chỗ trống (2)", "so | but | as | unless", 2, "linking", "", "Nêu lý do phải giữ thẻ: \"as\"."],
    ["Chỗ trống (3)", "informing | will inform | informed | have informed", 1, "tense", "", "Vế \"if\" dùng hiện tại đơn, vế chính dùng \"will\"."],
    ["Chỗ trống (4)", "Tires are made of rubber. | Our garage opens at seven. | Snow is rare in this region. | The decision is always yours.", 3, "sentence_choice", "", "Báo khách trước rồi khách tự quyết định."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-316", `
NOTICE TO ALL TENANTS

On Thursday, September 4, a film crew will be working in front of our building from 6 A.M. to 8 P.M. The street will be closed to cars, but you can use the rear entrance on Finch Lane at any time.

Please keep your windows closed while scenes are being recorded. A person in an orange vest will give you a sign.

If you would like to appear in the background of a scene, come to the lobby at 9 A.M. Wear dark clothes without any logos.`, [
    ["What will happen on September 4?", "The rear entrance will be closed. | A film will be made. | The windows will be cleaned. | A lobby will be painted.", 1, "main_idea", "", "Đoàn phim làm việc trước tòa nhà."],
    ["What are people who want to appear in a scene asked to do?", "Stand at an open window | Call the film company | Arrive at 6 A.M. | Wear certain clothes", 3, "detail", "", "Quần áo sẫm màu, không có biểu tượng."],
  ]),
  text("p7-317", `
Hugo Lenz, 1:14 P.M.
Are you still in the building?

Priya Sethi, 1:15 P.M.
Yes, on the fourth floor. What's up?

Hugo Lenz, 1:15 P.M.
I've just spilled tomato soup on my shirt. The investors are arriving at two, and I'm giving the presentation.

Priya Sethi, 1:16 P.M.
Say no more. We've got 300 company polo shirts in the storeroom, left over from the fair. What size do you wear?

Hugo Lenz, 1:17 P.M.
Large. Do they have the logo on them?

Priya Sethi, 1:18 P.M.
A small one. The investors will think that you did it on purpose.

Hugo Lenz, 1:19 P.M.
You've saved my day. I'll meet you at the storeroom in two minutes.`, [
    ["What is Mr. Lenz's problem?", "His shirt is dirty. | He has lost a presentation. | The investors have come too early. | The storeroom is locked.", 0, "main_idea", "", "Đổ súp cà chua lên áo trước giờ gặp nhà đầu tư."],
    ["At 1:16 P.M., what does Ms. Sethi mean when she writes, \"Say no more\"?", "She does not have time to talk. | She wants Mr. Lenz to be quieter. | She has understood the situation. | She does not believe Mr. Lenz.", 2, "speaker_intent", "", "Cô hiểu ngay và đề nghị áo của công ty."],
  ]),
  text("p7-318", `
BOLT AND BEAM TOOL RENTAL
Agreement no. 5582

Customer: Fabian Krol, Krol Gardening
Item: Wood chipper, type WX 40
Rental period: Friday, May 9, 8 A.M. to Monday, May 12, 8 A.M.

Price: $85 a day, weekend special (Friday to Monday): $170
Deposit: $200, to be paid back when the item is returned
Helmet and gloves: free of charge

The customer has been shown how to use the machine.
Please return it clean and with a full tank. Cleaning costs $30, and fuel is charged at $3 a liter.

Signature: F. Krol`, [
    ["How much does Mr. Krol have to pay for the rental, not including the deposit?", "$85 | $170 | $200 | $255", 1, "detail", "", "Thuê từ thứ Sáu đến thứ Hai: giá cuối tuần 170 đô la.", 2],
    ["What is stated about the machine?", "It must be cleaned before it is returned. | It may be used only together with an employee. | It has been sold to Mr. Krol. | It runs on electricity.", 0, "detail", "", "\"Please return it clean and with a full tank.\""],
  ]),
  text("p7-319", `
To: Jonas Whitfield
From: Carmela Russo
Date: July 10
Subject: While I'm away

Hi Jonas,

Thank you for looking after my customers for the next two weeks. It should be fairly quiet, but there are three things that you should know.

Alder Books will call on Monday or Tuesday about their new shelves. The wood is still being dried, so please tell them that we will deliver on July 28, not on the 21st. Mr. Alder will be annoyed for about a minute. Then he will tell you about his grandchildren, and everything will be fine.

The offer for the town library has to be sent by Friday. It is finished, but I would feel better if you looked at the figures once more. You will find it in the green folder on my desk.

If Ms. Quayle from the Hotel Bristol asks for another discount, please say no. She has already had two.

I will be in the mountains and will probably have no connection. In an emergency, you can leave a message at the hut. The number is on my calendar.

Thank you again, and help yourself to the chocolate in my drawer.

Carmela`, [
    ["Why did Ms. Russo write the e-mail?", "To give a colleague instructions | To apologize to a customer | To ask for a vacation | To recommend a hotel in the mountains", 0, "main_idea", "", "Dặn đồng nghiệp việc cần làm khi cô nghỉ phép."],
    ["What does Ms. Russo say about the shelves?", "They are too expensive. | They have been damaged. | They will be delivered late. | They are made of green wood.", 2, "detail", "", "Giao ngày 28 thay vì ngày 21 tháng 7."],
    ["What is Mr. Whitfield asked to check?", "The date of an appointment | Some numbers in an offer | A list of new books | The weather in the mountains", 1, "detail", "", "Xem lại số liệu trong báo giá cho thư viện."],
  ]),
  text("p7-320", `
WORKING AT NIGHT: ADVICE FROM OUR COMPANY DOCTOR

Our bodies are not made for working at three in the morning. With a few simple habits, however, most people can get used to it.

Light: Bright light tells your body to stay awake. Use the strong lamps in the break room during the first half of your shift. On the way home, wear sunglasses, even in the winter.

Food: Have a warm meal before midnight. After that, choose small snacks such as nuts or fruit. Stop drinking coffee at 2 A.M. at the latest. Otherwise, it will keep you awake when you finally want to sleep.

Sleep: Go to bed as soon as you get home. Turn off your phone, and tell your family and your neighbors when you sleep. One of our drivers hung a sign on his door: "Night worker sleeping. The answer is no."

Breaks: Between 3 and 5 A.M., people make the most mistakes. Take a walk of ten minutes during this time.

If you still cannot sleep after a month, come and see me. You have the right to change to the day shift for health reasons.`, [
    ["What are night workers advised to do on their way home?", "Eat a warm meal | Protect their eyes from the light | Drink some coffee | Take a long walk of at least an hour", 1, "detail", "", "Đeo kính râm, kể cả mùa đông."],
    ["What is stated about the time between 3 and 5 A.M.?", "The break room is closed. | The lamps should be turned off. | Errors are more common then. | Warm meals are served.", 2, "detail", "", "\"People make the most mistakes.\""],
    ["What can employees who still have problems after a month do?", "Take some medicine | Start their shift later | Speak to their neighbors | Ask to work during the day", 3, "detail", "", "Được đổi sang ca ngày vì lý do sức khỏe."],
  ]),
  text("p7-321", `
OLD PLANES, NEW TABLES

When an airplane has flown for about 25 years, it goes to a place that few passengers ever see. At an airfield in the east of Spain, engines, seats and computers are taken out and sold. What is left used to be scrap metal. Then Lucia Ferran came along with a truck.

Ms. Ferran had been a flight attendant for sixteen years. When her airline closed, she was allowed to take a souvenir. She chose a window, and she made a mirror out of it for her bathroom. Her friends wanted one, too. That was in 2015.

Today, her company has 17 employees. A wing becomes a conference table, an engine cover becomes a reception desk, and the small carts from which coffee was once served become cabinets. They are her best-selling product, at $900 each. Law firms like the tables. "They make an impression," she says, "and they are light. Two people can carry a table that is four meters long."

Each piece comes with a small book in which the buyer can read where the airplane has been. "One customer found out that he had gone on his honeymoon in his own desk," says Ms. Ferran.`, [
    ["What does Ms. Ferran's company do?", "It repairs old airplanes. | It makes furniture from airplane parts. | It sells tickets for historic flights. | It prints books about travel.", 1, "main_idea", "", "Cánh máy bay thành bàn, xe đẩy cà phê thành tủ."],
    ["What does the company sell most?", "Mirrors | Conference tables | Reception desks | Cabinets", 3, "detail", "", "Tủ làm từ xe đẩy cà phê, 900 đô la một chiếc."],
    ["What do customers receive with each piece of furniture?", "Information about the airplane's history | A photograph of the pilot | A small model of the airplane that was used | A ticket for a flight", 0, "detail", "", "Cuốn sách nhỏ kể máy bay đã đi những đâu."],
  ]),
  text("p7-322", `
To: All employees with a parking permit
From: Norbert Yeo, Facilities
Date: March 3
Subject: Customer parking

Last Tuesday, one of our most important customers drove around our parking lot for twenty minutes. --[1]-- In the end, he parked at the supermarket across the street and walked through the rain.

I do not want this to happen again. From March 10, the twelve spaces next to the main entrance are for customers only. --[2]-- They will be marked with blue paint this weekend.

To make up for the lost spaces, we have rented thirty places in the garage on Weaver Street, which is four minutes away on foot. --[3]-- They will be given out in the order in which I receive your e-mails. People who share a car with a colleague will be served first.

Anyone who parks in a blue space will receive a friendly reminder the first time. --[4]-- The second time, the car will be towed away, and that costs $180.`, [
    ["Why was the rule introduced?", "The parking lot has become too expensive. | A customer could not find a space. | The supermarket has complained. | Some cars were damaged.", 1, "main_idea", "", "Khách chạy vòng hai mươi phút không có chỗ đỗ."],
    ["Who will get a place in the garage first?", "Employees who live far away | Managers of departments with many customers | Visitors to the company | Employees who do not drive alone", 3, "detail", "", "Người đi chung xe được ưu tiên."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"They are covered, so your car will stay dry even in the winter.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"They\" là ba mươi chỗ trong nhà xe ở phố Weaver.", 2],
  ]),
  text("p7-323", `
LETTERS TO THE EDITOR
Your article "Meetings? No, Thanks!" (May issue)

I read Ms. Kaminski's article with great interest and, I must admit, with growing anger. She writes that most meetings are a waste of time and that a short e-mail would do. I manage a factory that makes fire trucks, and I disagree.

Of course there are bad meetings. I have slept through a few of them myself. But a bad meeting is like a bad meal: the answer is better cooking, not hunger.

We meet every morning at a quarter to seven, standing up, for exactly nine minutes. Everybody says what he or she needs from the others that day. Last fall, an electrician mentioned that a cable looked a little too short. If he had written this in an e-mail, nobody would have read it until the evening. By then, we would have built it into four vehicles.

Ms. Kaminski is right about one thing, however. Nobody should be invited who has nothing to say and nothing to learn. I have crossed my own name off the list on Thursdays.

Gerald Obi, Stoke`, [
    ["Why did Mr. Obi write the letter?", "To express a different opinion | To apply for a job at a magazine | To correct a wrong number | To advertise a product", 0, "main_idea", "", "Ông không đồng ý với bài báo chê các cuộc họp."],
    ["What is stated about the meetings at Mr. Obi's factory?", "They are held in the evening. | They take place once a week. | They are short. | They are led by an electrician.", 2, "detail", "", "Đứng họp đúng chín phút mỗi sáng."],
    ["What does Mr. Obi agree with?", "Most meetings are a waste of time. | E-mails are better than conversations. | Meetings should begin later in the day. | Only certain people should attend a meeting.", 3, "detail", "", "Ai không có gì để nói hay để học thì không cần mời.", 2],
  ]),
  text("p7-324", `
Rosalind Pike (6:05 P.M.) Bad news from Geneva. Our flight's been canceled because of the snow, and there's nothing until Sunday.

Tadeo Ruiz (6:07 P.M.) But the contract has to be signed in Milan tomorrow at three. How far is that by train?

Rosalind Pike (6:08 P.M.) Four hours. I'm standing in line at the station right now. There are about sixty people in front of me.

Annika Lund (6:10 P.M.) I'm looking at the railway's Web site. There are two seats left on the 7:39 tomorrow morning, but they aren't next to each other. And one of them is in first class.

Rosalind Pike (6:11 P.M.) I'll take what I can get. Could you book them for Owen and me?

Annika Lund (6:13 P.M.) Done. I've sent the tickets to your phone. Take warm clothes. The train crosses the Alps, and last week the heating broke down.

Tadeo Ruiz (6:14 P.M.) I'll tell the people in Milan that you might be a little late. And I'll find a hotel for you for tonight.

Rosalind Pike (6:15 P.M.) No need. We can keep our rooms. But please cancel the flight and ask for the money back.`, [
    ["What is the problem?", "A flight will not take place. | A contract contains a mistake. | A train has been delayed. | A hotel is fully booked.", 0, "main_idea", "", "Chuyến bay từ Geneva bị hủy vì tuyết."],
    ["At 6:11 P.M., what does Ms. Pike mean when she writes, \"I'll take what I can get\"?", "She would like to buy something to eat. | She will accept seats that are not ideal. | She prefers to travel in first class. | She does not want to go to Milan anymore.", 1, "speaker_intent", "", "Hai ghế không cạnh nhau cũng được."],
    ["What does Ms. Lund recommend?", "Arriving early | Traveling with little luggage | Dressing warmly | Taking a different train", 2, "detail", "", "Tàu qua dãy Alps mà tuần trước hỏng sưởi."],
    ["What is Mr. Ruiz asked to do?", "Find a hotel | Call the railway | Sign a contract | Request a refund", 3, "detail", "", "Hủy vé máy bay và xin hoàn tiền."],
  ]),
  text("p7-325", `
PAY WHAT YOU LIKE

November is the month that every hotel owner fears. The summer guests are long gone, and the winter guests have not yet arrived. In the small town of Bad Ulm, most hotel beds used to stay empty. --[1]-- Three years ago, Wolfram Egger, who owns the Hotel Post, tried something that his wife called "the end of our marriage." He crossed out the prices.

From November 3 to 30, guests at the Hotel Post decide for themselves how much they want to pay. There is an envelope in every room. --[2]-- Nobody at the reception desk looks inside while the guest is still in the house.

"The first year, I did not sleep," says Mr. Egger. In fact, the average guest paid 72 percent of the normal price. One person left four dollars and a note saying that the pillows were too soft. --[3]-- Another left twice the usual amount, because he had met his future wife at breakfast.

At first sight, 72 percent does not sound like good business. But the hotel is now full in November, when it used to have nine guests on a good day. Mr. Egger no longer has to send his employees home for a month without work. --[4]-- And half of those who come in November return in the summer, when they pay the full price.

Does he worry that people will take advantage of him? "Some do," says Mr. Egger. "But when you trust people, most of them want to show you that you were right."

The pillows, by the way, have been replaced.`, [
    ["What did Mr. Egger do three years ago?", "He bought a second hotel. | He closed his hotel for a month. | He stopped asking for a fixed price. | He dismissed some of his employees.", 2, "main_idea", "", "Tháng 11 khách tự quyết định trả bao nhiêu."],
    ["What is stated about the envelopes?", "They are opened after the guests have left. | They contain a bill with the full price of the room. | They are handed out at breakfast. | They have to be signed.", 0, "detail", "", "Không ai mở khi khách còn ở trong nhà."],
    ["What is suggested about the guest who left four dollars?", "He came back in the summer. | His complaint was taken seriously. | He met his wife at the hotel. | He could not afford to pay more.", 1, "inference", "", "Ông chê gối quá mềm và gối đã được thay.", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Eleven of them now have a job all year round.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "\"Them\" là các nhân viên khách sạn.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-326", `
[Text 1: Web page]
WALLS THAT TALK: ART FOR YOUR OFFICE

Why buy a painting when you can have a new one every season?

Small pictures (up to 60 cm): $25 a month
Medium pictures (up to 120 cm): $45 a month
Large pictures (over 120 cm): $80 a month

• The minimum rental period is six months.
• We hang the pictures for you and exchange them every three months if you wish.
• All pictures are insured. You do not pay if one is damaged.
• If you fall in love with a picture, you can buy it. Half of the rent that you have paid for it will be taken off the price.

Customers who rent five or more pictures at the same time receive a 20 percent discount.

[Text 2: E-mail]
To: hello@wallsthattalk.example
From: Dr. Cordula Steiner, Steiner Dental Practice
Date: September 16
Subject: The blue horse

Hello,

For the past six months, we have been renting two medium pictures and a small one from you, and our patients love them. People who used to stare at the floor now stare at the wall.

I am writing about the blue horse, one of the medium pictures. You are supposed to exchange it next week. Please don't! A seven-year-old boy who is afraid of the drill talks to it while I work. I would like to buy it. The price on the back is $900. We have had it for the whole six months. How much would I still have to pay?

The other two can be replaced as planned. If possible, no more pictures of fruit. One of my patients complained that they made him hungry, and he was not allowed to eat for two hours.

We are also going to open a second waiting room in October. I would need three more small pictures for it. With the ones that we already rent, that would bring us to five, even without the horse.

Kind regards,
Dr. Cordula Steiner`, [
    ["What is stated about the pictures?", "They are insured against damage. | They are painted by employees. | They have to be exchanged every month. | They can be rented for a single day.", 0, "detail", "", "\"All pictures are insured.\""],
    ["Why does Dr. Steiner want to keep the picture of the horse?", "It is worth a lot of money. | It hides a stain on the wall. | It helps one of her patients. | It was painted by a child.", 2, "detail", "", "Cậu bé sợ máy khoan nói chuyện với con ngựa."],
    ["How much will Dr. Steiner most likely still have to pay for the horse?", "$630 | $765 | $855 | $900", 1, "cross_reference", "", "Sáu tháng × 45 = 270, trừ một nửa là 135: 900 - 135 = 765 đô la.", 3],
    ["What can be concluded about Dr. Steiner's rent from October?", "It will be 20 percent lower than the usual price. | It will be the same as before. | It will include the price of a large picture. | It will be paid by her patients.", 0, "cross_reference", "", "Năm bức trở lên được giảm 20%.", 2],
    ["What does Dr. Steiner NOT want to receive?", "Pictures of animals | Large pictures | Pictures of children | Pictures of food", 3, "not_true", "", "Tranh trái cây làm bệnh nhân đói bụng."],
  ]),
  text("p7-327", `
[Text 1: Report]
MYSTERY SHOPPER REPORT

Store: Cozy Home, Fulton Street
Date of visit: Saturday, April 12, 2:15 P.M. to 2:50 P.M.

Entrance and windows: Clean and attractive. The spring decorations are lovely.

Welcome: Nobody spoke to me for eleven minutes. Three employees were standing together near the stockroom and talking about a football match.

Advice: Excellent. When I asked about curtains, a young man named Elias took me to the window so that I could see the colors in daylight. He also told me honestly that the more expensive fabric would not last longer.

Waiting time at the checkout: 9 minutes. Only one of the three registers was open, although the store was full.

Would I come back? Yes, because of Elias.

[Text 2: E-mail]
To: Marjorie Dunn, Fulton Street
From: Patrick Soto, Regional Manager
Date: April 15
Subject: Saturday's visit

Dear Marjorie,

I am sending you the report on last Saturday's visit. There is a lot in it that you can be proud of, especially the young man who gave such good advice. He has been with us for only six weeks, hasn't he? Please tell him that I was impressed. I would like him to speak about his approach at our next training day on May 7.

Two points worry me. In all of our stores, a customer should be greeted within two minutes. And whenever more than four people are waiting, a second register has to be opened. Please go over both rules with your team this week.

As for the group near the stockroom, I know that it was the day of the final. I watched it, too. But please remind everybody that customers can hear us.

We will send somebody again before the end of June. As always, I won't tell you when.

Best regards,
Patrick Soto`, [
    ["What did the mystery shopper like about the store?", "The low prices | The size of the stockroom | The background music | The seasonal decorations", 3, "detail", "", "\"The spring decorations are lovely.\""],
    ["How much longer than allowed did the shopper have to wait to be greeted?", "Two minutes | Seven minutes | Nine minutes | Eleven minutes", 2, "cross_reference", "", "Quy định hai phút mà chờ mười một phút: quá chín phút.", 3],
    ["What is suggested about Elias?", "He started to work at the store recently. | He plays football in his free time. | He works at the checkout. | He recommended the most expensive fabric.", 0, "cross_reference", "", "Người tư vấn giỏi mới vào làm sáu tuần.", 2],
    ["What will Elias be asked to do on May 7?", "Visit another store | Talk about his work | Write a report | Choose some decorations", 1, "cross_reference", "", "Ngày tập huấn 7 tháng 5, anh kể cách mình phục vụ khách.", 2],
    ["What does Mr. Soto say about the next visit?", "It will take place on May 7. | He will make it himself. | It will take longer than the last one. | It will come as a surprise.", 3, "detail", "", "\"I won't tell you when.\""],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-328", `
[Text 1: Information sheet]
TIME OUT: OUR SABBATICAL PROGRAM

Would you like to learn a language, build a boat or simply think? After five years with us, every employee of Norden Insurance can take a break.

• Length: two to six months
• Pay: 50 percent of your normal salary during the break
• Requests must be made at least eight months in advance.
• Your job will be waiting for you. You may be asked to train a replacement before you leave.
• You may not work for another company during this time.

Please send your request to your department manager.

[Text 2: E-mail]
To: Dagny Holst
From: Anselm Fierro
Date: August 20
Subject: Sabbatical

Dear Dagny,

I joined Norden seven years ago, and I have never been away for more than two weeks. Now I would like to take four months off.

My sister and her husband run a small school on an island in the Philippines. The roof was damaged in a storm, and they need somebody who can hold a hammer. I was a carpenter before I studied, as you may remember from the shelves in our kitchen.

I would like to leave at the beginning of February and come back on June 1. I know that this is a busy time for our team. Lena Brook would be able to take over most of my customers, and I would be glad to train her.

I earn $5,200 a month at the moment. With half of that, I could live there very well.

Thank you for considering my request.

Anselm

[Text 3: E-mail]
To: Anselm Fierro
From: Dagny Holst
Date: August 27
Subject: RE: Sabbatical

Dear Anselm,

What a wonderful plan! I still use those shelves every day.

I would love to say yes right away, but there is one problem. If you look at the rules again, you will see that you cannot leave in February. The earliest date would be May 1. Would that work for your sister as well? You would then be back at the beginning of September.

It might even be better for us, as Lena will be on her honeymoon in February. She has agreed to take over your customers in the spring.

If the later date is all right, please let me know by September 10, and I will prepare the papers. You do not need to worry about the rule on working for others. Helping your family without pay is not a problem.

Best wishes,
Dagny`, [
    ["Who can take part in the program?", "People who have worked there for five years | People who are over the age of 50 | People who want to study at a university | People who manage a department", 0, "detail", "", "\"After five years with us, every employee ...\""],
    ["What is indicated about Mr. Fierro?", "He was born in the Philippines. | He is a trained teacher. | He has taken a sabbatical before. | He used to work with wood.", 3, "detail", "", "Trước khi đi học ông là thợ mộc."],
    ["How much money would Mr. Fierro receive per month during his break?", "$1,300 | $2,600 | $3,900 | $5,200", 1, "cross_reference", "", "Một nửa của 5.200 đô la.", 2],
    ["Why can't Mr. Fierro leave in February?", "His request was made too late. | His sister will be away. | He has not worked there long enough. | The storms are too dangerous.", 0, "cross_reference", "", "Phải xin trước tám tháng mà ông viết ngày 20 tháng 8.", 3],
    ["If Mr. Fierro accepts the suggestion, when will he return to work?", "In May | In June | In September | In December", 2, "detail", "", "Đi từ 1 tháng 5, bốn tháng sau về."],
  ]),
  text("p7-329", `
[Text 1: Notice]
WEXFORD AIRPORT: AUCTION OF LOST PROPERTY

Every year, passengers leave about 9,000 items at our airport. What has not been claimed after six months will be sold on Saturday, October 18, at 10 A.M. in Hangar 3.

Lot 12: 40 umbrellas. Starting price: $30
Lot 27: Violin in a black case. Starting price: $120
Lot 35: 15 laptop computers, not tested. Starting price: $400
Lot 48: Set of golf clubs. Starting price: $90

You can look at all of the items from 8 A.M. on the day of the auction.
A fee of 10 percent will be added to the final price. Please pay in cash or by card, and take your purchases with you on the same day.
The money will be given to the children's hospital.

[Text 2: E-mail]
To: auction@wexford-airport.example
From: Ursula Kemp
Date: October 12
Subject: The violin

Dear Sir or Madam,

I read about your auction in the newspaper, and I could hardly believe my eyes. I think that the violin is mine.

I left it on a bench near Gate 14 in February, on my way to a concert. It was my grandmother's. I called your lost property office the next day, and again a week later, but nobody could find it. The case has a small yellow star inside the lid, which my daughter stuck there when she was four.

Could you please take a look? If it is mine, I will come and get it at once. I live only an hour away.

I am also interested in the umbrellas. I run a small theater, and we are preparing a musical in which it rains for two hours.

Yours sincerely,
Ursula Kemp

[Text 3: E-mail]
To: Ursula Kemp
From: Dermot Casey, Wexford Airport
Date: October 13
Subject: RE: The violin

Dear Ms. Kemp,

The star is there! I have taken the violin out of the auction, and it is now lying on my desk. The case had been entered in our list as "black suitcase, small," which explains why my colleagues could not find it. I apologize for this.

You can pick it up at any time between 8 A.M. and 6 P.M. Please bring your passport. There is, of course, nothing to pay.

As for the umbrellas, I am afraid that I cannot reserve them for you. But between you and me, nobody has ever offered more than the starting price for them.

With best regards,
Dermot Casey

P.S. My wife and I would love to see the musical.`, [
    ["What will happen to the money from the auction?", "It will be given to a hospital. | It will be used to repair a hangar. | It will be shared among the passengers. | It will be spent on new computers.", 0, "detail", "", "Tặng bệnh viện nhi."],
    ["Which lot has Mr. Casey removed from the auction?", "Lot 12 | Lot 27 | Lot 35 | Lot 48", 1, "cross_reference", "", "Cây vĩ cầm là lô số 27.", 2],
    ["Why was the violin not found earlier?", "It had been left on an airplane. | It had been sold by mistake. | It had been described incorrectly. | It had been taken to another airport.", 2, "detail", "", "Danh sách ghi \"vali đen, nhỏ\"."],
    ["How much will Ms. Kemp most likely pay for the umbrellas?", "$27 | $30 | $33 | $40", 2, "cross_reference", "", "Giá khởi điểm 30 cộng phí 10% = 33 đô la.", 3],
    ["What does Ms. Kemp have to show when she picks up the violin?", "A photograph | A ticket for the auction | A receipt | An identity document", 3, "detail", "", "\"Please bring your passport.\""],
  ]),
  text("p7-330", `
[Text 1: E-mail]
To: Philippa Gray, Sunfield Juices
From: Rafe Donnelly, Donnelly and Dove Advertising
Date: February 3
Subject: Four ideas

Dear Philippa,

It was a pleasure to visit your orchard last week. My team has come up with four slogans for your new apple juice:

A. Straight from the tree.
B. An apple a day, the easy way.
C. Nothing but apples.
D. Grandma would approve.

We suggest testing them on 300 people before you decide. We could have the results within two weeks, at a cost of $1,800. My personal favorite is the one that rhymes, but I have been wrong before.

Best wishes,
Rafe

[Text 2: Survey results]
SLOGAN TEST, 300 PARTICIPANTS

"I like this slogan." A: 71%, B: 64%, C: 58%, D: 39%
"I still remembered it the next day." A: 35%, B: 66%, C: 41%, D: 52%
"It fits a natural product." A: 88%, B: 47%, C: 83%, D: 60%

[Text 3: Memo]
To: All employees, Sunfield Juices
From: Philippa Gray
Date: February 24
Subject: Our new slogan

The decision has been made. Many of you thought that we would choose the slogan that people liked best. So did I. But our lawyer found out that a company in Oregon already uses it for its cider.

I then looked at the other three again. For me, the most important thing is that people believe us. We have never added sugar, water or colors to our juice. That is why I have chosen the slogan with the second-best result in the last question.

The slogan that people remembered best will not be lost. We will use it for our small bottles for schoolchildren.

The first bottles with the new labels will leave the plant on April 14. Everybody who works here will receive a case to take home. Please tell us what your neighbors say.`, [
    ["What does Mr. Donnelly recommend?", "Visiting an orchard | Asking people for their opinion | Lowering the price of a juice | Speaking to a lawyer", 1, "detail", "", "Thử bốn khẩu hiệu với 300 người."],
    ["Which slogan does Mr. Donnelly like best?", "Slogan A | Slogan B | Slogan C | Slogan D", 1, "detail", "", "Câu có vần: \"An apple a day, the easy way.\"", 2],
    ["Why was slogan A rejected?", "Too few people liked it. | It was difficult to remember. | Another company is using it. | It did not fit the product.", 2, "cross_reference", "", "Câu được thích nhất đã có công ty ở Oregon dùng.", 2],
    ["Which slogan will be printed on the new labels?", "Slogan A | Slogan B | Slogan C | Slogan D", 2, "cross_reference", "", "Kết quả thứ nhì ở câu hỏi cuối: C với 83%.", 3],
    ["What will employees receive?", "A case of juice | A small bonus | A day off | A bottle for their children", 0, "detail", "", "\"Everybody who works here will receive a case to take home.\""],
  ]),
];
