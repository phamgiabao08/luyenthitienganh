import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ tám: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam8Part5 = [
  p5(211, "The mayor gave a very ------- answer to the reporter's question.", "honesty|honestly|honest|honesties", 2, "word_form", 1, "Đứng trước danh từ \"answer\" nên cần tính từ."),
  p5(212, "The town has a long ------- of welcoming artists.", "tradition|traditional|traditionally|traditionalist", 0, "word_form", 1, "Sau tính từ \"long\" cần danh từ."),
  p5(213, "Please speak ------- so that everyone in the back can hear you.", "loud enough to|louden|loudness|loudly", 3, "word_form", 1, "Bổ nghĩa cho động từ \"speak\" nên cần trạng từ."),
  p5(214, "Ms. Farrell found the new software surprisingly -------.", "useful|usefully|use|usefulness", 0, "word_form", 2, "\"Find + tân ngữ + tính từ\"."),
  p5(215, "The ------- of the hotel depends mostly on its location.", "succeed|success|successful|successfully", 1, "word_form", 1, "Giữa \"the\" và \"of\" cần danh từ."),
  p5(216, "The chef ------- a new dessert every month since he joined the restaurant.", "creates|created|has created|is creating", 2, "tense", 2, "\"Since he joined\" đi với hiện tại hoàn thành."),
  p5(217, "When we arrived at the station, the last train -------.", "already left|has already left|already leaves|had already left", 3, "tense", 2, "Tàu đi trước lúc chúng tôi đến: quá khứ hoàn thành."),
  p5(218, "The gallery ------- at noon on public holidays.", "opens|open|opening|is opened up", 0, "tense", 1, "Lịch cố định dùng hiện tại đơn, chủ ngữ số ít."),
  p5(219, "The letters ------- by hand to every house in the village last Friday.", "delivered|were delivered|are delivered|have delivered", 1, "voice", 1, "Thư được giao, mốc \"last Friday\": quá khứ đơn bị động."),
  p5(220, "A new playground is ------- behind the school this summer.", "building|built up by|being built|to building", 2, "voice", 2, "Đang được xây: \"is being built\"."),
  p5(221, "Every room in both hotels ------- a view of the mountains.", "have|having|are having|has", 3, "agreement", 2, "\"Every room\" là số ít."),
  p5(222, "The scissors on the desk ------- to Mr. Aldrin.", "belong|belongs|is belonging|has belonged", 0, "agreement", 2, "\"Scissors\" luôn chia số nhiều."),
  p5(223, "We decided ------- until the rain had stopped.", "waiting|wait|to wait|waited", 2, "gerund_infinitive", 1, "\"Decide\" đi với \"to\" + động từ."),
  p5(224, "Ms. Cho finished ------- the invitations just before midnight.", "to write|write|written|writing", 3, "gerund_infinitive", 1, "\"Finish\" đi với danh động từ."),
  p5(225, "The people ------- outside the bakery are waiting for fresh bread.", "stood|standing|stand|to be stood", 1, "participle", 1, "Rút gọn của \"who are standing\"."),
  p5(226, "Mr. Hughes was ------- with the quality of the photographs.", "satisfied|satisfying|satisfy|satisfaction", 0, "participle", 1, "Ông Hughes có cảm giác hài lòng nên dùng đuôi -ed."),
  p5(227, "The bank is located ------- the corner of Main Street and First Avenue.", "in|into|at|over", 2, "preposition", 1, "\"At the corner of\": ở góc đường."),
  p5(228, "Everyone ------- Mr. Diaz has signed the birthday card.", "besides from|except|without|unless", 1, "preposition", 2, "\"Except\": trừ ông Diaz."),
  p5(229, "Our office will be closed ------- the first week of January.", "while|when|as|during", 3, "preposition", 1, "Theo sau là cụm danh từ chỉ khoảng thời gian."),
  p5(230, "------- the hotel was full, we found a room in a private house.", "Since|Despite|So that|Until", 0, "conjunction", 2, "Nêu lý do, theo sau là mệnh đề: \"since\" nghĩa là vì."),
  p5(231, "Neither the soup ------- the salad contains any meat.", "or|nor|and|but", 1, "conjunction", 1, "Cặp \"neither ... nor\"."),
  p5(232, "You should keep the receipt ------- you decide to return the lamp.", "even though|so|in case|whereas", 2, "conjunction", 2, "Phòng khi muốn trả lại đèn."),
  p5(233, "The singer ------- first album sold a million copies will perform here in June.", "who|which|that|whose", 3, "relative_clause", 2, "Theo sau là danh từ \"first album\", chỉ sở hữu."),
  p5(234, "The twins opened the shop by ------- when they were only twenty.", "them|themselves|their|theirs", 1, "pronoun", 1, "\"By themselves\": tự mình."),
  p5(235, "The second test was not as ------- as the first one.", "difficult|more difficult|most difficult|difficulty", 0, "comparison", 1, "\"As + tính từ nguyên mẫu + as\"."),
  p5(236, "If we ------- a taxi, we will be there in ten minutes.", "took|had taken|will take|take", 3, "conditional", 1, "Vế chính dùng \"will\" nên vế \"if\" dùng hiện tại đơn."),
  p5(237, "There is not ------- milk left for everybody's coffee.", "many|few|enough|several", 2, "determiner", 1, "\"Milk\" không đếm được, ý là không đủ."),
  p5(238, "The guide asked us to ------- our shoes before entering the temple.", "remove|replace|repeat|recover", 0, "vocabulary", 1, "\"Remove shoes\": cởi giày."),
  p5(239, "The hospital is looking for nurses who are ------- to work at night.", "careful|willing|similar|familiar", 1, "vocabulary", 1, "\"Willing to\": sẵn lòng."),
  p5(240, "Heavy snow is ------- to fall in the mountains this weekend.", "accepted|excepted|inspected|expected", 3, "vocabulary", 2, "\"Is expected to\": dự kiến sẽ."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam8Reading = [
  // ---------- Part 6 ----------
  text("p6-29", `
To: All tenants
From: Ferndale House Management
Date: July 7
Subject: Water supply

The water in the building ---(1)--- off on Thursday, July 10, between 9 A.M. and 1 P.M. The city is replacing an old pipe under Ferndale Road.

We suggest that you fill a few bottles the evening before. ---(2)--- When the water comes back, please let the cold tap run for two minutes ---(3)--- using it.

If you are at home on Thursday and need help ---(4)--- water upstairs, call Milan at the front desk. He is stronger than he looks.`, [
    ["Chỗ trống (1)", "turns | was turned | has turned | will be turned", 3, "voice", "", "Nước sẽ bị khóa, ngày 10 còn ở phía trước."],
    ["Chỗ trống (2)", "Ferndale Road is popular with cyclists. | You will need them for cooking and for the bathroom. | Bottles can be recycled in the basement on Mondays and Fridays. | The building was finished in 1974.", 1, "sentence_choice", "", "\"Them\" là những chai nước ở câu trước."],
    ["Chỗ trống (3)", "before | until | without | unless", 0, "linking", "", "Xả nước hai phút trước khi dùng."],
    ["Chỗ trống (4)", "carry out | carries | carrying | carried", 2, "word_form", "", "\"Need help doing something\"."],
  ]),
  text("p6-30", `
Dear Ms. Yamada,

Congratulations! Your photograph "Night Bus" has been chosen for the cover of our autumn issue.

Our judges looked at almost two thousand pictures. What they liked most about ---(1)--- was the old man asleep against the window. "I could hear the engine," one of them said. ---(2)---

We would be grateful if you could send us the original file by August 15. The picture will be printed quite large, so a small copy will not be ---(3)---.

We would also like to print a few words about you. Could you tell us ---(4)--- you took the photograph, and where the bus was going?

Best wishes,
Rafael Conti
Window Magazine`, [
    ["Chỗ trống (1)", "you | yours | your | yourself", 1, "vocabulary", "", "\"Yours\" thay cho \"your photograph\"."],
    ["Chỗ trống (2)", "A payment of $400 will be sent to you in September. | Our magazine does not accept photographs. | Buses in the city run until midnight. | The judges will meet for the first time next week.", 0, "sentence_choice", "", "Người thắng được trả tiền là ý hợp nhất. Các câu còn lại trái với bức thư."],
    ["Chỗ trống (3)", "suitably | suit | suitable | suited to", 2, "word_form", "", "Sau \"will not be\" cần tính từ."],
    ["Chỗ trống (4)", "that | which | what | when", 3, "linking", "", "Hỏi thời điểm chụp: \"when you took the photograph\"."],
  ]),
  text("p6-31", `
WINTERBERG (February 3) — A local baker has found an unusual way to help people get out of bed.

Since January, customers of Vogel's Bakery ---(1)--- been able to order a "wake-up roll." At the time they choose, someone from the bakery rings their doorbell and hands them breakfast, still warm.

"My own son was always late for school," said owner Katrin Vogel. ---(2)--- "Now half the street wants the same thing."

The service costs $30 a month and already has sixty customers. There is ---(3)--- one rule. The door must be opened within a minute. ---(4)---, Ms. Vogel's nephew, who delivers the rolls, is allowed to eat them.`, [
    ["Chỗ trống (1)", "has | have | had | having", 1, "tense", "", "\"Since January\" và chủ ngữ \"customers\" số nhiều: \"have been able\"."],
    ["Chỗ trống (2)", "\"Flour has become very expensive.\" | \"The school is near the river, next to the old post office.\" | \"We close at six in the evening.\" | \"I started ringing the bell with a roll in my hand.\"", 3, "sentence_choice", "", "Giải thích ý tưởng bắt đầu từ cậu con trai hay đi trễ."],
    ["Chỗ trống (3)", "only | once | alone | lonely", 0, "vocabulary", "", "\"There is only one rule\": chỉ có một quy định."],
    ["Chỗ trống (4)", "Similarly | For instance | Otherwise | Moreover", 2, "linking", "", "Nếu không mở cửa kịp thì cháu trai được ăn: \"Otherwise\"."],
  ]),
  text("p6-32", `
To: Conference speakers
From: Adaeze Obi
Subject: A few reminders

Dear speakers,

We look forward to welcoming you on March 21. Please send us your slides no ---(1)--- than March 14 so that we can test them on our equipment.

Each talk should last twenty minutes, ---(2)--- by ten minutes for questions. A small light on the desk will turn yellow when you have two minutes left. ---(3)--- When it turns red, the microphone is switched off. This is not a joke.

If you have any special ---(4)---, such as a higher chair or a larger screen, please let me know this week.

Kind regards,
Adaeze Obi`, [
    ["Chỗ trống (1)", "late | later | latest | lately", 1, "word_form", "", "\"No later than\": chậm nhất là."],
    ["Chỗ trống (2)", "follow | following | to follow | followed", 3, "word_form", "", "\"Followed by\": tiếp theo là mười phút hỏi đáp."],
    ["Chỗ trống (3)", "Please begin to finish at that point. | The lamp was made by a local artist. | Lunch will be served in the garden. | The desk is made of dark wood.", 0, "sentence_choice", "", "Nói việc cần làm khi đèn vàng, trước câu về đèn đỏ."],
    ["Chỗ trống (4)", "need | needing | needs | needy", 2, "word_form", "", "Sau \"any special\" cần danh từ, ví dụ nêu nhiều thứ nên dùng số nhiều."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-106", `
FREE TO A GOOD HOME

One piano. Brown. Heavy. Two keys do not work, but you will only miss them if you play Chopin.

You must collect it yourself from the second floor. There is no elevator. Bring four strong friends, and I will provide the lunch.

Call Agatha at 555-0144 after 6 P.M.`, [
    ["What is true about the piano?", "It is being given away. | It was played by a famous musician. | It is in perfect condition. | It can be delivered.", 0, "detail", "", "\"Free to a good home.\""],
    ["What does Agatha offer?", "Piano lessons | Help with carrying | A meal | A lower price", 2, "detail", "", "\"I will provide the lunch.\""],
  ]),
  text("p7-107", `
Yusuf Demir, 11:20 A.M.
Hi, Clara. I'm outside your house with the washing machine. Nobody's answering.

Clara Holt, 11:21 A.M.
Sorry! I'm next door with my neighbor. Coming now.

Yusuf Demir, 11:22 A.M.
No rush. Is the kitchen at the front or the back?

Clara Holt, 11:23 A.M.
The back. It's easier to go around by the garden. The front hall is very narrow.

Yusuf Demir, 11:24 A.M.
There's a very large dog in the garden.

Clara Holt, 11:25 A.M.
That's Duchess. She's afraid of washing machines.

Yusuf Demir, 11:26 A.M.
I'll wait for you, if you don't mind.`, [
    ["Why does Ms. Holt suggest using the garden?", "The front door is locked. | The machine may not fit through the hall. | The kitchen floor is wet. | Her neighbor is asleep in the front room.", 1, "inference", "", "\"The front hall is very narrow.\""],
    ["At 11:26 A.M., why does Mr. Demir most likely write, \"I'll wait for you\"?", "He arrived too early. | He needs help with the machine. | He would like to meet the neighbor. | He is nervous about the dog.", 3, "speaker_intent", "", "Anh ngại vào vườn một mình khi có con chó rất to."],
  ]),
  text("p7-108", `
ELMTREE BOOKS
Our Reading Card

Buy ten books, and your eleventh is on us!
Ask for a card at the counter. We will stamp it each time you buy a book.

• The free book may cost up to $15.
• Secondhand books and magazines do not count.
• Cards do not expire. (One customer took nineteen years. We were very proud.)

Lost your card? We are sorry, but we cannot replace the stamps.`, [
    ["What can a customer receive after buying ten books?", "A reading lamp | A discount of 15 percent | A free book | A free magazine", 2, "detail", "", "\"Your eleventh is on us\": cuốn thứ mười một được tặng."],
    ["What is stated about the cards?", "They can be used for an unlimited time. | They cost $15. | They can be replaced if they are lost. | They are only for secondhand books and magazines.", 0, "not_true", "", "\"Cards do not expire.\""],
  ]),
  text("p7-109", `
To: Henrik Dahl
From: Lucia Romano, Human Resources
Date: May 20
Subject: Your first day

Dear Henrik,

We are very happy that you are joining us on Monday, June 2. Here is some information to help you on your first day.

Please come to the main entrance at 9:30 A.M., and ask for me. The rest of the team starts at 8:30, but I would like your desk to be ready when you walk in. You will need your passport or another form of identification, because we have to make a badge for you.

At noon, your new colleagues will take you to lunch. They have been arguing about the restaurant since last week. In the afternoon, Tariq will show you our computer system. He explains things very well, but he speaks quickly, so do not be afraid to stop him.

You can park in the visitors' area until your badge is ready.

Best,
Lucia`, [
    ["Why is Mr. Dahl asked to come at 9:30?", "The building opens at that time. | His colleagues will be in a meeting. | His workplace needs to be prepared. | His train arrives at 9:00.", 2, "detail", "", "\"I would like your desk to be ready when you walk in.\""],
    ["What should Mr. Dahl bring?", "Something that shows who he is | A photograph for his badge | A computer | Money for lunch with colleagues", 0, "detail", "", "\"Your passport or another form of identification.\""],
    ["What does Ms. Romano say about Tariq?", "He chose the restaurant. | He started working last week. | He will give Mr. Dahl a badge. | He talks fast.", 3, "detail", "", "\"He explains things very well, but he speaks quickly.\""],
  ]),
  text("p7-110", `
THE SHARED FREEZER: HOUSE RULES

1. Label everything with your name and the date. "Mystery box" is not a label.
2. After three months, food without a date will be thrown away on the first Sunday.
3. Each apartment has one shelf. If yours is full, ask a neighbor before you use theirs.
4. Please close the door firmly. In June, it was left open overnight, and we all had to eat fish for two days.
5. If you take the last ice pack, put a new one in.

Suggestions? Write them on the pad on the door.
New this month: a shelf marked "Help yourself." If you have cooked too much, leave some there. Marie's lentil soup lasted four minutes.`, [
    ["What happens to food that has no date?", "It is moved to another shelf. | It is eventually thrown out. | It is given to neighbors. | It is labeled by the manager.", 1, "detail", "", "Sau ba tháng, đồ không ghi ngày bị bỏ vào Chủ nhật đầu tháng."],
    ["Why did residents eat fish for two days in June?", "A neighbor had caught too many. | It was a tradition in the building every summer. | A shop was closed. | The freezer had stopped being cold.", 3, "inference", "", "Cửa mở suốt đêm nên cá rã đông, phải ăn cho hết."],
    ["What is suggested about Marie's soup?", "It was very popular. | It was too hot to eat. | It was left there by mistake. | It was old.", 0, "inference", "", "\"Lasted four minutes\": bốn phút đã hết sạch."],
  ]),
  text("p7-111", `
OUR CITY IN NUMBERS: The Lost Property Office

Last year, 21,400 objects were handed in at the city's lost property office. Umbrellas came first, with 3,900, followed by single gloves. Nobody has ever been able to explain why it is almost always the left one.

About forty percent of the objects are collected by their owners. Telephones go home fastest, usually within a day. Musical instruments take the longest. "I think that people are ashamed," says Pavel Novak, who has run the office for sixteen years. "How do you lose a cello?"

After six months, objects that nobody has claimed are sold at an auction. The most valuable thing last year was a painting, which had been left on a bus. It brought in $7,000, and the money paid for new benches at eleven bus stops.

What has Mr. Novak himself lost? "Only my keys," he says. "Twice. In here."`, [
    ["What is the most common lost object?", "Gloves | Telephones | Umbrellas | Keys", 2, "detail", "", "\"Umbrellas came first, with 3,900.\""],
    ["What does Mr. Novak suggest about people who lose instruments?", "They wait because they are embarrassed. | They are usually professional musicians. | They buy new ones quickly. | They call the office every day.", 0, "inference", "", "\"I think that people are ashamed.\""],
    ["What happened to the painting?", "It was returned to its owner. | It is hanging in the office of Mr. Novak now. | It was damaged on a bus. | It was sold to pay for something useful.", 3, "detail", "", "Bán đấu giá 7.000 đô la, dùng làm ghế ở mười một trạm xe buýt."],
  ]),
  text("p7-112", `
To: Residents of Quayside
From: Quayside Community Group
Date: April 30
Subject: Our street party

Dear neighbors,

The city has given us permission to close Quay Street to cars on Saturday, June 14, from noon until 10 P.M. --[1]--

We have already found a band, two barbecues and a man who can walk on his hands. --[2]-- What we do not have is enough tables. If you own one that can be carried, please tell Ingrid at number 31.

Each household is asked to bring one dish to share. To avoid having thirty potato salads, as we did last year, please write what you plan to make on the list in the window of the bakery. --[3]--

Cars must be moved from the street by 10 A.M. on the day of the party. --[4]-- The school has kindly offered its parking area for the weekend.

See you there!`, [
    ["What are residents asked to lend?", "Tables | Barbecues | Musical instruments | Cars", 0, "detail", "", "\"What we do not have is enough tables.\""],
    ["Why should people use the list at the bakery?", "To buy bread for the party | To vote for a band | To make sure there are different dishes | To reserve a parking space at the school", 2, "detail", "", "Tránh cảnh ba mươi món salad khoai tây như năm ngoái."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Any that are still there will be towed away at the owner's expense.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "\"Any\" là những chiếc xe chưa dời khỏi phố trước 10 giờ.", 2],
  ]),
  text("p7-113", `
HOW I LEARNED TO SWIM AT FIFTY-TWO

I grew up a hundred meters from the sea and could not swim. In my village, this was a secret that everybody knew.

Last spring, my granddaughter asked me why I always stayed on the beach with the bags. I told her that someone had to watch them. She looked at the bags and then at me. "They're not going anywhere, Grandpa," she said.

I signed up for lessons the next day. The others in the group were six years old. We wore the same yellow caps. When I put my face in the water for the first time, they clapped.

It took me eleven weeks to swim across the pool. In August, I went into the sea with my granddaughter. The bags stayed on the beach by themselves, and nothing happened to them.

— Giorgos P.`, [
    ["Why did Giorgos stay on the beach in the past?", "He preferred to read. | He was unable to swim. | He had to work there. | He did not like the cold.", 1, "inference", "", "Trông túi chỉ là cái cớ, thật ra ông không biết bơi."],
    ["What did his granddaughter mean when she said, \"They're not going anywhere\"?", "She wanted to go home. | She had lost her bag. | She thought the bags were too heavy. | She did not believe his excuse.", 3, "inference", "", "Túi không tự đi đâu được, nên không cần ai trông.", 2],
    ["What is suggested about the swimming lessons?", "Most of the students were children. | They took place in the sea. | They lasted for a year. | They were taught by his granddaughter.", 0, "detail", "", "\"The others in the group were six years old.\""],
  ]),
  text("p7-114", `
Amara Eze (8:45 A.M.) Good morning. The wedding cake for the Lind family is finished. Three floors, sugar flowers, no nuts.

Felix Baum (8:47 A.M.) It's beautiful. How are we going to get it out of the kitchen?

Amara Eze (8:48 A.M.) What do you mean?

Felix Baum (8:49 A.M.) I've just measured the door. The cake is four centimeters wider.

Amara Eze (8:50 A.M.) Oh no. I built it on the big board so that it wouldn't move in the van.

Sana Malik (8:52 A.M.) Can we take the door off?

Felix Baum (8:53 A.M.) It's the frame that's the problem, not the door.

Sana Malik (8:55 A.M.) What about the window? It's nearly two meters wide, and we're on the ground floor.

Amara Eze (8:56 A.M.) Sana, I could kiss you. Felix, can you bring the van around to the back?

Felix Baum (8:57 A.M.) On my way. I'll put some blankets on the wall outside.

Amara Eze (8:58 A.M.) Nobody sneeze until this is over.`, [
    ["What problem do the people have?", "A cake is too large for a door. | A cake contains nuts. | A van will not start. | A wedding has been moved to an earlier time.", 0, "main_idea", "", "Bánh rộng hơn khung cửa bốn phân."],
    ["Why did Ms. Eze use a big board?", "The customer asked for it. | The smaller one was broken. | She wanted to keep the cake steady. | She needed space for the flowers.", 2, "detail", "", "\"So that it wouldn't move in the van.\""],
    ["At 8:56 A.M., what does Ms. Eze most likely mean when she writes, \"Sana, I could kiss you\"?", "She is saying goodbye. | She is very grateful for an idea. | She will see Sana at the wedding. | She is sorry about a mistake.", 1, "speaker_intent", "", "Sana nghĩ ra cách đưa bánh qua cửa sổ."],
    ["What will Mr. Baum do next?", "Take a door off | Measure a window | Clean the kitchen | Move a vehicle", 3, "detail", "", "Anh đưa xe tải nhỏ ra phía sau nhà."],
  ]),
  text("p7-115", `
A SCHOOL WITHOUT BELLS

At Lindenhof Secondary School, nothing rings. The bells were switched off in 2022, after a broken one had rung for six hours during an exam. "It was the worst day of my career," says principal Dorothea Kern. "The next morning, it was the best idea." --[1]--

Without bells, she thought, the students would arrive late for every class. She was prepared to try it for one week. Instead, the hallways became calmer. With nothing to tell them that it was time to run, people walked. --[2]--

A study by the University of Kassel has since compared Lindenhof with four similar schools. Students at Lindenhof were late no more often than others. Teachers, however, reported far fewer headaches. --[3]--

Not everything is perfect. On the first warm day of spring, a history class sat under a tree and discussed the Romans until a quarter past five. --[4]-- "Their parents called me," says Ms. Kern. "I told them that it was the nicest complaint I had ever received."`, [
    ["Why were the bells switched off?", "Parents complained about the noise. | One of them did not work properly. | They were too expensive to repair. | A university asked for a test.", 1, "detail", "", "Một chiếc chuông hỏng kêu suốt sáu tiếng giữa kỳ thi."],
    ["What had Ms. Kern expected to happen without bells?", "Teachers would be happier. | The hallways would be quieter. | Exams would take longer. | Students would not be on time.", 3, "detail", "", "\"The students would arrive late for every class.\""],
    ["What did the study find?", "Teachers at Lindenhof felt better than others. | Students at Lindenhof got better grades. | Students at other schools walked more slowly in the hallways. | Lindenhof is smaller than similar schools.", 0, "detail", "", "\"Teachers ... reported far fewer headaches.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Nobody had noticed that school had ended two hours earlier.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "Nối tiếp chuyện lớp sử ngồi dưới gốc cây đến năm giờ mười lăm.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-116", `
[Text 1: Brochure]
MOUNTAIN RAILWAY: FOUR WAYS TO TRAVEL

Day Ticket: up and down once, $38
Sunrise Ticket: first train at 5:10 A.M., breakfast at the top, $62 (June to August only)
Hiker Ticket: up by train, down on foot, $24
Family Ticket: two adults and up to three children under 14, up and down once, $90

Trains leave every thirty minutes from 8 A.M. The trip takes forty minutes. Sit on the right on the way up for the best view of the lake.
Dogs travel free. Goats do not.

[Text 2: E-mail]
To: tickets@mountainrailway.example
From: Philippa Grey
Date: September 3
Subject: Saturday

Hello,

My husband and I are coming on Saturday with our two daughters, who are 12 and 15. We had hoped to see the sunrise from the top, but I have just read your brochure again and see that we are too late in the year.

We would now like to take a normal train at about ten. My husband and my elder daughter want to walk down. I had an operation on my foot in July, so I will come down by train with the younger one.

Which tickets should we buy? I have tried to work it out three times, and I get a different answer each time.

Our dog Biscuit will be coming, too. He is the only one who understands your prices.

Thank you,
Philippa Grey`, [
    ["What is stated about the railway?", "Trains run every half hour. | The trip takes about an hour. | It is closed in the winter. | Breakfast is included with every ticket.", 0, "detail", "", "\"Trains leave every thirty minutes from 8 A.M.\""],
    ["Why can the Greys NOT see the sunrise from the top?", "The first train is full. | The special ticket is not sold in September. | They cannot get up early. | Their dog is not allowed on the train so early.", 1, "cross_reference", "", "Vé Sunrise chỉ có từ tháng 6 đến tháng 8, thư viết ngày 3 tháng 9.", 2],
    ["What is the lowest price the Greys could pay for this trip?", "$90 | $152 | $114 | $124", 2, "cross_reference", "", "Vé gia đình 90 đô la gồm cha mẹ và cô con 12 tuổi. Con lớn 15 tuổi phải mua riêng, đi bộ xuống nên lấy vé Hiker 24: tổng 114. Mua lẻ từng người là 124.", 3],
    ["What is suggested about Ms. Grey?", "She has two sons. | She works for a railway. | She has never been to the top of the mountain before. | She cannot walk long distances at the moment.", 3, "inference", "", "Cô mới mổ chân hồi tháng 7 nên đi tàu xuống."],
    ["What does Ms. Grey imply about the prices?", "They have gone up. | They are complicated. | They are very fair. | They are printed too small.", 1, "inference", "", "Cô tính ba lần ra ba kết quả khác nhau."],
  ]),
  text("p7-117", `
[Text 1: E-mail]
To: All staff
From: Oleg Marin, Office Manager
Date: November 17
Subject: The winter party

Hello, everyone,

This year's winter party will be on Friday, December 12. We have three ideas. Please vote by Friday, November 21.

A. Dinner at the Old Mill: three courses, live music, $45 a person
B. Bowling: two hours, pizza included, $30 a person
C. A cooking evening: we make the food together with a chef, $55 a person

The company will pay up to $40 for each of you. If the winner costs more than that, we will all have to add the difference ourselves.

Partners are welcome, but the company cannot pay for them.

Oleg

[Text 2: E-mail]
To: All staff
From: Oleg Marin
Date: November 24
Subject: Re: The winter party

Hello again,

Thank you for voting. The result was very clear: 31 votes for the cooking evening, 9 for bowling and 4 for dinner. I would like to thank the person who wrote "a nap" on the back of the form.

The chef, Ms. Benedetti, can take no more than forty people. Forty-four of you have voted, but Sven, Lotte, Kwame and Ruth have told me that they will be away on that date. So it fits exactly, but I am afraid that there is no space for partners.

Please tell me by Wednesday if there is anything that you cannot eat. And bring an apron. I have seen how some of you eat soup.

Oleg`, [
    ["What is the purpose of the first e-mail?", "To ask for opinions | To announce a winner | To invite a chef | To collect money", 0, "main_idea", "", "Mời mọi người bỏ phiếu chọn một trong ba ý tưởng."],
    ["How much will each employee pay for the party?", "$5 | $15 | $40 | $55", 1, "cross_reference", "", "Buổi nấu ăn 55 đô la, công ty trả tối đa 40, mỗi người thêm 15.", 3],
    ["What information in the first e-mail is no longer true?", "The date of the party | The amount the company will pay | The number of ideas | The invitation to partners", 3, "cross_reference", "", "Lúc đầu cho mang theo bạn đời, nay hết chỗ.", 2],
    ["Why will some employees miss the party?", "They did not vote. | They do not like cooking. | They will not be in town. | They cannot eat certain foods.", 2, "detail", "", "\"They will be away on that date.\""],
    ["What does Mr. Marin suggest in his last sentence?", "Some people may make a mess. | Soup will not be served. | Aprons will be provided. | Everyone should eat before the party.", 0, "inference", "", "Nói đùa rằng nhiều người ăn súp hay làm đổ nên cần tạp dề.", 2],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-118", `
[Text 1: Advertisement]
SMALL JOBS, BIG SMILES
Ivo Petrov, Handyman

I will fix, hang, build or paint it.
$35 for the first hour, $25 for each hour after that
Materials are extra. I always show you the bill from the shop.
Weekdays 8 A.M. to 6 P.M. Evenings and weekends: add $10 to the total.
No job is too small. I once drove twenty kilometers to change a light bulb.

[Text 2: Text messages]
Saturday, March 8

Delphine Roy, 9:05 A.M.: Hello, Mr. Petrov. My bookshelf fell down last night. I have about four hundred books on the floor and one angry cat. Could you come today?

Ivo Petrov, 9:12 A.M.: Good morning! I can be there at two. Is the wall brick or wood?

Delphine Roy, 9:14 A.M.: Brick, I think. The old screws just came out.

Ivo Petrov, 9:15 A.M.: They were probably too short. I'll bring longer ones. Please don't put anything back until I've seen the wall.

[Text 3: Bill]
Ivo Petrov, Handyman
March 8

Customer: Delphine Roy
Work: repaired wall, put up bookshelf
Time: 3 hours
Materials: screws and wall repair paste, $12 (shop bill attached)
Weekend charge: $10

Total: $______ (Please check my adding! I was better at school with wood than with numbers.)

Note: The cat has decided to live on the top shelf. I did not charge for this.`, [
    ["What is indicated about Mr. Petrov?", "He sells light bulbs. | He works only in the evening. | He accepts very small jobs. | He does not drive.", 2, "detail", "", "\"No job is too small.\""],
    ["Why did the bookshelf probably fall?", "The screws were not long enough. | The wall was made of wood, not brick. | The cat jumped on it. | The books were too large.", 0, "detail", "", "\"They were probably too short.\""],
    ["Why was Ms. Roy charged an extra $10?", "She asked for longer screws. | The job was done on a Saturday. | Mr. Petrov drove twenty kilometers. | Her wall was hard to repair.", 1, "cross_reference", "", "Ngày 8 tháng 3 là thứ Bảy, cuối tuần thêm 10 đô la.", 2],
    ["What should the total on the bill be?", "$97 | $85 | $127 | $107", 3, "cross_reference", "", "Giờ đầu 35, hai giờ sau 2 × 25 = 50, vật liệu 12, cuối tuần 10: tổng 107.", 3],
    ["What does Mr. Petrov ask Ms. Roy to do?", "Feed her cat | Check his calculation | Pay in cash | Return the old screws", 1, "detail", "", "\"Please check my adding!\""],
  ]),
  text("p7-119", `
[Text 1: Article]
NEW LIFE FOR AN OLD RECORD SHOP

HALLAM (May 5) — Spin City, the record shop on Garden Street, will not be closing after all. When owner Bruno Keller, 70, announced in March that he wanted to retire, customers wrote more than three hundred letters. One of them came from Nadira Shah, 26.

"She didn't ask me to stay," said Mr. Keller. "She asked me to teach her."

Ms. Shah will take over on July 1. Until then, she is working beside Mr. Keller every day. She plans to add a small stage and a coffee machine. "But the smell stays," she promised. "Old paper and dust. You can't buy that."

[Text 2: Notice]
SPIN CITY: OPENING NIGHT
Saturday, July 5, 7 P.M.

Live on our new stage:
7:15 The Garden Street Trio (jazz)
8:15 Bruno plays his ten favorite records and tells you why
9:15 Open stage: bring your guitar!

Entry is free. Coffee is $2. Everything in the red boxes is half price until midnight.

[Text 3: Online review]
★★★★★

I bought my first record in this shop in 1988, and I was afraid of what I would find on Saturday. I need not have worried. The floor still creaks.

I missed the jazz because of my train, but I arrived just as Bruno put on record number one. He talked for so long about number four that he never got to number ten. Nobody minded.

I went home with two records from the red boxes ($20 each on the label) and a coffee stain on my shirt. The new owner knows everything. When I asked for something "sad, but not too sad," she found it in eight seconds.

— Conrad W.`, [
    ["What is the article mainly about?", "The closing of a shop | A new owner for a business | A collection of old letters | A concert in a garden", 1, "main_idea", "", "Nadira Shah tiếp quản tiệm đĩa từ Bruno Keller."],
    ["What did Ms. Shah's letter ask for?", "Training | A job for a friend | A lower price | A cup of coffee", 0, "detail", "", "\"She asked me to teach her.\""],
    ["When did Conrad most likely arrive at the shop?", "At about 7:00 | At about 7:15 | At about 8:15 | At about 9:15", 2, "cross_reference", "", "Đến đúng lúc Bruno mở đĩa đầu tiên, theo lịch là 8:15.", 2],
    ["How much did Conrad most likely pay for his records in total?", "$40 | $10 | $42 | $20", 3, "cross_reference", "", "Hai đĩa giá 20, đồ trong hộp đỏ giảm nửa: 2 × 10 = 20.", 3],
    ["Who most likely found the record that Conrad asked for?", "Bruno Keller | A jazz musician | Nadira Shah | Another customer", 2, "cross_reference", "", "\"The new owner\" là Nadira Shah.", 2],
  ]),
  text("p7-120", `
[Text 1: Letter]
Hotel Bellavista
February 10

Dear Dr. Lindgren,

Thank you for choosing the Bellavista for your annual meeting of heart doctors from June 5 to June 8. We have reserved the following:

• 60 single rooms at $110 a night
• The Garden Hall, 9 A.M. to 6 P.M. each day
• Lunch for 60 guests each day at $28 a person

You may change the number of rooms free of charge until May 5. After that date, we must charge for any rooms that are not used.

Yours sincerely,
Matteo Ricci
Events Manager

[Text 2: E-mail]
To: Matteo Ricci
From: Astrid Lindgren
Date: April 28
Subject: Our meeting in June

Dear Mr. Ricci,

Fewer people have signed up than I had hoped. Could you please reduce the number of rooms to 48? We will, however, have several guests from the town who will join us only for the day, so please keep the lunches at 60.

I have a small request. Last year, at a different hotel, lunch was sausages, chips and cream cake every day. You can imagine what a room full of heart doctors had to say about that.

Kind regards,
Astrid Lindgren

[Text 3: Menu]
GARDEN HALL LUNCH, JUNE 5

Tomato and lentil soup
Grilled fish with lemon and green beans
Whole-grain bread
Fresh fruit

Dear guests: The chef would like you to know that there is one plate of cream cake in the kitchen. It is behind the door. He will not tell anyone.`, [
    ["What is the purpose of the letter?", "To confirm a reservation | To advertise a new hotel | To invite a speaker | To ask for a payment", 0, "main_idea", "", "Khách sạn xác nhận phòng, hội trường và bữa trưa đã giữ."],
    ["Why does Dr. Lindgren NOT have to pay for the rooms she no longer needs?", "She is a regular guest. | The hotel made a mistake. | She wrote before the deadline. | Other guests will use them.", 2, "cross_reference", "", "Hạn đổi miễn phí là 5 tháng 5, cô viết ngày 28 tháng 4.", 2],
    ["Why does Dr. Lindgren need more lunches than rooms?", "Some doctors eat twice. | Some guests live nearby. | Lunch is free for families. | The hotel requires it.", 1, "detail", "", "Khách trong thị trấn chỉ đến trong ngày."],
    ["What does Dr. Lindgren imply about last year's lunches?", "They were too expensive. | They arrived late. | They were very popular. | They were not healthy.", 3, "inference", "", "Xúc xích, khoai chiên, bánh kem, cho cả phòng bác sĩ tim mạch."],
    ["What is suggested about the hotel's chef?", "He understood the request and has a sense of humor. | He used to be a doctor. | He refused to change the menu that he had planned. | He works only in June.", 0, "cross_reference", "", "Thực đơn rất lành mạnh, kèm lời nhắn đùa về đĩa bánh kem giấu sau cửa.", 2],
  ]),
];
