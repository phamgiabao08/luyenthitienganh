import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ ba: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam3Part5 = [
  p5(61, "The new assistant responded ------- to every question from the visitors.", "polite|politeness|politely|more polite", 2, "word_form", 1, "Bổ nghĩa cho động từ \"responded\" nên cần trạng từ \"politely\"."),
  p5(62, "Mr. Farah was praised for his ------- to detail.", "attention|attentive|attend|attentively", 0, "word_form", 1, "Sau \"his\" cần danh từ: \"attention to detail\" là cụm cố định."),
  p5(63, "The museum's latest exhibition is both educational and -------.", "entertain|entertainment|entertained|entertaining", 3, "word_form", 2, "\"Both A and B\" cần hai từ cùng loại: educational là tính từ nên chọn \"entertaining\"."),
  p5(64, "Please submit your ------- for the building's new name by May 12.", "suggest|suggestions|suggestive|suggesting", 1, "word_form", 1, "Sau \"your\" cần danh từ làm tân ngữ của \"submit\"."),
  p5(65, "The company's profits have increased ------- since the new factory opened.", "steadily|steady|steadiness|steadied", 0, "word_form", 1, "Bổ nghĩa cho \"have increased\" nên cần trạng từ."),
  p5(66, "By the time the guests arrived, the caterers ------- all of the tables.", "setting|have set|had set|will set", 2, "tense", 2, "Việc dọn bàn xong trước một việc trong quá khứ: quá khứ hoàn thành."),
  p5(67, "Ms. Bianchi ------- as the head of design since 2021.", "serves|has served|served|is serving", 1, "tense", 1, "\"Since 2021\" đi với hiện tại hoàn thành."),
  p5(68, "While the engineers ------- the bridge, traffic was sent through the tunnel.", "inspect|have inspected|were inspecting|will inspect", 2, "tense", 2, "\"While\" với một việc đang diễn ra trong quá khứ: quá khứ tiếp diễn."),
  p5(69, "All luggage must ------- at the front desk before noon.", "collect|be collected|collected|be collecting", 1, "voice", 1, "Hành lý được lấy, sau \"must\" dùng \"be\" + quá khứ phân từ."),
  p5(70, "The winning photographs ------- in the lobby throughout the month of June.", "will be displayed|will display|displayed|are displaying", 0, "voice", 2, "Ảnh được trưng bày nên cần bị động."),
  p5(71, "Neither the manager nor the assistants ------- aware of the change.", "was|were|is|has been", 1, "agreement", 3, "\"Neither A nor B\" chia theo từ gần động từ nhất: \"the assistants\", số nhiều."),
  p5(72, "The cost of the repairs ------- higher than we had expected.", "were|are|have been|was", 3, "agreement", 2, "Chủ ngữ là \"the cost\", số ít; \"of the repairs\" chỉ bổ nghĩa."),
  p5(73, "The board has decided ------- the opening of the second store.", "delay|delaying|to delay|delayed", 2, "gerund_infinitive", 1, "\"Decide\" đi với \"to\" + động từ."),
  p5(74, "Employees are encouraged to avoid ------- large files by e-mail.", "send|to send|sent|sending", 3, "gerund_infinitive", 2, "\"Avoid\" đi với danh động từ."),
  p5(75, "Anyone ------- in joining the hiking club should contact Mr. Dahl.", "interested|interesting|interest|interests", 0, "participle", 1, "Rút gọn của \"who is interested\"; người có cảm xúc dùng đuôi -ed."),
  p5(76, "The road ------- to the harbor will be closed for repairs next week.", "leads|led|leading|leader", 2, "participle", 2, "Rút gọn của \"which leads\": con đường tự dẫn tới bến cảng nên dùng -ing."),
  p5(77, "The conference rooms are located ------- the hall from the elevators.", "among|across|between|along with", 1, "preposition", 2, "\"Across the hall from\": đối diện, phía bên kia sảnh."),
  p5(78, "Refunds will be issued ------- five business days.", "since|until|within|by", 2, "preposition", 1, "Trong vòng một khoảng thời gian: \"within\"."),
  p5(79, "Ms. Ferreira is in charge ------- the company's overseas offices.", "of|for|with|to", 0, "preposition", 1, "Cụm cố định \"in charge of\": phụ trách."),
  p5(80, "------- the restaurant is small, it can serve large groups in the garden.", "Because|Despite|Unless|Although", 3, "conjunction", 1, "Hai vế đối lập, theo sau là mệnh đề nên dùng \"although\"."),
  p5(81, "The elevator will be out of service ------- the new parts arrive.", "until|by|during|despite", 0, "conjunction", 2, "Kéo dài cho đến khi, theo sau là mệnh đề: \"until\". \"By\" và \"during\" đi với danh từ."),
  p5(82, "Please keep your receipt ------- you need to exchange the item.", "in case|due to|so as|as well as", 0, "conjunction", 2, "\"In case\" + mệnh đề: phòng khi."),
  p5(83, "The architect ------- plans were selected will speak at the ceremony.", "who|whom|which|whose", 3, "relative_clause", 2, "Theo sau là danh từ \"plans\", chỉ sở hữu: bản vẽ của kiến trúc sư."),
  p5(84, "Guests may leave ------- coats with the attendant near the entrance.", "they|them|their|theirs", 2, "pronoun", 1, "Đứng trước danh từ \"coats\" nên dùng \"their\"."),
  p5(85, "This year's festival was much ------- than the organizers had predicted.", "large|larger|largest|largely", 1, "comparison", 1, "Có \"than\"; \"much\" nhấn mạnh so sánh hơn."),
  p5(86, "Had the order been placed on Monday, it ------- by now.", "arrives|will arrive|would have arrived|had arrived", 2, "conditional", 3, "\"Had the order been placed\" là dạng đảo của \"If the order had been placed\", vế chính dùng \"would have\" + quá khứ phân từ."),
  p5(87, "------- seat in the theater has a small light for reading the program.", "All|Every|Most|Several", 1, "determiner", 1, "Theo sau là danh từ số ít \"seat\" và động từ \"has\"."),
  p5(88, "The hotel offers a ------- breakfast, so guests do not have to pay extra.", "complimentary|competitive|considerable|consecutive", 0, "vocabulary", 2, "\"Complimentary\" nghĩa là miễn phí, khớp với \"do not have to pay extra\"."),
  p5(89, "Because of the holiday, deliveries will ------- on Tuesday instead of Monday.", "remain|resume|remind|resolve", 1, "vocabulary", 2, "\"Resume\": bắt đầu lại sau khi tạm dừng."),
  p5(90, "The two firms finally reached an ------- after six weeks of talks.", "appointment|assignment|agreement|arrival", 2, "vocabulary", 1, "\"Reach an agreement\": đạt được thỏa thuận."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam3Reading = [
  // ---------- Part 6 ----------
  text("p6-09", `
To: All employees
From: Martin Oduya, Human Resources
Date: January 15
Subject: Language classes

I am pleased to announce that free Spanish and Korean classes ---(1)--- in our office beginning on February 3. The classes are open to all staff, and no previous experience is required.

Each class will meet once a week for ninety minutes. ---(2)---, students should plan to spend about an hour a week on homework. ---(3)---

To register, reply to this e-mail by January 24 with the name of the class you would like to take. If more than fifteen people sign up for a class, we will open a second ---(4)---.`, [
    ["Chỗ trống (1)", "were offered | will be offered | have offered | offering", 1, "voice", "", "Lớp học được mở, bắt đầu từ ngày 3 tháng 2, tức là tương lai."],
    ["Chỗ trống (2)", "In addition | For example | Otherwise | Instead", 0, "linking", "", "Thêm một thông tin nữa về thời gian cần dành ra."],
    ["Chỗ trống (3)", "Korean is spoken by over 75 million people. | Mr. Oduya has worked here for ten years. | Textbooks will be provided at no cost. | The office will be closed on February 3.", 2, "sentence_choice", "", "Đoạn đang tả lớp học cần gì, câu về sách học nối tiếp hợp lý."],
    ["Chỗ trống (4)", "account | branch | position | section", 3, "vocabulary", "", "\"A second section\": một lớp thứ hai của cùng khóa học."],
  ]),
  text("p6-10", `
Dear Mr. Castellano,

Thank you for your letter of March 9 regarding the noise from our construction site on Willow Street. I would like to apologize for the ---(1)--- this has caused you and your neighbors.

You are right that work should not begin before 7 A.M. I have spoken with the site manager, and he has assured me that this ---(2)--- again. ---(3)--- We expect the loudest part of the project to be finished by the end of this month.

If you have any further concerns, please call me ---(4)--- at 555-0127.

Sincerely,
Joanna Reeve
Reeve and Sons Builders`, [
    ["Chỗ trống (1)", "inconvenient | inconveniently | inconvenience | more inconvenient", 2, "word_form", "", "Sau \"the\" cần danh từ."],
    ["Chỗ trống (2)", "will not happen | did not happen | has not happened | would not have happened", 0, "tense", "", "Lời hứa về sau này nên dùng tương lai."],
    ["Chỗ trống (3)", "Your letter was mailed to the wrong address. | We are now hiring experienced workers. | Willow Street was named after a tree. | We have also put up a fence to reduce the sound.", 3, "sentence_choice", "", "\"Also\" nêu thêm một biện pháp giảm tiếng ồn."],
    ["Chỗ trống (4)", "direct | directly | direction | directed", 1, "word_form", "", "Bổ nghĩa cho \"call\" nên cần trạng từ: gọi thẳng cho tôi."],
  ]),
  text("p6-11", `
HOW TO CARE FOR YOUR WOODEN TABLE

Your table was made by hand from solid oak. With a little care, it will last for ---(1)---.

Wipe the surface with a soft, slightly damp cloth. Do not use strong cleaning products, ---(2)--- they can damage the finish. If something is spilled, dry it immediately. ---(3)---

Twice a year, apply a thin layer of the oil that came with your table. Leave it overnight, and then remove any ---(4)--- oil with a dry cloth. Keep the table away from heaters and direct sunlight.`, [
    ["Chỗ trống (1)", "generations | generates | generating | generated", 0, "word_form", "", "Sau giới từ \"for\" cần danh từ: \"for generations\", qua nhiều đời."],
    ["Chỗ trống (2)", "unless | so that | as | although", 2, "linking", "", "\"As\" ở đây nghĩa là vì, nêu lý do."],
    ["Chỗ trống (3)", "Oak trees grow slowly. | Water left on the wood may leave a mark. | Chairs are sold separately. | Our store is open every day.", 1, "sentence_choice", "", "Giải thích vì sao phải lau khô ngay."],
    ["Chỗ trống (4)", "remain | remained | remains | remaining", 3, "word_form", "", "Đứng trước danh từ \"oil\": phần dầu còn lại."],
  ]),
  text("p6-12", `
FERNDALE (August 21) — Local bakery Sweet Corner has been ---(1)--- to supply bread to all twelve of the city's public schools.

The contract is worth $80,000 a year. Owner Marie Dubois said that she was surprised by the news. "We are a small family business, and we were competing ---(2)--- much larger companies," she explained.

According to the city, Sweet Corner's bread was the healthiest and the freshest. ---(3)---

To meet the new demand, Ms. Dubois ---(4)--- four more bakers next month. The first deliveries will be made on September 8.`, [
    ["Chỗ trống (1)", "choose | choosing | chosen | choice", 2, "voice", "", "\"Has been\" + quá khứ phân từ: được chọn."],
    ["Chỗ trống (2)", "against | without | toward | about", 0, "vocabulary", "", "\"Compete against\": cạnh tranh với."],
    ["Chỗ trống (3)", "School begins at eight o'clock. | It also received the highest score in a taste test by students. | Ms. Dubois was born in Ferndale. | The bakery is closed on Mondays.", 1, "sentence_choice", "", "\"Also\" thêm một lý do nữa khiến tiệm bánh được chọn."],
    ["Chỗ trống (4)", "hired | has hired | was hiring | will be hiring", 3, "tense", "", "\"Next month\" là tương lai."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-31", `
FOUND

A set of three keys on a red ring was found on the second floor of the Linden Building, near the copy machine, on Tuesday morning. There is a small plastic fish attached to the ring.

To claim them, please see Yolanda in Room 104. You will be asked to describe the largest key.`, [
    ["What is the purpose of the notice?", "To sell some keys | To help an owner get something back | To announce a repair | To describe a building", 1, "main_idea", "", "Thông báo nhặt được chùm chìa khóa và cách nhận lại."],
    ["What must a person do in Room 104?", "Pay a small fee | Make a copy | Show an identity card | Give a description", 3, "detail", "", "\"You will be asked to describe the largest key.\""],
  ]),
  text("p7-32", `
Eun-ji Park, 4:41 P.M.
Are you still at the office? I left the Harmon contract on my desk.

Luis Vega, 4:43 P.M.
Just leaving. Do you need it tonight?

Eun-ji Park, 4:44 P.M.
Yes. I'm meeting them for breakfast at 7:30, and the office doesn't open until 8.

Luis Vega, 4:46 P.M.
I live two streets from you.

Eun-ji Park, 4:47 P.M.
You're a lifesaver! I'll be home by six.

Luis Vega, 4:48 P.M.
OK. It's the blue folder, right?

Eun-ji Park, 4:49 P.M.
That's the one. Thank you so much.`, [
    ["Why does Ms. Park need the contract tonight?", "She has an early meeting. | She wants to correct a mistake. | She is leaving on vacation. | She must send it by e-mail.", 0, "detail", "", "Cô gặp khách lúc 7:30 sáng, trước khi văn phòng mở cửa."],
    ["At 4:46 P.M., what does Mr. Vega most likely mean when he writes, \"I live two streets from you\"?", "He would like to have breakfast with her. | He needs a ride home. | He can bring the contract to her. | He knows the way to the office.", 2, "speaker_intent", "", "Nhà gần nên anh sẵn sàng mang hợp đồng đến cho cô."],
  ]),
  text("p7-33", `
WINDMERE SKI LODGE
Winter Special

Stay three nights between January 6 and February 10 and get the fourth night free!

Your stay includes:
• Breakfast for two each morning
• Use of the indoor pool and hot tub
• A free ride to the ski area every thirty minutes

Ski lessons and equipment can be arranged at the front desk for an additional charge. This offer cannot be used on weekends or together with any other discount. Book by December 20 at www.windmere.example.`, [
    ["What is included in the offer?", "Ski lessons | Transportation to the slopes | Dinner | The use of ski equipment", 1, "detail", "", "\"A free ride to the ski area.\" Bài học và dụng cụ phải trả thêm tiền."],
    ["What is true about the offer?", "It is available on Saturdays. | It can be combined with other discounts. | It must be booked by a certain date. | It is only for groups.", 2, "not_true", "", "\"Book by December 20.\" Hai ý đầu trái với thông báo."],
  ]),
  text("p7-34", `
To: Tanya Brooks
From: Orders, Maple and Thread
Date: October 4
Subject: Your order 77185

Dear Ms. Brooks,

Thank you for shopping with us. Your order has been divided into two packages.

Package 1: Wool blanket (gray). Sent today. It should reach you by October 8.
Package 2: Two cotton pillowcases (white). These are being sewn now and will leave our workshop on October 11.

You will not be charged for the second delivery. If you would rather receive everything together, please let us know by the end of today, and we will hold the blanket until the pillowcases are ready.

Maple and Thread`, [
    ["Why was the order divided?", "The packages were too heavy. | One address was incorrect. | Some items were damaged. | Some items are not finished.", 3, "detail", "", "\"These are being sewn now\": vỏ gối đang được may."],
    ["What is Ms. Brooks told about the second package?", "She will pay nothing extra for delivery. | It contains a blanket. | It was sent today. | It must be collected in person.", 0, "detail", "", "\"You will not be charged for the second delivery.\""],
    ["What should Ms. Brooks do if she wants one delivery?", "Wait until October 11 | Contact the company today | Cancel the blanket | Pay a fee", 1, "detail", "", "\"Please let us know by the end of today.\""],
  ]),
  text("p7-35", `
NOTICE TO RESIDENTS OF HOLLOWAY COURT

Recycling rules will change on March 1. Until now, all recycling has gone into one large bin. From March, there will be three: blue for paper, green for glass, and yellow for plastic and metal.

Why the change? The city now charges buildings when different materials are mixed together. Last month alone, Holloway Court paid $240. If this continues, the cost will have to be added to your rent.

Please rinse bottles and flatten boxes. Pizza boxes with food on them cannot be recycled and belong in the regular trash. A chart with pictures will be placed above the bins, and a copy will be left at every door this weekend.`, [
    ["What will be different from March 1?", "Trash will be collected more often. | Residents will pay more rent. | Materials will have to be separated. | A large bin will be added for boxes.", 2, "main_idea", "", "Thay một thùng chung bằng ba thùng theo loại."],
    ["What is suggested about Holloway Court last month?", "It was charged because of mixed recycling. | It had no recycling bins. | It raised the rent. | It received an award from the city.", 0, "inference", "", "Thành phố tính phí khi rác trộn lẫn, tháng trước tòa nhà trả 240 đô la."],
    ["Which item should NOT be put in the new bins?", "A glass jar | A flattened box | A metal can | A dirty pizza box", 3, "not_true", "", "\"Pizza boxes with food on them cannot be recycled.\""],
  ]),
  text("p7-36", `
MEET OUR STAFF: Desmond Achebe

If you have ever called our help line late at night, you have probably spoken to Desmond. He has worked the night shift at Clearwater Bank for eleven years, and he would not change it for anything.

"People who call at 2 A.M. really need help," he says. "They've lost a card in a foreign country, or they've seen a payment they don't recognize. When they hang up, they feel better. That's a good job."

During the day, Desmond teaches piano to children in his neighborhood. Three of his students have gone on to study music at university. In May, he will play at the bank's anniversary party, so come and hear him for yourself.`, [
    ["What does Mr. Achebe like about his job?", "The short hours | Being able to help people | The chance to travel | Working with children", 1, "inference", "", "\"When they hang up, they feel better. That's a good job.\""],
    ["What is mentioned about Mr. Achebe's students?", "Some of them study music at a higher level. | Some of them work at the bank. | They will perform in May. | They call him at night.", 0, "detail", "", "\"Three of his students have gone on to study music at university.\""],
    ["What are readers invited to do?", "Take piano lessons | Apply for a job | Call the help line | Attend a celebration", 3, "detail", "", "Đến nghe anh chơi đàn ở tiệc kỷ niệm của ngân hàng."],
  ]),
  text("p7-37", `
To: Kitchen staff
From: Bruno Keller, Head Chef
Date: June 2
Subject: Friday

As you know, a health inspector will visit us this month. We have not been told the date, but the last three visits were all on a Friday. --[1]-- So let's be ready by the end of this week.

Everything in the refrigerators must have a label with a date. Anything older than three days has to go. --[2]-- Ahmed has kindly agreed to check the cold room, and I will do the shelves myself.

One more thing. The floor behind the ovens is hard to reach, and it was the only problem mentioned in last year's report. --[3]-- I have hired a cleaning company to take care of it on Thursday night after we close.

Our score last year was 96 out of 100. --[4]-- I would love to see a perfect one.

Bruno`, [
    ["Why does Mr. Keller expect a visit on a Friday?", "An inspector told him the date. | Previous visits took place on that day. | The restaurant is closed on other days. | The law requires it.", 1, "inference", "", "\"The last three visits were all on a Friday.\""],
    ["What will happen on Thursday night?", "An area behind some ovens will be cleaned. | A refrigerator will be replaced. | Ahmed will check the cold room. | The restaurant will close early.", 0, "detail", "", "Công ty vệ sinh đến dọn sàn phía sau lò sau giờ đóng cửa."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"If you are not sure how old something is, throw it away.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Nối tiếp câu nói về đồ ăn quá ba ngày trong tủ lạnh.", 2],
  ]),
  text("p7-38", `
THE QUIET SUCCESS OF THE FOLDING BICYCLE

When Hanne Olsen showed her folding bicycle at a trade fair in 2014, only one store placed an order. It was for six. Last year, her company sold 48,000 of them.

What changed? "Trains," says Ms. Olsen. In 2017, the national railway stopped allowing full-size bicycles during rush hour. Overnight, thousands of commuters needed something they could carry on board. Hers weighs nine kilograms and folds in eleven seconds.

The company still makes every bicycle in the small town of Vejby, where it employs 130 people. Moving production abroad would be cheaper, Ms. Olsen admits, but she likes to walk through the factory each morning. "If a customer writes to me about a loose screw, I can find out who tightened it," she says, "and we can both learn something."`, [
    ["What is indicated about the folding bicycle in 2014?", "It attracted little interest. | It won a prize. | It was sold only in train stations. | It weighed more than it does now.", 0, "inference", "", "Chỉ có một cửa hàng đặt sáu chiếc."],
    ["Why did sales of the bicycle grow?", "Its price was reduced. | It was advertised on trains. | A new factory was opened abroad. | A railway changed its rules.", 3, "detail", "", "Đường sắt không cho mang xe đạp cỡ thường vào giờ cao điểm."],
    ["What does Ms. Olsen suggest about keeping production in Vejby?", "It saves money. | It is required by law. | It helps the company improve quality. | It is only temporary.", 2, "inference", "", "Cô có thể tìm ra người làm lỗi và cùng rút kinh nghiệm.", 3],
  ]),
  text("p7-39", `
Fatima Noor (10:02 A.M.) Good morning. We have a visitor problem. The group from Osaka arrives at 1 P.M. today, not tomorrow.

Greg Tully (10:04 A.M.) Today? The meeting room is being painted until three.

Fatima Noor (10:05 A.M.) I know. Could we use the training center?

Sofia Marin (10:07 A.M.) It's free, but the projector there hasn't worked since last week. I can bring mine.

Fatima Noor (10:08 A.M.) That would be great, Sofia. Greg, what about the factory tour?

Greg Tully (10:10 A.M.) The machines are being serviced this afternoon, so there won't be much to see. How about doing that tomorrow morning instead?

Fatima Noor (10:12 A.M.) They fly home at noon tomorrow, but the factory is on the way to the airport. That could work.

Greg Tully (10:13 A.M.) Then I'll tell the floor manager to expect us at nine.

Sofia Marin (10:14 A.M.) And lunch? They'll have been traveling all morning.

Fatima Noor (10:15 A.M.) Already taken care of. The sandwiches will be here by 12:45.`, [
    ["What is the problem?", "Some visitors are coming earlier than expected. | A flight has been canceled. | A tour guide is ill. | Some machines have broken down.", 0, "main_idea", "", "Nhóm khách đến hôm nay chứ không phải ngày mai."],
    ["What will Ms. Marin provide?", "Some sandwiches | A projector | A ride to the airport | A meeting room", 1, "detail", "", "Máy chiếu ở trung tâm đào tạo bị hỏng, cô sẽ mang máy của mình."],
    ["When will the factory tour probably take place?", "At 1 P.M. today | At 3 P.M. today | At 9 A.M. tomorrow | At noon tomorrow", 2, "inference", "", "\"I'll tell the floor manager to expect us at nine\", vào sáng mai."],
    ["At 10:15 A.M., what does Ms. Noor most likely mean when she writes, \"Already taken care of\"?", "She has eaten lunch. | She has booked a restaurant. | The visitors will bring their own food. | She has ordered food.", 3, "speaker_intent", "", "Bánh mì sẽ được giao trước 12:45."],
  ]),
  text("p7-40", `
OLD POST OFFICE TO BECOME ARTS CENTER

BRIGHAM (May 3) — After standing empty for nine years, the old post office on Station Road will open its doors again. The city council voted last night to turn the 1911 building into a center for the arts. --[1]--

The plan includes a theater with 180 seats on the ground floor and studios for painters and musicians above. Residents will be able to rent the studios by the hour. --[2]--

Some council members had argued that the building should be sold. A hotel company had offered $2 million for it. --[3]-- However, more than 4,000 people signed a letter asking the city to keep it in public hands. "We listened," said council leader Ruth Amari.

The work will cost $3.4 million. Half of that will come from the national government, and a local family has promised $500,000. The city will cover the rest. --[4]-- If all goes well, the first performance will be held in the fall of next year.`, [
    ["What did the council decide to do?", "Sell a building to a hotel company | Build a new post office | Change the use of an old building | Move a theater to Station Road", 2, "main_idea", "", "Biến bưu điện cũ thành trung tâm nghệ thuật."],
    ["The phrase \"cover\" in paragraph 4 is closest in meaning to", "hide | pay for | report on | protect", 1, "vocabulary", "", "\"Cover the rest\": trả phần chi phí còn lại."],
    ["What is suggested about the residents of Brigham?", "Many of them did not want the building to be sold. | They will use the studios free of charge. | They voted for a hotel. | They raised $2 million.", 0, "inference", "", "Hơn 4.000 người ký tên đề nghị giữ tòa nhà."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"There will also be a small café with a view of the river.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "\"Also\" nối tiếp đoạn liệt kê những gì trung tâm sẽ có.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-41", `
[Text 1: Advertisement]
LAKESHORE BOAT RENTALS
Open May to September, 8 A.M. to 6 P.M.

Kayak (1 person): $15 an hour
Rowboat (up to 4 people): $25 an hour
Sailboat (up to 5 people): $60 an hour, license required
Motorboat (up to 8 people): $90 an hour, license required

Life jackets are included. A deposit of $50 is required for every boat and will be returned at the end of your rental. Rent for three hours and get the fourth hour free.

[Text 2: E-mail]
To: rentals@lakeshore.example
From: Paula Jensen
Date: July 9
Subject: Saturday

Hello,

I would like to rent a boat this Saturday from 10 A.M. to 2 P.M. There will be four of us: my husband, our two teenage children and me. None of us has a boating license, but we have all rowed before.

My son has his own life jacket, so we will need only three. Also, could you tell me whether dogs are allowed? Ours is small and loves the water.

We visited last August and had a wonderful time, although it was very hot. Is there anywhere to buy cold drinks near the dock?

Thank you,
Paula Jensen`, [
    ["What is stated in the advertisement?", "Boats can be rented all year. | Life jackets cost extra. | Every customer must pay a deposit. | Kayaks can hold two people.", 2, "not_true", "", "\"A deposit of $50 is required for every boat.\""],
    ["Which boat will Ms. Jensen most likely rent?", "The kayak | The rowboat | The sailboat | The motorboat", 1, "cross_reference", "", "Bốn người, không ai có bằng lái thuyền: thuyền chèo."],
    ["How much will Ms. Jensen pay for the rental, not including the deposit?", "$25 | $50 | $100 | $75", 3, "cross_reference", "", "Thuê bốn giờ, giờ thứ tư miễn phí: 3 × 25 = 75 đô la.", 3],
    ["What is indicated about Ms. Jensen?", "She has rented from Lakeshore before. | She has a boating license. | She does not own a dog. | She works at the lake.", 0, "inference", "", "\"We visited last August and had a wonderful time.\""],
    ["What does Ms. Jensen ask about?", "The weather | The size of the boat | Whether her pet can come | How to get to the dock", 2, "detail", "", "\"Could you tell me whether dogs are allowed?\""],
  ]),
  text("p7-42", `
[Text 1: Job advertisement]
EVENTS COORDINATOR
Rosewood Gardens

We are looking for an organized and friendly person to plan weddings, concerts and company events in our gardens.

Requirements:
• At least two years of experience in event planning
• Excellent written and spoken English
• Willingness to work on weekends from April to October
• A driver's license

Knowledge of a second language is helpful but not necessary. Send your résumé and the names of two former employers to Judith Crane at jcrane@rosewood.example by February 28. Interviews will be held in the week of March 10.

[Text 2: E-mail]
To: Judith Crane
From: Mateo Silva
Date: February 25
Subject: Events coordinator

Dear Ms. Crane,

I am writing to apply for the position of events coordinator. For the past four years, I have worked at the Grand Pacific Hotel, where I plan about thirty conferences a year. Before that, I was a waiter in the hotel's restaurant, so I understand what happens behind the scenes.

I speak English and Portuguese fluently. I am used to working on weekends and actually enjoy it. I do not have a driver's license yet, but I am taking lessons, and my test is on March 3.

My résumé is attached, along with contact details for my current manager. She knows that I am applying. I will be in Brazil for a family wedding from March 8 to March 15, but I would be happy to talk by video.

Sincerely,
Mateo Silva`, [
    ["What is true about the position?", "It is for the winter only. | It involves some weekend work. | It requires two languages. | It is at a hotel.", 1, "not_true", "", "\"Willingness to work on weekends from April to October.\" Ngôn ngữ thứ hai không bắt buộc."],
    ["Which requirement does Mr. Silva NOT meet yet?", "Experience in planning events | Good English | Willingness to work on weekends | A driver's license", 3, "cross_reference", "", "Anh đang học lái, ngày 3 tháng 3 mới thi."],
    ["What did Mr. Silva forget to include?", "The name of a second employer | His résumé | A photograph | His telephone number", 0, "cross_reference", "", "Quảng cáo yêu cầu tên hai nơi từng làm, anh chỉ gửi liên hệ của quản lý hiện tại.", 3],
    ["In the e-mail, the phrase \"used to\" in paragraph 2 is closest in meaning to", "tired of | paid for | accustomed to | interested in", 2, "vocabulary", "", "\"Be used to\" + -ing: đã quen với."],
    ["Why might Mr. Silva need a video interview?", "He does not own a car. | He will be abroad when interviews are held. | He works at night. | He lives far from the gardens.", 1, "cross_reference", "", "Phỏng vấn vào tuần 10 tháng 3, lúc anh đang ở Brazil từ ngày 8 đến 15."],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-43", `
[Text 1: Web page]
CITY WALKS: Guided tours of Port Allen

Harbor Walk: 2 hours, daily at 10 A.M., $18
Street Food Walk: 3 hours, Friday and Saturday at 5 P.M., $45 (food included)
Old Houses Walk: 90 minutes, Tuesday and Thursday at 2 P.M., $15
Night Stories Walk: 2 hours, Saturday at 9 P.M., $20 (not suitable for children)

Tours take place in all weather. Groups of ten or more receive a private guide.

[Text 2: E-mail]
To: City Walks
From: Akira Sato
Date: September 2
Subject: Group booking

Hello,

Twelve members of my company will be visiting Port Allen from Wednesday, September 17, to Friday, September 19. We are in meetings every day until 4 P.M., but we would like to do something together before we leave on Saturday morning.

Two of us do not eat meat. Would that be a problem?

Akira Sato

[Text 3: E-mail]
To: Akira Sato
From: Bettina Cruz, City Walks
Date: September 3
Subject: Re: Group booking

Dear Mr. Sato,

Thank you for thinking of us. There is one tour that fits your schedule perfectly, and I have reserved it for your group. It will not be a problem to serve vegetable dishes to two of your colleagues. Please tell us at least three days before the tour if there are any other food needs.

Your guide will be Nico, who grew up in the market district. He will meet you at the fountain in Market Square. Wear comfortable shoes and bring an umbrella, just in case!

Bettina Cruz`, [
    ["What is mentioned about the tours on the Web page?", "They are canceled when it rains. | They all include food. | They are the same length. | They take place even in bad weather.", 3, "not_true", "", "\"Tours take place in all weather.\""],
    ["What tour will Mr. Sato's group most likely take?", "The Harbor Walk | The Street Food Walk | The Old Houses Walk | The Night Stories Walk", 1, "cross_reference", "", "Rảnh sau 4 giờ chiều thứ Sáu, sáng thứ Bảy đã về, và thư trả lời nói về đồ ăn."],
    ["Why will the group have its own guide?", "It has more than ten people. | It paid an extra fee. | Its members speak Japanese. | It asked for Nico.", 0, "cross_reference", "", "Nhóm 12 người; nhóm từ mười người trở lên có hướng dẫn riêng.", 2],
    ["On what date will the tour take place?", "September 3 | September 17 | September 19 | September 20", 2, "cross_reference", "", "Tour ẩm thực có vào thứ Sáu và thứ Bảy; nhóm ở đến thứ Sáu, ngày 19.", 3],
    ["What does Ms. Cruz recommend?", "Arriving early | Eating before the tour | Bringing a camera | Wearing suitable shoes", 3, "detail", "", "\"Wear comfortable shoes.\""],
  ]),
  text("p7-44", `
[Text 1: Invoice]
BELLWOOD OFFICE SUPPLY
Invoice 3306, April 12
Customer: Tern Architects

Desk lamp, black: 6 at $32 = $192
Whiteboard, large: 2 at $85 = $170
Office chair, gray: 4 at $140 = $560
Delivery: free (orders over $500)
Total: $922

Payment is due within 30 days. Items may be returned within 14 days of delivery in their original boxes.

[Text 2: E-mail]
To: service@bellwood.example
From: Lena Fischer, Tern Architects
Date: April 18
Subject: Invoice 3306

Hello,

Our order arrived this morning. Everything looks good except for two things. First, one of the whiteboards has a long scratch across the middle. Second, we received four blue chairs instead of the gray ones we ordered. Actually, my colleagues like the blue ones better, so we would be happy to keep them.

Could you please replace the whiteboard? We have a presentation on April 25 and would like to have it by then.

Lena Fischer

[Text 3: E-mail]
To: Lena Fischer
From: Sam Whitlock, Bellwood Office Supply
Date: April 18
Subject: Re: Invoice 3306

Dear Ms. Fischer,

I am very sorry about both mistakes. A new whiteboard will leave our warehouse tomorrow and should be with you by April 22. Our driver will take the damaged one away at the same time, so please leave it near the door.

I am glad that you like the chairs. The blue ones are normally $15 less than the gray ones, so I will send you a corrected invoice today.

Sam Whitlock`, [
    ["Why did Tern Architects pay nothing for delivery?", "It is a new customer. | The order was late. | It spent more than $500. | It collected the items itself.", 2, "detail", "", "\"Delivery: free (orders over $500).\""],
    ["What is the problem with one of the whiteboards?", "It is damaged. | It is too small. | It is the wrong color. | It was not delivered.", 0, "detail", "", "\"One of the whiteboards has a long scratch.\""],
    ["When will Bellwood's driver most likely visit Tern Architects?", "On April 12 | On April 18 | On April 19 | By April 22", 3, "cross_reference", "", "Bảng mới đến trước ngày 22, tài xế lấy bảng hỏng cùng lúc."],
    ["By how much will the total on the invoice be reduced?", "$15 | $60 | $85 | $140", 1, "cross_reference", "", "Bốn ghế, mỗi ghế rẻ hơn 15 đô la: 4 × 15 = 60.", 3],
    ["What is suggested about the chairs?", "They will be returned. | They are uncomfortable. | They will stay at Tern Architects. | They were ordered by mistake.", 2, "cross_reference", "", "Khách muốn giữ ghế xanh và cửa hàng đồng ý."],
  ]),
  text("p7-45", `
[Text 1: Notice]
RIDGEVIEW APARTMENTS: Community Room

Residents may reserve the community room for private events.

Monday to Thursday: $40
Friday and Sunday: $60
Saturday: $90

The room holds 50 people. Music must be turned off by 10 P.M. Please leave the room clean; otherwise, a fee of $75 will be charged. Residents who have lived here for more than five years pay half price.

[Text 2: Form]
COMMUNITY ROOM RESERVATION

Name: Gloria Mensah
Apartment: 12F
Resident since: 2015
Date of event: Saturday, November 8
Time: 6:00 P.M. to 11:00 P.M.
Number of guests: 35
Purpose: Mother's 70th birthday
Do you need tables and chairs? Yes, 5 tables, 36 chairs

[Text 3: E-mail]
To: Gloria Mensah
From: Kurt Adler, Building Manager
Date: October 20
Subject: Your reservation

Dear Ms. Mensah,

The room is yours on November 8. Please remember the rule about music. You are welcome to stay until 11, but the families upstairs have young children.

There is one small problem. We have plenty of tables, but only thirty of our chairs are in good condition at the moment. I have ordered more, but they will not arrive until the middle of November. Would you be able to bring a few of your own?

Finally, you can pick up the key from my office on Friday, November 7, before 5 P.M. Please give your mother my best wishes.

Kurt Adler`, [
    ["What will happen if the room is not left clean?", "The resident will have to pay a fee. | The resident cannot use it again. | The key will be kept. | The event will be canceled.", 0, "detail", "", "\"A fee of $75 will be charged.\""],
    ["How much will Ms. Mensah most likely pay for the room?", "$90 | $60 | $45 | $30", 2, "cross_reference", "", "Thứ Bảy 90 đô la, cô ở từ 2015 (hơn năm năm) nên trả một nửa.", 3],
    ["What must happen at 10 P.M. on November 8?", "The guests must leave. | The key must be returned. | The tables must be removed. | The music must stop.", 3, "cross_reference", "", "Nhạc phải tắt trước 10 giờ, khách vẫn được ở đến 11 giờ."],
    ["How many chairs will Ms. Mensah need to bring?", "5 | 6 | 30 | 36", 1, "cross_reference", "", "Cần 36 ghế, tòa nhà chỉ có 30 chiếc dùng được.", 2],
    ["What does Mr. Adler tell Ms. Mensah to do on November 7?", "Collect a key | Order some chairs | Clean the room | Pay a deposit", 0, "detail", "", "\"You can pick up the key from my office on Friday, November 7.\""],
  ]),
];
