import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ năm: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam5Part5 = [
  p5(121, "The new manager is known for her ------- and calm manner.", "patiently|patience|patients|patiences", 1, "word_form", 2, "Sau \"her\" cần danh từ đứng ngang hàng với \"calm manner\": sự kiên nhẫn. \"Patients\" là bệnh nhân."),
  p5(122, "Please handle the glass bowls -------, as they break easily.", "carefully|careful|care|caring", 0, "word_form", 1, "Bổ nghĩa cho động từ \"handle\" nên cần trạng từ."),
  p5(123, "The town's beaches are ------- to visitors with wheelchairs.", "access|accessing|accessibly|accessible", 3, "word_form", 2, "Sau \"are\" cần tính từ: bãi biển mà người ngồi xe lăn vào được."),
  p5(124, "Mr. Novak received an award for his ------- to the community.", "contribute|contributed|contribution|contributing", 2, "word_form", 1, "Sau \"his\" cần danh từ: sự đóng góp."),
  p5(125, "The museum was ------- crowded for a weekday morning.", "surprise|surprisingly|surprising|surprised", 1, "word_form", 2, "Bổ nghĩa cho tính từ \"crowded\" nên cần trạng từ."),
  p5(126, "Ms. Ito ------- three languages before she turned twenty.", "learns|has learned|learning|had learned", 3, "tense", 2, "Việc xong trước một mốc trong quá khứ: quá khứ hoàn thành."),
  p5(127, "The gallery ------- a photography course every spring.", "offers|is offering|offer|offered", 0, "tense", 1, "\"Every spring\": việc lặp lại nên dùng hiện tại đơn, chủ ngữ số ít."),
  p5(128, "We ------- for the new sign to be delivered since Tuesday.", "wait|will wait|have been waiting|are waiting", 2, "tense", 2, "\"Since Tuesday\" và việc còn tiếp diễn: hiện tại hoàn thành tiếp diễn."),
  p5(129, "The winners' names ------- on the Web site next Friday.", "will post|will be posted|posted|have posted", 1, "voice", 1, "Tên được đăng, và \"next Friday\" là tương lai."),
  p5(130, "The bridge ------- by a team of Danish engineers in 1968.", "designs|designed|has designed|was designed", 3, "voice", 1, "Cây cầu được thiết kế, có \"by\" và mốc năm 1968."),
  p5(131, "The furniture in both waiting rooms ------- to be replaced.", "needs|need|are needing|have needed", 0, "agreement", 2, "\"Furniture\" không đếm được nên động từ chia số ít."),
  p5(132, "Either the chef or his assistants ------- the vegetables each morning.", "buys|has bought|buy|is buying", 2, "agreement", 3, "\"Either A or B\" chia theo từ gần động từ: \"assistants\", số nhiều."),
  p5(133, "Mr. Hale suggested ------- the picnic to the following week.", "move|moving|to move|moved", 1, "gerund_infinitive", 2, "\"Suggest\" đi với danh động từ."),
  p5(134, "The guide reminded the group ------- some water.", "bringing|bring|brought|to bring", 3, "gerund_infinitive", 1, "\"Remind someone to do something\"."),
  p5(135, "The man ------- next to the window is our new accountant.", "sitting|sits|sat|to sit", 0, "participle", 1, "Rút gọn của \"who is sitting\"."),
  p5(136, "The staff were ------- to hear that the café would stay open.", "delighting|delight|delighted|delightful", 2, "participle", 2, "Nhân viên cảm thấy vui nên dùng đuôi -ed."),
  p5(137, "The farm sells vegetables directly ------- local restaurants.", "at|to|by|of", 1, "preposition", 1, "\"Sell something to someone\"."),
  p5(138, "All forms must be handed in ------- 5 P.M. on Friday.", "until|along|since|by", 3, "preposition", 2, "Hạn chót dùng \"by\". \"Until\" dùng cho việc kéo dài."),
  p5(139, "The concert was moved indoors ------- the strong wind.", "because of|because|although|while", 0, "preposition", 2, "Theo sau là cụm danh từ nên dùng \"because of\"."),
  p5(140, "------- you have finished the survey, please put it in the box by the door.", "During|Then|Once|Next", 2, "conjunction", 2, "\"Once\" + mệnh đề: ngay khi đã."),
  p5(141, "The room was small, ------- it had a wonderful view of the lake.", "or|yet|so|for", 1, "conjunction", 2, "Hai vế đối lập: phòng nhỏ nhưng cảnh đẹp."),
  p5(142, "Staff may work from home ------- they answer their phones during office hours.", "in spite of|whereas|in order to|as long as", 3, "conjunction", 3, "Điều kiện: miễn là vẫn nghe điện thoại."),
  p5(143, "The company thanked everyone ------- had helped with the move.", "who|which|whose|whom", 0, "relative_clause", 1, "Thay cho người và làm chủ ngữ của \"had helped\"."),
  p5(144, "Our branch is larger than -------, but we have fewer parking spaces.", "they|them|theirs|their", 2, "pronoun", 2, "So với chi nhánh của họ: đại từ sở hữu \"theirs\"."),
  p5(145, "The later flight is ------- as expensive as the morning one.", "more|twice|much|most", 1, "comparison", 2, "\"Twice as ... as\": đắt gấp đôi."),
  p5(146, "If the train had been on time, we ------- the first speech.", "will not miss|did not miss|would not miss|would not have missed", 3, "conditional", 3, "Vế \"if\" dùng quá khứ hoàn thành, vế chính dùng \"would have\" + quá khứ phân từ."),
  p5(147, "------- of the guests at the hotel were from Canada.", "Most|Almost|Every|Much", 0, "determiner", 2, "\"Most of the\" + danh từ số nhiều. \"Almost\" là trạng từ, \"every\" không đi với \"of\"."),
  p5(148, "Please ------- that all windows are closed before you leave.", "enter|insure|ensure|ensue", 2, "vocabulary", 2, "\"Ensure\": bảo đảm. \"Insure\" là mua bảo hiểm."),
  p5(149, "The old theater is within walking ------- of the hotel.", "length|distance|space|measure", 1, "vocabulary", 1, "Cụm cố định \"within walking distance\": đi bộ tới được."),
  p5(150, "The dentist's next ------- appointment is on Thursday at four.", "frequent|capable|obvious|available", 3, "vocabulary", 1, "Lịch hẹn còn trống: \"available\"."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam5Reading = [
  // ---------- Part 6 ----------
  text("p6-17", `
To: Oakfield Theater members
From: Judith Lam, Director
Date: April 22
Subject: Our summer season

Dear friends,

I am happy to announce that tickets for our summer season ---(1)--- on sale this Thursday at 10 A.M.

As members, you may buy tickets two days before the general public. Simply log in to our Web site and enter the code printed on your membership card. ---(2)---

This year we have tried something new. Three of our eight plays ---(3)--- outdoors, in the garden behind the theater. Please bring a warm coat, since evenings by the river can be ---(4)--- even in July.

We look forward to seeing you.

Judith Lam`, [
    ["Chỗ trống (1)", "went | go | had gone | gone", 1, "tense", "", "Lịch đã định trong tương lai gần có thể dùng hiện tại đơn: \"go on sale this Thursday\"."],
    ["Chỗ trống (2)", "The river is popular with people who fish. | Our first director was born in Oakfield in 1950. | The theater was painted white last autumn by volunteers. | If you have lost it, please call our ticket office.", 3, "sentence_choice", "", "\"It\" chỉ tấm thẻ hội viên ở câu trước."],
    ["Chỗ trống (3)", "will be performed | will perform | performed | performing", 0, "voice", "", "Vở kịch được diễn, việc trong mùa hè tới."],
    ["Chỗ trống (4)", "empty | early | cool | late", 2, "vocabulary", "", "Khuyên mang áo ấm vì buổi tối có thể se lạnh."],
  ]),
  text("p6-18", `
NOTICE: LOST AND FOUND

Items found on our buses and trains are kept at Central Station for sixty days. After that, they are given to local charities ---(1)--- thrown away.

If you have lost something, please complete the form on our Web site as soon as possible. Describe the item in detail, ---(2)--- its color, size and any special marks. ---(3)--- You will need to show identification when you collect it.

Please note that we cannot send items by mail. If you are ---(4)--- to come yourself, you may ask another person to come with a signed letter from you.`, [
    ["Chỗ trống (1)", "or | but | nor | so", 0, "conjunction", "", "Hai khả năng: tặng tổ chức từ thiện hoặc bỏ đi."],
    ["Chỗ trống (2)", "include | included | inclusion | including", 3, "preposition", "", "\"Including\": bao gồm màu sắc, kích thước."],
    ["Chỗ trống (3)", "Tickets can be bought on the platform or on the train. | We will call you if we find something that matches. | Buses run every ten minutes during the day. | Our charity work began in 1998.", 1, "sentence_choice", "", "Sau khi mô tả món đồ thì công ty gọi báo, rồi khách mới đến nhận."],
    ["Chỗ trống (4)", "impossible | incapable | unable | unlikely", 2, "vocabulary", "", "Người không thể đến: \"unable to\". \"Impossible\" không dùng cho người."],
  ]),
  text("p6-19", `
Dear Mr. Rahman,

Thank you for taking part in our cooking contest. We received more than four hundred recipes this year, and choosing the winners was not easy.

I am delighted to tell you that your lemon rice was ---(1)--- the ten best dishes. It will appear in our magazine's November issue. ---(2)--- We would also like to take a photograph of you in your kitchen.

Would you be free ---(3)--- the second week of September? The visit should take no more than an hour, and our photographer will cook nothing, touch nothing and, he promises, eat very ---(4)---.

Best wishes,
Clara Voss
Home Table Magazine`, [
    ["Chỗ trống (1)", "between | among | along | across", 1, "preposition", "", "Nằm trong số mười món: \"among\". \"Between\" dùng cho hai."],
    ["Chỗ trống (2)", "Rice is grown in many countries. | You may enter the contest only once. | Our magazine has moved to a new and much larger office near the park. | Your name and a short story about the dish will be printed with it.", 3, "sentence_choice", "", "\"It\" là công thức sẽ đăng ở số tháng 11, câu sau nói thêm \"also\"."],
    ["Chỗ trống (3)", "during | while | when | among", 0, "preposition", "", "Theo sau là cụm danh từ chỉ khoảng thời gian."],
    ["Chỗ trống (4)", "few | small | little | less", 2, "determiner", "", "\"Eat very little\": ăn rất ít. \"Few\" chỉ dùng cho danh từ đếm được."],
  ]),
  text("p6-20", `
MARLOW BAY (June 7) — Whale watchers have had an ---(1)--- spring. According to the local tour company Blue Horizon, boats have seen whales on 58 of the last 60 days.

"Normally we are happy with one day in three," said captain Rosalind Teo. "I have been doing this for nineteen years, and I ---(2)--- anything like it."

Scientists believe that the whales are following small fish, which have moved closer to the coast because the water is warmer than usual. ---(3)---

Blue Horizon has added a third daily trip to meet demand. ---(4)---, weekend tours are already full until August.`, [
    ["Chỗ trống (1)", "exceptionally | exception | exceptional | except", 2, "word_form", "", "Đứng trước danh từ \"spring\" nên cần tính từ."],
    ["Chỗ trống (2)", "have never seen | never see | will never see | am never seeing", 0, "tense", "", "Trải nghiệm từ trước đến nay: hiện tại hoàn thành."],
    ["Chỗ trống (3)", "The company has two boats and a small shop. | They warn, however, that the change may not last. | Captain Teo was born in Marlow Bay and still lives there. | Tickets can be bought by telephone.", 1, "sentence_choice", "", "\"They\" là các nhà khoa học, \"the change\" là việc cá di chuyển."],
    ["Chỗ trống (4)", "For example | Otherwise | In that case | Even so", 3, "linking", "", "Dù đã thêm chuyến, tour cuối tuần vẫn kín: \"Even so\"."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-61", `
PLEASE DO NOT FEED THE CAT

This is Biscuit. He lives at number 18 and has his own food at home. He will tell you that he has not eaten since last week. He is lying.

Our vet says that he must lose two kilograms by the summer. Thank you for helping us (and him)!

The Okafor family`, [
    ["What is the purpose of the notice?", "To find a lost pet | To ask people not to do something | To sell some cat food | To recommend a vet to the neighbors", 1, "main_idea", "", "Xin mọi người đừng cho mèo ăn."],
    ["What is suggested about Biscuit?", "He is too heavy. | He has no home. | He is very old. | He was sick last week.", 0, "inference", "", "Bác sĩ thú y bảo nó phải giảm hai ký trước mùa hè."],
  ]),
  text("p7-62", `
Grace Lin, 8:05 A.M.
Morning, Paolo. I'm at the station, but all the trains to the city are canceled. A tree fell on the line.

Paolo Ricci, 8:07 A.M.
Oh no. The interviews start at nine. The first candidate is already in the lobby.

Grace Lin, 8:08 A.M.
I know. You have my list of questions, don't you?

Paolo Ricci, 8:09 A.M.
It's right in front of me.

Grace Lin, 8:10 A.M.
Great. I'll look for a taxi and join you as soon as I can. Could you save the part about salary for me?

Paolo Ricci, 8:11 A.M.
Sure. I'll begin with their experience.`, [
    ["At 8:09 A.M., what does Mr. Ricci most likely mean when he writes, \"It's right in front of me\"?", "He can see the station. | He has met the candidate. | He is ready to begin without Ms. Lin. | He has found a mistake on a list of questions.", 2, "speaker_intent", "", "Anh có sẵn danh sách câu hỏi nên có thể bắt đầu phỏng vấn trước."],
    ["What will Ms. Lin discuss with the candidates?", "Their travel plans | Their experience | Their education | Their pay", 3, "detail", "", "\"Could you save the part about salary for me?\""],
  ]),
  text("p7-63", `
SAN MARCO PIZZERIA
Thank you for your order!

Order number: 4471
Pick-up time: 7:20 P.M.

1 large Four Seasons: $16.00
1 small Margherita (no basil): $9.00
2 lemon ice creams: $7.00
Total: $32.00 (paid online)

Give your order number at the side window on Vine Street. There is no need to stand in line inside.
Bring this receipt back within two weeks and get a free dessert with any large pizza.`, [
    ["What is indicated about the order?", "It will be delivered to a home. | It has already been paid for. | It includes two large pizzas. | It was placed by telephone.", 1, "detail", "", "\"Paid online\": đã trả tiền qua mạng."],
    ["How can the customer get a free dessert?", "By using the side window | By ordering another pizza before 7:20 P.M. | By spending more than $32 | By showing the receipt on another visit", 3, "detail", "", "Mang hóa đơn quay lại trong hai tuần và mua một pizza lớn."],
  ]),
  text("p7-64", `
To: All residents, Fernhill Apartments
From: Building office
Date: May 9
Subject: Bicycles

The bicycle room is full, but we believe that many of the bicycles in it no longer belong to anyone who lives here.

On May 12, we will attach a yellow label to every bicycle. If the bicycle is yours, please write your apartment number and the date on the label by May 31. Bicycles without a name will be moved to storage on June 1. If nobody asks for them by the end of June, they will be given to a workshop where young people learn to repair and ride them.

Please also remember that nothing may be left in the hallways. This includes bicycles, even for one night.`, [
    ["What problem is described?", "Some bicycles have been stolen. | A storage room is too crowded. | The hallways are being repaired. | A workshop needs more students.", 1, "main_idea", "", "Phòng để xe đã đầy vì nhiều xe không còn chủ."],
    ["What must bicycle owners do by May 31?", "Remove their bicycles | Pay a storage fee | Write on a label | Visit the building office", 2, "detail", "", "Ghi số căn hộ và ngày lên nhãn vàng."],
    ["What will most likely happen in July to bicycles that nobody claims?", "They will be donated. | They will be sold to residents. | They will be moved to the hallway. | They will be thrown away.", 0, "inference", "", "Hết tháng Sáu không ai nhận thì tặng cho một xưởng dạy sửa xe."],
  ]),
  text("p7-65", `
WHAT OUR GUESTS SAY: Hotel Aurora, Tromsø

"We came to see the northern lights and saw nothing but clouds for four nights. It says a lot about this hotel that we are already planning to come back.

The staff will call your room at any hour if the sky clears, and there is a wall of warm boots in all sizes that you can borrow. Breakfast is served from 5 A.M. for people with early flights. My only advice: ask for a room at the back. The front ones face the harbor, which is pretty, but the ships start work before the sun does."

— Annika B., stayed in February`, [
    ["What was disappointing about Annika's trip?", "She did not see the northern lights. | She had to leave early. | Her room was too cold. | The breakfast was served later than she wanted.", 0, "detail", "", "\"Saw nothing but clouds for four nights.\""],
    ["What can guests do at the hotel?", "Watch the sky from the roof | Take a boat trip | Learn to ski | Use boots without buying them", 3, "detail", "", "\"A wall of warm boots in all sizes that you can borrow.\""],
    ["Why does Annika recommend a room at the back?", "It is less expensive. | It has a better view. | It is quieter in the morning. | It is closer to the restaurant.", 2, "inference", "", "Phòng phía trước nhìn ra cảng, tàu bắt đầu làm việc từ trước khi mặt trời mọc nên ồn."],
  ]),
  text("p7-66", `
COMPANY NEWS: A NEW WAY TO MEET

Starting next Monday, the sales department at Halden Foods will try something that sounds impossible: no meetings before noon.

The idea came from Ravi Menon, who joined the department in January. He asked his colleagues to write down what they did every fifteen minutes for a week. The result surprised everybody. On average, people had only fifty minutes in a day without an interruption.

"We were talking about work instead of doing it," says department head Elke Braun. She admits that she was worried at first. Customers often call in the morning, and she did not want them to wait. For that reason, two people will answer the phones each morning while the others work in peace, and they will change every day.

The test will last for eight weeks. If it goes well, other departments may follow.`, [
    ["What is the article about?", "A change in how a department works | A new product line | A problem with customer calls | The hiring of a new department head", 0, "main_idea", "", "Phòng bán hàng thử không họp trước buổi trưa."],
    ["What did Mr. Menon ask his colleagues to do?", "Call more customers | Attend fewer meetings with customers | Keep a record of their time | Work through lunch", 2, "detail", "", "Ghi lại việc mình làm mỗi mười lăm phút trong một tuần."],
    ["How did Ms. Braun deal with her concern?", "By shortening the test | By having two people take calls | By asking customers to write | By moving the lunch break", 1, "detail", "", "Mỗi sáng có hai người thay phiên trực điện thoại."],
  ]),
  text("p7-67", `
To: Peter Oduya
From: Sunita Rao, Events, City Aquarium
Date: March 3
Subject: Your daughter's party

Dear Mr. Oduya,

Thank you for choosing the City Aquarium for Ada's seventh birthday on Saturday, March 22. We have reserved the Coral Room for you from 2 P.M. to 4 P.M.

--[1]-- The party includes a tour with one of our guides, who will let the children feed the turtles. --[2]-- You are welcome to bring your own cake, but we ask that you do not bring balloons. If one gets loose, it can end up in the water, and our animals may try to eat it. --[3]--

You told us that there would be twelve children. If that changes, please let me know by March 15, because each guide can take no more than fifteen. --[4]--

Warm regards,
Sunita Rao`, [
    ["Why are balloons not allowed?", "They take up too much space. | They could harm the animals. | They might frighten small children. | They are included in the price.", 1, "detail", "", "Bóng bay rơi xuống nước, các con vật có thể ăn phải."],
    ["When should Mr. Oduya contact Ms. Rao?", "If he wants to bring a cake | If the party must end early | If his daughter is afraid of turtles | If the number of children changes", 3, "detail", "", "\"If that changes, please let me know by March 15.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"After that, everyone can enjoy food and games in your private room.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "\"After that\" nối sau chuyến tham quan và cho rùa ăn, trước câu về bánh.", 2],
  ]),
  text("p7-68", `
THE MAN WHO COUNTS BIRDS

Every morning at six, Anselm Grieg walks two miles along the same beach and writes down every bird he sees. He has done this since 1987. He missed four days for his wedding and one for a broken ankle.

Mr. Grieg, 71, is not a scientist. He drove a delivery van until he retired. For decades, his notebooks sat in a cupboard under the stairs. Then, in 2019, his granddaughter wrote about them for a school project, and her teacher sent a copy to the university in Bergen.

Professor Liv Aasen remembers opening the envelope. "We had good records from the year 2000 onward," she says. "He had thirteen more years. Nobody else in the country has that." The notebooks have since helped to show that several kinds of birds now arrive almost two weeks earlier than they used to.

The university offered Mr. Grieg an electronic device to make his work easier. He thanked them politely and bought another notebook.`, [
    ["What is suggested about Mr. Grieg?", "He is very regular in his habits. | He studied at a university. | He retired because of an accident. | He sells his notebooks.", 0, "inference", "", "Từ năm 1987 ông chỉ nghỉ tổng cộng năm ngày."],
    ["Why are Mr. Grieg's notebooks valuable to Professor Aasen?", "They contain beautiful drawings. | They describe several birds that no longer exist. | They were written by a scientist. | They cover years that other records do not.", 3, "detail", "", "Trường chỉ có số liệu từ năm 2000, ông có thêm mười ba năm trước đó."],
    ["What did Mr. Grieg do when he was offered a device?", "He gave it to his granddaughter. | He asked for a better one. | He chose not to use it. | He paid for it himself.", 2, "inference", "", "Ông lịch sự cảm ơn rồi mua thêm một cuốn sổ.", 2],
  ]),
  text("p7-69", `
Ines Duarte (9:30 A.M.) Morning, team. The kitchen at the Brookside branch has flooded. They can't cook anything today.

Tomasz Wolny (9:31 A.M.) Is everyone OK?

Ines Duarte (9:32 A.M.) Yes, everyone's fine. But they have eighty lunches to deliver to the law school at half past twelve.

Hye-jin Seo (9:34 A.M.) We could make them here. What's on the order?

Ines Duarte (9:35 A.M.) Forty chicken, forty vegetable. With salad and bread.

Hye-jin Seo (9:37 A.M.) I have enough chicken. The vegetable ones are harder. I'm out of eggplant.

Tomasz Wolny (9:38 A.M.) Brookside must have some. Their refrigerators are upstairs, aren't they?

Ines Duarte (9:39 A.M.) They are! Good thinking. Tomasz, can you go with the van?

Tomasz Wolny (9:40 A.M.) I'm already looking for the keys.

Hye-jin Seo (9:41 A.M.) Send their cooks back with him, too. I'll need more hands.

Ines Duarte (9:42 A.M.) Will do. I'll call the law school and tell them that lunch is coming from a different kitchen.`, [
    ["What problem are the people discussing?", "A delivery was sent to the wrong school. | A kitchen cannot be used. | A van has broken down. | A customer has canceled an order.", 1, "main_idea", "", "Bếp ở chi nhánh Brookside bị ngập nước."],
    ["What does Ms. Seo need?", "Salad and bread | Some chicken | A larger refrigerator | A kind of vegetable", 3, "detail", "", "\"I'm out of eggplant\": hết cà tím."],
    ["At 9:40 A.M., what does Mr. Wolny most likely mean when he writes, \"I'm already looking for the keys\"?", "He is willing to go right away. | He has lost something important. | He wants someone else to drive. | He is locked out of the kitchen.", 0, "speaker_intent", "", "Anh sẵn sàng lái xe đi ngay."],
    ["What does Ms. Seo ask Ms. Duarte to do?", "Call a law school | Change the menu | Send some workers to help her | Deliver the lunches later than planned", 2, "detail", "", "\"Send their cooks back with him, too. I'll need more hands.\""],
  ]),
  text("p7-70", `
A HOTEL WITHOUT A FRONT DESK

When guests arrive at the Linden in Graz, nobody greets them. There is no desk, no bell and no line. The door opens with a code sent to their phones, and a small light on the floor leads them to their room. --[1]--

Owner Matthias Ebner opened the hotel two years ago in a former shoe factory. He had managed traditional hotels for most of his career and noticed that tired travelers did not want a conversation at midnight. "They wanted a bed," he says. --[2]--

That does not mean that the Linden has no staff. Five "hosts" spend the day in the café on the ground floor, where they recommend museums, fix bicycles and occasionally look after babies. --[3]-- "At other hotels, I spent eighty percent of my day typing," says host Lucia Horvat. "Here, I can actually talk to people, but only when they feel like it."

Not everyone is convinced. Some older guests have found the system confusing, and Mr. Ebner now prints the instructions in large letters and sends them by mail to anybody who asks. --[4]-- He is also planning a second hotel, in Linz. It will have a bell, he says, "just for fun."`, [
    ["What is the main topic of the article?", "The history of a shoe factory | How to choose a hotel in Graz | A hotel that does things differently | A problem with a new telephone system", 2, "main_idea", "", "Khách sạn không có quầy lễ tân."],
    ["What did Mr. Ebner learn from his earlier jobs?", "Guests arriving late want to rest. | Hotels need larger cafés. | Travelers enjoy meeting new people. | Older guests travel more often.", 0, "detail", "", "Khách mệt lúc nửa đêm không muốn trò chuyện, họ muốn cái giường."],
    ["What does Ms. Horvat like about her job?", "She does not have to work at night. | She can bring her baby to work. | She earns more than before. | She has more time for guests.", 3, "inference", "", "Trước kia 80 phần trăm thời gian là gõ máy, nay cô thật sự trò chuyện được với khách."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"A telephone number is included for those who still prefer a human voice.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "Nối tiếp câu về bản hướng dẫn in chữ lớn gửi qua thư.", 3],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-71", `
[Text 1: Advertisement]
FOR RENT: SHOP SPACE
22 Tanner Street

• 60 square meters on the ground floor, with a large front window
• Storage room and small kitchen at the back
• Two minutes from the bus station, opposite the public library
• $1,450 a month; electricity not included
• Available from April 1; one-year contract

No restaurants, please. The owner lives upstairs.
To arrange a visit, write to Bernard Achterberg at b.achterberg@tanner.example.

[Text 2: E-mail]
To: Bernard Achterberg
From: Yasmin Karimi
Date: February 18
Subject: 22 Tanner Street

Dear Mr. Achterberg,

I am interested in the space on Tanner Street. I sell secondhand children's books. At the moment I have a stall at the Sunday market, but it is hard to run a business when it depends on the weather. I could not imagine a better neighbor than the one across the street!

I would like to ask about two things. First, I am still under contract for a storage unit until the end of April, so I would prefer to start on May 1. Second, would you allow me to paint the walls? I am thinking of a pale yellow.

I once shared a building with a drum teacher, so I promise that I will be the quietest shop you have ever had. Could I see the space this Friday afternoon?

Yours sincerely,
Yasmin Karimi`, [
    ["What is included in the rent?", "Electricity | A kitchen | Parking | An apartment upstairs", 1, "detail", "", "Có kho và bếp nhỏ phía sau. Tiền điện phải trả riêng."],
    ["Why does the owner probably NOT want a restaurant?", "The kitchen is too old. | There are too many on the street. | The contract is too short. | He lives in the same building.", 3, "inference", "", "\"The owner lives upstairs\": tránh mùi và tiếng ồn."],
    ["What \"neighbor\" does Ms. Karimi refer to in her e-mail?", "The library | The bus station | A drum teacher | Mr. Achterberg", 0, "cross_reference", "", "Cửa hàng nằm đối diện thư viện, rất hợp với tiệm sách thiếu nhi.", 2],
    ["What is suggested about Ms. Karimi's current business?", "It is held indoors. | It sells new books. | It is affected by rain. | It is open every day.", 2, "inference", "", "\"It is hard to run a business when it depends on the weather.\""],
    ["How does Ms. Karimi's request differ from the advertisement?", "She wants to pay less. | She wants to move in later. | She wants a shorter contract. | She wants a larger window.", 1, "cross_reference", "", "Quảng cáo ghi từ 1 tháng 4, cô muốn từ 1 tháng 5.", 2],
  ]),
  text("p7-72", `
[Text 1: Instructions]
GREENLEAF INDOOR GARDEN: GETTING STARTED

1. Fill the tank with water up to the blue line.
2. Drop one plant capsule into each of the six holes.
3. Add one spoon of plant food. Repeat every two weeks.
4. Press the button once for herbs (14 hours of light a day) or twice for flowers (10 hours).

The small lamp on the front shows green when all is well. If it turns red, add water. If it flashes, the light needs to be replaced. Do not place the garden in direct sunlight, as the water may become too warm.

[Text 2: E-mail]
To: help@greenleaf.example
From: Colin Maddox
Date: November 30
Subject: Sad basil

Hello,

My wife gave me one of your gardens for my birthday on November 2. I planted basil in all six holes, and at first everything grew beautifully. Now the leaves are pale and the plants have stopped growing.

I have followed the instructions carefully. The tank is full, and the lamp on the front is green. I pressed the button twice, and the light comes on every morning. I added plant food on the first day and again on November 16. The garden is in a dark corner of our kitchen, far from the window.

What am I doing wrong? I make an excellent tomato soup, and it is nothing without basil.

Regards,
Colin Maddox`, [
    ["How often should plant food be added?", "Every day | Once a week | Every two weeks | Once a month", 2, "detail", "", "\"Repeat every two weeks.\""],
    ["What does a red lamp mean?", "The garden needs water. | The light is broken. | The plants are ready. | The room is too warm.", 0, "detail", "", "\"If it turns red, add water.\""],
    ["What is most likely causing Mr. Maddox's problem?", "He used too many capsules. | He forgot the plant food. | He put the garden in the sun. | He chose the wrong setting.", 3, "cross_reference", "", "Húng quế là rau gia vị, phải nhấn một lần (14 giờ sáng). Anh nhấn hai lần nên chỉ có 10 giờ.", 3],
    ["What is true about Mr. Maddox?", "He bought the garden for his wife. | He received the garden as a present. | He has grown basil at home for many years. | He works as a cook.", 1, "detail", "", "Vợ tặng anh nhân dịp sinh nhật."],
    ["What should Mr. Maddox do on the day he wrote the e-mail?", "Add more plant food | Replace the lamp | Fill the tank | Move the garden to a window", 0, "cross_reference", "", "Bón ngày 2 và 16 tháng 11, hai tuần sau là 30 tháng 11, đúng ngày viết thư.", 3],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-73", `
[Text 1: Web page]
WALKING TOURS OF OLD HARLOW

The Market Walk: food stalls and a cheese cellar. 2 hours, $25. Daily at 10 A.M.
The Bridge Walk: seven bridges and one ghost story. 3 hours, $30. Daily at 2 P.M.
The Night Walk: the old town by lamplight. 90 minutes, $20. Fridays and Saturdays at 9 P.M.

Tours take place in all weather. Groups of ten or more get 10 percent off and can choose their own starting time.
Meet your guide at the fountain in Church Square.

[Text 2: E-mail]
To: tours@oldharlow.example
From: Beth Sorensen
Date: August 14
Subject: Group tour

Hello,

I am organizing a day out for the staff of our dental practice on Saturday, September 6. There will be fourteen of us. We would like to do the walk with the bridges, but we have a table for lunch at one thirty, so we would need to start at ten in the morning instead of the usual time.

One of my colleagues uses crutches at the moment. Are there many steps?

Thank you,
Beth Sorensen

[Text 3: E-mail]
To: Beth Sorensen
From: Hugo Lind
Date: August 15
Subject: Re: Group tour

Dear Ms. Sorensen,

We would be glad to welcome you, and ten o'clock is no problem. I will guide your group myself.

As for the steps, there are forty at the third bridge. However, there is a path around it that takes only five minutes longer, so I suggest that we all go that way. Nobody will miss anything. The ghost, I am told, prefers the path too.

You do not need to pay in advance. I will bring a card reader on the day.

See you at the fountain!
Hugo Lind`, [
    ["What is indicated about the tours?", "They are canceled when it rains. | They all last two hours. | They begin at the same place. | They must be booked by telephone.", 2, "detail", "", "\"Meet your guide at the fountain in Church Square.\""],
    ["How much will each person in Ms. Sorensen's group pay?", "$20 | $25 | $30 | $27", 3, "cross_reference", "", "Tour cầu 30 đô la, nhóm từ mười người giảm 10 phần trăm: 27.", 3],
    ["Why does Ms. Sorensen want an earlier start?", "Her group has a lunch reservation. | It will be too hot in the afternoon. | Some of the group must work. | The night tour is full.", 0, "detail", "", "\"We have a table for lunch at one thirty.\""],
    ["What does Mr. Lind recommend?", "Choosing a shorter tour | Taking a different path at one point | Paying before the tour | Leaving one person behind at the fountain", 1, "detail", "", "Đi đường vòng để tránh bốn mươi bậc thang ở cây cầu thứ ba."],
    ["What is suggested about Ms. Sorensen's colleague?", "He is afraid of ghosts. | He has met Mr. Lind before. | He will be able to join the walk. | He is the owner of the practice.", 2, "cross_reference", "", "Cả nhóm đi đường không có bậc thang nên người chống nạng vẫn tham gia được.", 2],
  ]),
  text("p7-74", `
[Text 1: Article]
LOCAL COMPANY WINS DESIGN PRIZE

DUNFORD (October 2) — A chair that began as a mistake has won one of the country's most important design prizes. The Curve, made by Dunford furniture company Ashby & Wells, was chosen from 640 products.

Designer Noor Aziz was working on a table when a machine bent a piece of wood too far. "I was about to throw it away," she said. "Then I sat on it." The judges praised the chair for its comfort and its price. At $180, it costs less than half of what similar chairs do.

The Curve is available in ash and in walnut. A version for children will follow in the spring.

[Text 2: Online order]
Ashby & Wells — Order 90211
Date: October 9
Customer: Lionel Fry, Fry & Daughters Tea Room

The Curve, ash: 12
The Curve, walnut: 4
Delivery: to the tea room, October 30

Message: We are opening on November 3, so the date is important. Please deliver before 11 A.M., when the street becomes a pedestrian area and trucks cannot get in.

[Text 3: E-mail]
To: Lionel Fry
From: Kirsten Dale, Ashby & Wells
Date: October 11
Subject: Order 90211

Dear Mr. Fry,

Thank you for your order. Since the prize was announced, we have received more orders in a week than we normally do in a year!

I am afraid that we have no more walnut until the middle of November. The other twelve chairs are ready, and our driver will be with you at 9 A.M. on October 30. We could lend you four chairs from our showroom, free of charge, until the rest of your order is ready.

Would that be all right? If so, there is nothing more for you to do.

Best wishes,
Kirsten Dale`, [
    ["How did the idea for the chair come about?", "A customer asked for it. | A machine made an error. | Ms. Aziz copied an old table. | The judges suggested it.", 1, "detail", "", "Máy uốn tấm gỗ quá tay, cô ngồi thử lên."],
    ["What did the judges like about the chair?", "It is not expensive. | It is made for children. | It is easy to repair. | It comes in many colors.", 0, "detail", "", "\"Praised the chair for its comfort and its price.\""],
    ["Why must the chairs be delivered in the morning?", "The tea room opens at 11 A.M. | Mr. Fry has to leave at noon. | The driver works for the company only in the morning. | Trucks cannot use the street later in the day.", 3, "detail", "", "Sau 11 giờ, phố thành khu đi bộ."],
    ["Which chairs will be late?", "All of the chairs | The ash chairs | The walnut chairs | The children's chairs", 2, "cross_reference", "", "Hết gỗ óc chó đến giữa tháng 11. Đơn có bốn chiếc loại này.", 2],
    ["How many chairs will Mr. Fry most likely have when the tea room opens?", "Sixteen | Twelve | Four | Eighteen", 0, "cross_reference", "", "Mười hai ghế gỗ tần bì cộng bốn ghế mượn: mười sáu.", 3],
  ]),
  text("p7-75", `
[Text 1: Memo]
To: All library staff
From: Marguerite Dupont, Head Librarian
Date: January 8
Subject: Volunteers

Thirty-one people have offered to help us this year. Thank you to everyone who told their friends! We have places for them in four programs:

• Story Hour (Saturday mornings): reading to small children
• Home Delivery (weekdays): bringing books to people who cannot leave home; car needed
• Computer Help (Tuesday evenings): one-to-one help with phones and laptops
• Book Repair (any time): quiet work in the basement; training provided

Please interview at least three volunteers each by January 20.

[Text 2: Interview notes]
Interviewer: Femi Adewale
Date: January 15

Name: Walter Janssen
Background: retired electrician; has fixed his neighbors' computers for years
Free: evenings and weekends
Notes: Warm and patient. Says that he is nervous about reading aloud. Does not drive. Asked if there is somewhere to sit during the evening because of his knee.
My suggestion: the obvious one!

[Text 3: Letter]
March 30

Dear Ms. Dupont,

I am 84 years old, and until last month I was afraid of my own telephone. My grandson had put so many things on it that I could not find the button for calling him.

Mr. Janssen sat with me for three evenings. He never once sighed. He threw away what I did not need and wrote the rest on a card in big letters. Last Sunday, I saw my new great-granddaughter in New Zealand on that little screen, and she sneezed at me.

Please tell him that the card is on my refrigerator.

With thanks,
Edith Crowe`, [
    ["What does Ms. Dupont ask the staff to do?", "Find more volunteers | Speak with some volunteers | Repair some books in the basement | Read to small children", 1, "detail", "", "\"Please interview at least three volunteers each by January 20.\""],
    ["Which program did Mr. Adewale most likely suggest for Mr. Janssen?", "Story Hour | Home Delivery | Book Repair | Computer Help", 3, "cross_reference", "", "Ông sửa máy tính giỏi, rảnh buổi tối, ngại đọc to và không lái xe.", 2],
    ["When did Mr. Janssen most likely help Ms. Crowe?", "On Tuesdays | On Saturdays | On Sundays | On Fridays", 0, "cross_reference", "", "Chương trình Computer Help diễn ra tối thứ Ba.", 3],
    ["What does Ms. Crowe suggest about Mr. Janssen when she writes, \"He never once sighed\"?", "He did not speak loudly. | He was in good health for his age. | He was very patient with her. | He worked too quickly.", 2, "inference", "", "Ông không hề tỏ ra sốt ruột.", 2],
    ["What did Ms. Crowe recently do?", "She traveled to New Zealand. | She made a video call. | She bought a new telephone. | She became a volunteer.", 1, "inference", "", "Cô nhìn thấy chắt gái ở New Zealand trên màn hình nhỏ."],
  ]),
];
