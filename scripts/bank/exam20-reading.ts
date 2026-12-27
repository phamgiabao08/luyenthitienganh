import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ hai mươi: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam20Part5 = [
  p5(571, "The company offers its employees ------- training every year.", "profession|professional|professionally|professions", 1, "word_form", 1, "Đứng trước danh từ \"training\" nên cần tính từ."),
  p5(572, "Please handle the glasses -------, as they break easily.", "gentle|gently|gentleness|gentler", 1, "word_form", 1, "Bổ nghĩa cho động từ \"handle\" nên cần trạng từ."),
  p5(573, "The ------- of the contract took almost three months.", "negotiate|negotiable|negotiated|negotiation", 3, "word_form", 1, "Sau \"The\" và trước \"of\" cần danh từ: việc thương lượng."),
  p5(574, "Ms. Farouk is ------- for all of the company's social media.", "responsibility|responsibly|responsible|responsibilities", 2, "word_form", 1, "\"Be responsible for\": phụ trách."),
  p5(575, "The new schedule is more ------- for employees with children.", "benefit|beneficial|beneficially|benefited", 1, "word_form", 2, "Sau \"is more\" cần tính từ: có lợi."),
  p5(576, "From next month, the train to Dresden ------- at 6:15.", "departed|had departed|will depart|departing", 2, "tense", 1, "\"From next month\" là tương lai."),
  p5(577, "Mr. Novak ------- his lunch when the client arrived.", "eats|has eaten|was eating|will eat", 2, "tense", 2, "Việc đang diễn ra thì việc khác xen vào: quá khứ tiếp diễn."),
  p5(578, "We ------- with this supplier for eight years, and we have never had a problem.", "have cooperated|cooperate|are cooperating|will cooperate", 0, "tense", 2, "\"For eight years\" đến nay: hiện tại hoàn thành."),
  p5(579, "The documents ------- by a lawyer before they were signed.", "reviewed|have reviewed|are reviewing|were reviewed", 3, "voice", 1, "Tài liệu được luật sư xem: bị động ở quá khứ."),
  p5(580, "Smoking is not ------- anywhere in the building.", "permit|permitting|permits|permitted", 3, "voice", 1, "Hút thuốc không được cho phép: \"is\" + quá khứ phân từ."),
  p5(581, "The staff members who ------- in the evening receive extra pay.", "works|work|working|has worked", 1, "agreement", 2, "\"Who\" thay cho \"staff members\", số nhiều."),
  p5(582, "Neither of the elevators ------- working this morning.", "were being|was|are|have been", 1, "agreement", 3, "\"Neither of\" đi với động từ số ít."),
  p5(583, "The company avoided ------- employees by reducing everyone's hours.", "dismiss|to dismiss|dismissed|dismissing", 3, "gerund_infinitive", 2, "\"Avoid\" đi với danh động từ."),
  p5(584, "It is important ------- the instructions before you turn on the machine.", "read|reads|to read|have read", 2, "gerund_infinitive", 1, "\"It is important to\" + động từ."),
  p5(585, "We need a more ------- description of the damage.", "detail|detailing|detailed|details", 2, "participle", 1, "\"Detailed\": chi tiết, bổ nghĩa cho \"description\"."),
  p5(586, "------- by the success of the first store, the owners opened a second one.", "Encouraged|Encouraging|Encourage|To encourage", 0, "participle", 3, "Rút gọn của \"because they were encouraged by\"."),
  p5(587, "The guests walked slowly ------- the exit.", "toward|onto|among|during", 0, "preposition", 1, "\"Walk toward\": đi về phía."),
  p5(588, "------- most of our competitors, we answer every e-mail within a day.", "Without|Against|Beyond|Unlike", 3, "preposition", 2, "\"Unlike\": khác với phần lớn đối thủ."),
  p5(589, "The café is open ------- the year, even in winter.", "throughout|between|since|toward", 0, "preposition", 2, "\"Throughout the year\": quanh năm."),
  p5(590, "You should arrive early, ------- the parking lot fills up quickly.", "so|unless|because|although", 2, "conjunction", 1, "Vế sau nêu lý do."),
  p5(591, "------- how carefully we planned, something always went wrong.", "No matter|Even so|As for|In fact", 0, "conjunction", 3, "\"No matter how\": dù ... đến đâu."),
  p5(592, "The software is easy to install; -------, it does not take up much space.", "nevertheless|otherwise|instead|furthermore", 3, "conjunction", 2, "Thêm một ưu điểm nữa: \"furthermore\"."),
  p5(593, "The town in ------- the factory is located has 8,000 residents.", "which|that|where|whom", 0, "relative_clause", 3, "Sau giới từ \"in\" chỉ dùng \"which\" cho vật, không dùng \"that\"."),
  p5(594, "Each department is responsible for ------- own budget.", "it|its|itself|it is", 1, "pronoun", 1, "Đứng trước \"own budget\" nên cần tính từ sở hữu."),
  p5(595, "This printer is just as ------- as the more expensive one.", "fast|faster|fastest|more fast", 0, "comparison", 1, "\"As\" + tính từ nguyên mẫu + \"as\"."),
  p5(596, "What would you do if you ------- your job?", "lose|lost|have lost|will lose", 1, "conditional", 2, "\"Would\" ở vế chính: vế \"if\" dùng quá khứ đơn."),
  p5(597, "Of the three candidates, ------- had all of the necessary qualifications.", "none|no|not|nothing", 0, "determiner", 2, "\"None\": không ai trong ba người."),
  p5(598, "The meeting was very -------; we solved all of the problems.", "protective|probable|productive|profitable", 2, "vocabulary", 2, "Giải quyết xong mọi việc: cuộc họp hiệu quả."),
  p5(599, "Our technicians will ------- the cause of the problem.", "imitate|illustrate|invite|identify", 3, "vocabulary", 2, "\"Identify the cause\": tìm ra nguyên nhân."),
  p5(600, "The hotel has a ------- of 200 guests.", "capital|capacity|category|campaign", 1, "vocabulary", 1, "\"Capacity\": sức chứa."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam20Reading = [
  // ---------- Part 6 ----------
  text("p6-77", `
To: All staff
From: Corinna Hale, Communications
Date: March 17
Subject: Stories wanted

Our company newsletter is looking for new ideas. Have you finished an interesting project, or do you have an unusual hobby? ---(1)--- so, we would like to hear from you.

You do not have to be a professional writer. Just send us a few notes, and our editor will be happy to turn them ---(2)--- an article. ---(3)---

The next issue ---(4)--- on May 2. To be included, your notes must reach us by April 11.`, [
    ["Chỗ trống (1)", "If | Even | Not | Just", 0, "linking", "", "\"If so\": nếu đúng như vậy."],
    ["Chỗ trống (2)", "onto | over | up | into", 3, "vocabulary", "", "\"Turn something into\": biến thành."],
    ["Chỗ trống (3)", "The newsletter was founded in 1987. | You will see the text before it is printed. | Our editor works on the third floor. | Some hobbies are quite expensive.", 1, "sentence_choice", "", "\"The text\" là bài viết do biên tập viên soạn từ ghi chú."],
    ["Chỗ trống (4)", "appeared | has appeared | will appear | appearing", 2, "tense", "", "Số tới ra ngày 2 tháng 5: tương lai."],
  ]),
  text("p6-78", `
Dear Mr. Abernathy,

We have received your request to cancel your Internet contract. Your service will end on August 31, and you will ---(1)--- your final bill in early September.

Please send the modem back to us within two weeks ---(2)--- that date. A box and an address label will arrive in the next few days. ---(3)---

We are sorry to lose you as a customer. If you have a moment, we would be ---(4)--- to hear why you decided to leave. Your answer will help us to improve.

Kind regards,
Skylink Customer Service`, [
    ["Chỗ trống (1)", "receiving | receive | received | be received", 1, "word_form", "", "Sau \"will\" dùng động từ nguyên mẫu ở thể chủ động."],
    ["Chỗ trống (2)", "after | during | until | since", 0, "vocabulary", "", "Trong vòng hai tuần sau ngày đó."],
    ["Chỗ trống (3)", "Our modems come in two colors. | August is a busy month for us. | Many people work at home today. | There is no charge for the return.", 3, "sentence_choice", "", "Nối với hộp và nhãn dùng để gửi trả."],
    ["Chỗ trống (4)", "gratitude | gratefully | grateful | gratify", 2, "word_form", "", "Sau \"would be\" cần tính từ."],
  ]),
  text("p6-79", `
OSTERVILLE (November 5) — The old post office on Market Square, which has been empty for six years, is going to become a hotel. The city sold the building last month ---(1)--- a company from Boston for $2.4 million.

The plans ---(2)--- to the public on Monday evening. The hotel will have 48 rooms, and the former counter hall will be turned into a restaurant. ---(3)--- Even the old mailboxes will stay on the wall, and guests will be able to use them.

Construction is expected to begin in February. "We have waited for this for a long time," said Mayor Ellen Rourke. "The square will finally be ---(4)--- again."`, [
    ["Chỗ trống (1)", "to | for | at | with", 0, "vocabulary", "", "\"Sell something to someone\": bán cho ai."],
    ["Chỗ trống (2)", "presented | were presented | are presenting | have presented", 1, "voice", "", "Kế hoạch được giới thiệu: bị động ở quá khứ."],
    ["Chỗ trống (3)", "Stamps have become more expensive. | The company has several offices in Boston. | The front of the building will not be changed. | Most people now prefer to send e-mails.", 2, "sentence_choice", "", "\"Even the old mailboxes will stay\" nối tiếp ý giữ nguyên bên ngoài."],
    ["Chỗ trống (4)", "life | live | livelihood | lively", 3, "word_form", "", "Sau \"be\" cần tính từ: nhộn nhịp."],
  ]),
  text("p6-80", `
CARING FOR YOUR LEATHER BAG

Thank you for buying a Marchetti bag. All of our bags are made by hand, so no two are ---(1)--- the same.

Leather is a natural material, and it becomes softer and darker ---(2)--- time. This is not a fault. ---(3)---

If your bag gets wet, dry it with a soft cloth and let it stand at room temperature. Never place it near a heater, ---(4)--- the leather may crack.

Once or twice a year, rub a small amount of leather cream into the surface.`, [
    ["Chỗ trống (1)", "exact | exactly | exactness | exacting", 1, "word_form", "", "Bổ nghĩa cho \"the same\" nên cần trạng từ."],
    ["Chỗ trống (2)", "over | under | between | above", 0, "vocabulary", "", "\"Over time\": theo thời gian."],
    ["Chỗ trống (3)", "Our store is open on Saturdays. | The bag has two inside pockets. | On the contrary, many customers like it. | You can also pay by credit card.", 2, "sentence_choice", "", "\"It\" là việc da mềm và sẫm màu dần."],
    ["Chỗ trống (4)", "but | so | unless | as", 3, "linking", "", "Nêu lý do không để gần lò sưởi: \"as\"."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-286", `
INTERNAL JOB POSTING

Position: Team leader, packaging department, night shift
Start: October 1

You will be in charge of nine colleagues. We are looking for somebody who has worked in the packaging department for at least two years and who stays calm when a machine stops.

The position is open only to current employees of Delacroix Foods. If you are interested, please speak to Ivo Marsh in Human Resources by September 5. You do not need to write a letter. Your supervisor will not be told unless you are chosen.

Pay: $4 more per hour, plus the usual night bonus`, [
    ["Who can apply for the position?", "Anybody who can work at night | Employees of the company | Team leaders from other companies | People who have never worked there", 1, "main_idea", "", "\"Open only to current employees of Delacroix Foods.\""],
    ["What is stated about applications?", "They have to be made in writing. | They must be approved by a supervisor. | They will be treated confidentially. | They can be submitted until October 1.", 2, "detail", "", "Cấp trên chỉ được báo khi bạn được chọn."],
  ]),
  text("p7-287", `
Piotr Zielinski, 6:48 A.M.
Sorry to bother you so early. I'm standing in front of the office, and my card doesn't open the door.

Adaora Nwosu, 6:50 A.M.
That's probably because of the new system. The cards have to be activated first. Didn't you get the e-mail?

Piotr Zielinski, 6:51 A.M.
I was on vacation until yesterday. I have a video call with Tokyo at seven!

Adaora Nwosu, 6:52 A.M.
Go around to the loading entrance. The guard there starts at half past six, and he knows me. Tell him that I sent you.

Piotr Zielinski, 6:55 A.M.
I'm in. You're a lifesaver!

Adaora Nwosu, 6:56 A.M.
No problem. Take your card to the help desk after your call. It takes two minutes.`, [
    ["What is Mr. Zielinski's problem?", "He cannot enter the building. | He has lost his card. | He has missed a flight to Tokyo. | He cannot find the help desk.", 0, "main_idea", "", "Thẻ chưa kích hoạt nên không mở được cửa."],
    ["At 6:55 A.M., what does Mr. Zielinski mean when he writes, \"You're a lifesaver\"?", "He has been in an accident. | He would like to meet the guard. | He is grateful for some help. | He needs to see a doctor.", 2, "speaker_intent", "", "Nhờ cô chỉ lối mà anh kịp cuộc gọi lúc bảy giờ."],
  ]),
  text("p7-288", `
PURCHASE ORDER 7715

From: Thistle and Crane Interiors, 8 Canal Street
To: Moorland Fabrics
Date: June 9

20 meters of linen, dark green, at $24 a meter: $480
12 meters of wool, light gray, at $35 a meter: $420
Delivery: $25
Total: $925

Please deliver everything to our workshop in Dock Lane, not to our office. The gate is open from 7 A.M. to 3 P.M.

If the green linen is not available, please do not replace it with a different shade. Call us first at 555-0162.

Ordered by: Bettina Crane`, [
    ["Where should the goods be delivered?", "To a store | To an office on Canal Street | To a workshop | To a private home", 2, "detail", "", "Xưởng ở Dock Lane, không phải văn phòng."],
    ["What should Moorland Fabrics do if the linen is not available?", "Send a different color | Telephone the customer | Reduce the total price | Cancel the whole order", 1, "detail", "", "\"Call us first.\""],
  ]),
  text("p7-289", `
To: Marco Bellandi
From: Judith Okoye, Sandpiper Hotels
Date: August 4
Subject: Invoice 118

Dear Marco,

Thank you for the beautiful photographs of our new garden restaurant. Everybody here loves the one with the cat on the chair, even though nobody knows whose cat it is.

I have a question about your invoice. We had agreed on ten hours of work at $90 an hour, but you have charged us for fourteen. I see that you added four hours for editing the pictures. I had assumed that this was included in the price. Could you please look at our agreement of July 2 again? The second paragraph says: "The fee covers photography and editing."

I am sure that this is a simple mistake. If you send me a corrected invoice this week, I will make sure that you are paid before our accountant goes on vacation on the 15th.

By the way, we are going to open a small spa in November, and we would love to work with you again.

Best regards,
Judith Okoye`, [
    ["Why did Ms. Okoye write the e-mail?", "To order more photographs | To question a charge | To complain about a picture | To cancel an agreement", 1, "main_idea", "", "Thỏa thuận mười giờ mà hóa đơn ghi mười bốn giờ."],
    ["What does Ms. Okoye ask Mr. Bellandi to do?", "Send a new invoice | Edit some pictures | Find the owner of a cat | Speak to an accountant", 0, "detail", "", "Gửi hóa đơn đã sửa trong tuần này."],
    ["What is suggested about Mr. Bellandi?", "He used to work in a restaurant. | He is going on vacation soon. | He charges less than other photographers. | He may get more work from the hotel.", 3, "inference", "", "Khách sạn sắp mở spa và muốn làm việc với anh lần nữa.", 2],
  ]),
  text("p7-290", `
AFTER THE TRADE FAIR: A CHECKLIST FOR OUR SALES STAFF

The real work begins when the fair is over. According to our own figures, a visitor who hears from us within three days is twice as likely to buy something as one who has to wait for two weeks.

On the way home
• Go through the business cards that you have collected, and write one sentence about each person on the back. After five days, you will not remember who had the red glasses and the problem with the loud pump.

Within three days
• Send each visitor a personal e-mail. Mention something that you talked about. Do not use the standard letter.
• Enter the contacts in our customer database, so that your colleagues can find them, too.

Within two weeks
• Call the ten most promising visitors. Offer them an appointment, not a catalog.

Within a month
• Meet with the team. What went well? What was missing at our stand? Last year, it was a simple clothes hook. Visitors were standing there with a coat over one arm, and they left after two minutes.`, [
    ["What is stated about visitors who are contacted quickly?", "They are more likely to buy something. | They usually ask for a printed catalog. | They often come back to the next fair. | They complain less than other customers.", 0, "main_idea", "", "Liên hệ trong ba ngày thì khả năng mua cao gấp đôi."],
    ["What should employees write on the business cards?", "The date of the fair | The price of a product | A note about the person | The name of a colleague", 2, "detail", "", "Một câu về từng người ở mặt sau."],
    ["Why is a clothes hook mentioned?", "It was stolen from the stand last year. | It is one of the company's products. | It was given to visitors as a present. | It would have made visitors stay longer.", 3, "inference", "", "Khách phải ôm áo khoác nên chỉ đứng hai phút.", 2],
  ]),
  text("p7-291", `
THE WOMAN WHO NAMES PAINT

Is it simply white, or is it "Fresh Milk"? Is it gray, or "November Morning"? Behind every can of Halden paint, there is a name, and behind almost every name, there is Imke Solberg. In the past eleven years, she has named 1,900 colors.

"People do not buy a color," she says. "They buy a picture in their heads." She can prove it. In 2019, the company sold the same shade of brown under two names in different cities. "Brown 42" sat on the shelves. "Grandfather's Armchair" sold out in a month.

Ms. Solberg never works at her desk. She walks through markets, forests and harbors with a notebook. Every name has to be short, and it must not sound strange in any of the eleven languages that the company uses. A lovely light green had to be renamed when somebody noticed that it sounded like "sick frog" in one of them.

Does she have a favorite? "Rain on a Tin Roof," she says without hesitation. "It is a terrible color. Nobody buys it. But I can hear it."`, [
    ["What is Ms. Solberg's job?", "Mixing paint | Finding names for colors | Decorating houses | Translating instructions", 1, "main_idea", "", "Mười một năm đặt tên cho 1.900 màu sơn."],
    ["What did the company learn in 2019?", "A name can influence sales. | Brown is an unpopular color. | Prices differ from city to city. | Customers prefer numbers to names.", 0, "inference", "", "Cùng một màu nâu, tên hay thì bán hết trong một tháng.", 2],
    ["What is stated about the names?", "They are chosen by customers. | They are changed every year. | They are invented at a desk. | They have to work in several languages.", 3, "detail", "", "Không được nghe kỳ lạ trong mười một ngôn ngữ."],
  ]),
  text("p7-292", `
To: All staff
From: Reinhard Voigt, Data Protection
Date: October 2
Subject: Clean desks

Last Thursday evening, I walked through our offices after everybody had gone home. --[1]-- In forty minutes, I found nine contracts, two lists of salaries and a password on a yellow piece of paper.

The cleaning staff, the electricians and sometimes even visitors pass through these rooms. From Monday, the following rule therefore applies to all of us: when you leave your desk for more than an hour, lock away everything that contains names or figures. --[2]-- Lock your computer, too, even if you are only getting a cup of coffee.

Every desk has a drawer with a key. --[3]-- If yours is missing, please tell the building manager, who will have a new one made.

I will walk through the offices again during the last week of the month. --[4]-- Those who have left nothing on their desks will find a bar of chocolate there the next morning. The others will find a friendly note.`, [
    ["What did Mr. Voigt find in the offices?", "Some confidential papers | A broken lock | Some unfinished meals | A key to a drawer", 0, "detail", "", "Hợp đồng, bảng lương và một mật khẩu."],
    ["What should employees do if they do not have a key?", "Take their papers home | Share a desk with a colleague | Speak to the building manager | Leave a note on the door", 2, "detail", "", "Người quản lý tòa nhà sẽ cho làm chìa mới."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"This time, I will bring something with me.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "Câu sau nói về thanh sô-cô-la ông mang theo.", 2],
  ]),
  text("p7-293", `
MY WORST PRESENTATION
By Declan Foyle, marketing director

It was 2011, and I was going to present our new rain jackets to forty buyers in Copenhagen. I had 96 slides. On slide 12, the projector went dark. I pressed every button. I shook it. A man in the second row offered me his pocketknife.

For a moment, I wanted to run away. Then I saw the jacket on the chair next to me. I put it on and asked the man with the knife to pour a bottle of water over my head. He did, with visible pleasure. My shirt was still dry. We sold 3,000 jackets that afternoon.

I have thought about that day a lot. If the projector had worked, I would have shown those forty people a table with the words "water resistance: 10,000 millimeters." They would have nodded politely and forgotten it before lunch.

Today, I allow myself five slides, never more. Before every presentation, I ask myself the same question: what would I do if the power went out? If I have no answer, I am not ready.`, [
    ["What happened during the presentation in Copenhagen?", "Some equipment failed. | A buyer left the room. | It started to rain. | Some slides were in the wrong order.", 0, "main_idea", "", "Đến trang 12 thì máy chiếu tắt."],
    ["How did Mr. Foyle show the quality of the jacket?", "By reading out some technical figures | By trying to cut it with a knife | By letting one of the buyers wear it | By having water poured over himself", 3, "detail", "", "Mặc áo rồi nhờ người đổ nước lên đầu, áo sơ mi vẫn khô."],
    ["What did Mr. Foyle learn from the experience?", "He should always bring a second projector. | He should be able to do without his slides. | He should arrive earlier for presentations. | He should show more technical details.", 1, "inference", "", "Luôn tự hỏi sẽ làm gì nếu mất điện.", 2],
  ]),
  text("p7-294", `
Sinead Walsh (11:05 A.M.) We've got a mix-up. The customer in Dublin has just opened a box with forty pairs of hiking boots. She ordered ballet shoes.

Teo Marin (11:07 A.M.) Then I can guess who's about to open a box of ballet shoes. The sporting goods store in Denver.

Sinead Walsh (11:08 A.M.) Oh dear. Can we still stop it?

Teo Marin (11:09 A.M.) I'm on it. The tracking page says that the parcel's still at the airport in Chicago.

Ruta Kalnins (11:12 A.M.) That was my shift yesterday. The two labels must have stuck together. I'm so sorry.

Sinead Walsh (11:13 A.M.) It can happen to anybody, Ruta. But the ballet school in Dublin has its first lesson on Monday. Do we have another forty pairs in the right sizes?

Ruta Kalnins (11:16 A.M.) I've just looked. Thirty-six. The other four would have to come from the manufacturer.

Sinead Walsh (11:17 A.M.) Send the thirty-six by express today, please. I'll call the school and ask which sizes they need most.

Teo Marin (11:21 A.M.) Good news. Chicago's sending the parcel back to us.`, [
    ["What is the problem?", "Two deliveries were switched. | Some shoes are the wrong color. | A customer has not paid a bill. | A store in Denver has closed.", 0, "main_idea", "", "Giày leo núi gửi đến Dublin, giày ba lê gửi đến Denver."],
    ["At 11:09 A.M., what does Mr. Marin mean when he writes, \"I'm on it\"?", "He is at the airport. | He is dealing with the problem. | He is wearing a pair of boots. | He is looking at a map of Chicago.", 1, "speaker_intent", "", "Anh đang tìm cách chặn gói hàng lại."],
    ["What does Ms. Kalnins offer as an explanation?", "An address was incomplete. | A machine was out of order. | Two labels were stuck together. | Some boxes looked the same.", 2, "detail", "", "\"The two labels must have stuck together.\""],
    ["What will Ms. Walsh do next?", "Fly to Dublin | Order four pairs of shoes | Return a parcel | Contact a school", 3, "detail", "", "Gọi trường ba lê hỏi cần cỡ nào nhất."],
  ]),
  text("p7-295", `
THE COMPANY THAT SAID NO

In the spring of 2022, a large supermarket chain called the Eberle brush factory and asked for 400,000 dishwashing brushes a year. --[1]-- For a company that was making 90,000 brushes at the time, it was the biggest order in its history. The 22 employees were already celebrating. Then Hannelore Eberle, the owner, turned the order down.

"I did the calculation three times," she explains. "We would have needed two new machines and fifteen more people. And 80 percent of our business would have depended on a single customer." --[2]-- The chain had also demanded a price that left her with a profit of two cents per brush.

Her bank thought that she had lost her mind. --[3]-- Her employees were disappointed, and two of them left. "That was a hard summer," she admits.

Instead of growing, the company became more expensive. Ms. Eberle replaced the plastic handles with wood from the region and offered to repair every brush for as long as the customer lived. Today, the factory still makes fewer than 100,000 brushes a year, but its profit has doubled. --[4]--

And the supermarket chain? It bought its brushes from another company, and a year later, it found a cheaper supplier abroad. The other company no longer exists. "I do not feel any joy about that," says Ms. Eberle. "I knew the owner. He had called me for advice, and I told him to say no."`, [
    ["What is the article mainly about?", "A decision to reject a large order | A supermarket that sells brushes | A factory that closed in 2022 | A way to repair old machines", 0, "main_idea", "", "Bà Eberle từ chối đơn 400.000 bàn chải mỗi năm."],
    ["What was one reason for Ms. Eberle's decision?", "Her employees did not want to work more. | She would have depended on one customer. | The bank refused to lend her any money. | The brushes were too difficult to make.", 1, "detail", "", "80% doanh thu sẽ phụ thuộc vào một khách."],
    ["What does Ms. Eberle offer her customers?", "Lower prices | Free delivery | Lifelong repairs | A visit to the factory", 2, "detail", "", "Sửa bàn chải suốt đời cho khách."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"The brushes can now be found in design stores from Oslo to Tokyo.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "Nối với thành công ngày nay của nhà máy.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-296", `
[Text 1: Price list]
SPRING GARDEN FAIR, MARCH 13 TO 15
Prices for exhibitors

Small stand (3 by 2 meters): $450
Medium stand (4 by 3 meters): $800
Large stand (6 by 4 meters): $1,500

Corner stand: an additional $150
Electricity: $60 for all three days
Water: $90 for all three days

Exhibitors who register before December 15 receive a 10 percent discount on the price of the stand (not on extras).
Each exhibitor receives four passes. Additional passes: $12 each

[Text 2: E-mail]
To: info@gardenfair.example
From: Gunnar Elstad, Elstad Ponds and Fountains
Date: December 8
Subject: Registration

Dear Sir or Madam,

We would like to register for the Spring Garden Fair. Last year, we had the smallest stand, and our visitors had to step over the goldfish. This time, we would like to take the medium size, and if possible on a corner, so that people can see our fountain from two sides.

We will of course need electricity and water. Please place us as far away from the stage as possible. The brass band is excellent, but nobody could hear our fountain.

There will be six of us, as we would like to take turns.

Could you also tell me from what time we can set up our stand on March 12? Filling the pond takes about four hours.

Kind regards,
Gunnar Elstad`, [
    ["What is stated about the fair?", "It takes place every month. | It lasts for three days. | It is held in December. | It is open only to gardeners.", 1, "detail", "", "Từ 13 đến 15 tháng 3."],
    ["How much will Mr. Elstad pay for the stand itself, without any extras?", "$405 | $450 | $720 | $800", 2, "cross_reference", "", "Gian cỡ vừa 800, đăng ký trước 15 tháng 12 giảm 10% = 720 đô la.", 3],
    ["What was the problem with Mr. Elstad's stand last year?", "It was too small. | It had no electricity. | It was too expensive. | It was in a corner.", 0, "detail", "", "Khách phải bước qua mấy con cá vàng."],
    ["How much will the additional passes cost?", "$12 | $24 | $48 | $72", 1, "cross_reference", "", "Sáu người, có sẵn bốn thẻ, mua thêm hai thẻ: 24 đô la.", 3],
    ["What does Mr. Elstad ask about?", "The price of a fountain | The name of a band | The number of visitors | The time for setting up", 3, "detail", "", "Ngày 12 tháng 3 được dựng gian từ mấy giờ."],
  ]),
  text("p7-297", `
[Text 1: Magazine article]
THE OFFICE MAGAZINE TEST
This month: Four vacuum cleaners for small offices

Dustex 300: very thorough, but as loud as a truck. Good for empty offices. 8 kilograms. $210
Silento Plus: the quietest in our test. You can talk on the phone while somebody is cleaning next to you. 6 kilograms. $340
Corda Free: works without a cable, but the battery lasts for only 25 minutes. 3 kilograms. $290
Rollo Maxi: cheap and strong. After three weeks, a wheel came off. 9 kilograms. $120

Our recommendation: If you clean after work, buy the Dustex 300. If you clean during the day, the higher price of the Silento Plus is worth it.

[Text 2: E-mail]
To: Esteban Duarte, Office Manager
From: Wilhelmina Frost
Date: November 14
Subject: Vacuum cleaner

Hi Esteban,

You asked for suggestions. I've attached an article that I found in this month's Office Magazine.

As you know, our cleaner now comes at two in the afternoon, when half of us are on the phone with customers. Last week, one of them asked me whether I was calling from an airport. So I think the choice is clear, even if it isn't the cheapest.

There's just one thing to consider. Mrs. Petrides has a bad shoulder, and she has to carry the machine up to the second floor. The lightest one is half as heavy, but our offices take her almost an hour, so it would stop long before she's finished.

If we buy one for each floor, nobody will have to carry anything. I've checked the manufacturer's Web site. There's a discount of 15 percent if you order two.

What do you think?

Wilhelmina`, [
    ["What is stated about the Rollo Maxi?", "It broke during the test. | It is very quiet. | It works without a cable. | It is the most expensive one.", 0, "detail", "", "Sau ba tuần thì rơi một bánh xe."],
    ["Which vacuum cleaner does Ms. Frost suggest?", "Dustex 300 | Silento Plus | Corda Free | Rollo Maxi", 1, "cross_reference", "", "Lau dọn ban ngày khi mọi người gọi điện: cần máy êm nhất.", 2],
    ["Why does Ms. Frost reject the lightest vacuum cleaner?", "It is too loud. | It costs too much. | It has a weak wheel. | It would not run long enough.", 3, "cross_reference", "", "Pin 25 phút mà văn phòng lau mất gần một tiếng.", 3],
    ["What is suggested about the customer whom Ms. Frost mentions?", "The customer works at an airport. | The customer heard a loud noise. | The customer canceled an order. | The customer reads the same magazine.", 1, "inference", "", "Máy hút bụi ồn như ở sân bay.", 2],
    ["How much would two machines of the type that Ms. Frost prefers cost?", "$289 | $340 | $578 | $680", 2, "cross_reference", "", "2 × 340 = 680, giảm 15% còn 578 đô la.", 3],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-298", `
[Text 1: Notice]
HARBOR TOWER: RENOVATION SCHEDULE

All hallways and offices will get new carpets this spring. The work will be done floor by floor:

Floor 2: March 3 to 7
Floor 3: March 10 to 14
Floor 4: March 17 to 21
Floor 5: March 24 to 28

During the week in which the work is done on your floor, you will not be able to use your office. The conference rooms on the ground floor will be available free of charge. Please put all small items in the boxes that we provide. Our movers will take care of the furniture.

Questions: Priyanka Shah, Building Management

[Text 2: E-mail]
To: Priyanka Shah
From: Laurence Whitby, Whitby Auctions
Date: February 12
Subject: New carpets

Dear Ms. Shah,

Thank you for the schedule. New carpets are more than welcome. Ours still has the coffee stain from the day we moved in.

Unfortunately, the date for our floor is a problem. Our spring auction will take place in our rooms on March 19, and we are expecting about 80 guests. The invitations have been sent. Would it be possible to change places with another floor?

We also have a grandfather clock that is worth more than everything else in the office. Nobody should move it except for our own specialist. I hope you understand.

Kind regards,
Laurence Whitby

[Text 3: E-mail]
To: Laurence Whitby
From: Priyanka Shah
Date: February 14
Subject: RE: New carpets

Dear Mr. Whitby,

I have good news. Dr. Osman's dental practice on the fifth floor is happy to trade with you, as he will be on vacation that week anyway. So your offices will be done one week later than planned.

As for the clock, please have your specialist come on the Friday before the work begins.

You mentioned 80 guests. Please remember that our elevators can carry only eight people at a time. For your event, I could ask the guard to open the second staircase. Would that help?

And don't worry about the coffee stain. The new carpet is dark brown.

Best regards,
Priyanka Shah`, [
    ["What are tenants asked to do?", "Pay for the use of a conference room | Choose the color of a carpet | Move their own furniture | Pack small objects in boxes", 3, "detail", "", "\"Please put all small items in the boxes that we provide.\""],
    ["On which floor is Whitby Auctions located?", "Floor 2 | Floor 3 | Floor 4 | Floor 5", 2, "cross_reference", "", "Buổi đấu giá 19 tháng 3 trùng tuần của tầng 4.", 2],
    ["On what date should the specialist come?", "March 14 | March 17 | March 21 | March 28", 2, "cross_reference", "", "Việc dời sang 24 tháng 3, thứ Sáu trước đó là ngày 21.", 3],
    ["What is suggested about Dr. Osman?", "He collects old clocks. | He will be away from March 17 to 21. | He has complained about the noise. | He will attend the auction.", 1, "cross_reference", "", "Ông nghỉ phép đúng tuần đổi cho Whitby Auctions.", 3],
    ["What does Ms. Shah offer to do?", "Have another staircase opened | Repair an elevator | Send out some invitations | Clean an old carpet", 0, "detail", "", "Nhờ bảo vệ mở cầu thang thứ hai cho 80 khách."],
  ]),
  text("p7-299", `
[Text 1: Information sheet]
LINGUA NOVA: INFORMATION FOR FREELANCE TRANSLATORS

What we pay per word
German, French, Spanish, Italian: $0.10
Polish, Dutch, Swedish: $0.12
Japanese, Korean, Arabic: $0.15

Urgent work (less than 24 hours): an additional 50 percent
Checking another translator's text: $0.03 per word

Please send us your invoice by the last day of the month. We pay within 15 days. Always write our project number on the invoice.

[Text 2: Invoice]
INVOICE
Magda Kowalczyk, translator
October 31
To: Lingua Nova

Project 5520: Instruction manual for a coffee machine, Polish to English, 4,000 words: $480
Project 5537: Business letter, Polish to English, 500 words: $60
Project 5541: Checking of a travel brochure, 2,000 words: $60
Total: $600

Thank you for the interesting month. After project 5520, I finally understand my own coffee machine.

[Text 3: E-mail]
To: Magda Kowalczyk
From: Hector Lindsay, Lingua Nova
Date: November 3
Subject: Your invoice for October

Dear Magda,

Thank you for your invoice. It is not often that I have to tell somebody that they have asked for too little.

You translated the business letter for us overnight. We sent it to you at six in the evening, and you returned it at eight the next morning. That was urgent work, so you should have charged us the higher price. Please send me a corrected invoice.

I also have a question. One of our customers, a furniture manufacturer, needs somebody who can interpret at a trade fair in Warsaw from January 14 to 16. The pay is $400 a day, and the customer will cover your travel costs. I thought of you at once, as you told me that you grew up there. Please let me know by Friday if you are interested.

Best wishes,
Hector`, [
    ["What should translators write on their invoices?", "A project number | The number of hours | The name of the customer | The address of their bank", 0, "detail", "", "\"Always write our project number on the invoice.\""],
    ["How much should Ms. Kowalczyk charge for project 5537?", "$30 | $60 | $90 | $120", 2, "cross_reference", "", "Việc gấp cộng thêm 50%: 60 + 30 = 90 đô la.", 3],
    ["What does Mr. Lindsay suggest about Ms. Kowalczyk's mistake?", "It happens almost every month. | It has cost the company money. | It was made by a customer. | It is an unusual one.", 3, "inference", "", "Hiếm khi ông phải nói ai đó tính quá ít tiền.", 2],
    ["What is indicated about Ms. Kowalczyk?", "She owns a furniture company. | She spent her childhood in Warsaw. | She works for a coffee importer. | She has never been to a trade fair.", 1, "detail", "", "\"You told me that you grew up there.\""],
    ["How much would Ms. Kowalczyk earn at the trade fair?", "$400 | $800 | $1,200 | $1,600", 2, "detail", "", "Ba ngày, mỗi ngày 400 đô la.", 2],
  ]),
  text("p7-300", `
[Text 1: Catalog page]
BRIGHTSIDE PROMOTIONAL GIFTS

All prices include your logo in one color. Second color: an additional $0.40 per item

Ballpoint pens: $0.90 each, minimum order 500. Delivery in 1 week
Coffee mugs: $4.50 each, minimum order 100. Delivery in 2 weeks
Umbrellas: $9.80 each, minimum order 50. Delivery in 4 weeks
Notebooks: $3.20 each, minimum order 200. Delivery in 3 weeks

Before we start, you will receive a picture of the finished product by e-mail. Production begins as soon as you have approved it.

[Text 2: E-mail]
To: orders@brightside.example
From: Astrid Blom, Fjord Energy
Date: August 25
Subject: Gifts for our customers

Hello,

Our company will be 25 years old this fall, and we would like to give our customers something that they will actually use. We are celebrating on October 3, and everything should be here by September 26 at the latest.

My first choice would be umbrellas, because it rains here 200 days a year. We would need 150 of them. Our logo has two colors, blue and white.

If there is not enough time for that, please let me know what you would recommend instead. No pens, please. Every office in this town is full of them.

Best regards,
Astrid Blom

[Text 3: E-mail]
To: Astrid Blom
From: Dominic Ferrer, Brightside
Date: August 26
Subject: RE: Gifts for our customers

Dear Ms. Blom,

Congratulations on your anniversary!

We can just make it. If you approve the attached picture by tomorrow, your order will arrive four weeks later, two days before your deadline.

I have one suggestion. Blue and white will look best on a dark gray umbrella, not on a black one. The price is the same. You will find both versions in the attachment. My colleagues and I prefer the gray one, but the decision is yours.

To help you celebrate, we would like to add something at no cost: 25 coffee mugs with the number 25 on them.

Kind regards,
Dominic Ferrer`, [
    ["What does Brightside send before it begins production?", "A picture | A sample umbrella | An invoice | A new catalog", 0, "detail", "", "Ảnh sản phẩm hoàn chỉnh để khách duyệt."],
    ["Why is Ms. Blom ordering the gifts?", "Some employees are retiring. | Her company is celebrating an anniversary. | The weather in her town has been bad all year. | Her office has run out of pens.", 1, "main_idea", "", "Công ty tròn 25 tuổi vào mùa thu này."],
    ["How much will Fjord Energy pay for each umbrella?", "$9.40 | $9.80 | $10.20 | $10.60", 2, "cross_reference", "", "9,80 cộng 0,40 cho màu thứ hai = 10,20 đô la.", 3],
    ["On what date will the umbrellas most likely arrive?", "September 22 | September 24 | September 26 | October 3", 1, "cross_reference", "", "Hai ngày trước hạn chót 26 tháng 9.", 2],
    ["What is suggested about the coffee mugs?", "They will be delivered before the umbrellas are. | They will have two colors. | They will cost $4.50 each. | They will be fewer than the usual minimum.", 3, "cross_reference", "", "Tặng 25 chiếc, trong khi đơn tối thiểu là 100.", 3],
  ]),
];
