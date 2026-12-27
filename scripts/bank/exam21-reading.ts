import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ hai mươi mốt: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam21Part5 = [
  p5(601, "The company's ------- into Asia has been a great success.", "expand|expansion|expansive|expanded", 1, "word_form", 1, "Sau \"The company's\" cần danh từ: sự mở rộng."),
  p5(602, "Please wear ------- shoes when you visit the building site.", "suit|suitable|suitably|suitability", 1, "word_form", 1, "Đứng trước danh từ \"shoes\" nên cần tính từ."),
  p5(603, "Mr. Dietrich answered all of the journalists' questions -------.", "honest|honesty|honestly|more honest", 2, "word_form", 1, "Bổ nghĩa cho động từ \"answered\" nên cần trạng từ."),
  p5(604, "The theater regrets the ------- of tonight's performance.", "cancel|canceled|cancels|cancellation", 3, "word_form", 1, "Sau \"the\" và trước \"of\" cần danh từ: việc hủy."),
  p5(605, "The new manager is very ------- about the future of the company.", "optimist|optimism|optimistic|optimistically", 2, "word_form", 2, "Sau \"is very\" cần tính từ: lạc quan."),
  p5(606, "I ------- you the documents as soon as I get back to the office.", "sent|have sent|will send|was sending", 2, "tense", 2, "\"As soon as\" + hiện tại đơn chỉ tương lai, nên vế chính dùng \"will\"."),
  p5(607, "The price of electricity ------- twice since January.", "goes up|went up|will go up|has gone up", 3, "tense", 2, "\"Since January\": hiện tại hoàn thành."),
  p5(608, "When Ms. Rossi joined the company in 2010, it ------- only twelve employees.", "has|had|has had|will have", 1, "tense", 1, "\"In 2010\" là quá khứ: quá khứ đơn."),
  p5(609, "Your luggage will be ------- to your room shortly.", "bring|bringing|brings|brought", 3, "voice", 1, "Hành lý được mang lên phòng: bị động."),
  p5(610, "The name of the winner ------- at the end of the evening.", "announced|has announced|was announced|was announcing", 2, "voice", 2, "Tên người thắng được công bố: bị động ở quá khứ."),
  p5(611, "The sound of the machines ------- too loud for a conversation.", "were|was|are|have been", 1, "agreement", 2, "Chủ ngữ là \"the sound\", số ít."),
  p5(612, "Either the director or one of her assistants ------- always available.", "are|is|were|have been", 1, "agreement", 3, "\"Either ... or\": chia theo chủ ngữ gần nhất, \"one\"."),
  p5(613, "Would you mind ------- these boxes to the second floor?", "carry|to carry|carrying|carried", 2, "gerund_infinitive", 1, "\"Mind\" đi với danh động từ."),
  p5(614, "The company plans ------- three more stores next year.", "open|opening|opened|to open", 3, "gerund_infinitive", 1, "\"Plan\" đi với \"to\" + động từ."),
  p5(615, "Anyone ------- in the position should contact Ms. Blake.", "interest|interesting|interested|interests", 2, "participle", 1, "Rút gọn của \"who is interested in\"."),
  p5(616, "The talk was so ------- that several people fell asleep.", "bored|boredom|bore|boring", 3, "participle", 1, "Bài nói gây buồn chán nên dùng đuôi -ing."),
  p5(617, "The report is divided ------- three main parts.", "into|onto|through|across", 0, "preposition", 1, "\"Divide into\": chia thành."),
  p5(618, "Please lean the ladder ------- the wall.", "against|among|about|above", 0, "preposition", 2, "\"Lean something against\": dựa vào."),
  p5(619, "The guided tour costs $20 ------- person.", "per|among|of|with", 0, "preposition", 1, "\"Per person\": mỗi người."),
  p5(620, "------- our competitors raise their prices, we will not do so.", "Even if|As if|Such as|In case of", 0, "conjunction", 2, "\"Even if\": cho dù đối thủ tăng giá."),
  p5(621, "Ms. Tanaka speaks ------- only Japanese but also Korean.", "not|nor|neither|no", 0, "conjunction", 1, "\"Not only ... but also\"."),
  p5(622, "------- the meeting was over, everybody went to lunch.", "After|During|Despite|Unless", 0, "conjunction", 1, "Theo sau là mệnh đề chỉ thời gian; \"during\" chỉ đi với danh từ."),
  p5(623, "The customer to ------- I spoke this morning was very friendly.", "whom|who|which|whose", 0, "relative_clause", 3, "Sau giới từ \"to\", thay cho người: \"whom\"."),
  p5(624, "The chef cooks for the guests, but he never eats with -------.", "they|their|them|theirs", 2, "pronoun", 1, "Sau giới từ dùng tân ngữ \"them\"."),
  p5(625, "The more carefully you plan, the ------- mistakes you will make.", "few|fewer|fewest|less", 1, "comparison", 2, "\"The more ..., the fewer ...\"; \"mistakes\" đếm được nên không dùng \"less\"."),
  p5(626, "If I ------- more time, I would take a language course.", "have|had|will have|have had", 1, "conditional", 1, "Vế chính dùng \"would\": vế \"if\" dùng quá khứ đơn."),
  p5(627, "We have two meeting rooms: one is free, and ------- is being cleaned.", "the other|another|others|other", 0, "determiner", 2, "Cái còn lại trong hai cái: \"the other\"."),
  p5(628, "The store offers free delivery on orders that ------- $50.", "except|accept|excite|exceed", 3, "vocabulary", 2, "\"Exceed\": vượt quá 50 đô la."),
  p5(629, "Ms. Lang will ------- as your guide during the factory tour.", "save|solve|survive|serve", 3, "vocabulary", 2, "\"Serve as\": làm nhiệm vụ của."),
  p5(630, "The company is facing a ------- of qualified engineers.", "storage|shortage|passage|message", 1, "vocabulary", 2, "\"A shortage of\": sự thiếu hụt."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam21Reading = [
  // ---------- Part 6 ----------
  text("p6-81", `
To: All departments
From: Winston Hobbs, Purchasing
Date: June 3
Subject: Ordering office supplies

Until now, every department has ordered its own pens, paper and folders. This has led to 14 different suppliers and a great deal of paperwork. From July 1, all orders will therefore be ---(1)--- through our office.

You will find an order form on our internal Web site. Please fill it in ---(2)--- the 20th of each month, and your supplies will be delivered to your desk five days later. ---(3)---

We expect that this will save the company about $9,000 a year. ---(4)---, you will no longer have to compare prices yourselves.`, [
    ["Chỗ trống (1)", "make | making | made | makes", 2, "voice", "", "Đơn hàng được đặt: \"will be made\"."],
    ["Chỗ trống (2)", "by | in | since | among", 0, "vocabulary", "", "Hạn chót điền mẫu: \"by the 20th\"."],
    ["Chỗ trống (3)", "Our office has a view of the park. | Some pens are more expensive than others. | One of the suppliers was founded in 1980. | If you need something urgently, just give us a call.", 3, "sentence_choice", "", "Nối với cách đặt hàng mỗi tháng một lần."],
    ["Chỗ trống (4)", "However | Moreover | Otherwise | Instead", 1, "linking", "", "Thêm một lợi ích nữa: \"moreover\"."],
  ]),
  text("p6-82", `
Dear Ms. Oakley,

Ten years ago this month, you walked into our shop on Bell Street and bought a blue teapot. We know this because you were our very first ---(1)---.

We would like to celebrate our anniversary with you. On Saturday, May 17, there will be coffee and cake from 2 P.M. to 6 P.M., and our potters ---(2)--- how a cup is made. ---(3)---

If you would like to try it yourself, please let us know in advance, as the ---(4)--- of places is limited.

We hope to see you there.

Rose and Edmund Tate
Tate Ceramics`, [
    ["Chỗ trống (1)", "customer | supplier | employee | neighbor", 0, "vocabulary", "", "Người đầu tiên vào tiệm mua ấm trà."],
    ["Chỗ trống (2)", "showed | have shown | will show | showing", 2, "tense", "", "Ngày 17 tháng 5 sắp tới: tương lai."],
    ["Chỗ trống (3)", "The teapot was made of clay. | There will also be a small gift for every guest. | Our shop is closed on Mondays. | Bell Street was named after a mayor.", 1, "sentence_choice", "", "Kể thêm chương trình của buổi kỷ niệm."],
    ["Chỗ trống (4)", "numeral | numerous | numbers | number", 3, "word_form", "", "\"The number of places is\": danh từ số ít."],
  ]),
  text("p6-83", `
WEXHAM (April 2) — The town library will be open on Sundays from next month, even though no staff will be there. Visitors over 16 can ---(1)--- the building with their library card and a code. They borrow and return books at a machine.

The idea comes from Denmark, ---(2)--- hundreds of libraries work in this way. "People often ask us whether the books will be stolen," said library director Owen Pugh. "In Denmark, the opposite ---(3)---. People take better care of things when they are trusted."

---(4)--- If there is a problem, visitors can speak to a security company by pressing a red button.`, [
    ["Chỗ trống (1)", "enter | leave | build | describe", 0, "vocabulary", "", "Vào tòa nhà bằng thẻ và mã số."],
    ["Chỗ trống (2)", "which | where | who | that", 1, "linking", "", "Thay cho \"in Denmark\", chỉ nơi chốn."],
    ["Chỗ trống (3)", "happen | to happen | has happened | happening", 2, "tense", "", "Kết quả đến nay: hiện tại hoàn thành."],
    ["Chỗ trống (4)", "The library owns 60,000 books. | Sunday is a popular day for walks. | Mr. Pugh likes to read detective stories. | Cameras have been installed in all of the rooms.", 3, "sentence_choice", "", "Câu sau nói tiếp về an ninh."],
  ]),
  text("p6-84", `
RETURNING YOUR RENTAL CAR

Please bring the car back to the same station at the ---(1)--- time. If you are late, please call us. A delay of up to thirty minutes is free of charge.

The tank must be full. ---(2)---, we will charge you for the missing fuel and a service fee of $15.

Remove all of your belongings, and check under the seats. ---(3)--- Last month alone, we found eleven umbrellas and a wedding ring.

If our office is closed, park the car in row D and ---(4)--- the key into the box next to the door.`, [
    ["Chỗ trống (1)", "agree | agreeing | agreed | agreement", 2, "word_form", "", "Giờ đã thỏa thuận: quá khứ phân từ làm tính từ."],
    ["Chỗ trống (2)", "Otherwise | Therefore | Similarly | Besides", 0, "linking", "", "Nếu bình xăng không đầy thì bị tính tiền."],
    ["Chỗ trống (3)", "The seats can be moved forward. | It is surprising what people leave behind. | Our cars are cleaned every day. | Umbrellas are sold at the station.", 1, "sentence_choice", "", "Câu sau kể những thứ tìm thấy trong xe."],
    ["Chỗ trống (4)", "fall | lift | hold | drop", 3, "vocabulary", "", "\"Drop the key into the box\": thả chìa khóa vào hộp."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-301", `
GOOD NEWS FOR FRIDAYS

From June 6, a food truck will be parked in our courtyard every Friday from 11:30 A.M. to 1:30 P.M. The truck will change from week to week: Mexican on June 6, Indian on June 13, Greek on June 20.

The canteen will be closed on Fridays. Our cooks will use the time to test new recipes.

You can pay in cash or by card, but not with your canteen card.`, [
    ["What is being announced?", "The opening of a restaurant | A series of cooking courses | A new place to buy lunch | Higher prices in the canteen", 2, "main_idea", "", "Xe bán đồ ăn trong sân mỗi thứ Sáu."],
    ["What is stated about payment?", "The canteen card cannot be used. | Only cash is accepted. | Meals have to be paid for in advance. | Employees receive a discount.", 0, "detail", "", "\"But not with your canteen card.\""],
  ]),
  text("p7-302", `
Ophelia Grant, 3:31 P.M.
The flowers for tonight's reception have arrived. They're orange.

Desmond Lowe, 3:32 P.M.
Orange? I ordered white ones.

Ophelia Grant, 3:33 P.M.
I've called the shop. They mixed up our order with a birthday party, and they have no white ones left today.

Desmond Lowe, 3:35 P.M.
The guests will be here at six. It'll have to do.

Ophelia Grant, 3:36 P.M.
We could change the tablecloths. There are some dark green ones in the storeroom. That would look nice with orange.

Desmond Lowe, 3:37 P.M.
Great thinking. Could you ask somebody from the kitchen to help you?

Ophelia Grant, 3:38 P.M.
Already on my way.`, [
    ["At 3:35 P.M., what does Mr. Lowe mean when he writes, \"It'll have to do\"?", "He wants to order again. | He accepts the situation. | He thinks that the work is finished. | He is pleased with the color.", 1, "speaker_intent", "", "Không kịp đổi hoa nên đành dùng hoa cam."],
    ["What does Ms. Grant suggest?", "Buying some white flowers | Calling the guests | Moving the reception to the kitchen | Using different tablecloths", 3, "detail", "", "Khăn trải bàn xanh đậm hợp với màu cam."],
  ]),
  text("p7-303", `
FEEDBACK FORM

Course: Writing better reports
Trainer: Fiona McAllister
Date: February 20
Participant: Renzo Barbieri

(1 = poor, 5 = excellent)
Content: 5
Trainer: 5
Materials: 4
Room: 2
Length of the course: 3

What did you like best?
The exercise in which we had to cut a report of three pages down to ten sentences. I have already used this at work.

What should be improved?
We were fourteen people in a room for ten, and the heating could not be turned down. One day is also not enough. I would have liked to practice more.`, [
    ["What was Mr. Barbieri least satisfied with?", "The trainer | The materials | The room | The exercises", 2, "detail", "", "Phòng chỉ được 2 điểm: chật và nóng."],
    ["What does Mr. Barbieri suggest about the course?", "It should be longer. | It should be more difficult. | It should have more participants. | It should be offered online.", 0, "detail", "", "\"One day is also not enough.\""],
  ]),
  text("p7-304", `
To: Helga Brandt, Purchasing Director
From: Tarek Aydin
Date: September 29
Subject: Visit to the towel factory

Dear Helga,

I am back from Izmir, and I would like to give you a short summary before our meeting on Thursday.

The factory is cleaner and more modern than I had expected. About 130 people work there, most of them for more than ten years. I was allowed to walk around freely and to speak to anybody I wanted. Their towels are thicker than those of our present supplier, and they cost 8 percent less.

There is one weak point. They have never worked for a customer of our size. At the moment, they could make 20,000 towels a month for us, and we need 35,000. The owner, Mr. Demir, would buy additional machines if we signed a contract for three years.

I would suggest starting with a smaller order for our six hotels on the coast. If everything goes well, we can talk about the rest in the spring.

I have brought two towels with me. Please wash them at home as often as you can, and tell me what you think.

Best regards,
Tarek`, [
    ["What is the purpose of the e-mail?", "To place an order for towels | To report on a business trip | To apply for a job at a factory | To complain about a supplier", 1, "main_idea", "", "Tóm tắt chuyến thăm xưởng khăn ở Izmir."],
    ["What problem does Mr. Aydin mention?", "The factory cannot produce enough. | The towels are too expensive. | The machines are very old. | The workers have little experience.", 0, "detail", "", "Xưởng làm được 20.000 khăn mà cần 35.000."],
    ["What does Mr. Aydin recommend?", "Signing a contract for three years | Visiting the hotels on the coast | Looking for another factory | Beginning with a limited order", 3, "detail", "", "Đặt trước cho sáu khách sạn ven biển."],
  ]),
  text("p7-305", `
HOW WE HANDLE COMPLAINTS

A customer who complains is doing us a favor. For every person who tells us about a problem, there are many others who say nothing and simply do not come back.

1. Listen. Let the customer finish, even if you already know the answer.
2. Thank the customer. This surprises most people, and it changes the tone of the conversation.
3. Apologize once. Five apologies sound like an excuse.
4. Solve the problem on the spot if you can. Every employee may spend up to $50 on a solution without asking a supervisor: a refund, a dessert, a taxi.
5. Write it down. The list of complaints is discussed every Monday. Last year, eleven customers told us that they could not read the menu in the evening. We now have brighter lamps.

If a customer shouts at you or insults you, you do not have to put up with it. Call the manager on duty, and step aside.`, [
    ["Where do the readers most likely work?", "At a hospital | At a restaurant | At a taxi company | At a lamp store", 1, "inference", "", "Có món tráng miệng và khách không đọc được thực đơn.", 2],
    ["What are employees allowed to do without permission?", "Change the menu | Take home food that is left over | Spend a certain amount of money | Ask a customer to leave", 2, "detail", "", "Tối đa 50 đô la để giải quyết vấn đề."],
    ["What is suggested about many customers who do not complain?", "They are satisfied with the service. | They tell their friends about the problem. | They speak to a manager later. | They never return.", 3, "inference", "", "Họ im lặng rồi không quay lại nữa."],
  ]),
  text("p7-306", `
FRESH BREAD AT THREE IN THE MORNING

When the last bakery in Sankt Veit closed, the 900 people of the village had to drive eleven kilometers for their bread. Leopold Mair, a baker from the next town, had an idea. He could not afford to open a second shop, but he could afford a machine.

It stands next to the fire station, it is as tall as a door, and it is filled twice a day. For $3, you get a loaf that was baked no more than ten hours ago. Whatever has not been sold by the evening goes to a farmer, who feeds it to his pigs.

"I thought that the older people would hate it," says Mr. Mair. "They were the first to come. They meet there at seven, and they talk for half an hour." What he had not expected at all were the customers at night. Truck drivers, nurses and police officers now buy a quarter of all the bread. One of them left a note on the machine: "You saved my shift."

Mr. Mair has since put up four more machines. He has also had to solve a small problem. In January, the doors froze. They are now warmed by the heat of the lamps.`, [
    ["Why did Mr. Mair choose a machine?", "He had too much bread left over every evening. | A second shop would have cost too much. | The fire station had asked for one. | He did not want to work at night.", 1, "detail", "", "\"He could not afford to open a second shop.\""],
    ["What surprised Mr. Mair?", "The number of customers at night | The price of the machine | The complaints of older people | The opinion of a farmer", 0, "detail", "", "Tài xế, y tá, cảnh sát mua một phần tư số bánh."],
    ["What happens to bread that is not sold?", "It is given to truck drivers. | It is sold at half price the next day. | It is fed to animals. | It is returned to the bakery.", 2, "detail", "", "Bác nông dân lấy cho lợn ăn."],
  ]),
  text("p7-307", `
To: All employees
From: Saskia de Wit, Human Resources
Date: April 28
Subject: Working from abroad

Many of you have asked whether you can work for a few weeks from a house by the sea or from your parents' home in another country. --[1]-- From June, the answer is yes, for up to 20 working days a year.

You may choose any country in which we have an office. For all other countries, the tax rules are too complicated. --[2]-- You will find the list of our 14 locations on the last page of this memo.

Please send me your request at least six weeks in advance. --[3]-- I have to apply for an insurance document for you, and some offices work slowly in the summer.

You must be available to your team for at least five hours a day during normal office hours in Rotterdam. --[4]-- If you are in Singapore, that may mean having your meetings after dinner.

And one request from your colleagues: please choose a neutral background for your video calls. Nobody in the office wants to see palm trees in February.`, [
    ["What is the memo about?", "A chance to work in another country | Extra vacation days for employees | A new office in Singapore | Technical problems with video calls", 0, "main_idea", "", "Được làm việc ở nước khác tối đa 20 ngày một năm."],
    ["What is stated about the countries that employees can choose?", "They must be close to Rotterdam. | The company must have an office there. | They must be in the same time zone. | The employee must have family there.", 1, "detail", "", "\"Any country in which we have an office.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"I know that this sounds like a long time.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"This\" là việc phải báo trước sáu tuần.", 2],
  ]),
  text("p7-308", `
WHY I LISTEN TO THE QUESTIONS, NOT THE ANSWERS
By Tamsin Holt, founder of Holt Logistics

In twenty-two years, I have interviewed about 1,400 people. For the first ten years, I did it like everybody else. I asked where they saw themselves in five years, and they told me what they had read in a book the night before.

Today, I ask only one question: "What would you like to know about us?" Then I wait. Some people look at their shoes. Some ask about the vacation days, which is fine. But a few begin to ask real questions. Why did our sales fall in 2019? Which customer is the most difficult? What would I change if I had a free hand?

Somebody who asks such things has done some homework. More importantly, he or she will go on asking after we have signed the contract. Two years ago, a young woman wanted to know why our trucks came back empty from Lyon. Nobody had ever asked. She works for us now, and our trucks come back full.

I have made mistakes with this method, of course. One man asked brilliant questions for an hour, and it turned out that he worked for a competitor.`, [
    ["What is the text mainly about?", "Choosing new employees | Writing a good book | Finding new customers | Planning better truck routes", 0, "main_idea", "", "Cách bà phỏng vấn người xin việc."],
    ["What does Ms. Holt say about the interviews in her first ten years?", "She asked only one question. | She spoke to very few people. | She heard answers that had been prepared. | She did not enjoy them at all.", 2, "detail", "", "Người ta nói lại điều vừa đọc trong sách tối hôm trước."],
    ["What did the young woman help the company to do?", "Keep its most difficult customer | Open an office in Lyon | Improve its contracts | Make better use of its trucks", 3, "inference", "", "Xe từ Lyon về trước kia trống, nay đầy hàng.", 2],
  ]),
  text("p7-309", `
Imani Brooks (12:42 P.M.) Don't turn around, but the woman at table nine is Cordelia Webb from the Evening Post.

Matteo Greco (12:43 P.M.) The restaurant critic? Are you sure?

Imani Brooks (12:44 P.M.) She's writing in a small notebook under the table. And she's ordered four main courses for two people.

Matteo Greco (12:45 P.M.) No pressure, then.

Yusra Hamdi (12:46 P.M.) The fish isn't as good today as it was yesterday. Should I tell her that it's sold out?

Matteo Greco (12:47 P.M.) Yes, please. Recommend the lamb instead. And treat her like everybody else. She hates special attention.

Imani Brooks (12:49 P.M.) Too late. The boss has just brought her a bottle of wine and asked for a photograph.

Matteo Greco (12:50 P.M.) Oh no. I'll come out and get him back into the office. Yusra, how long does the lamb need?

Yusra Hamdi (12:51 P.M.) Twelve minutes.

Matteo Greco (12:52 P.M.) Take fifteen. It has to be perfect.`, [
    ["Who most likely is the woman at table nine?", "A journalist | A photographer | The owner of the restaurant | A famous cook", 0, "inference", "", "Nhà phê bình ẩm thực của tờ Evening Post."],
    ["At 12:45 P.M., what does Mr. Greco most likely mean when he writes, \"No pressure, then\"?", "He is happy that the restaurant is empty. | He expects the guest to be easy to please. | He feels that the team has to do very well. | He wants everybody to work more slowly.", 2, "speaker_intent", "", "Nói mỉa: có nhà phê bình thì ai cũng căng thẳng.", 3],
    ["What will Ms. Hamdi tell the guest?", "That the lamb is cold | That a dish is not available | That the wine is free | That the table is reserved", 1, "detail", "", "Nói món cá đã hết."],
    ["What will Mr. Greco do next?", "Take a photograph | Open a bottle of wine | Cook some fish | Speak to his boss", 3, "detail", "", "Ra ngoài kéo ông chủ về văn phòng."],
  ]),
  text("p7-310", `
A TOWN WITH ITS OWN MONEY

In Weldon Bay, you can pay for your haircut in dollars, or you can pay in herons. The heron is a colorful banknote with a picture of the bird that lives in the harbor. One heron is worth one dollar, and it is accepted by 214 stores, restaurants and workshops. Outside the town, it is worth nothing at all. --[1]--

And that, says Harriet Moss, is exactly the point. "If you spend a hundred dollars at a supermarket chain, most of it leaves town the same night," explains the former teacher, who had the idea in 2016. --[2]-- "A heron has nowhere to go. The baker gives it to the carpenter, the carpenter gives it to the dentist, and the dentist buys a cake."

The beginning was difficult. The first notes were printed on cheap paper, and many of them did not survive the washing machine. --[3]-- The local bank refused to have anything to do with them. Today, it exchanges them at its own counter, because so many customers asked for it.

About 400,000 herons are now in use. A university has studied the effect, and it came to the conclusion that small businesses in Weldon Bay earn 7 percent more than those in similar towns. --[4]--

There is one problem that nobody had expected. Tourists love the notes so much that they take them home and hang them on the wall. Ms. Moss does not mind. "Somebody who pays a dollar for a heron and never spends it," she says, "has just given us a dollar."`, [
    ["What is the main purpose of the herons?", "To attract tourists | To keep money in the town | To protect a rare bird | To replace credit cards", 1, "main_idea", "", "Tiền này ra khỏi thị trấn thì không tiêu được."],
    ["What is stated about the bank?", "It was the first to support the idea. | It is managed by Ms. Moss. | It prints the notes. | It has changed its attitude.", 3, "detail", "", "Lúc đầu từ chối, nay đổi tiền ngay tại quầy."],
    ["What did a university find out?", "Local businesses benefit from the notes. | Prices in the town have risen by 7 percent. | Too many notes have been printed. | Tourists spend more than residents.", 0, "detail", "", "Doanh nghiệp nhỏ ở đó kiếm nhiều hơn 7%."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"They are now made of a stronger material.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Nối với những tờ tiền hỏng trong máy giặt.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-311", `
[Text 1: Web page]
ORCHARD EXPRESS: FRUIT FOR YOUR OFFICE

Small basket (up to 10 people): $28
Medium basket (up to 25 people): $49
Large basket (up to 50 people): $89

We deliver every Monday and Thursday before 9 A.M. You can choose one or two deliveries a week. Customers who take two deliveries a week receive a 10 percent discount.

If you would like to change your order or skip a delivery, please tell us at least two working days in advance. Otherwise, we will have to charge you the full price.

What is in the basket depends on the season. If there is something that you do not like, we will be happy to replace it.

[Text 2: E-mail]
To: service@orchard.example
From: Nadine Foster, Lakeside Software
Date: Tuesday, July 8
Subject: Changes to our order

Hello,

We have been getting your medium basket every Monday since March, and it has become the high point of our week. By Tuesday noon, however, everything is gone, even the lemons. Our team has grown from 22 to 38 people in the past few months.

From next week, we would therefore like to have the basket for larger groups, and on both days, please.

There is one more thing. Nobody here eats the pears. They always sit there until Friday and look sad. Could we have more grapes instead?

Our office will be closed from August 4 to 8, so please do not deliver anything that week.

Finally, one of my colleagues would like to know where your cherries come from. He says that they taste like the ones in his grandmother's garden.

Kind regards,
Nadine Foster`, [
    ["What is stated about Orchard Express?", "It delivers in the morning. | It sells only to large companies. | It has its own garden. | It is closed in the summer.", 0, "detail", "", "Giao trước 9 giờ sáng thứ Hai và thứ Năm."],
    ["How much does Lakeside Software pay for a basket at the moment?", "$28 | $49 | $89 | $98", 1, "cross_reference", "", "Đang lấy giỏ cỡ vừa giá 49 đô la.", 2],
    ["How much will Lakeside Software most likely pay per week from now on?", "$80.10 | $98.00 | $160.20 | $178.00", 2, "cross_reference", "", "2 × 89 = 178, giảm 10% còn 160,20 đô la.", 3],
    ["What can be concluded about the week of August 4?", "Lakeside Software will have to pay the full price. | Lakeside Software will not be charged. | Two baskets will be delivered on Monday. | The baskets will contain no pears.", 1, "cross_reference", "", "Cô báo trước gần một tháng, trong khi chỉ cần hai ngày làm việc.", 3],
    ["What does Ms. Foster ask the company to do?", "Deliver the fruit earlier | Send some recipes | Reduce the price of the basket | Leave out one type of fruit", 3, "detail", "", "Bỏ lê, thêm nho."],
  ]),
  text("p7-312", `
[Text 1: Invitation]
FIFTY YEARS OF CASTOR PUMPS

We would be delighted to celebrate with you on Friday, June 13.

2:00 P.M. Tour of the factory
3:30 P.M. Coffee and cake in the old machine hall
4:30 P.M. Speech by Adelheid Castor, daughter of the founder
6:00 P.M. Boat trip on the lake with dinner on board
10:30 P.M. Return to the harbor

Please let us know by May 23 whether you will be able to come and whether you would like to bring a guest.

We have reserved rooms at the Seehof Hotel at a special price of $95 a night (single) and $120 a night (double). Please mention the word "Pump" when you book.

A bus will take you from the hotel to the factory at 1:30 P.M. and from the harbor back to the hotel.

[Text 2: E-mail]
To: anniversary@castor.example
From: Roderick Vane
Date: May 19
Subject: June 13

Dear Ms. Castor,

Thank you for your invitation. My father bought his first pump from your father in 1978, and it is still working in our garden. Of course I will come, and my wife will come with me.

Our train does not arrive until ten minutes to three, so we will unfortunately miss the beginning. We will take a taxi directly from the station and should be with you in time for the cake.

I have to admit that I get seasick very easily, even on a lake. Would it be possible for me to have dinner on land? I do not want to spoil anybody's evening. My wife, on the other hand, is already looking forward to the boat.

We have booked a room at the Seehof for one night.

I will bring an old photograph of our two fathers, standing next to that pump. Perhaps you would like to show it during your speech.

With kind regards,
Roderick Vane`, [
    ["What is being celebrated?", "A company's anniversary | The opening of a factory | A family wedding | The retirement of a founder", 0, "main_idea", "", "Năm mươi năm công ty Castor Pumps."],
    ["What part of the program will the Vanes miss?", "The tour | The coffee | The speech | The boat trip", 0, "cross_reference", "", "Tàu đến lúc 2:50 nên lỡ phần thăm nhà máy lúc 2 giờ.", 2],
    ["How much will the Vanes most likely pay for their hotel room?", "$95 | $120 | $190 | $240", 1, "cross_reference", "", "Hai vợ chồng, một đêm, phòng đôi: 120 đô la.", 2],
    ["What is indicated about Mr. Vane?", "He works for Castor Pumps. | He has sold an old pump. | He has never been to the factory. | He feels unwell on boats.", 3, "detail", "", "\"I get seasick very easily.\""],
    ["Who can be seen in the photograph that Mr. Vane will bring?", "Ms. Castor and Mr. Vane | Two employees standing in front of the factory | The founder of the company and a customer | Mr. Vane and his wife", 2, "cross_reference", "", "Cha cô Castor là người sáng lập; cha ông Vane là khách mua máy bơm.", 3],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-313", `
[Text 1: Tracking information]
PARCEL 88 2071 553
From: Kyoto Paper Arts, Japan
To: Blackwood Stationery, Cardiff

May 6, 4:10 P.M. Kyoto: picked up
May 8, 9:25 A.M. Osaka: left the airport
May 9, 7:40 P.M. London: arrived at the airport
May 10, 8:15 A.M. London: held at customs, invoice missing
May 14, 2:30 P.M. London: released by customs
May 16, 10:05 A.M. Cardiff: delivery attempted, nobody at the address
May 17, 8:00 A.M. Cardiff: waiting at the parcel center, to be collected by May 24

[Text 2: E-mail]
To: service@globepost.example
From: Eleri Blackwood
Date: May 17
Subject: Parcel 88 2071 553

Dear Sir or Madam,

I am waiting for a parcel with handmade paper from Japan. Your Web site says that your driver was here yesterday and that nobody was there. That is not correct. My shop was open all day, and two of us were standing behind the counter. No card was left, either.

I suspect that the driver went to our old address. We moved from Castle Street to Mill Lane in March. I told the sender about this, but perhaps the label was wrong.

The paper is meant for a wedding. The couple will come to my shop on May 21 to pick up their invitations, and I need two days to print them. I therefore cannot wait much longer.

I do not have a car, and your parcel center is 12 miles away. Could you please bring the parcel to Mill Lane?

Yours faithfully,
Eleri Blackwood

[Text 3: E-mail]
To: Eleri Blackwood
From: Lowri Evans, Globe Post
Date: May 18
Subject: RE: Parcel 88 2071 553

Dear Ms. Blackwood,

I have looked into the matter, and you were right about the address. The label shows the old one. Our driver rang the bell of a dentist, who was closed on that day.

Normally, we charge $9 for a second delivery to a different address. As you have had so much trouble, we will not do so this time. The parcel will be with you tomorrow morning before ten.

May I suggest that you ask your supplier to correct the address? In addition, the parcel would have arrived four days earlier if all of the papers had been attached to it.

We wish the couple all the best.

Kind regards,
Lowri Evans`, [
    ["Where did the driver try to deliver the parcel on May 16?", "At the parcel center | On Castle Street | On Mill Lane | At the airport", 1, "cross_reference", "", "Nhãn ghi địa chỉ cũ của cửa hàng.", 2],
    ["Why was the parcel held at customs?", "A document was missing. | It was too heavy. | The address was wrong. | A fee had not been paid.", 0, "detail", "", "\"Held at customs, invoice missing.\""],
    ["Why does Ms. Blackwood need the parcel soon?", "She is getting married. | The paper must be kept in a cool, dry place. | She has to print some invitations. | Her shop is going to move.", 2, "detail", "", "Cặp đôi đến lấy thiệp cưới ngày 21 tháng 5."],
    ["What is stated about the second delivery?", "It will cost $9. | It will be made on May 21. | It will be made to a dentist. | It will be free of charge.", 3, "detail", "", "Lần này không tính 9 đô la."],
    ["What does Ms. Evans suggest about Kyoto Paper Arts?", "It forgot to attach an invoice. | It has moved to a new address. | It sent the wrong type of paper. | It used a slower service than usual.", 0, "cross_reference", "", "Thiếu giấy tờ nên bưu kiện nằm ở hải quan bốn ngày.", 3],
  ]),
  text("p7-314", `
[Text 1: Announcement]
DESIGN OUR NEW PACKAGE

Lowell's Tea will be 100 years old next year. To celebrate, we are looking for a new design for our most popular product, the English Garden tin.

Rules:
• Anybody over the age of 18 can take part, except for employees of Lowell's Tea.
• The design must show at least one plant and must not use more than three colors.
• Each person may submit one design.
• Designs must reach us by January 31.

First prize: $3,000
Second prize: $1,000
Third prize: a year's supply of tea

The winning tin will be in stores from September 1.

[Text 2: Notes]
NOTES OF THE JURY, FEBRUARY 12

Design 14 (Beatriz Fonseca): Blue birds on a white tin. Elegant, but where is the plant? Cannot be accepted.
Design 57 (Callum Reid): A single red rose on a cream background. Simple and strong. You would see it from across the store.
Design 83 (Ingrid Thorne): A garden gate with roses and lavender in seven colors. Beautiful, but against the rules.
Design 102 (Joaquin Vidal): A teapot in which a small tree is growing, green and gold. Everybody smiled.

Decision: First prize to the design that made everybody smile. Second prize to the rose.

[Text 3: E-mail]
To: Callum Reid
From: Winifred Lowell
Date: February 14
Subject: Your design

Dear Mr. Reid,

Congratulations! Out of 126 designs, the jury chose yours for the second prize.

I would like to tell you something that is not in the official letter. I voted for yours. I am 81 years old, and my grandfather used to grow roses of exactly that color behind the factory.

We would also like to use your design, but for a different product: our new rose tea, which will be in stores six months after the English Garden tin. For this, we would pay you an additional $1,500. If you agree, our designer, Mr. Falk, will call you next week about the details.

Please let me know where we should send the prize money.

Warm regards,
Winifred Lowell`, [
    ["Who is NOT allowed to take part in the competition?", "Professional designers | People over the age of 80 | Employees of the company | People who live abroad", 2, "not_true", "", "\"Except for employees of Lowell's Tea.\""],
    ["Why was Ms. Thorne's design rejected?", "It showed no plant. | It had too many colors. | It arrived too late. | It was too simple.", 1, "cross_reference", "", "Bảy màu trong khi quy định tối đa ba màu.", 2],
    ["Who won the first prize?", "Beatriz Fonseca | Callum Reid | Ingrid Thorne | Joaquin Vidal", 3, "detail", "", "Mẫu ấm trà làm ai cũng mỉm cười."],
    ["How much money could Mr. Reid receive in total?", "$1,000 | $1,500 | $2,500 | $4,500", 2, "cross_reference", "", "Giải nhì 1.000 + tiền dùng mẫu 1.500 = 2.500 đô la.", 3],
    ["When will the rose tea be available in stores?", "In January | In March | In June | In September", 1, "cross_reference", "", "Sáu tháng sau ngày 1 tháng 9.", 3],
  ]),
  text("p7-315", `
[Text 1: Table]
COPY MACHINES FOR RENT: THREE OFFERS

Dunn Office: $60 a month, including 1,000 pages. Each additional page: 4 cents. Contract: 1 year
Printwell: $120 a month, including 3,000 pages. Each additional page: 2 cents. Contract: 2 years
Kopex: $200 a month, unlimited number of pages. Contract: 4 years

All offers include repairs and ink. Paper is not included.

[Text 2: E-mail]
To: Theodora Lange
From: Boris Petkov
Date: October 9
Subject: How much do we copy?

Hi Theodora,

You asked me to find out how many pages we copy. Here are the figures: 5,200 in July, 4,700 in August and 5,100 in September. So we can count on about 5,000 a month.

I was surprised when I looked more closely. Nearly a third of all the pages are the weekly sales report, which is copied for 40 people. I asked around, and most of them throw it away without looking at it. If we sent it by e-mail, we would be down to about 3,400 pages.

One more thing: the present machine stands next to Mr. Abara's desk, and he would be very grateful if the new one could be put somewhere else.

Boris

[Text 3: E-mail]
To: Boris Petkov
From: Theodora Lange
Date: October 10
Subject: RE: How much do we copy?

Hi Boris,

Thank you, that was very useful. With 5,000 pages a month, the company in the middle is the cheapest, and it stays the cheapest if we copy less. I have already called them. The machine will be delivered on November 3.

I like your idea about the sales report. I will speak to the director about it tomorrow. With 3,400 pages, we would pay only $128 a month.

And please tell Mr. Abara that the new machine will be in the old mailroom. He can finally make his phone calls in peace.

Theodora`, [
    ["What is included in all of the offers?", "Paper | Ink | A new machine every year | A training course", 1, "detail", "", "\"All offers include repairs and ink.\""],
    ["What did Mr. Petkov find out about the sales report?", "Few people read it. | It contains many mistakes. | It is sent by e-mail. | It is printed once a month.", 0, "detail", "", "Phần lớn vứt đi mà không xem."],
    ["Which company did Ms. Lange choose?", "Dunn Office | Printwell | Kopex | None of them", 1, "cross_reference", "", "\"The company in the middle\" trong bảng là Printwell.", 2],
    ["How much would the company have to pay for 5,000 pages a month?", "$120 | $128 | $160 | $220", 2, "cross_reference", "", "120 + 2.000 trang × 2 xu = 160 đô la.", 3],
    ["What is suggested about Mr. Abara?", "He often uses the copy machine. | He will move to the mailroom. | He has ordered a new desk. | He has been disturbed by some noise.", 3, "cross_reference", "", "Máy cũ cạnh bàn làm anh khó nói chuyện điện thoại.", 2],
  ]),
];
