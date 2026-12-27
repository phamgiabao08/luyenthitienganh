import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười tám: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam18Part5 = [
  p5(511, "The architect presented an ------- plan for the new library.", "ambition|ambitiously|ambitions|ambitious", 3, "word_form", 1, "Đứng trước danh từ \"plan\" nên cần tính từ."),
  p5(512, "The software ------- saves a copy of your work every ten minutes.", "automatic|automatically|automation|automate", 1, "word_form", 1, "Bổ nghĩa cho động từ \"saves\" nên cần trạng từ."),
  p5(513, "Ms. Okoye received an award for her ------- in customer service.", "excel|excellent|excellence|excellently", 2, "word_form", 2, "Sau \"her\" và trước \"in\" cần danh từ: sự xuất sắc."),
  p5(514, "We need your ------- before we can process the payment.", "authorize|authorized|authorizing|authorization", 3, "word_form", 1, "Sau \"your\" cần danh từ: sự cho phép."),
  p5(515, "The instructions were so ------- that nobody needed any help.", "precision|precisely|precise|preciseness", 2, "word_form", 2, "Sau \"were so\" cần tính từ."),
  p5(516, "The new regulations ------- into effect on January 1 of next year.", "went|have gone|will go|going", 2, "tense", 1, "\"Next year\" là tương lai."),
  p5(517, "Since the beginning of the month, our sales ------- by 8 percent.", "rise|rose|have risen|will have risen", 2, "tense", 2, "\"Since\" + mốc quá khứ: hiện tại hoàn thành."),
  p5(518, "While Mr. Grant ------- for his flight, he answered most of his e-mails.", "waits|was waiting|has waited|will be waiting", 1, "tense", 2, "Việc kéo dài trong quá khứ sau \"while\": quá khứ tiếp diễn."),
  p5(519, "The broken window ------- yesterday afternoon.", "replaced|was replaced|has replaced|is replacing", 1, "voice", 1, "Cửa sổ được thay hôm qua: bị động ở quá khứ."),
  p5(520, "The conference room is ------- at the moment, so please use Room 8.", "renovating|renovate|having renovated|being renovated", 3, "voice", 2, "Phòng đang được sửa: \"is being\" + quá khứ phân từ."),
  p5(521, "The number of complaints ------- fallen since we changed the packaging.", "have|has|are|were", 1, "agreement", 2, "\"The number of\" đi với động từ số ít."),
  p5(522, "Neither the manager nor the employees ------- informed about the plan.", "was|were|is|has been", 1, "agreement", 3, "\"Neither ... nor\": động từ chia theo chủ ngữ gần nhất, \"the employees\"."),
  p5(523, "The company has decided ------- its headquarters to Hamburg.", "moving|moved|to move|move", 2, "gerund_infinitive", 1, "\"Decide\" đi với \"to\" + động từ."),
  p5(524, "Our staff is used to ------- with difficult customers.", "deal|dealt|deals|dealing", 3, "gerund_infinitive", 3, "\"Be used to\" + danh động từ: quen với việc."),
  p5(525, "The train arrived two hours later than -------.", "schedule|scheduling|scheduled|schedules", 2, "participle", 2, "\"Later than scheduled\": trễ hơn lịch đã định."),
  p5(526, "We are pleased with the ------- number of visitors to our Web site.", "grow|growth|grown|growing", 3, "participle", 2, "Con số đang tăng: hiện tại phân từ làm tính từ."),
  p5(527, "Please do not enter the laboratory ------- permission.", "without|except|beyond|despite", 0, "preposition", 1, "\"Without permission\": khi chưa được phép."),
  p5(528, "------- her experience in finance, Ms. Duval speaks four languages.", "In addition to|Although|As a consequence|Moreover", 0, "preposition", 2, "Theo sau là cụm danh từ và ý thêm vào: \"in addition to\"."),
  p5(529, "The report is based ------- interviews with two hundred customers.", "in|on|for|with", 1, "preposition", 1, "\"Be based on\": dựa trên."),
  p5(530, "------- the contract has been signed, the work can begin.", "Now that|As if|So that|In order to", 0, "conjunction", 2, "\"Now that\": giờ thì hợp đồng đã ký rồi."),
  p5(531, "Customers may pay ------- in cash or by credit card.", "either|both|neither|whether", 0, "conjunction", 1, "\"Either ... or\": hoặc ... hoặc."),
  p5(532, "Mr. Aoki speaks fluent Spanish, ------- his colleague speaks only English.", "whereas|because|unless|so that", 0, "conjunction", 2, "So sánh hai người trái ngược nhau: \"whereas\"."),
  p5(533, "The day ------- the store opened was extremely cold.", "which|when|where|whose", 1, "relative_clause", 2, "Thay cho \"the day\", chỉ thời gian."),
  p5(534, "If you need a pen, you can use one of -------.", "we|us|our|ours", 3, "pronoun", 2, "Thay cho \"our pens\": đại từ sở hữu \"ours\"."),
  p5(535, "The second interview was far ------- than the first.", "difficult|difficulty|more difficult|most difficult", 2, "comparison", 1, "Có \"than\" nên dùng so sánh hơn."),
  p5(536, "If the truck had arrived on time, we ------- the order that day.", "complete|will complete|had completed|would have completed", 3, "conditional", 3, "Câu điều kiện loại ba: \"would have\" + quá khứ phân từ."),
  p5(537, "Could I have ------- cup of coffee, please?", "other|another|others|one another", 1, "determiner", 1, "Trước danh từ số ít đếm được: \"another\"."),
  p5(538, "The company plans to ------- a new line of sports shoes in the spring.", "launch|lend|lecture|lift", 0, "vocabulary", 1, "\"Launch a new line\": ra mắt dòng sản phẩm mới."),
  p5(539, "Please allow ten business days for -------.", "discovery|journey|departure|delivery", 3, "vocabulary", 2, "Thời gian giao hàng: \"delivery\"."),
  p5(540, "Ms. Hale was ------- to head of the design department.", "promoted|produced|provided|prevented", 0, "vocabulary", 1, "\"Be promoted to\": được thăng chức lên."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam18Reading = [
  // ---------- Part 6 ----------
  text("p6-69", `
To: All staff
From: Marguerite Sorel, Human Resources
Date: February 3
Subject: Summer vacation

It may still be snowing, but it is time to plan the summer. Please enter your vacation requests for June, July and August in the online calendar ---(1)--- March 15.

As you know, not everybody can be away at the same time. At least half of each team ---(2)--- in the office at all times. ---(3)--- Colleagues with school-age children will be given priority during the school holidays.

You will hear from us by the end of March. Please do not book any flights ---(4)--- you have received our confirmation.`, [
    ["Chỗ trống (1)", "by | until | since | among", 0, "vocabulary", "", "Hạn chót nhập yêu cầu: \"by March 15\"."],
    ["Chỗ trống (2)", "to be | being | must be | been", 2, "word_form", "", "Câu cần động từ chính: phải có mặt."],
    ["Chỗ trống (3)", "The snow is expected to melt in April. | The calendar also shows all of the public holidays in the region. | Our office has twelve teams. | If too many people choose the same week, we will decide together.", 3, "sentence_choice", "", "Nối ý không thể nghỉ cùng lúc với chuyện ai được ưu tiên."],
    ["Chỗ trống (4)", "so | before | because | while", 1, "linking", "", "Đừng đặt vé trước khi nhận được xác nhận."],
  ]),
  text("p6-70", `
Dear Ms. Castell,

According to our records, invoice 3307 for $1,280, which was due on April 30, ---(1)--- yet.

We are sure that this is simply an oversight. If you have already sent the money, please ignore this letter. ---(2)---, we would ask you to transfer the amount within the next ten days.

---(3)--- In that case, please call me, and we will find a solution, such as paying in three parts.

We have greatly enjoyed ---(4)--- with you over the past six years and look forward to continuing our partnership.

Sincerely,
Howard Pym
Accounts Department, Pym Lighting`, [
    ["Chỗ trống (1)", "has not paid | has not been paid | is not paying | did not pay", 1, "voice", "", "Hóa đơn chưa được trả: bị động."],
    ["Chỗ trống (2)", "Otherwise | For example | As a result | Meanwhile", 0, "linking", "", "Nếu chưa gửi tiền thì xin chuyển trong mười ngày."],
    ["Chỗ trống (3)", "Our lamps are made in Finland. | The invoice has a number in the top corner. | You may be having difficulties at the moment. | Most of our customers pay by bank transfer.", 2, "sentence_choice", "", "\"In that case\" là trường hợp đang gặp khó khăn."],
    ["Chỗ trống (4)", "work | works | worked | working", 3, "word_form", "", "\"Enjoy\" + danh động từ."],
  ]),
  text("p6-71", `
TILBROOK (January 14) — The chocolate maker Halloran has chosen a new chief executive. Ines Moreau, 46, will take over from Patrick Halloran, the grandson of the company's founder, ---(1)--- April 1.

Ms. Moreau has spent most of her career in the cosmetics industry. "People ask me what I know about chocolate," she said on Monday. "I always tell them that I ---(2)--- it every day for forty years."

---(3)--- Sales have fallen for three years in a row, and two large supermarket chains no longer sell the company's products.

Mr. Halloran, 71, will not ---(4)--- entirely. He plans to keep his office and to go on testing every new recipe himself.`, [
    ["Chỗ trống (1)", "in | on | at | to", 1, "vocabulary", "", "Trước ngày cụ thể dùng \"on\"."],
    ["Chỗ trống (2)", "eat | am eating | will eat | have been eating", 3, "tense", "", "\"For forty years\" đến nay: hiện tại hoàn thành tiếp diễn."],
    ["Chỗ trống (3)", "She is not taking over in easy times. | Cosmetics are sold in many countries. | The company was founded by a baker. | April is a quiet month for chocolate makers.", 0, "sentence_choice", "", "Câu sau kể doanh số giảm ba năm liền."],
    ["Chỗ trống (4)", "produce | increase | retire | apply", 2, "vocabulary", "", "Ông 71 tuổi nhưng chưa nghỉ hưu hẳn."],
  ]),
  text("p6-72", `
TIPS FOR YOUR TELEPHONE INTERVIEW

Many companies speak to applicants on the telephone before they invite them to an interview. Here is how to make a good impression.

Find a quiet place, and make sure that your phone is fully ---(1)---. Keep your résumé and the job advertisement in front of you. ---(2)---

Speak slowly and clearly, and smile. It may sound strange, but people can hear it. If you do not understand a question, ---(3)--- ask the caller to repeat it.

At the end, thank the caller, and ask ---(4)--- you can expect to hear from the company.`, [
    ["Chỗ trống (1)", "charge | charging | charger | charged", 3, "word_form", "", "\"Fully charged\": đã sạc đầy."],
    ["Chỗ trống (2)", "The telephone was invented in the nineteenth century. | A photograph is not necessary. | That way, you will not forget anything important. | Some companies have more than one number.", 2, "sentence_choice", "", "\"That way\" là để sẵn giấy tờ trước mặt."],
    ["Chỗ trống (3)", "politely | polite | politeness | more polite", 0, "word_form", "", "Bổ nghĩa cho động từ \"ask\" nên cần trạng từ."],
    ["Chỗ trống (4)", "who | when | whose | which", 1, "linking", "", "Hỏi khi nào công ty sẽ trả lời."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-256", `
ADLER GARDEN FURNITURE: CORRECTION

On page 14 of our spring catalog, the price of the Toledo garden table is given as $39. This is a printing error. The correct price is $390.

Customers who ordered the table before March 8 will receive it at a price of $195 to make up for the inconvenience. If you would rather cancel your order, please call us at 555-0147 by March 31.

All other prices in the catalog are correct.`, [
    ["What is the purpose of the notice?", "To advertise a spring sale | To correct a mistake | To introduce a new catalog | To cancel an event", 1, "main_idea", "", "Giá trong danh mục in sai: 39 thay vì 390 đô la."],
    ["How much will a customer who ordered the table on March 5 have to pay?", "$39 | $147 | $195 | $390", 2, "detail", "", "Đặt trước ngày 8 tháng 3 thì trả 195 đô la."],
  ]),
  text("p7-257", `
Tess Rowland, 9:58 A.M.
Omar, am I in the right place for the budget meeting? There are twelve people lying on the floor in Room 214.

Omar Farouk, 9:59 A.M.
On the floor?

Tess Rowland, 10:00 A.M.
With their shoes off. And there's music playing.

Omar Farouk, 10:01 A.M.
Oh, that's the new course for people with back pain. We're in 412, not 214. Sorry, my mistake.

Tess Rowland, 10:02 A.M.
That explains a lot. I'm on my way up. Could you save me a seat near the window?

Omar Farouk, 10:03 A.M.
Sure. We won't start without you.`, [
    ["Why did Ms. Rowland go to Room 214?", "She was given the wrong number. | She wanted to take part in a course. | She had left her shoes there. | She had to turn off some music.", 0, "detail", "", "Anh Farouk ghi nhầm 412 thành 214."],
    ["At 10:02 A.M., what does Ms. Rowland most likely mean when she writes, \"That explains a lot\"?", "She understands the new budget now. | She thinks that Mr. Farouk talks too much. | She has found a seat near the window. | She knows why the people are on the floor.", 3, "speaker_intent", "", "Đó là lớp cho người đau lưng nên họ nằm trên sàn."],
  ]),
  text("p7-258", `
ASSOCIATION OF FURNITURE MAKERS
Annual Seminar, September 18, Hotel Concord

REGISTRATION FORM

Name: Leandra Voss
Company: Voss and Sons
Member of the association: yes

Seminar fee: members $120, nonmembers $160
Registrations received by August 1: $20 less

Afternoon workshop: Working with recycled wood
Lunch: vegetarian
Date of registration: July 22

Please note: Workshops are limited to 15 people. If your workshop is full, we will call you to offer you an alternative.`, [
    ["How much will Ms. Voss most likely pay?", "$100 | $120 | $140 | $160", 0, "detail", "", "Hội viên 120, đăng ký trước 1 tháng 8 bớt 20 = 100 đô la.", 2],
    ["What will happen if a workshop is full?", "The fee will be paid back. | The date will be changed. | A larger room will be used. | The participant will be contacted.", 3, "detail", "", "\"We will call you to offer you an alternative.\""],
  ]),
  text("p7-259", `
To: Grant Haldane, Haldane Breweries
From: Lucia Ferretti, Okafor and Lund Consulting
Date: October 6
Subject: Your new contact

Dear Mr. Haldane,

After five years of working with you, I am writing with news that makes me both happy and a little sad. On November 1, I will be moving to our office in Zurich, where I will be in charge of our new team for the food industry.

From that day on, your contact will be my colleague Stefan Brandt. You may remember him. He prepared the study on returnable bottles last year, which you told me was the best report that you had ever received from us. He therefore knows your company quite well already.

I would like to introduce him to you personally. Would you have time for lunch during the week of October 20? Any day except Wednesday would suit both of us.

Nothing will change with regard to your contract or our prices. And of course, you can still call me in Zurich if you ever need a second opinion.

Thank you for your trust. It has been a pleasure.

Kind regards,
Lucia Ferretti`, [
    ["Why is Ms. Ferretti writing to Mr. Haldane?", "To offer him a job in Zurich | To tell him about a change | To ask him to renew a contract | To send him a report", 1, "main_idea", "", "Từ tháng 11 người phụ trách sẽ là ông Brandt."],
    ["What is suggested about Mr. Brandt?", "He used to work for a brewery. | He is new to the consulting firm. | He has done good work for Mr. Haldane. | He will move to Zurich with Ms. Ferretti.", 2, "inference", "", "Bản nghiên cứu của ông được khen là hay nhất.", 2],
    ["What does Ms. Ferretti propose?", "A meeting over lunch | A telephone conference | A visit to Zurich | A discount on the next study", 0, "detail", "", "Gặp nhau ăn trưa trong tuần của ngày 20 tháng 10."],
  ]),
  text("p7-260", `
PACKING FRAGILE GOODS: A GUIDE FOR NEW WAREHOUSE STAFF

About two percent of our glasses and plates are broken when they reach the customer. With a little care, we can do better.

1. Choose a box that is about ten centimeters longer and wider than the item. Never use a box that has been used before.
2. Cover the bottom with crumpled paper. Do not use newspaper, because the ink leaves marks on white porcelain.
3. Wrap every item separately, and stand plates on their edge. Plates that lie flat break much more easily.
4. Fill all of the empty space. Close the box and shake it gently. If you can hear something moving, open it again and add more paper.
5. Put a red "Fragile" sticker on the top and on two sides.

Boxes that weigh more than 15 kilograms must be carried by two people.

Write your name on the packing slip. If a customer sends us a compliment, we would like to know whom to thank.`, [
    ["What are employees told about plates?", "They should be packed standing up. | They should be wrapped in newspaper. | They should be packed two at a time. | They should be sent in used boxes.", 0, "detail", "", "\"Stand plates on their edge.\""],
    ["Why should employees shake the box?", "To make room for more items | To find out how heavy it is | To remove dust from the paper | To check whether anything can move", 3, "detail", "", "Nghe có gì xê dịch thì mở ra nhét thêm giấy."],
    ["Why are employees asked to write their names on the packing slip?", "So that they are paid for each box | So that they can be praised | So that customers can call them | So that they do not pack a box twice", 1, "inference", "", "\"We would like to know whom to thank.\""],
  ]),
  text("p7-261", `
THE OLDEST CALL CENTER IN THE COUNTRY

When you call Fairbank Mail Order with a question about your order, the voice at the other end may well belong to somebody's grandmother. The average age at the company's call center in Duluth is 67. The youngest employee is 58, and the oldest, Walter Nyberg, turned 81 in May.

It began with an emergency. In 2015, half of the team left within three months, most of them students who had found something better. Manager Cynthia Rhodes was so desperate that she put up a notice at her mother's tennis club. Eleven retired people came to the interview.

They have stayed, on average, for six years. In other call centers, it is less than one. They work three or four hours a day, and they may choose their own hours. Above all, customers like them. "We used to measure how many calls each person answered," says Ms. Rhodes. "Our older employees take longer. But their customers do not have to call a second time."

Training them on the computer system took a little more patience, she admits. "On the other hand, I never had to explain to them how to be polite."`, [
    ["What is unusual about the call center?", "It is open day and night. | It is located in a tennis club. | Many of its employees are retired. | It does not use any computers.", 2, "main_idea", "", "Tuổi trung bình của nhân viên là 67."],
    ["Why did Ms. Rhodes put up a notice?", "She had found a lost item. | Many of her employees had left. | She wanted to learn to play tennis. | The company had moved to Duluth.", 1, "detail", "", "Năm 2015, một nửa số người nghỉ trong ba tháng."],
    ["What does Ms. Rhodes suggest about calls answered by her older employees?", "They are shorter than other calls. | They are often about computers. | They are recorded for training. | They solve the customer's problem.", 3, "inference", "", "Khách không phải gọi lại lần hai.", 2],
  ]),
  text("p7-262", `
To: All employees
From: Constantin Weber, Legal Department
Date: November 28
Subject: Gifts from business partners

At this time of year, many of our suppliers like to send us small presents. --[1]-- That is kind of them, but it can lead to problems if it looks as if our decisions could be bought.

You may keep calendars, pens, chocolate and similar items with a value of up to $40. --[2]-- If a gift is worth more than that, please send it back with a friendly letter. You will find a sample letter on our internal Web site. --[3]-- Gifts of money must never be accepted, no matter how small the amount is.

Invitations to a meal are fine if business is discussed. Tickets to concerts or sports events have to be approved by your supervisor in advance.

Food that is meant for a whole department may be shared. --[4]-- Last year, a supplier sent us a wheel of cheese that weighed 35 kilograms. We gave it to the children's hospital, and everybody was happy.

If you are not sure, ask me before you open the package.`, [
    ["What is the memo about?", "Plans for a holiday party | Rules for accepting presents | Ideas for gifts to suppliers | A request for donations", 1, "main_idea", "", "Được giữ quà gì, trả lại quà gì."],
    ["What should employees do with a gift that is worth $60?", "Return it to the sender | Give it to a hospital | Share it with their department | Show it to their supervisor", 0, "detail", "", "Trên 40 đô la thì gửi trả kèm thư."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"It is available in four languages.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"It\" là lá thư mẫu trên trang web nội bộ.", 2],
  ]),
  text("p7-263", `
HOW TO SAY NO TO A CUSTOMER
By Renata Oyelaran, sales trainer

"The customer is always right" is a nice sentence for a poster. In real life, customers sometimes ask for things that we cannot or should not do. Most salespeople then make one of two mistakes. Some say yes and regret it later. Others say no and hide behind a rule: "I'm sorry, that's our policy."

Nobody likes to hear the word "policy." It sounds as if you had stopped thinking. Explain the real reason instead. "If I gave you the goods before the payment arrives, I would have to do the same for everybody, and we are too small for that." People accept a reason much more easily than a rule.

Then offer something that you can do. A customer who cannot have a lower price may be glad to get a faster delivery. I always carry a list of five things that cost my company very little but are worth a lot to a customer. Write your own list before your next meeting.

And finally, do not wait. A clear no today is better than a "maybe" that lasts for three weeks. In all my years of selling, I have lost two customers by saying no. I have lost dozens by answering too late.`, [
    ["What is the text mainly about?", "Training new salespeople | Designing a poster | Refusing a request | Calculating lower prices", 2, "main_idea", "", "Cách từ chối khách mà vẫn giữ được khách."],
    ["What does Ms. Oyelaran advise against?", "Using a rule as an explanation | Offering a faster delivery | Making a list before a meeting | Giving a reason for a decision", 0, "detail", "", "Đừng nấp sau câu \"đó là quy định\"."],
    ["What does Ms. Oyelaran say about her own experience?", "She has never lost a customer. | She once worked for a very small company. | She often gives her customers lower prices. | She lost most customers because of slow answers.", 3, "detail", "", "Mất hai khách vì từ chối, mấy chục khách vì trả lời quá trễ.", 2],
  ]),
  text("p7-264", `
Brigid Keller (2:05 P.M.) I've just had a call from our customer in Manchester. The 400 desk lamps have arrived, but they have European plugs.

Hamid Nasser (2:07 P.M.) Here we go again. That's the third time this year.

Brigid Keller (2:08 P.M.) They need them by Monday for a hotel that's about to open. What can we do?

Jonas Weir (2:10 P.M.) We could send them 400 adapters. They cost about a dollar each, and I know a dealer in Leeds who could deliver tomorrow.

Hamid Nasser (2:12 P.M.) In a hotel? Guests would take them home. We should change the plugs. It takes two minutes per lamp.

Brigid Keller (2:14 P.M.) That's more than thirteen hours of work. Who would do it?

Jonas Weir (2:15 P.M.) There's a repair service in Manchester that we've used before. They could send four people on Saturday.

Brigid Keller (2:17 P.M.) That sounds like the best solution. Jonas, could you call them? And Hamid, please find out why this keeps happening.

Hamid Nasser (2:18 P.M.) I already have an idea. The order form has no field for the country.`, [
    ["What is the problem?", "Some lamps were damaged on the way. | Some lamps have the wrong plugs. | A hotel has canceled its order. | A delivery has been sent to Leeds.", 1, "main_idea", "", "400 chiếc đèn gửi sang Manchester có phích cắm kiểu châu Âu."],
    ["At 2:07 P.M., what does Mr. Nasser mean when he writes, \"Here we go again\"?", "He is ready to travel to Manchester. | He is glad to hear from the customer. | He is annoyed about a repeated mistake. | He would like to start the meeting.", 2, "speaker_intent", "", "Năm nay đã là lần thứ ba."],
    ["Why does Mr. Nasser reject the adapters?", "They cost too much. | They would arrive too late. | They do not fit the lamps. | They would soon disappear.", 3, "detail", "", "\"Guests would take them home.\""],
    ["What does Mr. Nasser suggest about the order form?", "It does not ask for all of the necessary details. | It was filled in incorrectly by the customer. | It should be translated into other languages. | It was sent to the wrong department.", 0, "inference", "", "Mẫu đơn không có ô ghi nước nhận hàng.", 2],
  ]),
  text("p7-265", `
THE BANK ON WHEELS

Every Tuesday at 9:40 A.M., a blue bus stops next to the church in Kirkton, a village of 310 people in the Scottish Highlands. The door opens, and Moira Campbell puts up a sign: "Bank open." --[1]-- For the next fifty minutes, people can pay in money, collect their pension or talk about a loan. Then the bus drives on to the next village.

The last branch in the area closed in 2018. For the people of Kirkton, the next bank was now 64 kilometers away. --[2]-- Shops started to ask their customers not to pay in cash, because they had no place to take it. "You cannot imagine what a closed bank does to a village," says shop owner Ewan Reid.

The bus was the idea of Ms. Campbell, who had lost her job when the branch closed. --[3]-- She found an old library bus, and her former employer agreed to pay for a safe and a satellite connection. The bus now visits 22 villages a week and is used by about 900 people.

Does it make money? "Not much," admits the bank's regional director. --[4]-- "But since the bus started running, we have hardly lost a customer in the Highlands." In the meantime, three other banks have asked Ms. Campbell to show them how it is done.

In winter, the bus sometimes gets stuck in the snow. The villagers then come with their shovels. "Where else," asks Ms. Campbell, "do customers dig out their bank?"`, [
    ["What is the article about?", "A library that lends money to villages | A mobile bank for rural areas | A bus company in the Highlands | A shop that was turned into a bank", 1, "main_idea", "", "Chiếc xe buýt ngân hàng ghé 22 ngôi làng mỗi tuần."],
    ["What was one effect of the closing of the last branch?", "Stores did not want to accept cash. | The village church had to close. | More people moved away from Kirkton. | The bus to the next town stopped running.", 0, "detail", "", "Tiệm không có chỗ gửi tiền mặt."],
    ["What does the regional director suggest about the bus?", "It is too expensive to continue. | It should visit more villages. | It helps the bank to keep its customers. | It will be replaced by a new branch.", 2, "inference", "", "Từ khi có xe, hầu như không mất khách nào.", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Older people without a car had to ask their neighbors to drive them.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Ngân hàng gần nhất cách 64 ki-lô-mét.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-266", `
[Text 1: Letter]
Tidewater Shipping
12 Harbor Road, Savannah

March 3

Dear Mr. Farrell,

We are delighted to offer you the position of logistics planner in our Savannah office. The main terms are as follows:

Start date: April 14
Salary: $61,000 a year
Working hours: 40 hours a week, including two days a week at home after the first three months
Vacation: 20 days a year
Moving allowance: $3,000

During the first three months, either side may end the contract with two weeks' notice. After that, the notice period is two months.

Please let us know by March 14 whether you accept our offer. If you have any questions, do not hesitate to call me.

Sincerely,
Yolanda Pierce
Human Resources

[Text 2: E-mail]
To: Yolanda Pierce
From: Connor Farrell
Date: March 7
Subject: Your offer

Dear Ms. Pierce,

Thank you very much for your offer. I was very impressed by the team, and I would love to join Tidewater Shipping.

Before I sign, I have two requests. My present contract also has a notice period of two months. If I hand in my resignation tomorrow, I could begin on May 12 at the earliest. Would that be possible?

My second point concerns the move. I already live in Savannah, as I have been traveling to Atlanta every week for the past two years. I will therefore not need the money that you have offered. Instead, I would be grateful for five additional days of vacation, so that I would have as many as in my present job.

All of the other conditions are fine with me, and I was especially glad to read about the two days at home. My daughter will be very happy.

I look forward to hearing from you.

Kind regards,
Connor Farrell`, [
    ["What is stated in the letter about the first three months?", "The salary will be lower than usual. | The contract can be ended more quickly. | The office will be closed two days a week. | No vacation can be taken.", 1, "detail", "", "Chỉ cần báo trước hai tuần thay vì hai tháng."],
    ["How much later than planned would Mr. Farrell like to start?", "One week | Two weeks | Four weeks | Eight weeks", 2, "cross_reference", "", "Từ 14 tháng 4 đến 12 tháng 5 là bốn tuần.", 2],
    ["What would Mr. Farrell like to have instead of the $3,000?", "A higher salary | A company car | Shorter working hours | More vacation", 3, "cross_reference", "", "Không cần tiền chuyển nhà, xin thêm năm ngày nghỉ.", 2],
    ["How many days of vacation does Mr. Farrell have in his present job?", "5 | 15 | 20 | 25", 3, "cross_reference", "", "20 ngày trong thư mời cộng 5 ngày xin thêm.", 3],
    ["What is indicated about Mr. Farrell?", "He does not live near his present workplace. | He will have to move to Savannah. | He has not met the new team yet. | He is looking for a part-time job.", 0, "inference", "", "Sống ở Savannah nhưng tuần nào cũng đi Atlanta.", 2],
  ]),
  text("p7-267", `
[Text 1: Notice]
IMPORTANT SAFETY NOTICE: BREEZA DESK FANS

Harlow Electric is recalling desk fans of the type Breeza 20. In some cases, the cable can become hot when the fan has been running for several hours. Nobody has been injured.

The recall applies only to fans of this type that
• were sold between March 1 and June 30, and
• have a serial number that begins with the letters HK.

Please stop using the fan immediately. You can choose between a new fan and a full refund of $38.

Send us an e-mail with the serial number and a photograph of the cut cable. You do not need to return the fan, and we do not need to see the receipt.

Other Harlow Electric products are not affected.

[Text 2: E-mail]
To: recall@harlow.example
From: Oksana Lysenko, Office Manager, Trent Valley Insurance
Date: July 17
Subject: Breeza desk fans

Dear Sir or Madam,

I read about the recall in yesterday's newspaper. Our company has bought 18 Breeza 20 fans in the past year: six of them last August, and twelve on May 22.

I have checked the serial numbers. All of the fans that we bought last August start with HD. Of the twelve newer ones, nine start with HK, and three start with HM.

I have cut the cables of the fans that are affected. You will find the photographs and a list of the numbers attached. As it is very hot in our offices at the moment, we would prefer new fans to the money. How soon could they be here?

One more question: we also use four of your Breeza 40 floor fans in our reception area. Is it safe to go on using them?

Thank you for your help.

Oksana Lysenko`, [
    ["What is the problem with some of the fans?", "Their cables may get too hot. | They are louder than expected. | They stop after a few hours. | They fall over easily.", 0, "detail", "", "Dây có thể nóng lên khi quạt chạy nhiều giờ."],
    ["What do customers NOT have to send to Harlow Electric?", "An e-mail | A serial number | A photograph | A receipt", 3, "not_true", "", "\"We do not need to see the receipt.\""],
    ["How many new fans will Ms. Lysenko most likely receive?", "Three | Nine | Twelve | Eighteen", 1, "cross_reference", "", "Chỉ chín chiếc mua ngày 22 tháng 5 có số bắt đầu bằng HK.", 3],
    ["Why does Ms. Lysenko not want a refund?", "The amount is too small. | The receipts have been lost. | The weather is hot. | The fans were a present.", 2, "detail", "", "Văn phòng đang rất nóng nên cần quạt hơn tiền."],
    ["What will Harlow Electric most likely say about the floor fans?", "They must be returned. | They can still be used. | They are no longer made. | They need a new cable.", 1, "cross_reference", "", "Các sản phẩm khác không bị ảnh hưởng.", 2],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-268", `
[Text 1: Web page]
CITY OF HARGROVE: FIRST STEPS ABROAD

Does your company want to sell its products in another country for the first time? The city supports small businesses with a grant.

Who can apply? Companies from Hargrove with fewer than 50 employees that have not exported any goods before.

What do we pay for? We cover half of the costs, up to $4,000 per company, for
• the translation of Web sites and brochures
• a stand at a trade fair abroad
• new packaging for foreign markets

We do not pay for travel, hotels or meals.

Applications can be submitted until June 30. We will reply within four weeks.

[Text 2: Application]
APPLICATION FOR A GRANT

Company: Meadow Lane Soaps, 22 Orchard Street, Hargrove
Contact: Philippa Drummond, owner
Employees: 9
Date: May 19

We make natural soap and have been selling it in our own store and online since 2014. We would now like to offer it in Canada.

Planned costs:
Translation of our Web site into French: $1,800
Stand at the Gift Fair in Montreal: $3,600
Flight and hotel: $1,400
New boxes with labels in two languages: $1,200
Total: $8,000

[Text 3: E-mail]
To: Philippa Drummond
From: Norman Tully, City of Hargrove, Economic Office
Date: June 11
Subject: Your application

Dear Ms. Drummond,

Thank you for your application. We all know your store, and my wife is a great fan of your lavender soap.

I am happy to inform you that your application has been approved. However, one of the items on your list is not covered by our program, so I had to take it out before I calculated the amount. The money will be transferred as soon as you have sent us the receipts for the other three.

May I give you a tip? The Canadian Chamber of Commerce is holding a free seminar on labeling rules for cosmetics here in Hargrove on June 24. You should attend it before you have your boxes printed.

We wish you every success in Montreal.

Kind regards,
Norman Tully`, [
    ["What companies can apply for the grant?", "Companies that have never sold goods abroad | Companies that have more than 50 employees | Companies that have recently moved to Hargrove | Companies that would like to open a store in the city", 0, "detail", "", "Chưa từng xuất khẩu và có dưới 50 nhân viên."],
    ["What is stated about Meadow Lane Soaps?", "It has a store in Montreal. | It has applied for a grant before. | It is planning to enter a new market. | It was founded in Canada.", 2, "detail", "", "\"We would now like to offer it in Canada.\""],
    ["Which item did Mr. Tully take out of the list?", "The translation | The stand at the fair | The new boxes | The flight and the hotel", 3, "cross_reference", "", "Chương trình không trả tiền đi lại và khách sạn.", 2],
    ["How much money will the city most likely pay?", "$2,500 | $3,300 | $4,000 | $6,600", 1, "cross_reference", "", "(1.800 + 3.600 + 1.200) chia đôi = 3.300 đô la.", 3],
    ["Why does Mr. Tully recommend the seminar?", "Ms. Drummond could sell her soap there. | Ms. Drummond could improve her French. | Ms. Drummond could meet other applicants. | Ms. Drummond could learn about labels.", 3, "detail", "", "Quy định ghi nhãn mỹ phẩm ở Canada."],
  ]),
  text("p7-269", `
[Text 1: Price list]
NETWISE: COMPUTER SUPPORT FOR SMALL COMPANIES

Basic: 3 hours of support a month, answer within 24 hours. $240 a month
Plus: 6 hours of support a month, answer within 8 hours. $420 a month
Complete: 12 hours of support a month, answer within 2 hours. $780 a month

Each additional hour costs $90. Hours that you do not use can be carried over to the following month, but not any longer.

All customers receive a short report at the end of each month. Contracts can be changed or canceled at the end of any month.

[Text 2: E-mail]
To: Andrew Castle, Netwise
From: Gabriela Rocha, Rocha Architects
Date: February 24
Subject: Support contract

Dear Mr. Castle,

Thank you for your visit last week. After talking to my colleagues, we have decided on the contract with six hours a month, starting on March 1. We hope that this will be enough. There are eleven of us, and most of us know how to restart a computer.

What matters most to us is that somebody reacts quickly. Last fall, we had to wait for our old provider for three days, and we almost missed the deadline for a competition.

Could your technician start by looking at our server? It makes strange noises in the afternoon.

Best regards,
Gabriela Rocha

[Text 3: Report]
MONTHLY REPORT
Customer: Rocha Architects
Month: April

Hours left over from March: 2
Hours used in April:
April 3: Installation of two new computers, 3 hours
April 11: Problem with the e-mail program, 1 hour
April 16: Replacement of a fan in the server, 2 hours
April 28: Recovery of a deleted folder, 4 hours
Total: 10 hours

Comment from your technician, Joy Mbeki: The server is seven years old. We recommend replacing it before the end of the year. The new fan will help for a while, but not forever. And please remind everybody to save important files on the server and not on their own computers. That would have saved us four hours.`, [
    ["What do all Netwise customers receive?", "A monthly report | A new server | A free visit each month | An answer within two hours", 0, "detail", "", "\"All customers receive a short report at the end of each month.\""],
    ["How much does Rocha Architects pay for its contract each month?", "$240 | $420 | $780 | $900", 1, "cross_reference", "", "Gói sáu giờ mỗi tháng giá 420 đô la.", 2],
    ["What problem did Rocha Architects have last fall?", "It lost an important competition. | Some of its computers were stolen. | Its provider reacted too slowly. | Its server had to be replaced.", 2, "detail", "", "Phải chờ nhà cung cấp cũ ba ngày."],
    ["How many additional hours will Rocha Architects have to pay for in April?", "None | One | Two | Four", 2, "cross_reference", "", "Có 6 + 2 = 8 giờ mà dùng 10 giờ, nên dư 2 giờ.", 3],
    ["What most likely caused the noises that Ms. Rocha mentioned?", "A deleted folder | A new computer | An e-mail program | An old fan", 3, "cross_reference", "", "Kỹ thuật viên thay quạt trong máy chủ ngày 16 tháng 4.", 2],
  ]),
  text("p7-270", `
[Text 1: Article]
ONLINE STORE TO CREATE 240 JOBS IN ELLSWORTH

ELLSWORTH (June 4) — The online store Parcelo will open a warehouse on the grounds of the former sugar factory. The company confirmed on Tuesday that it had bought the site. The first parcels are expected to leave the building in October, in time for the holiday season.

Parcelo plans to hire 240 people, about half of them part-time. Applications will be accepted from July 1.

Not everybody is pleased. Residents of Mill Road fear that up to 90 trucks a day will drive past their homes. The company has promised to build its own access road to the highway. Until it is finished next spring, no trucks will be allowed to use Mill Road between 8 P.M. and 6 A.M.

[Text 2: Job advertisement]
PARCELO IS HIRING IN ELLSWORTH

We are looking for warehouse staff for the following shifts:

Early: Monday to Friday, 6 A.M. to 2 P.M., $19 an hour
Late: Monday to Friday, 2 P.M. to 10 P.M., $20.50 an hour
Night: Monday to Friday, 10 P.M. to 6 A.M., $24 an hour
Weekend: Saturday and Sunday, 8 A.M. to 6 P.M., $22 an hour

No experience is necessary. All new employees will be trained for one week and paid in full during that time. A free bus will run from Ellsworth station to the warehouse before and after each shift.

Apply at parcelo.example/ellsworth.

[Text 3: E-mail]
To: jobs@parcelo.example
From: Marisa Delgado
Date: July 3
Subject: Application, warehouse staff

Dear Sir or Madam,

I would like to apply for a job in your new warehouse. I am studying nursing at Ellsworth College, and my classes take place from Monday to Friday. I am therefore interested in the shift that does not fall on weekdays.

I know the place well. My grandfather worked there for thirty years, and as a child, I was allowed to visit him on the last day of the season. I can still remember the smell of sugar.

I do not have a car, but I was happy to read that this will not be a problem. I have worked in a supermarket for two summers, so I am used to standing and lifting.

I could start on the first day.

Kind regards,
Marisa Delgado`, [
    ["When will the warehouse most likely begin to operate?", "In June | In July | In October | In the spring", 2, "detail", "", "Những gói hàng đầu tiên rời kho vào tháng 10."],
    ["What has the company promised the residents?", "A separate road | Free parking spaces | Jobs in the warehouse | A new bus station", 0, "detail", "", "Xây đường riêng nối ra đường cao tốc."],
    ["How much will Ms. Delgado earn per hour if she gets the job that she wants?", "$19 | $20.50 | $22 | $24", 2, "cross_reference", "", "Cô chỉ làm được cuối tuần: 22 đô la một giờ.", 2],
    ["Where did Ms. Delgado's grandfather work?", "At a supermarket | At a sugar factory | At a train station | At a college", 1, "cross_reference", "", "Nhà kho nằm trên khu nhà máy đường cũ.", 2],
    ["How will Ms. Delgado most likely get to work?", "On foot | By car | By bicycle | By bus", 3, "cross_reference", "", "Không có ô tô, và có xe buýt miễn phí từ nhà ga.", 2],
  ]),
];
