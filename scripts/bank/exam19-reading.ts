import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười chín: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam19Part5 = [
  p5(541, "The restaurant is known for its ------- service and low prices.", "friend|friendly|friendship|friendliness", 1, "word_form", 1, "Đứng trước danh từ \"service\" nên cần tính từ; \"friendly\" là tính từ dù có đuôi -ly."),
  p5(542, "The two proposals are ------- similar, but the second one is cheaper.", "remark|remarkable|remarkably|remarked", 2, "word_form", 2, "Bổ nghĩa cho tính từ \"similar\" nên cần trạng từ."),
  p5(543, "The ------- of the new warehouse took longer than expected.", "complete|completely|completion|completed", 2, "word_form", 1, "Sau \"The\" và trước \"of\" cần danh từ: việc hoàn thành."),
  p5(544, "Our new heating system is more ------- friendly than the old one.", "environment|environmental|environments|environmentally", 3, "word_form", 2, "Bổ nghĩa cho tính từ \"friendly\" nên cần trạng từ."),
  p5(545, "Ms. Nagy is an expert in ------- design.", "industry|industrial|industrially|industrialize", 1, "word_form", 1, "Đứng trước danh từ \"design\" nên cần tính từ."),
  p5(546, "The technicians ------- the new server next Monday.", "had installed|installed|have installed|will install", 3, "tense", 1, "\"Next Monday\" là tương lai."),
  p5(547, "Ms. Ito ------- three reports so far this week.", "writes|has written|wrote|is writing", 1, "tense", 2, "\"So far this week\": hiện tại hoàn thành."),
  p5(548, "The lawyer is still ------- the documents that you sent yesterday.", "review|reviewed|reviewing|reviews", 2, "tense", 1, "\"Is still\" + -ing: việc đang làm dở."),
  p5(549, "The goods must be ------- in a cool, dry place.", "storing|store|stores|stored", 3, "voice", 1, "Hàng được cất giữ: \"must be\" + quá khứ phân từ."),
  p5(550, "The opening speech will be ------- by the company's founder.", "given|giving|gave|give", 0, "voice", 1, "Bài phát biểu do người sáng lập đọc: bị động."),
  p5(551, "Every one of the applicants ------- interviewed by two managers.", "were|are|have been|was", 3, "agreement", 2, "\"Every one of\" đi với động từ số ít."),
  p5(552, "A list of local hotels ------- attached to this e-mail.", "are|is|have been|were", 1, "agreement", 2, "Chủ ngữ là \"a list\", không phải \"hotels\"."),
  p5(553, "------- a second language can improve your chances of promotion.", "Speak|Spoke|Spoken|Speaking", 3, "gerund_infinitive", 2, "Làm chủ ngữ của câu nên dùng danh động từ."),
  p5(554, "Mr. Ramsey stopped at the bakery ------- some rolls for the meeting.", "bought|to buy|buys|buy", 1, "gerund_infinitive", 1, "Chỉ mục đích: \"to\" + động từ."),
  p5(555, "The machines ------- in this factory are exported to forty countries.", "make|making|made|makes", 2, "participle", 2, "Máy được làm ra: rút gọn của \"which are made\"."),
  p5(556, "It was a very ------- day, so everybody went home early.", "tired|tiring|tire|tiredness", 1, "participle", 1, "Ngày làm việc gây mệt nên dùng đuôi -ing."),
  p5(557, "The missing keys were found ------- the sofa.", "under|during|into|toward", 0, "preposition", 1, "Chỉ vị trí: dưới ghế sofa."),
  p5(558, "The workshop will be held in Room 5 ------- Room 3.", "instead of|because of|according to|as well", 0, "preposition", 2, "Phòng 5 thay cho phòng 3: \"instead of\"."),
  p5(559, "------- to the weather report, it will snow tonight.", "According|Due|Thanks|Close", 0, "preposition", 1, "\"According to\": theo bản tin thời tiết."),
  p5(560, "We decided to repair the old printer ------- buy a new one.", "rather than|in order to|as soon as|even if", 0, "conjunction", 2, "\"Rather than\": thay vì mua máy mới."),
  p5(561, "------- you go in this city, you will find a good café.", "Whatever|Whoever|Wherever|However", 2, "conjunction", 2, "\"Wherever you go\": dù đi đến đâu."),
  p5(562, "The suitcase was ------- heavy that I could not lift it.", "such|very|too|so", 3, "conjunction", 2, "\"So\" + tính từ + \"that\": nặng đến mức."),
  p5(563, "Ms. Kimura, ------- runs the Tokyo office, will visit us in May.", "whose|who|which|whom", 1, "relative_clause", 1, "Thay cho người, làm chủ ngữ của \"runs\"."),
  p5(564, "The manager asked ------- to finish the report by Friday.", "we|our|us|ours", 2, "pronoun", 1, "Làm tân ngữ của \"asked\": \"us\"."),
  p5(565, "The Grand Plaza is one of the ------- buildings in the city.", "tall|taller|tallest|most tall", 2, "comparison", 1, "\"One of the\" + so sánh nhất; tính từ ngắn thêm -est."),
  p5(566, "------- I in your position, I would accept the offer.", "Were|Am|If|Had", 0, "conditional", 3, "Đảo ngữ của \"If I were in your position\"."),
  p5(567, "------- of the information in the report is out of date.", "Some|Many|Few|Every", 0, "determiner", 2, "\"Information\" không đếm được nên không dùng \"many\" hay \"few\"."),
  p5(568, "The museum offers a ------- of ten percent to students.", "account|discount|count|amount", 1, "vocabulary", 1, "\"A discount of ten percent\": giảm mười phần trăm."),
  p5(569, "Ms. Bauer will ------- the meeting, as the director is ill.", "chair|seat|table|desk", 0, "vocabulary", 3, "\"Chair a meeting\": chủ trì cuộc họp."),
  p5(570, "The factory has increased its ------- to 500 bicycles a day.", "outlook|outlet|outfit|output", 3, "vocabulary", 2, "\"Output\": sản lượng."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam19Reading = [
  // ---------- Part 6 ----------
  text("p6-73", `
To: All employees
From: Dennis Okoro, Facilities
Date: September 8
Subject: Sharing the ride

Our parking lot has 180 spaces, but more than 250 of us come to work by car. To improve the situation, we are starting a program for employees who are ---(1)--- to share a car with their colleagues.

Here is how it works. You enter your address and your working hours on our internal Web site. The program then ---(2)--- you a list of people who live nearby. ---(3)---

Cars with three or more people may use the covered spaces next to the main entrance. ---(4)---, the company will pay for a taxi if your driver has to leave early because of an emergency.`, [
    ["Chỗ trống (1)", "willing | willingly | willingness | will", 0, "word_form", "", "Sau \"who are\" cần tính từ: sẵn lòng."],
    ["Chỗ trống (2)", "showing | shows | to show | shown", 1, "word_form", "", "Chủ ngữ \"The program\" cần động từ chia ở ngôi thứ ba số ít."],
    ["Chỗ trống (3)", "The parking lot was built in 1998. | Taxis are more expensive at night. | You decide for yourself whom you would like to contact. | Our colleagues come from many countries.", 2, "sentence_choice", "", "Nối với danh sách những người ở gần nhà."],
    ["Chỗ trống (4)", "In addition | However | Otherwise | For this reason", 0, "linking", "", "Thêm một quyền lợi nữa: \"in addition\"."],
  ]),
  text("p6-74", `
Dear Ms. Falkenberg,

Thank you for taking the time to write to us about your stay at the Linden Court. I was very sorry to learn that you ---(1)--- by construction noise at seven in the morning.

The work on the neighboring building had been announced for June, but it began two weeks ---(2)--- than planned. We should have told you about it when you arrived. ---(3)---

We have therefore transferred the price of one night back to your credit card. We would also like to invite you to spend a weekend with us this fall at ---(4)--- the usual price.

Yours sincerely,
Clement Baptista
Hotel Manager`, [
    ["Chỗ trống (1)", "woke | were woken | have woken | are waking", 1, "voice", "", "Khách bị tiếng ồn đánh thức: bị động."],
    ["Chỗ trống (2)", "early | earliest | earlier | as early", 2, "word_form", "", "Có \"than planned\" nên dùng so sánh hơn."],
    ["Chỗ trống (3)", "The hotel has more than sixty rooms. | June is usually a quiet month. | The building will have nine floors. | I would like to apologize for this.", 3, "sentence_choice", "", "Khách sạn thừa nhận thiếu sót nên xin lỗi."],
    ["Chỗ trống (4)", "half | middle | part | double", 0, "vocabulary", "", "\"Half the usual price\": nửa giá."],
  ]),
  text("p6-75", `
KINGSFORD (August 21) — From September 1, people who travel at night will no longer have to wait at a bus stop. The transport company Metroline is replacing five of its night lines ---(1)--- minibuses that can be ordered by phone.

"On some nights, our big buses were driving around with two people in them," said Metroline spokesperson Ada Kovac. The new buses have eight seats and ---(2)--- passengers up at the corner nearest to their home.

---(3)--- A trip costs $2.50, the same as a ticket for a regular bus.

After six months, Metroline will ---(4)--- whether the service should be offered in other parts of the city.`, [
    ["Chỗ trống (1)", "with | for | of | at", 0, "vocabulary", "", "\"Replace A with B\": thay A bằng B."],
    ["Chỗ trống (2)", "picks | picking | picked | pick", 3, "tense", "", "Song song với \"have\", chủ ngữ số nhiều: hiện tại đơn."],
    ["Chỗ trống (3)", "Phones may be used on the bus. | The new service will not cost more. | Ms. Kovac has worked there for years. | Kingsford has two train stations.", 1, "sentence_choice", "", "Câu sau nói giá bằng vé xe buýt thường."],
    ["Chỗ trống (4)", "decision | decisive | decide | decided", 2, "word_form", "", "Sau \"will\" dùng động từ nguyên mẫu."],
  ]),
  text("p6-76", `
NEW DOOR LOCKS: INFORMATION FOR ALL TENANTS

On October 14, the locks at both entrances to the building will be replaced. ---(1)--- that day on, you will need an electronic key to open the doors.

You can pick up your keys at the property manager's office from October 7 to 13. Each apartment ---(2)--- three keys free of charge. Additional keys cost $15 each.

---(3)--- It takes only a minute to block it, so that nobody else can use it.

Your old keys will no longer be needed. Please ---(4)--- them to the office by the end of the month.`, [
    ["Chỗ trống (1)", "On | From | Until | At", 1, "vocabulary", "", "\"From that day on\": kể từ ngày đó."],
    ["Chỗ trống (2)", "received | has received | will receive | receiving", 2, "tense", "", "Việc nhận chìa khóa diễn ra trong tương lai."],
    ["Chỗ trống (3)", "The office is closed on weekends. | The building has two entrances. | Some tenants have lived here for years. | If you lose a key, please let us know immediately.", 3, "sentence_choice", "", "\"Block it\" là khóa chiếc chìa bị mất."],
    ["Chỗ trống (4)", "repeat | remain | remind | return", 3, "vocabulary", "", "Trả lại chìa khóa cũ: \"return\"."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-271", `
BUSINESS SCHOOL OF ELMHURST

POSTPONED: "Your First Company"

Due to illness, Olivia Grant's lecture on starting a business will not take place on Thursday, February 6. The new date is Thursday, February 20, at 7 P.M. in the same hall.

Tickets that have already been bought remain valid. If you are unable to come on the new date, you can return your ticket to the front desk until February 14 and get your money back.`, [
    ["Why has the lecture been postponed?", "The hall is being repaired. | The speaker is ill. | Too few tickets were sold. | The hall is needed for another event.", 1, "detail", "", "\"Due to illness.\""],
    ["What can people do if they cannot attend on February 20?", "Watch a recording of the lecture | Give the ticket to a student | Exchange the ticket for a book | Ask for their money back", 3, "detail", "", "Trả vé ở quầy trước ngày 14 tháng 2."],
  ]),
  text("p7-272", `
Freya Lindholm, 4:20 P.M.
Hi, Marcus. I'm still looking for somebody to help at our stand on Sunday morning. Can I interest you?

Marcus Bell, 4:22 P.M.
On a Sunday? What would I have to do?

Freya Lindholm, 4:23 P.M.
Hand out samples from nine to noon. You'd get Monday off in return.

Marcus Bell, 4:24 P.M.
A whole day for three hours? Count me in.

Freya Lindholm, 4:25 P.M.
Wonderful. The fair opens at nine, so please be there half an hour before. I'll leave your pass at the main entrance.

Marcus Bell, 4:26 P.M.
Will there be coffee?

Freya Lindholm, 4:27 P.M.
Plenty.`, [
    ["At 4:24 P.M., what does Mr. Bell mean when he writes, \"Count me in\"?", "He wants to count the samples. | He is willing to help. | He is already at the fair. | He needs more time to decide.", 1, "speaker_intent", "", "Làm ba tiếng mà được nghỉ cả ngày thứ Hai nên anh nhận lời."],
    ["When should Mr. Bell arrive at the fair?", "At 8:30 A.M. | At 9:00 A.M. | At 9:30 A.M. | At noon", 0, "detail", "", "Hội chợ mở lúc chín giờ, đến trước nửa tiếng."],
  ]),
  text("p7-273", `
MAINTENANCE REQUEST 2291

Requested by: Ingrid Mercer, Accounting
Location: Building B, Room 310
Date: March 4

Problem: The blinds on the left window will not go down. In the afternoon, the sun shines directly on my screen, and I cannot read anything.

To be completed: within one week

For the maintenance department
Received: March 5
Completed: March 10, by T. Okafor
Comment: Cord replaced. The blinds on the right window are also old and should be replaced this year. Please do not pull the cord to the side.`, [
    ["What problem does Ms. Mercer describe?", "A broken screen | A window that will not close | Too much sunlight | A room that is too cold", 2, "main_idea", "", "Rèm không hạ xuống được nên nắng chiếu vào màn hình."],
    ["What does T. Okafor recommend?", "Buying new blinds for another window | Moving the desk to a different place | Cleaning the windows more often | Working in a different room in the afternoon", 0, "detail", "", "Rèm cửa sổ bên phải cũng cũ, nên thay trong năm nay."],
  ]),
  text("p7-274", `
To: Harriet Boyle
From: Min-jun Park
Date: April 3
Subject: Your trip to Seoul

Hi Harriet,

I hear that you are flying to Seoul next week to meet our partners at Hanil Electronics. I worked there for six years, so let me give you a few tips.

Bring plenty of business cards. You will exchange them at the beginning of the meeting, and you should use both hands when you give or receive one. Take a moment to read the card before you put it away.

Do not expect a decision on the first day. Mr. Choi will be friendly, and he will ask many questions, but he always discusses everything with his team first. If you push him, he will only become more careful. The real conversation will take place over dinner. Go, even if you are tired from the flight.

By the way, he loves hiking. If you have a photograph of the mountains near your home, show it to him.

The express train from the airport is faster than a taxi, at least before 8 P.M. After that, it hardly makes a difference.

Have a great trip, and call me if you need anything.

Min-jun`, [
    ["What is the purpose of the e-mail?", "To arrange a meeting | To give some advice | To introduce a new partner | To recommend a hotel", 1, "main_idea", "", "\"Let me give you a few tips.\""],
    ["What does Mr. Park say about Mr. Choi?", "He makes decisions very quickly. | He dislikes long dinners. | He talks to his team before he decides. | He grew up in a village near the mountains.", 2, "detail", "", "\"He always discusses everything with his team first.\""],
    ["What does Mr. Park suggest that Ms. Boyle should do?", "Rent a car at the airport | Leave Seoul a day later | Send her business cards in advance | Take part in a dinner", 3, "detail", "", "Cuộc trò chuyện thật sự diễn ra trong bữa tối."],
  ]),
  text("p7-275", `
HOW TO WRITE A GOOD PRODUCT DESCRIPTION
Guidelines for our online team

Customers cannot touch our products, so your words have to do it for them. Please keep the following points in mind.

• Start with what the product does for the customer, not with its technical details. "Keeps your tea hot until lunchtime" is better than "double steel wall."
• Give exact sizes, and compare them with something that everybody knows: "Fits into a coat pocket."
• Avoid words such as "perfect" or "unique." Everybody uses them, so they no longer mean anything.
• Be honest. If a color looks different in daylight, say so. One in three returned items comes back because it did not look as expected, and each return costs us about $7.
• Write no more than 80 words. Most customers read our pages on their phones.

When you have finished, read the text aloud to a colleague who does not know the product. If he or she can tell you what it is for, the text is ready.`, [
    ["Who are the guidelines for?", "Customers of an online store | Employees who write texts | Designers of new products | People who repair telephones", 1, "main_idea", "", "\"Guidelines for our online team.\""],
    ["What are the readers told to avoid?", "Exact sizes | Comparisons with other objects | Words that are used too often | Information about colors", 2, "detail", "", "Ai cũng dùng \"perfect\", \"unique\" nên chúng hết ý nghĩa."],
    ["What is stated about returned items?", "They are sold again at a lower price. | They must be sent back within a week. | They are usually damaged on the way to us. | Many of them did not look as expected.", 3, "detail", "", "Cứ ba món trả lại thì một món vì trông không như mong đợi."],
  ]),
  text("p7-276", `
PAID TO DO NOTHING

Most companies are happy when their employees work more than they have to. Bramwell Software in Leeds is not. Every year, each of its 64 employees receives an extra £800, on one condition: for two weeks, they must not do any work at all. Anybody who answers even a single e-mail during this time has to give the money back.

The idea came from the founder, Ritu Bramwell. A few years ago, she discovered that her best programmer had not taken a real vacation for three years. Shortly afterward, he resigned because he was exhausted. "It took us eleven months to replace him," she says. "That was a lot more expensive than £800."

In the beginning, the rule caused problems. Some projects came to a stop, because only one person knew the password or the telephone number of a customer. Today, every task is known to at least two people. "That is perhaps the greatest advantage," says Ms. Bramwell. "We no longer depend on anybody, not even on me."

Last summer, she had to pay back the £800 herself. She had sent a colleague a birthday greeting.`, [
    ["What do employees have to do in order to keep the extra money?", "Stay with the company for three years | Avoid all work for two weeks | Find a replacement for a colleague | Work more than they have to", 1, "main_idea", "", "Trong hai tuần không được làm gì, kể cả trả lời một email."],
    ["Why did Ms. Bramwell introduce the rule?", "She had lost an important employee. | She wanted to save money on salaries. | Her customers had complained. | Her employees had asked for it.", 0, "detail", "", "Lập trình viên giỏi nhất nghỉ việc vì kiệt sức."],
    ["What does Ms. Bramwell see as the main advantage of the rule?", "Projects are finished sooner than before. | More people apply for jobs at the company. | Employees send fewer e-mails to customers. | Knowledge is shared by several people.", 3, "detail", "", "Mỗi việc nay có ít nhất hai người biết."],
  ]),
  text("p7-277", `
To: All staff
From: Florian Maurer, Travel Office
Date: June 2
Subject: Our apartment in Brussels

As many of you travel to Brussels several times a month, the company has rented an apartment near the Central Station. --[1]-- It has two bedrooms, a kitchen and a small balcony, and it costs us less than eleven hotel nights a month.

From June 15, please use the apartment for all business trips to Brussels. You can reserve a room in our travel calendar. --[2]-- If both of them are taken, you may book a hotel as before.

The key is in a small box next to the front door. You will receive the code by text message on the morning of your trip. --[3]--

A cleaner comes every Tuesday and Friday. Please wash your own dishes, and take your food with you when you leave. --[4]-- In April, we tested the apartment with a few colleagues, and somebody forgot a fish in the refrigerator.

On weekends, you may also use the apartment for private trips. The price is $40 a night.`, [
    ["Why has the company rented an apartment?", "Hotels in Brussels are often full. | It is opening an office in Brussels. | An employee is moving to Brussels. | Its staff often travels to Brussels.", 3, "main_idea", "", "\"Many of you travel to Brussels several times a month.\""],
    ["What is stated about private use of the apartment?", "It is possible for a fee. | It is not allowed at all. | It must be approved by a manager. | It is free of charge on weekends.", 0, "detail", "", "Cuối tuần, 40 đô la một đêm."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"It is changed every day, so an old one will not work.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"It\" là mã mở hộp chìa khóa gửi qua tin nhắn.", 2],
  ]),
  text("p7-278", `
FIVE QUESTIONS FOR LEONIE ASHWORTH
She has been decorating the windows of Hanley's department store for nineteen years.

How long do people look at a store window?
Four seconds, on average. So I have one idea per window, never two. If you need ten seconds to understand it, it does not work.

What was your greatest success?
A single red umbrella in an empty window. It was raining that week. We sold every umbrella in the store and had to order more from Italy.

And your greatest failure?
I once hung two hundred paper birds in the window. Everybody stopped, everybody took a photograph, and nobody came in. People could not see what we were selling.

Do you work at night?
Yes, mostly from Sunday evening until Monday morning. The store is closed, and I can try things out without an audience. My cat is the only one who complains.

What advice would you give to the owner of a small shop?
Go outside! Stand across the street, and look at your own window as a stranger would. Most owners have not done that for years. And clean the glass first.`, [
    ["What does Ms. Ashworth say about a good store window?", "It shows as many products as possible. | It can be understood very quickly. | It is changed every evening. | It makes people take photographs.", 1, "detail", "", "Người ta chỉ nhìn bốn giây nên mỗi ô kính một ý tưởng."],
    ["Why were the paper birds not successful?", "They fell down during the night. | They were too expensive to make. | They did not show what was for sale. | They were noticed by very few people.", 2, "detail", "", "\"People could not see what we were selling.\""],
    ["What does Ms. Ashworth recommend to shop owners?", "Working on Sunday evenings | Selling more umbrellas | Hiring a professional designer | Looking at their shop from outside", 3, "detail", "", "Đứng bên kia đường nhìn ô kính như người lạ."],
  ]),
  text("p7-279", `
Valentina Ricci (4:40 P.M.) Bad timing, everybody. Mr. Sorensen from Nordic Rail has just called. He's in town, and he'd like to see our plant tomorrow morning.

Dov Abrams (4:41 P.M.) Tomorrow? It's a public holiday. The machines will be off.

Valentina Ricci (4:43 P.M.) I told him that. But he's flying home at three, and he's about to decide who gets the order for 4,000 seats.

Dov Abrams (4:44 P.M.) Then we'd better find a way. I could show him around, but somebody has to run the sewing line. An empty factory won't impress anybody.

Carmen Yildiz (4:46 P.M.) Leave that to me. Three people from my team live around the corner. I'm sure that two of them will come if we pay them double.

Valentina Ricci (4:47 P.M.) We will. What about lunch? The canteen's closed.

Dov Abrams (4:49 P.M.) There's the fish restaurant at the harbor. It's open on holidays, and it's on the way to the airport.

Valentina Ricci (4:50 P.M.) Perfect. I'll reserve a table for noon. Let's meet at the gate at half past eight.`, [
    ["What is the problem?", "A machine has broken down. | A customer has canceled a very large order. | A visit will take place on a holiday. | A flight has been delayed.", 2, "main_idea", "", "Khách muốn xem nhà máy đúng ngày nghỉ lễ."],
    ["What is suggested about Mr. Sorensen?", "He may place a large order. | He works for an airline. | He has visited the plant before. | He lives near the harbor.", 0, "inference", "", "Ông sắp quyết định ai được đơn 4.000 ghế.", 2],
    ["At 4:46 P.M., what does Ms. Yildiz most likely mean when she writes, \"Leave that to me\"?", "She will show the visitor around. | She will take the visitor to the airport. | She will pay for the visitor's lunch. | She will find some workers.", 3, "speaker_intent", "", "Tìm người chạy dây chuyền may trong ngày lễ."],
    ["What will Ms. Ricci do next?", "Call her team | Make a reservation | Go to the plant | Change somebody's flight", 1, "detail", "", "\"I'll reserve a table for noon.\""],
  ]),
  text("p7-280", `
THE CANDLE MAKER'S BRIGHT IDEA

When the electric light came to the town of Skive in 1911, everybody expected Thorsen Candles to close. --[1]-- More than a century later, the company is still there, and it has never sold as many candles as last year.

"People no longer need candles in order to see," says Astrid Thorsen, who runs the company in the fifth generation. "They buy them because of the way they feel." Her great-grandfather was the first to understand this. In 1912, he stopped making the simple white candles that had been the company's main product. --[2]-- Instead, he offered red ones for Christmas and small ones for birthday cakes.

The most recent crisis came in 2019, when cheap candles from abroad flooded the market. Ms. Thorsen decided not to compete on price. --[3]-- She invited customers to her factory and watched them choose. Almost everybody picked up a candle, smelled it, and put it back if it smelled of perfume. The company now makes its candles without any perfume at all, from the wax of local bees. They cost twice as much as before.

They also burn for twice as long. A restaurant chain with 140 locations was convinced by this argument and now buys a third of everything that is produced in Skive. --[4]--

And what does Ms. Thorsen do when the power goes out? She laughs. "I look for my flashlight. I can never find a match."`, [
    ["What is the article mainly about?", "How a power failure affected a town | How a company adapted to change | How candles are made by hand | How a restaurant chain was founded", 1, "main_idea", "", "Hãng nến vượt qua đèn điện rồi hàng rẻ nước ngoài."],
    ["What did Ms. Thorsen's great-grandfather do in 1912?", "He bought a restaurant. | He moved the company to Skive. | He gave up the company's main product. | He started to sell electric lights.", 2, "detail", "", "Thôi làm nến trắng đơn giản."],
    ["What did Ms. Thorsen learn from watching her customers?", "They did not like artificial smells. | They always chose the cheapest product. | They preferred red candles to white ones. | They wanted to know how long a candle burns.", 0, "inference", "", "Ngửi thấy mùi nước hoa là họ đặt lại.", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Its guests had often complained that the old candles went out before dessert.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "\"Its guests\" là khách của chuỗi nhà hàng.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-281", `
[Text 1: Web page]
NORTHERN RAIL: PASSES FOR BUSINESS TRAVELERS

Flex 10: ten trips between any two stations, valid for six months. $450
Commuter: unlimited trips between two stations of your choice. $280 a month
Network: unlimited trips on all of our lines. $390 a month
Company Card: 20 percent discount on all single tickets for up to five employees. $600 a year

All passes are sent to your phone and can be used immediately. The Commuter and Network passes can be canceled at the end of any month. Unused trips on a Flex 10 pass cannot be refunded.

First-class travel: an additional $9 per trip with any pass

[Text 2: E-mail]
To: Nigel Thornbury, Finance
From: Samira Qadir, Sales
Date: January 22
Subject: Train tickets

Hi Nigel,

You asked us to look at our travel costs. I have gone through the tickets of my team for last year, and I think that we can save money.

Ulrich goes from Leeds to York every working day, and he has been buying single tickets. A monthly pass for this one route would pay for itself within two weeks.

I am in a different city almost every day, so I would need the pass that covers everything.

Beatrice only travels to the trade fairs, which means about eight trips between March and July. The pass with ten trips would be the right one for her, even if she does not use all of them.

None of us needs to travel first class, although the coffee is said to be better.

If you agree, I will order the three passes today, so that they are ready on February 1.

Best,
Samira`, [
    ["What is stated about all of the passes?", "They can be used on a phone. | They can be canceled every month. | They include first-class travel. | They are valid for six months.", 0, "detail", "", "\"All passes are sent to your phone.\""],
    ["Which pass does Ms. Qadir recommend for Ulrich?", "Flex 10 | Commuter | Network | Company Card", 1, "cross_reference", "", "Ngày nào cũng đi Leeds đến York: một tuyến cố định.", 2],
    ["How much will Ms. Qadir's own pass cost?", "$450 | $280 a month | $390 a month | $600 a year", 2, "cross_reference", "", "Đi khắp nơi nên cần vé Network, 390 đô la một tháng.", 2],
    ["What will most likely happen if Beatrice makes only eight trips?", "She will have to pay $9 more per trip. | The pass will be valid for another year. | A colleague will receive a discount. | The company will not get any money back.", 3, "cross_reference", "", "Chuyến không dùng của Flex 10 không được hoàn tiền.", 3],
    ["What does Ms. Qadir want to do next?", "Meet Mr. Thornbury for coffee | Travel to York with Ulrich | Compare last year's tickets | Buy some passes", 3, "detail", "", "\"I will order the three passes today.\""],
  ]),
  text("p7-282", `
[Text 1: Customer review]
LUMO P3 PORTABLE PROJECTOR
Three stars out of five
By Terrence Oduya, March 16

I give about four presentations a week, most of them in offices that I have never seen before, so I need a projector that fits into my bag. The Lumo P3 weighs only 900 grams, and the picture is sharp, even on a yellow wall. It is ready within ten seconds, which has saved me more than once.

So why only three stars? First, the battery. The advertisement promises four hours. Mine lasted for two hours and ten minutes when it was new, and now it is less than two. Second, the fan is so loud that people in the front row look at me with pity. And third, the remote control is so small that I have already lost it. A new one costs $35!

For $420, I had expected more.

[Text 2: Reply]
REPLY FROM LUMO
March 18

Dear Mr. Oduya,

Thank you for your detailed review. We are glad that you like the picture.

The battery should last much longer. The four hours in our advertisement refer to the energy-saving mode, but even at full brightness, you should get at least three. It seems that yours has a fault. Please write to service@lumo.example, and we will send you a new one at no cost.

Many customers have told us about the fan. Since February, we have been offering a new version of the software that makes it run more slowly. You can download it from our Web site in a few minutes.

As for the remote control, did you know that you can use your phone instead? The app is free. And because you made us laugh, we will put a new remote control in the package with your battery.

Kind regards,
Paulina Hart
Lumo Customer Service`, [
    ["What does Mr. Oduya like about the projector?", "It is easy to carry. | It is very quiet. | It costs less than other models. | It can be used outdoors.", 0, "detail", "", "Nặng có 900 gam và bỏ vừa túi."],
    ["What is suggested about Mr. Oduya's work?", "He sells electronic devices. | He works mostly at home. | He writes for a magazine. | He visits many different offices.", 3, "inference", "", "Bốn buổi thuyết trình mỗi tuần ở những văn phòng chưa từng đến.", 2],
    ["According to the reply, how long should the battery last at full brightness?", "Less than two hours | Two hours and ten minutes | At least three hours | More than four hours", 2, "detail", "", "\"Even at full brightness, you should get at least three.\""],
    ["How can Mr. Oduya solve the problem in the front row?", "By using the energy-saving mode | By installing new software | By moving the projector to the back | By sending the projector to Lumo", 1, "cross_reference", "", "Hàng đầu khó chịu vì tiếng quạt; phần mềm mới làm quạt chạy chậm hơn.", 3],
    ["How much will Mr. Oduya have to pay for a new remote control?", "Nothing | $9 | $35 | $420", 0, "cross_reference", "", "Bình thường 35 đô la nhưng Lumo tặng kèm cùng pin mới.", 2],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-283", `
[Text 1: Information sheet]
HORIZON BUSINESS TRAVEL INSURANCE
What we pay per person and trip

Lost or stolen baggage: up to $2,000 (laptops and telephones: up to $900 per device)
Medical treatment abroad: full cost
Canceled trip because of illness: up to $3,000
Delay of more than four hours: up to $60 for meals, and one hotel night of up to $150 if you have to stay overnight

Claims must reach us within 30 days of the end of the trip. Please attach all receipts. For stolen items, we also need a copy of the police report.

[Text 2: Claim form]
CLAIM FORM

Name: Wendell Pike
Employer: Castor Engineering
Trip: Lisbon, May 11 to 14
Date of claim: May 20

What happened?
On the evening of May 12, my bag was stolen in a restaurant near the harbor. It contained my laptop ($1,300), a pair of headphones ($120) and my reading glasses ($180). I reported the theft to the police the same night.

On May 14, my flight home was canceled because of fog. I was able to fly only on the following morning, and I paid $135 for a hotel near the airport and $42 for dinner.

Attached: police report, five receipts

[Text 3: Letter]
June 3

Dear Mr. Pike,

Thank you for sending us a complete claim. That does not happen as often as you might think.

We will pay for the contents of your bag. Please note, however, that there is a limit for laptops, so we cannot pay the full price of yours. The headphones and the glasses are covered completely.

We will also pay for your hotel room and your dinner.

You mentioned on the telephone that your employer had lent you the laptop. If this is correct, please send us the company's bank details, so that we can transfer that part of the money directly to Castor Engineering.

We hope that your next trip will be less exciting.

Sincerely,
Dolores Finch
Horizon Insurance`, [
    ["What is stated about claims?", "They can be made by telephone. | They have to be made within a certain time. | They must be signed by the traveler's employer. | They are paid out within a week.", 1, "detail", "", "Trong vòng 30 ngày sau khi chuyến đi kết thúc."],
    ["Why did Mr. Pike stay in Lisbon for another night?", "The weather was bad. | His bag had been stolen. | He had to talk to the police. | He had lost his ticket.", 0, "detail", "", "Chuyến bay bị hủy vì sương mù."],
    ["How much will Horizon Insurance pay for the contents of the bag?", "$900 | $1,200 | $1,600 | $2,000", 1, "cross_reference", "", "Máy tính tối đa 900 + 120 + 180 = 1.200 đô la.", 3],
    ["What does Ms. Finch suggest about the claims that she receives?", "They usually arrive too late. | They are often much too long. | They are often incomplete. | They are sent to the wrong address.", 2, "inference", "", "\"That does not happen as often as you might think.\"", 2],
    ["What should Mr. Pike send to Horizon Insurance?", "A copy of the police report | The receipt for his dinner | A photograph of his laptop | Information about an account", 3, "detail", "", "Thông tin tài khoản ngân hàng của công ty anh."],
  ]),
  text("p7-284", `
[Text 1: Announcement]
THE BRIDGEPORT SMALL BUSINESS AWARD

Every year, the Bridgeport Chamber of Commerce honors a local company with fewer than 50 employees. This year, we are looking for a company that has done something special for the young people of our city.

The winner will receive $5,000 and a free stand at the Harbor Festival in June. The readers of the Bridgeport Courier decide: you can vote at courier.example from April 1 to April 20. Each reader has one vote.

The award ceremony will be held on May 9 at the City Theater.

[Text 2: Newspaper article]
FOUR COMPANIES, ONE PRIZE

These four companies have been nominated for this year's Small Business Award:

Rinaldi Bicycles (6 employees) teaches teenagers to repair bicycles on Saturday mornings. More than 200 repaired bicycles have been given to families with little money.

Pine Street Bakery (14 employees) gives free breakfast to 90 schoolchildren every day.

Harlan Electrical (38 employees) has trained 25 young people who had left school without a diploma. All of them have a job today.

Studio Nine (9 employees) offers free recording time to young musicians. Two of its bands have performed on national television.

Vote until April 20!

[Text 3: E-mail]
To: Trevor Harlan
From: Monique Dubois, Bridgeport Chamber of Commerce
Date: April 22
Subject: Congratulations!

Dear Mr. Harlan,

It is my great pleasure to inform you that your company has won. You received 4,310 votes, more than any company before you.

Many readers wrote comments. One of them moved me especially. It came from a young woman who had started as a trainee with you and now leads a team of her own.

May I ask you for two things? Please give a short speech at the ceremony, no longer than three minutes. And please do not tell anybody until the Courier has printed the news on April 25.

By the way, the company in second place has called me already. It was only sixty votes behind, and it would like to offer breakfast to your trainees, too. I think that is a lovely idea.

Kind regards,
Monique Dubois`, [
    ["What is required of companies that want to win this year's award?", "They must have helped young people. | They must have more than 50 employees. | They must have a stand at a festival. | They must advertise in the Courier.", 0, "detail", "", "\"Something special for the young people of our city.\""],
    ["Who chooses the winner?", "The Chamber of Commerce | The mayor of Bridgeport | The readers of a newspaper | The previous winner", 2, "detail", "", "Độc giả tờ Bridgeport Courier bỏ phiếu."],
    ["How many employees does the winning company have?", "6 | 9 | 14 | 38", 3, "cross_reference", "", "Harlan Electrical thắng giải, có 38 nhân viên.", 2],
    ["What is Mr. Harlan asked to do?", "Keep a secret for a few days | Write an article for the Courier | Train more young people | Speak for at least three minutes", 0, "detail", "", "Đừng nói với ai cho đến khi báo đăng ngày 25 tháng 4."],
    ["Which company came in second?", "Rinaldi Bicycles | Pine Street Bakery | Harlan Electrical | Studio Nine", 1, "cross_reference", "", "Công ty muốn mời bữa sáng là tiệm bánh Pine Street.", 3],
  ]),
  text("p7-285", `
[Text 1: Notice]
VOLUNTEER DAY: FRIDAY, SEPTEMBER 19

Once a year, Fairmont Paper gives all employees a day off to do something useful for our city. This year, you can choose from four projects:

City Park: planting trees, 8 A.M. to 1 P.M. (heavy work, boots required)
Food Bank: sorting donated food, 9 A.M. to 3 P.M.
Elmwood Home: playing games with elderly residents, 1 P.M. to 5 P.M.
Riverside School: painting two classrooms, 8 A.M. to 4 P.M. (old clothes recommended)

Please write to Josephine Tan by September 5 and give us your first and second choice. Lunch will be provided for projects that last more than five hours.

[Text 2: E-mail]
To: Josephine Tan
From: Raymond Okonkwo
Date: September 2
Subject: Volunteer Day

Hi Josephine,

I would love to take part again. Last year, we cleaned the riverbank, and I still have the old bicycle that we pulled out of the water.

I have a small problem with my back at the moment, so I can't lift or dig. I also have a doctor's appointment that morning and won't be free before noon.

There's only one project that fits, so I can't give you a second choice. I hope that's all right. I used to be the chess champion of my school, by the way.

Thanks for organizing this,
Raymond

[Text 3: E-mail]
To: All participants
From: Josephine Tan
Date: September 12
Subject: Final plans for Volunteer Day

Dear volunteers,

137 of you have signed up, more than ever before. Thank you!

There are a few changes. The school has asked us to paint three classrooms instead of two, so we need ten more people there. If you registered for the park and would be willing to switch, please call me.

The residents of the Elmwood Home usually rest after lunch, so that group will start one hour later than planned and stay until six.

Buses will leave from our parking lot twenty minutes before each project begins.

Finally, we would like to hang pictures of the day in the lobby. Please send me your best one by the following Monday.

Josephine`, [
    ["What is the purpose of Volunteer Day?", "To help the local community | To train new employees | To raise money for a school | To celebrate the company's anniversary", 0, "main_idea", "", "\"To do something useful for our city.\""],
    ["Which project includes lunch?", "The City Park project | The Food Bank project | The Elmwood Home project | All of the projects", 1, "detail", "", "Sáu tiếng; City Park đúng năm tiếng nên không có.", 2],
    ["Which project did Mr. Okonkwo most likely choose?", "City Park | Food Bank | Elmwood Home | Riverside School", 2, "cross_reference", "", "Không khiêng nặng, chỉ rảnh từ trưa, giỏi cờ.", 2],
    ["When will Mr. Okonkwo's bus leave?", "At 12:40 P.M. | At 1:00 P.M. | At 1:40 P.M. | At 2:00 P.M.", 2, "cross_reference", "", "Nhóm Elmwood dời sang 2 giờ, xe đi trước hai mươi phút.", 3],
    ["What are participants asked to do after the event?", "Fill in a form | Return their boots | Write to the school | Send in a photograph", 3, "detail", "", "Gửi tấm ảnh đẹp nhất trước thứ Hai."],
  ]),
];
