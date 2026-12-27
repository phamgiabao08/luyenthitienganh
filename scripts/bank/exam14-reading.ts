import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười bốn: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam14Part5 = [
  p5(391, "The technician gave us a ------- explanation of the new system.", "clearly|clear|clarity|clearness", 1, "word_form", 1, "Đứng trước danh từ \"explanation\" nên cần tính từ."),
  p5(392, "Ms. Farouk has ------- experience in international trade.", "extend|extension|extensively|extensive", 3, "word_form", 2, "Trước danh từ \"experience\" cần tính từ: sâu rộng."),
  p5(393, "Attendance at the safety meeting is -------.", "requirement|require|required|requiring", 2, "word_form", 1, "Sau \"is\" cần phân từ làm tính từ: bắt buộc."),
  p5(394, "Please store the medicine ------- in a cool, dry place.", "safely|safe|safety|safer", 0, "word_form", 1, "Bổ nghĩa cho động từ \"store\" nên cần trạng từ."),
  p5(395, "We appreciate your ------- in this matter.", "cooperate|cooperative|cooperatively|cooperation", 3, "word_form", 1, "Sau \"your\" cần danh từ."),
  p5(396, "The company ------- its first store in Lyon in 1987.", "opens|opened|has opened|was opened", 1, "tense", 1, "Mốc \"in 1987\" đi với quá khứ đơn; công ty tự mở nên dùng chủ động."),
  p5(397, "Ms. Ito ------- three prizes for her designs so far this year.", "won|wins|has won|was winning", 2, "tense", 2, "\"So far this year\" đi với hiện tại hoàn thành."),
  p5(398, "The bus will not leave until all the passengers ------- on board.", "are|will be|were|being", 0, "tense", 2, "Sau \"until\" chỉ tương lai dùng hiện tại đơn."),
  p5(399, "The annual report is currently ------- by an outside agency.", "prepares|preparing|prepare|being prepared", 3, "voice", 2, "Đang được chuẩn bị, có \"currently\": hiện tại tiếp diễn bị động."),
  p5(400, "Payment ------- within thirty days of receiving the invoice.", "must make|must be made|must have made|must making", 1, "voice", 1, "Khoản thanh toán được thực hiện: bị động sau \"must\"."),
  p5(401, "The furniture in the meeting rooms ------- replaced last summer.", "were|have been|was|are", 2, "agreement", 2, "\"Furniture\" không đếm được nên chia số ít."),
  p5(402, "One of our delivery trucks ------- currently being repaired.", "is|are|were|have", 0, "agreement", 2, "Chủ ngữ là \"One\", số ít."),
  p5(403, "Mr. Reiter suggested ------- the meeting to a larger room.", "to move|moved|move|moving", 3, "gerund_infinitive", 2, "\"Suggest\" đi với danh động từ."),
  p5(404, "Employees are encouraged ------- their ideas with the management.", "sharing|to share|share|shared", 1, "gerund_infinitive", 1, "\"Be encouraged to\" + động từ."),
  p5(405, "The bridge ------- the two islands is four kilometers long.", "connects|connected|connecting|connection", 2, "participle", 2, "Rút gọn của \"which connects\"."),
  p5(406, "The audience found the lecture very -------.", "interesting|interested|interest|interestingly", 0, "participle", 1, "Bài giảng gây hứng thú nên dùng đuôi -ing."),
  p5(407, "Mr. Obi will be away ------- business until Thursday.", "in|at|for|on", 3, "preposition", 1, "Cụm cố định \"on business\": đi công tác."),
  p5(408, "The new rules apply ------- all employees, including managers.", "for|to|on|with", 1, "preposition", 1, "\"Apply to\": áp dụng cho."),
  p5(409, "The hotel is well known ------- its excellent breakfast.", "as|with|for|by", 2, "preposition", 1, "\"Known for\": nổi tiếng vì."),
  p5(410, "------- the store was crowded, we were served quickly.", "Even though|Because of|In spite|As if", 0, "conjunction", 1, "Hai ý đối lập, theo sau là mệnh đề."),
  p5(411, "Ms. Pohl speaks ------- Spanish and Portuguese fluently.", "either|neither|not only|both", 3, "conjunction", 1, "\"Both ... and ...\": cả hai."),
  p5(412, "Take the stairs ------- the elevator is being repaired.", "during|while|despite|instead of", 1, "conjunction", 1, "Trong lúc thang máy đang sửa, theo sau là mệnh đề."),
  p5(413, "The author ------- latest novel won the prize lives in our town.", "who|which|whose|that", 2, "relative_clause", 2, "Chỉ sở hữu: tiểu thuyết của tác giả."),
  p5(414, "The twins look so similar that even ------- parents confuse them.", "their|theirs|them|they", 0, "pronoun", 1, "Đứng trước danh từ \"parents\" nên dùng \"their\"."),
  p5(415, "This laptop is the ------- of the three models that we tested.", "light|lighter|lightly|lightest", 3, "comparison", 1, "So sánh trong ba mẫu: so sánh nhất."),
  p5(416, "If you ------- your receipt, we can give you a refund.", "will have|have|had|having", 1, "conditional", 1, "Câu điều kiện loại một: vế \"if\" dùng hiện tại đơn."),
  p5(417, "Only a ------- seats are still available for tonight's show.", "little|much|few|many", 2, "determiner", 1, "\"Only a few\" + danh từ số nhiều."),
  p5(418, "The city plans to ------- the old factory into a museum.", "convert|convince|connect|consist", 0, "vocabulary", 2, "\"Convert ... into\": biến thành."),
  p5(419, "The workshop will give participants the ------- to ask questions.", "advantage|experience|permission|opportunity", 3, "vocabulary", 1, "\"The opportunity to\": cơ hội để."),
  p5(420, "Please handle these glasses with -------; they break easily.", "strength|care|speed|interest", 1, "vocabulary", 1, "\"Handle with care\": cầm nhẹ tay."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam14Reading = [
  // ---------- Part 6 ----------
  text("p6-53", `
To: All members of the Tilden Running Club
From: Aoife Brennan
Date: February 20
Subject: Spring season

Dear runners,

The evenings are getting lighter, so our Wednesday runs will move from the sports hall to the park ---(1)--- March 5. We will meet at the main gate at 6:30 P.M.

There will be two groups. The first one runs five kilometers at an easy pace. The second one is for people who ---(2)--- for the city race in May. ---(3)---

Please wear something bright, as the last part of the path is not ---(4)---. If it rains, we will run anyway.`, [
    ["Chỗ trống (1)", "at | by | on | in", 2, "vocabulary", "", "Trước ngày cụ thể dùng \"on\"."],
    ["Chỗ trống (2)", "are training | trained | to train | trains", 0, "tense", "", "Đang tập cho cuộc đua tháng 5: hiện tại tiếp diễn."],
    ["Chỗ trống (3)", "The sports hall was built in 1988. | Running shoes can be expensive. | The mayor will open the race. | You can change from one to the other at any time.", 3, "sentence_choice", "", "Hai nhóm vừa nói ở câu trước: đổi nhóm lúc nào cũng được."],
    ["Chỗ trống (4)", "light | lit | lighten | lighting", 1, "voice", "", "Con đường không được chiếu sáng: \"is not lit\"."],
  ]),
  text("p6-54", `
Dear Mr. Castellanos,

Thank you for your letter of May 3 ---(1)--- the noise from our bakery. We are sorry that it has disturbed your sleep.

We have looked into the matter. The sound comes from a fan on our roof, which is now eleven years old. A new and much ---(2)--- one has been ordered and will be installed on May 19.

---(3)--- Until then, we will not switch the old fan on before 6 A.M.

Please accept the enclosed voucher as a sign of our ---(4)---. We hope to welcome you in our shop soon.

Sincerely,
Henning Brodersen`, [
    ["Chỗ trống (1)", "regarding | regards | regarded | regardless", 0, "word_form", "", "\"Regarding\": về việc, đứng trước cụm danh từ."],
    ["Chỗ trống (2)", "quiet | quietly | quietest | quieter", 3, "word_form", "", "Có \"much\" và so với cái cũ: so sánh hơn."],
    ["Chỗ trống (3)", "Our bread is baked every night. | We know that two weeks can be a long time. | Fans are used in many kitchens. | The roof of the bakery was painted only last year.", 1, "sentence_choice", "", "Từ nay đến 19 tháng 5 khoảng hai tuần; câu sau nói cách giảm ồn trong lúc chờ."],
    ["Chỗ trống (4)", "complaint | knowledge | goodwill | ability", 2, "vocabulary", "", "\"A sign of our goodwill\": tỏ thiện chí."],
  ]),
  text("p6-55", `
LINDQUIST FURNITURE TO RENT OUT SOFAS

STOCKHOLM (January 14) — Lindquist, one of the country's largest furniture makers, will soon offer sofas, beds and tables for a monthly fee. The service is aimed ---(1)--- students and people who move often.

"Many of our customers need a bed for two years, not for twenty," said company president Ebba Lindquist. ---(2)--- They are then cleaned, repaired and rented to someone else.

In a test last year, more than 90 percent of the pieces were returned in good ---(3)---. The company believes that renting is not only cheaper for customers, but ---(4)--- better for the environment.`, [
    ["Chỗ trống (1)", "at | to | for | with", 0, "vocabulary", "", "\"Aimed at\": nhắm đến."],
    ["Chỗ trống (2)", "The company was founded in 1921. | Our new catalog appears every August. | When the time is over, customers simply give the items back. | Most students live close to a university.", 2, "sentence_choice", "", "\"They are then cleaned\": \"They\" là các món đồ khách trả lại."],
    ["Chỗ trống (3)", "conditioner | condition | conditional | conditioning", 1, "word_form", "", "\"In good condition\": còn tốt."],
    ["Chỗ trống (4)", "yet | too | instead | also", 3, "linking", "", "\"Not only ... but also\"."],
  ]),
  text("p6-56", `
HOW TO USE THE BOTTLE MACHINE

Please ---(1)--- all bottles before you bring them back. Bottles that contain liquid can damage the machine.

Place each bottle on the belt with the bottom first. The machine reads the label, so do not remove it. ---(2)--- In that case, take it back and put it in the blue bin next to the exit.

When you ---(3)---, press the green button. You will receive a slip of paper that shows the amount. Take it to any cash register, ---(4)--- you can exchange it for money or use it to pay for your shopping.`, [
    ["Chỗ trống (1)", "fill | count | empty | collect", 2, "vocabulary", "", "Chai còn nước làm hỏng máy nên phải đổ hết."],
    ["Chỗ trống (2)", "The machine was made in Germany. | A bottle without a deposit will not be accepted. | Glass can be used many times. | The store closes at nine in the evening.", 1, "sentence_choice", "", "\"In that case, take it back\": chai không được nhận."],
    ["Chỗ trống (3)", "will finish | finishing | had finished | have finished", 3, "tense", "", "Mệnh đề \"when\" chỉ việc xong trước: hiện tại hoàn thành."],
    ["Chỗ trống (4)", "where | which | who | what", 0, "linking", "", "Thay cho nơi chốn \"any cash register\"."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-196", `
WET PAINT

The railings on this staircase were painted this morning. Please use the stairs at the other end of the corridor until 5 P.M.

If you have already touched the railing, you will find a cleaning cloth and some soap in the kitchen on the second floor.

Facilities Team`, [
    ["What are people asked to do?", "Take a different staircase | Wait until the next morning | Clean the kitchen | Open the windows", 0, "main_idea", "", "\"Please use the stairs at the other end of the corridor.\""],
    ["Why might someone go to the kitchen?", "To get some paint | To speak to the Facilities Team | To wash their hands | To wait for a colleague", 2, "inference", "", "Ở đó có khăn và xà phòng cho người lỡ chạm vào sơn."],
  ]),
  text("p7-197", `
Imogen Blake, 11:02 A.M.
The projector in Room 4 just died. The clients will be here in fifteen minutes!

Tariq Aziz, 11:03 A.M.
Take Room 6. It's free until one.

Imogen Blake, 11:04 A.M.
It has only six chairs. We're ten.

Tariq Aziz, 11:05 A.M.
I'm on my way with four from the canteen. Can somebody hold the door?

Imogen Blake, 11:06 A.M.
You're a lifesaver. I'll put a note on the door of Room 4.`, [
    ["Why does Ms. Blake need another room?", "The clients have arrived early. | Some equipment has stopped working. | Room 4 is being cleaned. | The meeting will last longer than planned.", 1, "detail", "", "\"The projector in Room 4 just died.\""],
    ["At 11:05 A.M., what does Mr. Aziz mean when he writes, \"I'm on my way with four\"?", "He will bring some chairs. | He is coming with four clients. | He will arrive at four o'clock. | He is carrying four cups of coffee.", 0, "speaker_intent", "", "Phòng có sáu ghế, cần mười: anh mang thêm bốn cái."],
  ]),
  text("p7-198", `
THE CORNER CINEMA: MEMBERSHIP

$30 a year

• Tickets for $6 instead of $10
• Free popcorn on Mondays
• Two free tickets on your birthday
• Invitations to talks with directors

You will save money from your eighth visit.
Ask at the ticket desk, or join at www.cornercinema.example.`, [
    ["What is offered to members?", "Free entry on Mondays | A lower ticket price | A talk on their birthday | A discount on films to take home", 1, "detail", "", "Vé 6 đô la thay vì 10."],
    ["What is suggested about the membership?", "It lasts for eight months. | It can be bought only online. | It is not worth it for people who seldom go to the cinema. | It is limited to people who work in the film industry.", 2, "inference", "", "Từ lần xem thứ tám mới có lợi.", 2],
  ]),
  text("p7-199", `
To: Lorraine Whitcombe
From: Pascal Meunier, Grapevine Tours
Date: August 9
Subject: Your question

Dear Ms. Whitcombe,

Thank you for your interest in our wine tour on September 14. I am glad to answer your questions.

The tour starts at our office at 10 A.M. and visits three vineyards. We cover about four kilometers on foot, on paths that can be uneven. Your mother, who uses a walking stick, is very welcome. Between the vineyards, she can ride in the small truck that carries the picnic.

You also asked whether children can take part. They can, and they pay half price. They will get grape juice, of course.

At present, seven places are left. The price is $65 for each adult, including lunch. To reserve, please send me the names of all participants by August 31.

Warm regards,
Pascal Meunier`, [
    ["What was Ms. Whitcombe worried about?", "The price of the lunch | The weather in September | The quality of the wine at the vineyards | Her mother's ability to walk far", 3, "inference", "", "Mẹ cô chống gậy, ông Meunier trả lời bà có thể đi xe."],
    ["How much would two adults and one child pay?", "$130 | $162.50 | $195 | $97.50", 1, "detail", "", "65 × 2 + 32,50 = 162,50 đô la.", 2],
    ["What should Ms. Whitcombe do to book the tour?", "Send a list of names | Call the vineyards | Pay before September 14 | Visit the office", 0, "detail", "", "\"Please send me the names of all participants.\""],
  ]),
  text("p7-200", `
WHAT TO DO WHEN THE LIGHTS GO OUT

Power cuts are rare in our building, but they happen. Please keep this page near your desk.

Stay where you are for the first minute. The emergency lights will come on automatically.

Save your work. Laptops will run on their batteries for about three hours. Desktop computers switch off at once, which is one more reason to save often.

Do not use the elevators, even if they seem to be working. If you are inside one, press the yellow button and speak. Somebody will answer, day and night.

Keep the refrigerators closed. Food stays cold for four hours if nobody looks at it.

After thirty minutes without power, the floor managers will decide whether everyone should go home. Please do not leave before you have told yours.`, [
    ["What will happen first during a power cut?", "The elevators will move to the ground floor. | Employees will be sent home. | Special lights will be turned on. | The laptops will shut down.", 2, "detail", "", "\"The emergency lights will come on automatically.\""],
    ["What is mentioned about people in the elevators?", "They can talk to someone at any time. | They should try to open the door. | They will have to wait thirty minutes. | They should call the floor manager.", 0, "detail", "", "\"Somebody will answer, day and night.\""],
    ["What must employees do before they go home?", "Empty the refrigerators | Switch off their desktop computers | Write down the time | Inform their floor manager", 3, "detail", "", "\"Please do not leave before you have told yours.\""],
  ]),
  text("p7-201", `
THE BAKERY THAT SELLS YESTERDAY

At seven in the morning, when other bakers put out their first warm rolls, Anneke Visser opens a shop full of old bread. Everything in "Gisteren," the Dutch word for yesterday, was baked the day before by eleven bakeries in Utrecht. It costs a third of the usual price.

"Bread does not die at midnight," says Ms. Visser, who worked as a tax adviser until 2019. She became interested in the subject when a client of hers, a baker, asked whether he could deduct the bread that he threw away. It was 14 percent of everything he made.

The bakeries feared at first that she would take their customers. The opposite has happened. According to a study by a local college, one in five people who discover a bakery through Gisteren later buys fresh bread there.

What is still left in the evening goes to a brewery, which turns it into beer. Ms. Visser sells that, too. It is the only fresh product in the shop.`, [
    ["What is special about the shop Gisteren?", "It is open only late in the evening, after work. | It bakes bread for other shops. | It sells bread from the previous day. | It is run by eleven bakers.", 2, "main_idea", "", "Mọi thứ đều được nướng hôm trước."],
    ["How did Ms. Visser get the idea?", "Through a question from a client | Through a college study | Through a trip to Utrecht | Through her parents' bakery", 0, "detail", "", "Một khách hàng là thợ bánh hỏi về bánh bị vứt đi."],
    ["What did the bakeries worry about?", "The quality of the beer | Paying higher taxes | Having too little bread | Losing business", 3, "detail", "", "\"Feared at first that she would take their customers.\""],
  ]),
  text("p7-202", `
To: Customers of Pinewood Internet
From: Customer Care
Date: June 2
Subject: Better service for you

Dear customer,

During the night of June 11, between 1 A.M. and 5 A.M., we will be working on our network in your area. --[1]-- Your Internet connection and your telephone will not work during these hours.

You do not need to do anything. --[2]-- If your connection has not returned by 7 A.M., please switch your router off, wait for one minute and switch it on again.

If you need a telephone at night for medical reasons, please let us know by June 8. --[3]-- We will lend you a cell phone free of charge.

After the work has been completed, your connection will be up to three times as fast as it is now. --[4]-- The price will stay the same.

Thank you for your patience,
Pinewood Internet`, [
    ["What is the purpose of the e-mail?", "To announce a higher price | To sell a new telephone | To inform customers about planned work | To apologize for a mistake in the last bill", 2, "main_idea", "", "Đêm 11 tháng 6 công ty sửa mạng."],
    ["What should customers do if their connection does not come back?", "Restart a device | Call Customer Care at night | Borrow a cell phone | Wait until June 12", 0, "detail", "", "Tắt bộ định tuyến, chờ một phút rồi bật lại."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"In most homes, everything will start again by itself.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Sau \"You do not need to do anything\", trước trường hợp không tự có lại.", 2],
  ]),
  text("p7-203", `
A LIBRARY FOR THINGS YOU NEED ONCE

How often do you use your drill? According to one study, the average drill works for thirteen minutes in its whole life. The rest of the time, it lies in a drawer.

This thought led Bartosz Wrona to open the Thing Library in Gdansk. For $4 a month, members can borrow any of its 1,900 objects: drills, tents, sewing machines, a chocolate fountain and, very popular in May, a machine that makes soap bubbles. Everything may be kept for a week.

Most of the objects were gifts. "People are happy to give away a waffle maker if they know that they can borrow it back," says Mr. Wrona. The things that he had to buy were surprisingly few. One of them was a good label printer.

What gets broken? "Almost nothing," he says. "People are more careful with things that belong to everyone." The object that has been borrowed most often is not a tool at all. It is a cat carrier. "Nobody owns one, and everybody needs one, always on a Sunday."`, [
    ["What is the main idea behind the Thing Library?", "People own things that they rarely use. | People should repair their own tools. | People throw away too much paper. | People need more space for their books at home.", 0, "main_idea", "", "Chiếc khoan cả đời chỉ chạy mười ba phút."],
    ["Where did most of the objects come from?", "A closed factory | Mr. Wrona's own home | A store in Gdansk | Donations", 3, "detail", "", "\"Most of the objects were gifts.\""],
    ["What does Mr. Wrona say about the members?", "They often return things late. | They treat the objects well. | They prefer tools to toys. | They come mostly on Sundays.", 1, "detail", "", "\"People are more careful with things that belong to everyone.\""],
  ]),
  text("p7-204", `
Delphine Roy (3:02 P.M.) Hello, everyone. The magazine has asked for a photo of our whole team for the article. They need it by five.

Owen Pryce (3:04 P.M.) By five today? Half of us are working from home!

Delphine Roy (3:05 P.M.) I know. Any ideas?

Shu-fen Lin (3:07 P.M.) We could each send a photo, and I'll put them together. It's a matter of an hour.

Owen Pryce (3:08 P.M.) The last time we tried that, I looked like a giant.

Shu-fen Lin (3:09 P.M.) That was Hugo's work, not mine. Please stand in front of a white wall and hold the camera at eye level. Then everybody will be the same size.

Delphine Roy (3:11 P.M.) Perfect. Send them to Shu-fen by half past three. What should we wear?

Shu-fen Lin (3:12 P.M.) Anything but white.

Owen Pryce (3:13 P.M.) There goes my only clean shirt.`, [
    ["What does the magazine want?", "An article about photography | A picture of the team | An interview with Ms. Roy | A list of employees", 1, "main_idea", "", "\"A photo of our whole team.\""],
    ["What does Ms. Lin offer to do?", "Take photographs at the office | Write to the magazine | Combine several pictures | Buy some white paint", 2, "detail", "", "\"We could each send a photo, and I'll put them together.\""],
    ["Why did Mr. Pryce look like a giant?", "A picture had been badly made. | He was standing on a chair. | He is taller than his colleagues. | His shirt was too small.", 0, "inference", "", "Lần trước Hugo ghép ảnh không khéo."],
    ["At 3:13 P.M., what does Mr. Pryce imply?", "He has to go home. | He has lost a shirt. | He will not be able to send a picture. | He was planning to wear white.", 3, "speaker_intent", "", "Không được mặc màu trắng, mà áo sạch duy nhất của anh màu trắng."],
  ]),
  text("p7-205", `
THE TRAIN THAT WAITS

On paper, the last train from Kvelde to the coast leaves at 10:14 P.M. In practice, it leaves when Solveig Aas is satisfied. --[1]--

Ms. Aas has been the conductor of this train for nineteen years. She knows that the nurses from the hospital finish at ten, that they need twelve minutes to walk to the station, and that their shoes are not made for running. So she looks up the road. If she sees a white jacket, the train waits.

Last autumn, a new computer system noticed that the 10:14 was late on four evenings out of five. --[2]-- A manager was sent from the capital to find out why. He took the train, saw what happened and wrote a report of two pages. The railway company expected him to recommend a stricter conductor.

Instead, he recommended a different timetable. --[3]-- Since January, the train has officially left at 10:19. It has not been late once. The number of passengers has gone up by a third, because people who used to drive now trust that they will get home.

The manager also suggested that the company look at its other last trains. Eleven of them now leave a few minutes later than before. --[4]--

Ms. Aas has kept a copy of the report. She still looks up the road.`, [
    ["Why was the train often late?", "It waited for people from a hospital. | It had problems with its engine. | The road to the station was often closed. | The conductor arrived late.", 0, "detail", "", "Bà Aas chờ các y tá tan ca."],
    ["What did the manager recommend?", "Hiring a new conductor | Closing the station earlier | Changing the time of departure | Buying a new computer system", 2, "detail", "", "\"He recommended a different timetable.\""],
    ["What has happened since January?", "The nurses have changed their hours. | More people have been using the train. | Ms. Aas has retired. | The train has been late more often.", 1, "detail", "", "\"The number of passengers has gone up by a third.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"It sent a warning.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "\"It\" là hệ thống máy tính vừa phát hiện tàu trễ.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-206", `
[Text 1: Program]
SMALL BUSINESS DAY
Saturday, March 21, Town Hall, Brexley

9:30 Opening: Mayor Leticia Grant
10:00 Finding your first customers (Main Hall)
11:15 Taxes without tears (Room 3)
1:00 Lunch
2:00 Your shop on the Internet (Main Hall)
3:15 How to say no: dealing with difficult people (Room 3)

Entrance is free, but lunch costs $12. Please register by March 14 at www.brexley.example/business.
Each participant can also book a 15-minute talk with a lawyer or an accountant. There are only 24 appointments.

[Text 2: E-mail]
To: business@brexley.example
From: Nuria Campos
Date: March 23
Subject: Thank you, and a question

Dear organizers,

Thank you for an excellent day on Saturday. I make candles at home and hope to open a small shop this summer, and I left with nine pages of notes.

The session after lunch was the most useful one for me. The speaker mentioned a list of companies that build simple Web sites, but the slide was gone before I could write anything down. Would you be able to send it to me?

I was also lucky enough to get one of the last talks with the accountant. She advised me to wait until July before I register my business, which will save me about $400.

My only suggestion concerns the lunch. It was delicious, but there were 200 people and one coffee machine.

Best wishes,
Nuria Campos`, [
    ["What was required of all participants?", "To register in advance | To buy lunch | To speak with a lawyer | To own a shop", 0, "detail", "", "\"Please register by March 14.\""],
    ["Which session did Ms. Campos find the most useful?", "Taxes without tears | Finding your first customers | How to say no | Your shop on the Internet", 3, "cross_reference", "", "Buổi ngay sau bữa trưa, lúc 2 giờ.", 2],
    ["What does Ms. Campos ask for?", "Another appointment | A list of companies | A refund for the lunch | A copy of her notes", 1, "detail", "", "Danh sách công ty làm trang web đơn giản."],
    ["What is true about Ms. Campos's talk with the accountant?", "It lasted fifteen minutes. | It cost her $400. | It took place in July. | It was held before the opening.", 0, "cross_reference", "", "Mỗi cuộc tư vấn dài 15 phút.", 2],
    ["What does Ms. Campos suggest for the next event?", "A larger hall | A longer lunch break | More coffee machines | A cheaper meal", 2, "inference", "", "Hai trăm người mà chỉ có một máy pha cà phê."],
  ]),
  text("p7-207", `
[Text 1: Notice]
BELLWOOD APARTMENTS: THE ROOF TERRACE

The new roof terrace will open on May 1. All residents may use it from 8 A.M. to 10 P.M.

• Grills are allowed only on weekends. Please clean them after use.
• The terrace can be reserved for private parties, but not more than once a month per apartment. A deposit of $50 is required.
• Maximum number of people: 30
• No music after 9 P.M.

To reserve, write to the building manager, Cornelius Voss, at least one week in advance.

[Text 2: E-mail]
To: Cornelius Voss
From: Jamila Haddad
Date: Monday, June 8
Subject: Reservation for the terrace

Dear Mr. Voss,

I live in apartment 14 and would like to reserve the terrace for my daughter's graduation party on Friday, June 19, from 5 P.M. to 10 P.M.

We are expecting about 25 guests. We would like to grill, and my brother will play the guitar until about half past nine. I hope that this is not a problem. I have already spoken to the neighbors on the top floor, and I have invited them.

I will bring the deposit to your office tomorrow.

Kind regards,
Jamila Haddad`, [
    ["What are residents asked to do after using a grill?", "Pay $50 | Clean it | Tell the manager | Leave it on the terrace", 1, "detail", "", "\"Please clean them after use.\""],
    ["Why is Ms. Haddad planning a party?", "Her brother is visiting. | The terrace is opening. | Her daughter has finished school. | She has moved into a new apartment.", 2, "detail", "", "Tiệc mừng con gái tốt nghiệp."],
    ["What part of Ms. Haddad's plan does NOT follow the rules?", "The number of guests | The day on which she wrote | The hour at which the party starts | The day on which she wants to grill", 3, "cross_reference", "", "Chỉ được nướng cuối tuần, mà tiệc vào thứ Sáu.", 3],
    ["What else will Mr. Voss most likely mention in his reply?", "Music must stop at nine. | The deposit must be higher. | The terrace is closed in June. | Only fifteen people may come.", 0, "cross_reference", "", "Không mở nhạc sau 9 giờ tối, mà em cô chơi đàn đến 9 rưỡi.", 3],
    ["What has Ms. Haddad already done?", "She has paid the deposit. | She has cleaned the whole terrace. | She has talked to some neighbors. | She has bought a guitar.", 2, "detail", "", "\"I have already spoken to the neighbors on the top floor.\""],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-208", `
[Text 1: Advertisement]
PEDAL AND PARCEL: DELIVERIES BY BICYCLE

We bring your documents and packages to any address in the city, quickly and without a drop of gasoline.

Standard (same day): $9
Express (within 2 hours): $16
Immediate (within 45 minutes): $28

Maximum weight: 15 kilograms. Heavier items, up to 60 kilograms, can be delivered by cargo bike for an additional $12.
Orders received after 4 P.M. are delivered the next morning, except for the Immediate service.

[Text 2: E-mail]
To: orders@pedalandparcel.example
From: Saskia Moll, Moll and Stein Architects
Date: Tuesday, October 6, 1:20 P.M.
Subject: Urgent delivery

Hello,

We need to send a model of a house from our office on Canal Street to the city planning department on Tower Square. It has to be there before 4 P.M. today.

The model weighs about 20 kilograms, and it is fragile. It will be in a wooden box, one meter by one meter. Please send someone who does not mind riding slowly.

Your Express service would be fast enough for us.

Thank you,
Saskia Moll

[Text 3: Online review]
★★★★★
Saskia M., October 7

I have seen many drivers throw boxes into vans. Yesterday, I saw a young man named Levi take off his own jacket and put it under ours.

He rode across the city at the speed of a walking dog and arrived with twenty minutes to spare. When the planner opened the box, even the tiny trees were standing. We got the contract this morning.

One small point: it would be helpful if customers could pay by credit card.`, [
    ["What is indicated about Pedal and Parcel?", "It delivers only documents. | It works only within the city. | It is closed after 4 P.M. | It uses electric vans.", 1, "detail", "", "\"To any address in the city.\""],
    ["How much did the delivery most likely cost?", "$16 | $21 | $28 | $40", 2, "cross_reference", "", "Express 16 + xe chở hàng nặng 12 = 28 đô la.", 3],
    ["What was inside the box?", "A model of a building | Some small plants | A set of documents | A camera", 0, "detail", "", "\"A model of a house.\""],
    ["At about what time did the model arrive?", "At 1:20 P.M. | At 2:00 P.M. | At 4:20 P.M. | At 3:40 P.M.", 3, "cross_reference", "", "Hạn 4 giờ, đến sớm hai mươi phút.", 3],
    ["What would Ms. Moll like the company to change?", "The speed of its riders | The way customers can pay | The size of its boxes | The price for heavy items", 1, "detail", "", "\"If customers could pay by credit card.\""],
  ]),
  text("p7-209", `
[Text 1: Article]
ONE STREET, ONE SUMMER, NO CARS

FERNHILL (May 5) — From June 1 to August 31, cars will not be allowed on Orchard Street. The town council approved the experiment last night by nine votes to eight.

Shop owners are divided. "My customers come by car," said Desmond Pike of Pike's Electronics. "They won't carry a television to the train station." Rosa Lind, who runs the Café Lind across the street, is more hopeful. "I've had two tables outside for years," she said. "Now I can have twelve."

The council will count visitors and ask every shop for its sales figures. A final decision will be made in October.

[Text 2: Letter]
Orchard Street Shop Association
September 12

To the members of the town council:

Here are the figures that you asked for. Of the 34 shops on Orchard Street, 23 sold more this summer than last summer, 6 sold about the same and 5 sold less. Cafés and restaurants did best. The one shop that sells large goods had a difficult start, but its owner has asked me to include the enclosed note.

On average, sales rose by 17 percent.

Sincerely,
Marianne Oduya, Chair

[Text 3: Note]
To whom it may concern:

In May, I told a newspaper that people would not carry a television to the train station. I was right. They do not.

In July, I bought a cargo bike and started to deliver for free. I now sell to people who never had a car and who never came to us before. My sales are up by four percent. I was one of the loudest voices against this idea, so it seems fair that I should say this in writing.

Please keep the street closed. My wife would also like some trees.

D. P.`, [
    ["What is the article about?", "A new train station | A vote on higher parking fees in town | A test that will last three months | The opening of a café", 2, "main_idea", "", "Từ 1 tháng 6 đến 31 tháng 8 cấm ô tô."],
    ["What did Ms. Lind expect from the change?", "Room for more tables | A lower rent | Customers from other towns | Fewer deliveries", 0, "detail", "", "\"Now I can have twelve.\""],
    ["How many shops sold less than in the previous summer?", "Six | Five | Seventeen | Twenty-three", 1, "detail", "", "\"5 sold less.\""],
    ["Who most likely wrote the note?", "A member of the council | Ms. Oduya | A bicycle dealer | Mr. Pike", 3, "cross_reference", "", "Người nói câu về chiếc ti vi trong bài báo: Desmond Pike, D. P.", 2],
    ["What does the writer of the note want?", "The experiment should become permanent. | The street should be opened to cars. | The newspaper should print a correction. | The council should buy cargo bikes.", 0, "inference", "", "\"Please keep the street closed.\""],
  ]),
  text("p7-210", `
[Text 1: Web page]
OAK AND IRON: FURNITURE REPAIR COURSES

Bring an old chair, and take home a new one. All tools and materials are included.

Course 1: Chairs with loose legs. One evening, $45
Course 2: Removing old paint. One Saturday, $80
Course 3: New seats from cane. Two Saturdays, $140
Course 4: Leather and cloth. Two weekends, $190

Six people per course. If you cancel at least ten days before the first day, we return the full amount. After that, you may send another person in your place.

[Text 2: E-mail]
To: courses@oakandiron.example
From: Philomena Grady
Date: April 2
Subject: Course 3

Hello,

I have signed up for the course that begins on Saturday, April 9, and paid $140. Unfortunately, I have broken my wrist. The doctor says that I must not use my right hand for five weeks.

I realize that it is too late to get my money back. My neighbor Augustin would be delighted to take my place. He is seventy-four, he has eleven broken chairs in his garage, and he has been a carpenter all his life. May he come?

Kind regards,
Philomena Grady

[Text 3: E-mail]
To: Philomena Grady
From: Oak and Iron
Date: April 3
Subject: Re: Course 3

Dear Ms. Grady,

I am sorry to hear about your wrist. Of course Augustin may come, although I have a feeling that he could teach the course himself.

In fact, that brings me to a question. My colleague, who usually teaches Course 1, is moving to Spain in May, and I have not yet found anybody to replace her. Would you ask Augustin whether he might be interested? It is only one evening a month.

As for you, there will be another Course 3 in June. I have put your name on the list. You will not have to pay again. One carpenter is worth it.

Best wishes,
Ruth Adeyemi`, [
    ["What is included in the price of every course?", "Lunch | The tools | An old chair | A place to stay", 1, "detail", "", "\"All tools and materials are included.\""],
    ["Why can Ms. Grady NOT get her money back?", "She wrote less than ten days before the course. | She paid by credit card. | She has already attended one day. | She chose the most expensive course.", 0, "cross_reference", "", "Viết ngày 2 tháng 4, khóa bắt đầu ngày 9: chỉ còn bảy ngày.", 3],
    ["What will Augustin learn if he takes Ms. Grady's place?", "How to remove paint | How to work with leather | How to make new seats | How to fix loose legs", 2, "cross_reference", "", "Khóa 3: đan mặt ghế mới bằng mây.", 2],
    ["What does Ms. Adeyemi hope that Augustin will do?", "Move to Spain | Sell his chairs | Repair her garage | Teach a course", 3, "detail", "", "Tìm người thay đồng nghiệp dạy Khóa 1."],
    ["What does Ms. Adeyemi offer Ms. Grady?", "A place in a course at no extra cost | A job for one evening a month | A new chair | Half of her money", 0, "detail", "", "\"You will not have to pay again.\""],
  ]),
];
