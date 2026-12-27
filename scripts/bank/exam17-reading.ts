import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười bảy: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam17Part5 = [
  p5(481, "The hotel offers ------- transportation to and from the airport.", "reliability|reliably|reliable|rely", 2, "word_form", 1, "Đứng trước danh từ \"transportation\" nên cần tính từ."),
  p5(482, "The museum will be ------- closed while the roof is being repaired.", "temporary|temporarily|temporariness|temporal", 1, "word_form", 1, "Bổ nghĩa cho \"closed\" nên cần trạng từ."),
  p5(483, "The mayor thanked the company for its ------- to clean energy.", "commit|committed|committing|commitment", 3, "word_form", 2, "Sau \"its\" và trước \"to\" cần danh từ: sự cam kết."),
  p5(484, "Mr. Ferrara gave a brief ------- of the new security system.", "demonstrate|demonstration|demonstrated|demonstrative", 1, "word_form", 1, "Sau \"a brief\" cần danh từ."),
  p5(485, "The advertising campaign was ------- more expensive than we had planned.", "considerably|considerable|consideration|consider", 0, "word_form", 2, "Bổ nghĩa cho \"more expensive\" nên cần trạng từ."),
  p5(486, "By the end of this year, the company ------- in Lisbon for a decade.", "operates|operated|is operating|will have operated", 3, "tense", 3, "\"By the end of this year\" + \"for a decade\": tương lai hoàn thành."),
  p5(487, "Ms. Dubois ------- the contract before she noticed the mistake on page four.", "signs|has signed|had signed|will sign", 2, "tense", 2, "Việc ký xảy ra trước một việc trong quá khứ: quá khứ hoàn thành."),
  p5(488, "The department ------- a newsletter every Friday for the past two years.", "has sent|sends|is sending|will send", 0, "tense", 2, "\"For the past two years\": hiện tại hoàn thành."),
  p5(489, "The results of the survey ------- in next month's newsletter.", "will publish|published|will be published|are publishing", 2, "voice", 1, "Kết quả được đăng trong tương lai: \"will be\" + quá khứ phân từ."),
  p5(490, "The shipment ------- at the border because some documents were missing.", "held|was held|has held|holding", 1, "voice", 2, "Lô hàng bị giữ lại: bị động ở quá khứ."),
  p5(491, "The information in these brochures ------- no longer correct.", "is|are|were|have been", 0, "agreement", 2, "\"Information\" không đếm được nên động từ số ít."),
  p5(492, "Each of the apartments ------- its own balcony.", "have|having|are having|has", 3, "agreement", 2, "\"Each of\" đi với động từ số ít."),
  p5(493, "The director refused ------- on the rumors about a merger.", "commenting|to comment|comment|commented", 1, "gerund_infinitive", 1, "\"Refuse\" đi với \"to\" + động từ."),
  p5(494, "We apologize for ------- you waiting so long.", "keep|kept|keeping|to keep", 2, "gerund_infinitive", 1, "Sau giới từ \"for\" dùng danh động từ."),
  p5(495, "The number of people ------- public transportation has risen sharply.", "using|used|use|uses", 0, "participle", 2, "Rút gọn của \"who use\"; động từ chính là \"has risen\"."),
  p5(496, "The ------- version of the contract will be sent to you tomorrow.", "revising|revise|revision|revised", 3, "participle", 1, "Bản hợp đồng đã được sửa: quá khứ phân từ làm tính từ."),
  p5(497, "Please dress warmly, as the temperature may fall ------- zero tonight.", "below|among|through|against", 0, "preposition", 1, "\"Below zero\": dưới không độ."),
  p5(498, "Ms. Lindholm succeeded ------- persuading the board to accept the plan.", "on|at|in|to", 2, "preposition", 2, "\"Succeed in\" + danh động từ: thành công trong việc."),
  p5(499, "The seminar was canceled ------- a lack of interest.", "because|owing to|even though|in order to", 1, "preposition", 2, "Theo sau là cụm danh từ nên dùng \"owing to\"; \"because\" cần mệnh đề."),
  p5(500, "The committee has not decided ------- the conference will take place in May or in June.", "whether|that|unless|since", 0, "conjunction", 2, "\"Whether ... or\": tháng Năm hay tháng Sáu."),
  p5(501, "------- the heavy rain, the outdoor concert was a great success.", "Although|In spite of|Because|However", 1, "conjunction", 2, "Theo sau là cụm danh từ và ý đối lập: \"in spite of\"."),
  p5(502, "You may leave early today, ------- you have finished your report.", "in case|so that|whereas|provided that", 3, "conjunction", 2, "Điều kiện: với điều kiện là đã xong báo cáo."),
  p5(503, "The reason ------- the flight was delayed has not been announced.", "which|why|where|who", 1, "relative_clause", 2, "\"The reason why\": lý do vì sao."),
  p5(504, "The two companies often compete with ------- for the same customers.", "itself|ourselves|each other|whose", 2, "pronoun", 1, "Hai công ty cạnh tranh với nhau: \"each other\"."),
  p5(505, "The sooner we receive your payment, the ------- we can ship your order.", "fast|fastest|faster|most fast", 2, "comparison", 2, "\"The sooner ..., the faster ...\": càng ... càng."),
  p5(506, "If the price ------- lower, we would order larger quantities.", "is|has been|will be|were", 3, "conditional", 2, "Vế chính dùng \"would\" + động từ: câu điều kiện loại hai."),
  p5(507, "There is ------- space left in the storeroom.", "not|none|no|nothing", 2, "determiner", 1, "Trước danh từ \"space\" dùng \"no\"."),
  p5(508, "The bank will ------- you of any changes to your account by mail.", "inform|explain|mention|announce", 0, "vocabulary", 2, "\"Inform someone of something\": báo cho ai biết điều gì."),
  p5(509, "The company has a ------- for excellent customer service.", "reservation|reputation|regulation|repetition", 1, "vocabulary", 1, "\"Have a reputation for\": nổi tiếng về."),
  p5(510, "Please ------- from using your telephone during the performance.", "refuse|reject|resist|refrain", 3, "vocabulary", 3, "\"Refrain from\" + danh động từ: xin đừng làm gì."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam17Reading = [
  // ---------- Part 6 ----------
  text("p6-65", `
To: All employees
From: Rosalind Baptiste, Office Services
Date: February 10
Subject: Personal printer codes

Starting on March 1, all of our printers will ask for a four-digit code. You will receive your personal code ---(1)--- e-mail next week.

There are two reasons for this change. First, confidential documents are sometimes left lying next to the printers. With the new system, nothing is printed ---(2)--- you are standing in front of the machine. Second, we use almost 90,000 sheets of paper a month. ---(3)---

Please keep your code to yourself. If you forget it, the help desk can ---(4)--- a new one for you within a few minutes.`, [
    ["Chỗ trống (1)", "by | on | at | of", 0, "vocabulary", "", "\"By e-mail\": qua email."],
    ["Chỗ trống (2)", "so | and | until | because", 2, "linking", "", "Chưa in gì cho đến khi bạn đứng trước máy."],
    ["Chỗ trống (3)", "Paper was invented about two thousand years ago. | The printers are cleaned once a month. | Some documents are longer than others. | We hope to reduce this number by a quarter.", 3, "sentence_choice", "", "\"This number\" là 90.000 tờ giấy mỗi tháng."],
    ["Chỗ trống (4)", "creates | create | creating | created", 1, "word_form", "", "Sau \"can\" dùng động từ nguyên mẫu."],
  ]),
  text("p6-66", `
Dear Ms. Karimi,

Thank you for coming to our office last week and for your interest in the position of laboratory assistant.

We received more than eighty applications, and the decision was not ---(1)---. In the end, we have chosen a candidate with several years of experience in food testing. ---(2)---, we were very impressed by your knowledge and your enthusiasm.

We expect to hire two more assistants in the fall. ---(3)--- If you agree, please send us a short e-mail.

We wish you every success and hope ---(4)--- from you.

Sincerely,
Benedikt Amsel
Kornfeld Foods`, [
    ["Chỗ trống (1)", "easily | easy | ease | easing", 1, "word_form", "", "Sau \"was not\" cần tính từ."],
    ["Chỗ trống (2)", "Nevertheless | For instance | Therefore | Similarly", 0, "linking", "", "Không chọn cô nhưng vẫn rất ấn tượng: ý đối lập."],
    ["Chỗ trống (3)", "The laboratory is on the second floor. | You should have applied much earlier. | We would like to keep your application until then. | The fall is a busy season for farmers.", 2, "sentence_choice", "", "\"If you agree\": xin giữ hồ sơ đến đợt tuyển mùa thu."],
    ["Chỗ trống (4)", "hearing | heard | hear | to hear", 3, "word_form", "", "\"Hope to\" + động từ nguyên mẫu."],
  ]),
  text("p6-67", `
BRENTWICK (March 3) — Shoppers at three Fairway supermarkets will soon be able to fill their own containers with rice, pasta, nuts and detergent. The test ---(1)--- in April and last for six months.

Customers weigh their empty jar or bottle at the entrance, fill it, and pay ---(2)--- for the contents. "Packaging makes up almost a third of the garbage in an average home," said Fairway manager Odile Brandt.

---(3)--- In a survey of 1,200 customers, many people said that they were worried about cleanliness. The stores will ---(4)--- hire additional staff to clean the dispensers several times a day.`, [
    ["Chỗ trống (1)", "began | has begun | will begin | had begun", 2, "tense", "", "\"Will soon be able to\" và tháng Tư là tương lai."],
    ["Chỗ trống (2)", "only | early | hardly | ever", 0, "vocabulary", "", "Cân lọ rỗng trước nên chỉ trả tiền phần hàng bên trong."],
    ["Chỗ trống (3)", "The supermarkets open at eight o'clock. | Rice is grown in more than a hundred countries. | Detergent is sold in bottles of many sizes. | Not everybody is convinced by the idea, however.", 3, "sentence_choice", "", "Câu sau kể điều khách lo ngại."],
    ["Chỗ trống (4)", "otherwise | therefore | instead | however", 1, "linking", "", "Khách lo vệ sinh, vì vậy cửa hàng thuê thêm người lau dọn."],
  ]),
  text("p6-68", `
WIRELESS INTERNET FOR GUESTS

Welcome to Stormont House. As our visitor, you can use the Internet free of ---(1)---.

Open the list of networks on your device and choose "Stormont Guest." A page will appear on which you ---(2)--- to enter your name and your e-mail address. After that, you will receive a code that is valid for 24 hours. ---(3)---

Please note that the network is open to everyone in the building. We ---(4)--- recommend that you do not use it for online banking or for sending confidential documents.

If you have trouble connecting, please ask at the reception desk.`, [
    ["Chỗ trống (1)", "pay | money | value | charge", 3, "vocabulary", "", "\"Free of charge\": miễn phí."],
    ["Chỗ trống (2)", "are asked | ask | asking | have asked", 0, "voice", "", "Khách được yêu cầu nhập tên: bị động."],
    ["Chỗ trống (3)", "Our building was completed in 2011. | If you stay longer, simply request a new one. | Some guests prefer to read a newspaper. | The list of guests is kept at the entrance.", 1, "sentence_choice", "", "\"A new one\" là mã mới, vì mã cũ chỉ dùng được 24 giờ."],
    ["Chỗ trống (4)", "strong | strength | strongly | stronger", 2, "word_form", "", "Bổ nghĩa cho \"recommend\" nên cần trạng từ."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-241", `
TOWER ROAD PARKING GARAGE

The ticket machines on levels 1 and 3 will be replaced during the week of June 9. While the work is being done, please use the machine at the main exit or pay with your phone.

The new machines will accept cards only. Drivers who prefer to pay in cash can do so at the attendant's window on level 1, which is open from 7 A.M. to 8 P.M.

The prices will not change.`, [
    ["What is the purpose of the notice?", "To announce higher parking prices | To explain how to apply for a permit | To inform drivers about new equipment | To apologize for a lack of parking spaces", 2, "main_idea", "", "Máy bán vé được thay bằng máy mới."],
    ["What is stated about cash?", "It will be accepted at the window. | It will be accepted by the new machines. | It can be used only after 8 P.M. | It may no longer be used in the garage.", 0, "detail", "", "Ai muốn trả tiền mặt thì đến cửa sổ có người trực."],
  ]),
  text("p7-242", `
Hana Novotna, 1:06 P.M.
Hi, Julian. Mr. Takahashi's plane has landed already. It's almost an hour early.

Julian Adeyemi, 1:07 P.M.
Already? I'm still at the printer's, picking up the brochures. I can't be at the airport before two.

Hana Novotna, 1:08 P.M.
I could go. I'd just have to move my two o'clock call.

Julian Adeyemi, 1:09 P.M.
Would you? I'd owe you one.

Hana Novotna, 1:10 P.M.
Consider it done. Where should I take him, to the hotel or straight to the office?

Julian Adeyemi, 1:11 P.M.
To the hotel, please. He'll want to rest before the dinner tonight.`, [
    ["Why can't Mr. Adeyemi be at the airport in time?", "He has to attend a business dinner. | He is making an important phone call. | His car has broken down. | He is collecting some brochures.", 3, "detail", "", "Anh đang ở nhà in lấy tập giới thiệu."],
    ["At 1:10 P.M., what does Ms. Novotna mean when she writes, \"Consider it done\"?", "She has already picked up the visitor. | She agrees to go to the airport. | She has finished the brochures. | She wants Mr. Adeyemi to think again.", 1, "speaker_intent", "", "Cô nhận lời đi đón ông Takahashi."],
  ]),
  text("p7-243", `
EXPENSE REPORT

Employee: Priscilla Vance, Sales
Trip: Customer visits in Denver, April 7 to 9

Flight: $312 (paid with company card)
Hotel, 2 nights: $258
Taxis: $74
Meals, 3 days at $40 a day: $120
Parking at the airport: $36

Total: $800
Amount to be paid back to the employee: $488

Note: I have lost the receipt for one of the taxi rides ($22). I have attached a short statement, as required by our travel rules.`, [
    ["Why will Ms. Vance not be paid back for the flight?", "She has lost the receipt. | The ticket was too expensive. | The company has already paid for it. | She decided to travel by car instead.", 2, "detail", "", "\"Paid with company card.\""],
    ["What did Ms. Vance attach to the report?", "An explanation of a missing receipt | A new version of the travel rules | A list of customers in Denver | A parking ticket", 0, "detail", "", "Bản trình bày ngắn vì mất hóa đơn một chuyến taxi."],
  ]),
  text("p7-244", `
To: Dario Fontana
From: Elspeth Crane, Crane and Whitlow Law Offices
Date: May 14
Subject: Your brand name

Dear Mr. Fontana,

Thank you for your call yesterday. I have now checked whether the name "Solmara" can be registered for your ice cream.

The good news is that no other food company is using it. However, there is a hotel in Florida called Solmara Beach. As hotels and ice cream are very different products, I do not expect any difficulties, but it would be wise not to sell your ice cream in hotels under that name for the time being.

The application costs $350 for one class of products and $200 for each additional class. You mentioned that you may also sell T-shirts one day. I would recommend registering the name for clothing now, as it will be more difficult later if somebody else has used it in the meantime.

The office usually needs about eight months to make a decision. You may use the name while you are waiting.

If you agree, please sign the two attached forms and send them back to me by May 23.

Kind regards,
Elspeth Crane`, [
    ["What is the e-mail mainly about?", "Registering a name | Opening a hotel | Designing a T-shirt | Selling a company", 0, "main_idea", "", "Đăng ký tên \"Solmara\" cho kem của ông Fontana."],
    ["How much will the application cost if Mr. Fontana follows Ms. Crane's advice?", "$200 | $350 | $550 | $700", 2, "detail", "", "Thực phẩm 350 + thêm nhóm quần áo 200 = 550 đô la.", 2],
    ["What is stated about the name \"Solmara\"?", "It is already used by another maker of ice cream. | It must not be used for the next eight months. | It was invented by a hotel owner in Florida. | It can be used before a decision is made.", 3, "detail", "", "\"You may use the name while you are waiting.\""],
  ]),
  text("p7-245", `
HOW TO REPORT A COMPUTER PROBLEM

The help desk receives about sixty requests a day. To help us deal with them quickly, please choose the right way to contact us.

URGENT: You cannot work at all, or customers are affected. Call extension 100. Somebody will answer within two minutes, day and night.

IMPORTANT: Something is not working, but you can continue with other tasks. Fill in the form on our internal Web site. You will hear from us within four hours.

NOT URGENT: You need a new program, a second screen or advice. Send an e-mail. We will reply within two working days.

Before you contact us, please restart your computer. This solves about a third of all problems.

• Write down any error message word for word, or take a photograph of it.
• Never give your password to anyone. We will not ask you for it.
• If you think that you have opened a dangerous e-mail, unplug the network cable and call us immediately, whatever the time.`, [
    ["How should an employee request a second screen?", "By e-mail | By telephone | In person | With an online form", 0, "detail", "", "Thuộc nhóm không gấp: gửi email."],
    ["What should employees do before they contact the help desk?", "Change their password | Restart the computer | Unplug the network cable | Ask a colleague for advice", 1, "detail", "", "Khởi động lại máy giải quyết khoảng một phần ba sự cố."],
    ["What is indicated about the help desk?", "It employs about sixty people. | It answers every request within four hours. | It can be reached at any time of day. | It sometimes asks callers for their passwords.", 2, "inference", "", "Có người nghe máy ngày lẫn đêm."],
  ]),
  text("p7-246", `
SITTING DOWN A HUNDRED THOUSAND TIMES

In a white building at the edge of Eindhoven, a machine is sitting down. It gets up, waits for two seconds, and sits down again. It has been doing this for nine days, and it has two more to go.

The machine belongs to Van Dorn Testing, a company that finds out how long furniture lasts. Manufacturers from all over Europe send their chairs, beds and kitchen drawers here before they put them on the market. An office chair has to survive 120,000 sittings. A kitchen drawer is opened and closed 50,000 times.

"People think that we love breaking things," says director Marijke van Dorn. "In fact, we are a little sad every time." About one product in four fails the test the first time. The manufacturer then receives a detailed report that explains which part broke and why. Most of them come back with an improved version a few months later.

Not everything can be left to machines, however. On Fridays, the eleven employees sit down on the chairs themselves. "A machine can tell you whether a chair will last," says Ms. van Dorn. "It cannot tell you whether you would enjoy sitting on it."`, [
    ["What does Van Dorn Testing do?", "It sells used furniture to offices. | It repairs broken chairs and beds. | It designs machines for kitchens. | It checks how long products last.", 3, "main_idea", "", "\"A company that finds out how long furniture lasts.\""],
    ["What do manufacturers receive if a product fails?", "A new product | An explanation of the problem | A refund of the cost of the test | A visit from the director", 1, "detail", "", "Bản báo cáo chi tiết: bộ phận nào hỏng và vì sao."],
    ["Why do the employees sit on the chairs themselves?", "To judge how comfortable they are | To find out how much weight they can carry | To check whether the machines are working | To take a break at the end of the week", 0, "inference", "", "Máy không cho biết ngồi có thích không.", 2],
  ]),
  text("p7-247", `
To: All store employees
From: Gavin Ostrowski, Store Manager
Date: December 12
Subject: Counting our stock

As every year, we will count everything in the store on the first working day of January. --[1]-- On January 2, the store will therefore be closed to customers all day.

We will meet in the break room at 7:30 A.M. You will work in pairs: one person counts, and the other enters the number on a tablet computer. --[2]-- Please wear comfortable clothes and sturdy shoes, as some of you will be working on ladders.

Last year, we had to count the garden department three times, because some of the goods had not been labeled. --[3]-- Please make sure that every item in your department has a price tag by December 30.

We expect to finish by 5 P.M. Lunch will be provided. --[4]-- Anyone who cannot be there should let me know by December 19.`, [
    ["What will happen on January 2?", "New prices will be introduced. | The store will open two hours early. | Goods will be counted. | A new department will be opened.", 2, "main_idea", "", "Kiểm kho vào ngày làm việc đầu tiên của tháng Giêng."],
    ["What are employees asked to do by December 30?", "Choose a partner for the day | Label all of the goods | Tidy up the break room | Learn how to use a tablet computer", 1, "detail", "", "Mỗi món trong khu của mình phải có nhãn giá."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"This cost us almost four hours.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"This\" là việc phải đếm khu vườn ba lần.", 2],
  ]),
  text("p7-248", `
BOOK REVIEW
The Empty Inbox, by Solveig Brandvold
Reviewed by Curtis Amadi

How many e-mails did you answer yesterday? According to Solveig Brandvold, office workers spend about a quarter of their week reading and writing them. In her new book, the Norwegian management consultant asks a simple question: what would happen if we stopped?

For one year, she followed three companies that had banned internal e-mail. Employees had to call each other, or walk across the hall. The first weeks were chaos. One manager admits that he secretly sent messages from his private account. But after three months, two of the companies reported shorter meetings, fewer misunderstandings and happier employees. The third went back to e-mail, and Brandvold describes its reasons fairly.

The book is at its best when the employees speak for themselves. It is less convincing when the author tries to turn their experience into rules. There are 42 of them, and by the thirtieth, I was tempted to check my messages.

Still, anybody who leads a team should read the first six chapters. They are funny, honest and full of ideas that cost nothing.`, [
    ["What is the book about?", "Working without internal e-mail | Writing better letters to customers | Finding a job as a consultant | Protecting private messages", 0, "main_idea", "", "Ba công ty cấm email nội bộ trong một năm."],
    ["What is stated about one of the three companies?", "It dismissed one of its managers. | It started to use e-mail again. | It was founded by the author. | It made its meetings longer.", 1, "detail", "", "\"The third went back to e-mail.\""],
    ["What does Mr. Amadi criticize?", "The price of the book | The interviews with employees | The style of the first chapters | The large number of rules", 3, "inference", "", "Có 42 quy tắc, đến quy tắc thứ ba mươi thì ông muốn xem tin nhắn.", 2],
  ]),
  text("p7-249", `
Ottoline Becker (10:12 A.M.) Good morning, everyone. Customers are calling because they can't open our online shop. What's going on?

Ravi Menon (10:14 A.M.) The server is overloaded. We normally have about 300 visitors an hour. Since nine o'clock, it's been more than 20,000.

Ottoline Becker (10:15 A.M.) Twenty thousand? Where do they all come from?

Chloé Marchetti (10:17 A.M.) The breakfast show on Channel 6. They presented our folding bicycle helmet this morning. I sent them one in March and never heard back.

Ottoline Becker (10:18 A.M.) Well, that's a nice problem to have. How quickly can we fix it, Ravi?

Ravi Menon (10:20 A.M.) I'm renting extra capacity right now. The shop should be back in half an hour. In the meantime, I could put up a page where people can leave their e-mail address.

Ottoline Becker (10:21 A.M.) Do that. And how many helmets do we have in stock?

Chloé Marchetti (10:23 A.M.) About 900. That won't be enough. I'll ask the factory how fast they can make more.

Ottoline Becker (10:25 A.M.) Good. Let's offer free delivery to everyone who has to wait.`, [
    ["What problem are the writers discussing?", "A television show has been canceled. | Some bicycle helmets have been lost. | A Web site cannot be reached. | A customer has returned an order.", 2, "main_idea", "", "Khách không mở được cửa hàng trực tuyến."],
    ["What caused the problem?", "A product was shown on television. | A technician turned off the wrong server. | An advertisement contained a mistake. | A delivery from the factory came too late.", 0, "detail", "", "Chương trình buổi sáng giới thiệu mũ gấp nên khách đổ vào."],
    ["At 10:18 A.M., why does Ms. Becker most likely write, \"that's a nice problem to have\"?", "She thinks that the problem is easy to solve. | She is pleased that so many people are interested. | She has never liked the design of the Web site. | She enjoyed watching the program this morning.", 1, "speaker_intent", "", "Trang bị quá tải vì quá nhiều người muốn mua."],
    ["What will Ms. Marchetti do next?", "Rent a server | Call the television station | Create a new page | Contact a factory", 3, "detail", "", "\"I'll ask the factory how fast they can make more.\""],
  ]),
  text("p7-250", `
THE COMPANY WHERE EVERYONE READS THE ACCOUNTS

On the first Monday of every month, the drivers, painters and office workers at Tregarth Ceramics in Cornwall receive the same document. It is four pages long, and it shows how much money the company earned, what it spent, and how much is left. --[1]-- In most businesses of this size, only the owner and the bank would ever see such figures.

It was not always like this. When Jowan Tregarth took over the pottery from his uncle in 2012, it was losing money, but he told nobody. --[2]-- "I did not want to worry people," he says. "Then I found out that everybody was worried already, because I looked so tired." One evening, he wrote the numbers on the wall of the canteen.

The reaction surprised him. The painters pointed out that one of the most popular plates was being sold for less than it cost to make. --[3]-- A driver asked why the ovens were heated on Sundays, when nobody was working. Within two years, the company was making a profit again.

Numbers alone are not enough, however. Every new employee takes a two-day course in which a retired accountant explains what the words mean. --[4]-- At the end, the participants have to find three mistakes in an invented set of accounts.

There is only one thing that the monthly report leaves out: individual salaries. "We voted on that," says Mr. Tregarth. "It was the closest vote that we have ever had."`, [
    ["What is the article mainly about?", "An accountant who started a pottery after retiring | A company that shares its figures with its staff | A dispute about salaries between painters and drivers | A popular plate that is no longer being made", 1, "main_idea", "", "Mọi nhân viên đều nhận báo cáo thu chi hằng tháng."],
    ["Why did Mr. Tregarth not talk about the losses at first?", "He had not noticed them himself. | The bank had told him to keep them secret. | He did not want to cause concern. | He was planning to sell the company.", 2, "detail", "", "\"I did not want to worry people.\""],
    ["What did the painters notice?", "The price of a product was too low. | The ovens were not hot enough. | The report contained three mistakes. | The owner looked very tired.", 0, "detail", "", "Một mẫu đĩa bán rẻ hơn giá làm ra."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"For almost a year, he kept the secret to himself.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "\"The secret\" là chuyện công ty đang lỗ mà ông không nói với ai.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-251", `
[Text 1: Web page]
NORDWIND AIRLINES: BAGGAGE

Every passenger may bring one carry-on bag of up to 8 kilograms free of charge.

Checked bags (up to 23 kilograms each), price per flight:
First bag: $30 online, $45 at the airport
Second bag: $45 online, $60 at the airport
Each additional bag: $90

Bags between 23 and 32 kilograms: an extra $50
Bags over 32 kilograms: not accepted; please use our cargo service

Members of our Nordwind Plus program can check one bag free of charge on every flight.
If your baggage is delayed for more than six hours, we will pay for necessary purchases of up to $100. Please keep your receipts.

[Text 2: E-mail]
To: service@nordwind.example
From: Rosalie Ferrand
Date: November 6
Subject: Flight NW 218, November 3

Dear Sir or Madam,

On November 3, I flew from Hamburg to Chicago on flight NW 218. I am a sales representative for a manufacturer of kitchen tiles, so I was traveling with two bags: a suitcase of 19 kilograms and a sample case of 27 kilograms. I paid for both of them online, two days before the flight, including the extra charge for the heavy one.

My suitcase arrived with me, but the sample case was not delivered to my hotel until the following afternoon, about 22 hours later. As a result, I had to go to an important customer meeting without any samples. I bought some tiles at a local store so that I would have something to show. They cost $64, and I have attached the receipt.

I would also like to know how I can join your Plus program, as I fly with you about twice a month.

I look forward to your reply.

Sincerely,
Rosalie Ferrand`, [
    ["What is stated about carry-on bags?", "They must be paid for online. | They may weigh no more than 8 kilograms. | They are free only for members of a program. | They have to be handed in at the airport.", 1, "detail", "", "\"One carry-on bag of up to 8 kilograms free of charge.\""],
    ["How much did Ms. Ferrand pay for her two bags?", "$75 | $95 | $125 | $155", 2, "cross_reference", "", "Mua trên mạng: 30 + 45, thêm 50 cho vali 27 ki-lô-gam = 125 đô la.", 3],
    ["What problem did Ms. Ferrand have?", "Her flight was delayed by 22 hours. | Some of her tiles were broken. | Her hotel reservation could not be found. | One of her bags arrived late.", 3, "detail", "", "Vali hàng mẫu đến muộn khoảng 22 tiếng."],
    ["What can be concluded about the money that Ms. Ferrand spent on tiles?", "It can be paid back by the airline. | It is higher than the airline's limit. | It should have been requested within six hours. | It will be paid back only to members.", 0, "cross_reference", "", "Trễ hơn sáu tiếng, 64 đô la dưới mức 100 và có hóa đơn.", 3],
    ["What advantage would Ms. Ferrand have as a member of the Plus program?", "She could take a heavier carry-on bag. | She could check one bag at no cost. | Her baggage would be delivered first. | She could use the cargo service for free.", 1, "cross_reference", "", "Hội viên được ký gửi miễn phí một kiện mỗi chuyến.", 2],
  ]),
  text("p7-252", `
[Text 1: Minutes of a meeting]
MARKETING MEETING, SEPTEMBER 4
Present: Adele Fournier (chair), Kofi Mensah, Petra Lang, Samuel Ortiz

1. Fall catalog: The photographs are finished. Kofi will send the final version to the printer by September 12. We will order 8,000 copies.
2. Trade show in Munich, October 14 to 17: Our stand has been reserved. Petra will book hotel rooms for four people by September 10.
3. Newsletter: Only 12 percent of the readers open it. Samuel will test three different titles and report at the next meeting.
4. Customer survey: Postponed until January, because there is not enough money left in this year's budget.

Next meeting: September 25, 10 A.M.

[Text 2: E-mail]
To: Kofi Mensah, Petra Lang, Samuel Ortiz
From: Adele Fournier
Date: September 5
Subject: Yesterday's minutes

Dear all,

Thank you, Petra, for writing the minutes so quickly. I have three small points.

First, the number of catalogs is wrong. We agreed on 6,000, as we had almost 2,000 left over last year.

Second, the sales director would like to join us in Munich. We will therefore need one more room. Petra, the hotel that we used last time was very good, and it is within walking distance of the exhibition center.

Third, I will be on vacation from September 22 to 26. Could we meet one week later, on the same weekday and at the same time?

There is also some good news. The sales department has offered to pay half of the cost of the customer survey. If that is confirmed, we can start in November rather than next year.

Best regards,
Adele`, [
    ["Who is trying to get more people to read the newsletter?", "Ms. Fournier | Mr. Mensah | Ms. Lang | Mr. Ortiz", 3, "detail", "", "Samuel Ortiz thử ba tiêu đề khác nhau."],
    ["How many people will most likely travel to Munich?", "Three | Four | Five | Six", 2, "cross_reference", "", "Bốn người theo biên bản, thêm giám đốc bán hàng là năm.", 2],
    ["What mistake did Ms. Lang make?", "She wrote down the wrong number of copies. | She reserved rooms at the wrong hotel. | She forgot to invite the sales director. | She sent the catalog to the printer too early.", 0, "cross_reference", "", "Cô ghi 8.000 trong khi cả nhóm thống nhất 6.000.", 2],
    ["On what date does Ms. Fournier suggest holding the next meeting?", "September 26 | October 2 | October 14 | October 17", 1, "cross_reference", "", "Ngày 25 tháng 9 lùi một tuần, cùng thứ: ngày 2 tháng 10.", 2],
    ["What is indicated about the customer survey?", "It has been canceled for lack of money. | It will be carried out by the sales department. | It will cost only half as much as planned. | It may take place earlier than January.", 3, "cross_reference", "", "Biên bản ghi tháng Giêng; nếu được góp tiền thì tháng 11 bắt đầu.", 2],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-253", `
[Text 1: Announcement]
INVITATION TO SUBMIT OFFERS

The Larkhaven Hotel Group is looking for a supplier of uniforms for its six hotels. We need approximately 900 sets, each consisting of a jacket, a shirt and a pair of pants.

Requirements:
• The first delivery must take place within ten weeks of signing the contract.
• All fabrics must be washable at 60 degrees.
• The supplier must be able to replace single items for at least five years.

Please send your offer, together with one sample set, to the Purchasing Department by March 31. We will make a decision by April 30.

[Text 2: Comparison]
OFFERS RECEIVED

Bellweather Textiles: $112 per set, first delivery after 8 weeks, washable at 60 degrees, replacements for 5 years
Corvino: $96 per set, first delivery after 14 weeks, washable at 60 degrees, replacements for 7 years
Stitchwell: $89 per set, first delivery after 9 weeks, washable at 40 degrees, replacements for 5 years
Ondine Workwear: $124 per set, first delivery after 6 weeks, washable at 60 degrees, replacements for 10 years

[Text 3: E-mail]
To: Anselm Richter, Purchasing
From: Beatrix Holm, Director of Operations
Date: April 22
Subject: Uniforms

Dear Anselm,

Thank you for the clear comparison. As you point out, only two of the four companies meet all of our requirements. I have also looked at the samples.

The cheaper of the two is perfectly acceptable, but its jacket has no inside pocket. Our receptionists told me that this is the one thing that they really need. The other company charges more, but its jacket has two inside pockets, and the fabric feels better, too. I would therefore choose the more expensive offer.

Before we sign, please ask whether they would give us a lower price if we ordered 100 additional sets for the hotel that we are opening in the fall.

Best regards,
Beatrix`, [
    ["What does the Larkhaven Hotel Group want to buy?", "Bed linen for its rooms | Furniture for its lobbies | Clothing for its staff | Washing machines", 2, "main_idea", "", "Đồng phục cho sáu khách sạn."],
    ["What must interested companies include with their offer?", "A sample of their work | A list of their customers | A photograph of their factory | A signed contract", 0, "detail", "", "\"Together with one sample set.\""],
    ["Why does Corvino not meet the requirements?", "Its prices are too high. | Its first delivery would come too late. | Its fabrics cannot be washed at 60 degrees. | It does not replace single items.", 1, "cross_reference", "", "Yêu cầu trong mười tuần mà Corvino cần 14 tuần.", 2],
    ["Which company does Ms. Holm prefer?", "Bellweather Textiles | Corvino | Stitchwell | Ondine Workwear", 3, "cross_reference", "", "Hai hãng đạt yêu cầu là Bellweather và Ondine; cô chọn hãng đắt hơn.", 3],
    ["What does Ms. Holm ask Mr. Richter to do?", "Visit the new hotel in the fall | Speak to the receptionists | Have the jacket changed | Ask for a better price", 3, "detail", "", "Hỏi xem đặt thêm 100 bộ có được giảm giá không."],
  ]),
  text("p7-254", `
[Text 1: Warranty card]
FORNELLO PRO 5 BAKERY OVEN: OUR WARRANTY

We guarantee this oven for 24 months from the date of purchase. The heating elements are guaranteed for five years.

The warranty covers the cost of parts and labor. It does not cover:
• damage caused by improper cleaning
• glass and light bulbs
• repairs carried out by other companies

If you register your oven on our Web site within 30 days of purchase, we will extend the warranty on the whole oven by twelve months.

[Text 2: E-mail]
To: service@fornello.example
From: Agnieszka Mazur
Date: November 17
Subject: Problem with my oven

Hello,

I own a small bakery in Leith. In March of last year, I bought a Fornello Pro 5 from you, and I registered it online the same week. It has worked perfectly until now.

Since Saturday, the left side has no longer been getting hot, so I can only bake half of my bread. My customers have been patient, but the weeks before Christmas are the most important time of the year for me.

The inside lamp has also stopped working, and I would like to have it replaced at the same time.

I am in the bakery from 3 A.M. until 1 P.M. every day except Monday. Could you send someone as soon as possible?

Kind regards,
Agnieszka Mazur

[Text 3: E-mail]
To: Agnieszka Mazur
From: Fornello Customer Service
Date: November 17
Subject: RE: Problem with my oven

Dear Ms. Mazur,

I am sorry to hear about the trouble with your oven. It sounds as if one of the heating elements has failed. Our technician, Mr. Boyle, can come on Wednesday, November 19, at 11 A.M. The repair takes about an hour, but the oven has to be cold. Please switch it off at least three hours before he arrives.

Mr. Boyle will bring a new lamp with him as well. It costs $18, and we will send you a bill for it.

In the meantime, you may use the right side of the oven without any danger.

Best regards,
Desmond Achterberg
Fornello Customer Service`, [
    ["What is NOT covered by the warranty?", "The work of a technician | Heating elements | Broken glass | Parts that fail in the second year", 2, "not_true", "", "Kính và bóng đèn không được bảo hành."],
    ["What did Ms. Mazur receive for registering her oven?", "A free lamp | A discount on the price | A visit from a technician | An additional year of warranty", 3, "cross_reference", "", "Đăng ký trong 30 ngày thì được thêm mười hai tháng.", 2],
    ["What does Ms. Mazur say about her bakery?", "The time before Christmas is very important for it. | It has lost many customers since Saturday. | It is closed on Saturdays and Sundays. | It opened in March of last year.", 0, "detail", "", "\"The most important time of the year for me.\""],
    ["Why will Ms. Mazur have to pay $18?", "She did not register her oven in time. | Light bulbs are not covered by the warranty. | The technician has to travel a long way. | The oven was cleaned in the wrong way.", 1, "cross_reference", "", "Bóng đèn nằm trong phần không bảo hành.", 2],
    ["By what time should the oven be switched off on November 19?", "By 3 A.M. | By 8 A.M. | By 11 A.M. | By 1 P.M.", 1, "detail", "", "Thợ đến lúc 11 giờ, tắt trước ít nhất ba tiếng.", 2],
  ]),
  text("p7-255", `
[Text 1: Memo]
To: All employees, Ashdown Tools
From: Imelda Reyes, Human Resources
Date: January 8
Subject: Your ideas are worth money

Do you know how we could work better, more safely or more cheaply? From February 1, we will reward good suggestions:

Category A, safety: $300 for every suggestion that we put into practice
Category B, savings: 10 percent of the amount saved in the first year, up to $2,000
Category C, working conditions: one extra day of vacation

Write your idea on the yellow form and put it in the box next to the canteen. A committee will meet on the last Friday of every month. You will receive an answer within two weeks of the meeting.

[Text 2: Form]
SUGGESTION FORM

Name: Tobias Lindgren
Department: Packing
Date: March 11
Category: B

My idea: We pack our small screwdriver sets in the same boxes as the large ones and fill the empty space with paper. If we used a smaller box, we would need no paper, and we could put 60 sets on a pallet instead of 36. I have made a sample box, which is on my desk.

How much would we save? I have asked Ms. Kaur in Accounting. She estimates $14,000 a year for materials and transport.

[Text 3: Letter]
April 4

Dear Mr. Lindgren,

Congratulations! The committee discussed eleven suggestions at its last meeting, and yours received the most votes. We will start to use the smaller boxes on May 1.

Ms. Kaur has checked her calculation once more. As we also need less space in the warehouse, the savings will be even higher than you wrote: about $16,000 in the first year. You will receive your reward together with your salary for April.

One member of the committee also noticed that the lighter boxes will be easier to lift. Your idea is therefore good for our backs as well.

We would like to take a photograph of you and your sample box for the company newsletter. Would Thursday at noon suit you?

Kind regards,
Imelda Reyes`, [
    ["What is the purpose of the memo?", "To announce a salary increase | To introduce a reward program | To explain some new safety rules | To look for members of a committee", 1, "main_idea", "", "Thưởng cho sáng kiến hay từ ngày 1 tháng 2."],
    ["What does Mr. Lindgren suggest?", "Using smaller boxes | Buying cheaper paper | Selling larger sets of tools | Moving the warehouse", 0, "detail", "", "Dùng hộp nhỏ hơn cho bộ tua vít nhỏ."],
    ["When was Mr. Lindgren's idea most likely discussed?", "At the beginning of February | In the middle of March | At the end of March | At the beginning of May", 2, "cross_reference", "", "Ủy ban họp thứ Sáu cuối tháng; phiếu ghi ngày 11 tháng 3, thư ngày 4 tháng 4.", 3],
    ["How much money will Mr. Lindgren most likely receive?", "$300 | $1,400 | $1,600 | $2,000", 2, "cross_reference", "", "10% của 16.000 đô la tiết kiệm được là 1.600 đô la.", 3],
    ["What does Ms. Reyes ask Mr. Lindgren to do on Thursday?", "Attend a committee meeting | Bring some boxes to the warehouse | Write an article for a newsletter | Have his picture taken", 3, "detail", "", "Chụp ảnh anh và chiếc hộp mẫu cho bản tin."],
  ]),
];
