import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười ba: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam13Part5 = [
  p5(361, "The hotel's ------- location makes it popular with business travelers.", "convenience|conveniently|convenient|conveniences", 2, "word_form", 1, "Đứng trước danh từ \"location\" nên cần tính từ."),
  p5(362, "Ms. Ortega answered every question -------.", "patiently|patient|patience|patients", 0, "word_form", 1, "Bổ nghĩa cho động từ \"answered\" nên cần trạng từ."),
  p5(363, "The company is known for the ------- of its products.", "reliable|reliably|rely|reliability", 3, "word_form", 1, "Sau \"the\" và trước \"of\" cần danh từ."),
  p5(364, "Please make ------- to the attached floor plan.", "refer|reference|referred|referring", 1, "word_form", 2, "Cụm \"make reference to\": tham khảo, cần danh từ."),
  p5(365, "The new software is far more ------- than the version we used before.", "effect|effectively|effective|effectiveness", 2, "word_form", 1, "Sau \"is far more\" cần tính từ."),
  p5(366, "Mr. Lund ------- for the company for twelve years when he became its president.", "had worked|has worked|works|will work", 0, "tense", 3, "Việc kéo dài đến một mốc trong quá khứ: quá khứ hoàn thành."),
  p5(367, "The train to Bergen ------- at 6:45 every morning.", "leaving|leave|has left|leaves", 3, "tense", 1, "Lịch cố định, \"every morning\": hiện tại đơn, chủ ngữ số ít."),
  p5(368, "By next Friday, the painters ------- all the offices on the third floor.", "finished|will have finished|have finished|are finishing", 1, "tense", 2, "\"By next Friday\": tương lai hoàn thành."),
  p5(369, "All visitors ------- to sign in at the front desk.", "require|are requiring|are required|have required", 2, "voice", 1, "Khách được yêu cầu: bị động."),
  p5(370, "The missing documents ------- in a cabinet yesterday afternoon.", "were found|found|have found|are found", 0, "voice", 1, "Tài liệu được tìm thấy, có \"yesterday\": quá khứ đơn bị động."),
  p5(371, "Everyone in the two teams ------- invited to the opening.", "were|are|have been|was", 3, "agreement", 2, "\"Everyone\" chia số ít."),
  p5(372, "A number of customers ------- asked about the new model.", "has|have|is|was", 1, "agreement", 3, "\"A number of\" + danh từ số nhiều: động từ số nhiều."),
  p5(373, "Would you mind ------- the door when you leave?", "lock|to lock|locking|locked", 2, "gerund_infinitive", 1, "\"Mind\" đi với danh động từ."),
  p5(374, "The supplier promised ------- the missing parts by Monday.", "to send|sending|send|sent", 0, "gerund_infinitive", 1, "\"Promise\" đi với \"to\" + động từ."),
  p5(375, "The train ------- at platform four goes to Hamburg.", "stands|stood|stand|standing", 3, "participle", 2, "Rút gọn của \"which is standing\"."),
  p5(376, "We were ------- to learn that sales had doubled.", "surprising|surprised|surprise|surprisingly", 1, "participle", 1, "Người có cảm giác nên dùng đuôi -ed."),
  p5(377, "The offices will be closed ------- December 24 to January 2.", "since|between|from|during", 2, "preposition", 1, "\"From ... to ...\": từ ngày nào đến ngày nào."),
  p5(378, "Ms. Kaya is responsible ------- the company's advertising budget.", "for|of|to|with", 0, "preposition", 1, "\"Responsible for\": chịu trách nhiệm về."),
  p5(379, "The café is directly ------- from the main entrance of the park.", "over|next|along|across", 3, "preposition", 2, "\"Across from\": đối diện."),
  p5(380, "The flight was delayed, ------- we still arrived in time for the meeting.", "so|yet|or|because", 1, "conjunction", 2, "Hai ý đối lập: trễ nhưng vẫn kịp; \"yet\" nghĩa là \"nhưng\"."),
  p5(381, "Please check your seat number ------- you enter the theater.", "during|despite|before|until", 2, "conjunction", 1, "Kiểm tra số ghế trước khi vào."),
  p5(382, "------- of the rain, the outdoor concert will go ahead.", "Regardless|Although|Because|Even", 0, "conjunction", 2, "\"Regardless of\": bất kể; mưa mà buổi diễn vẫn diễn ra."),
  p5(383, "The town ------- we opened our first store has changed a great deal.", "which|what|when|where", 3, "relative_clause", 2, "Chỉ nơi chốn, sau đó là mệnh đề đủ chủ ngữ và tân ngữ."),
  p5(384, "A friend of ------- recommended this restaurant to us.", "my|mine|me|myself", 1, "pronoun", 2, "\"A friend of mine\": một người bạn của tôi."),
  p5(385, "Of the two proposals, the second one is the -------.", "cheap|cheapest|cheaper|more cheap", 2, "comparison", 3, "So sánh giữa hai thứ: \"the cheaper\"."),
  p5(386, "If the office ------- closer to the station, more people would come by train.", "were|is|will be|has been", 0, "conditional", 2, "Điều kiện không có thật ở hiện tại: \"were\"."),
  p5(387, "There is not ------- time left to change the program.", "many|few|several|much", 3, "determiner", 1, "\"Time\" không đếm được, câu phủ định: \"much\"."),
  p5(388, "The technician will ------- the new lights on Thursday.", "invite|install|insist|invest", 1, "vocabulary", 1, "\"Install the lights\": lắp đèn."),
  p5(389, "Our staff will be happy to ------- you with your luggage.", "attend|arrange|assist|assign", 2, "vocabulary", 1, "\"Assist someone with\": giúp ai việc gì."),
  p5(390, "Members can cancel at any time without paying a -------.", "penalty|reward|salary|profit", 0, "vocabulary", 2, "\"Penalty\": tiền phạt."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam13Reading = [
  // ---------- Part 6 ----------
  text("p6-49", `
To: All employees
From: Piotr Zielinski, IT
Date: October 13
Subject: New passwords

On Monday, October 20, every employee will have to choose a new password. When you turn on your computer, a window ---(1)--- automatically. Simply follow the instructions.

Your new password must have at least twelve characters. It should not contain your name or your birthday, as these can be guessed ---(2)---. A short sentence that only you know is a good choice.

---(3)--- Our team will never ask for it, either by telephone or by e-mail.

If you have any ---(4)---, call us at extension 77.`, [
    ["Chỗ trống (1)", "opened | has opened | opening | will open", 3, "tense", "", "Việc xảy ra vào ngày 20 sắp tới nên dùng tương lai."],
    ["Chỗ trống (2)", "easy | easily | ease | easier", 1, "word_form", "", "Bổ nghĩa cho \"can be guessed\" nên cần trạng từ."],
    ["Chỗ trống (3)", "Do not share your password with anyone. | Your computer will be replaced next month. | The IT office has moved to the first floor. | Long sentences are often difficult to read.", 0, "sentence_choice", "", "Câu sau: đội IT không bao giờ hỏi \"it\", tức mật khẩu."],
    ["Chỗ trống (4)", "accidents | decisions | difficulties | permissions", 2, "vocabulary", "", "\"Have any difficulties\": gặp khó khăn."],
  ]),
  text("p6-50", `
Dear Mr. Bellini,

I am writing about the dining table that I ordered from your store on February 2. It ---(1)--- yesterday, and I am very happy with the quality of the wood.

Unfortunately, one of the four legs is about a centimeter shorter than the others. ---(2)--- I have put a book under it for now, but this is hardly a long-term solution.

Could you please send me a new leg? I would be able to change it ---(3)---, since I have the necessary tools.

I have attached a photograph ---(4)--- shows the problem clearly.

Sincerely,
Agatha Quill`, [
    ["Chỗ trống (1)", "delivers | was delivered | will be delivered | delivering", 1, "voice", "", "Bàn được giao hôm qua: quá khứ đơn bị động."],
    ["Chỗ trống (2)", "The chairs are from a different store. | Your store was easy to find. | As a result, the table is not stable. | I usually have dinner at seven.", 2, "sentence_choice", "", "Hệ quả của chân ngắn; câu sau nói tạm kê cuốn sách."],
    ["Chỗ trống (3)", "myself | me | my own | mine", 0, "vocabulary", "", "Tự mình thay: đại từ phản thân."],
    ["Chỗ trống (4)", "who | what | where | that", 3, "linking", "", "Đại từ quan hệ thay cho \"a photograph\", làm chủ ngữ của \"shows\"."],
  ]),
  text("p6-51", `
HALDEN (June 5) — Visitors to Halden will soon be able to see the town from above. The town council has approved plans ---(1)--- an old water tower into a public viewing platform.

The tower, which is 42 meters high, has not been used since 1994. ---(2)--- Instead, the council held a competition for ideas. The winning design includes a glass elevator and a small café.

Work will begin in August and is expected to be ---(3)--- by next May. The project will cost two million dollars, half of which will be paid by local ---(4)---.`, [
    ["Chỗ trống (1)", "turned | turns | to turn | turn", 2, "word_form", "", "\"Plans to\" + động từ: kế hoạch để làm gì."],
    ["Chỗ trống (2)", "Water is an important resource. | The council meets twice a month. | Many tourists arrive by train. | At first, there were plans to tear it down.", 3, "sentence_choice", "", "\"Instead\" ở câu sau: lúc đầu định phá bỏ."],
    ["Chỗ trống (3)", "complete | completely | completion | completing", 0, "word_form", "", "Sau \"to be\" cần tính từ: hoàn thành."],
    ["Chỗ trống (4)", "businessmen's | businesses | business | busy", 1, "vocabulary", "", "Các doanh nghiệp địa phương: danh từ số nhiều."],
  ]),
  text("p6-52", `
Welcome to Lakeside Campground! We hope that you will enjoy your stay.

Quiet hours are from 10 P.M. to 7 A.M. During this time, please keep your voices low and ---(1)--- your music.

Fires are allowed only in the stone circles. Never leave a fire ---(2)--- nobody is watching it. ---(3)---

Food should be kept in your car or in the metal boxes provided. The raccoons in this area are clever, and they are ---(4)--- hungry.

If you need anything, you will find us in the wooden house next to the gate.`, [
    ["Chỗ trống (1)", "turn off | turning off | turned off | to turn off", 0, "word_form", "", "Song song với \"keep\" trong câu mệnh lệnh."],
    ["Chỗ trống (2)", "unless | so | but | if", 3, "linking", "", "Đừng để lửa cháy nếu không ai trông."],
    ["Chỗ trống (3)", "Stone houses are cool in summer. | Our gate closes at sunset. | Pour water on it before you go to sleep. | Firewood is usually heavier than it looks.", 2, "sentence_choice", "", "\"It\" là đống lửa vừa nói ở câu trước."],
    ["Chỗ trống (4)", "ever | always | yet | once", 1, "vocabulary", "", "\"Always hungry\": lúc nào cũng đói."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-181", `
OAKFIELD PUBLIC POOL

The outdoor pool will open for the season on Saturday, May 24. Admission is free on the first weekend.

Season tickets are on sale now at the town hall. Buy one before May 24 and save $15.

Swimming lessons for adults begin on June 2. To register, call 555-0163.`, [
    ["What will happen on May 24?", "Swimming lessons will start. | Season tickets will become cheaper. | Visitors can swim at no cost. | The town hall will be closed.", 2, "detail", "", "\"Admission is free on the first weekend.\""],
    ["How can people sign up for lessons?", "By telephone | On a Web site | At the town hall | At the pool", 0, "detail", "", "\"To register, call 555-0163.\""],
  ]),
  text("p7-182", `
Bruno Kessler, 2:12 P.M.
Hi, Amara. The buyer's here to look at the van. Where are the papers?

Amara Diallo, 2:13 P.M.
In my desk, second drawer. It's locked, though.

Bruno Kessler, 2:14 P.M.
And the key?

Amara Diallo, 2:15 P.M.
You're not going to like this.

Bruno Kessler, 2:15 P.M.
It's in your bag.

Amara Diallo, 2:16 P.M.
On a train to Lyon. But I took photos of everything last week. I'll send them now. He can see the originals on Monday.`, [
    ["At 2:15 P.M., what does Ms. Diallo most likely mean when she writes, \"You're not going to like this\"?", "The van has been damaged. | She has bad news about a key. | The buyer has changed his mind. | She does not want to sell the van.", 1, "speaker_intent", "", "Chìa khóa ở trong túi cô, mà cô đang trên tàu."],
    ["What will Ms. Diallo do next?", "Return to the office | Open a drawer | Meet the buyer in Lyon | Send some pictures", 3, "detail", "", "\"I took photos of everything last week. I'll send them now.\""],
  ]),
  text("p7-183", `
GREEN THUMB GARDEN CENTER
Customer Club

Join for free and receive:
• 10 percent off all plants, every day
• a birthday present
• our spring and autumn magazine

Collect one stamp for every $20 that you spend. Ten stamps are worth a $15 gift card.

Just show this card at the cash register. If you lose it, we can find you by your telephone number.`, [
    ["What is stated about the club?", "It costs $20 to join. | It is only for new customers. | It publishes a magazine every month. | It gives a discount on plants.", 3, "detail", "", "\"10 percent off all plants, every day.\""],
    ["How much must a member spend to get a gift card?", "$15 | $150 | $200 | $20", 2, "detail", "", "Mười con tem × 20 đô la = 200 đô la.", 2],
  ]),
  text("p7-184", `
To: Vivian Osborne
From: Leon Achterberg, Achterberg Roofing
Date: September 8
Subject: Your roof

Dear Ms. Osborne,

I inspected your roof this morning while you were at work. Your neighbor kindly let me into the garden.

The storm has broken eleven tiles on the north side. Rain has not yet reached the wood underneath, but it will if nothing is done soon. I have covered the area with a plastic sheet at no charge.

I can replace the tiles next Tuesday or Wednesday. The work will take about three hours and cost $380. As your tiles are no longer produced, the new ones will be slightly darker. From the street, you will not notice it.

Please tell me which day you prefer. You do not have to be at home.

Best regards,
Leon Achterberg`, [
    ["How did Mr. Achterberg get into the garden?", "Ms. Osborne gave him a key. | A neighbor helped him. | He climbed over a wall. | The gate had been left open.", 1, "detail", "", "\"Your neighbor kindly let me into the garden.\""],
    ["What has Mr. Achterberg already done?", "He has protected the roof from rain. | He has ordered some new wood. | He has replaced eleven tiles. | He has sent a bill for the plastic sheet.", 0, "detail", "", "Phủ tấm nhựa lên chỗ hỏng, không tính tiền."],
    ["What does Mr. Achterberg say about the new tiles?", "They are stronger than the old ones. | They will arrive on Wednesday. | They will have a different color. | They must be paid for in advance.", 2, "detail", "", "\"The new ones will be slightly darker.\""],
  ]),
  text("p7-185", `
RULES FOR THE COMPANY LIBRARY

You may borrow up to five books at a time. Write the title, your name and the date on the yellow card inside the book, and leave the card in the box on the shelf.

Books should be returned after four weeks. If you need more time, just write a new date on the card. Nobody will send you a reminder, so please think of the person who may be waiting.

Magazines and dictionaries must stay in the room.

Would you like us to buy a certain book? Put your suggestion in the green folder. We order new titles on the first Monday of every month and can spend $200 each time.

There is no coffee machine in the library. This is not a mistake.`, [
    ["What should employees do if they want to keep a book longer than four weeks?", "Pay a small amount | Speak to a librarian | Change the date on a card | Wait for a reminder", 2, "detail", "", "\"Just write a new date on the card.\""],
    ["What may NOT be taken out of the library?", "Dictionaries | New books | Books in the green folder | Books that are waiting to be returned", 0, "not_true", "", "\"Magazines and dictionaries must stay in the room.\""],
    ["What does the last paragraph suggest?", "A machine will be bought soon. | The coffee machine has been broken for weeks. | The library is open during lunch. | Drinking coffee there is not wanted.", 3, "inference", "", "\"This is not a mistake\": cố ý không đặt máy.", 2],
  ]),
  text("p7-186", `
WHY YOUR JACKET SMELLS OF THE SEA

In the harbor of Vigo, fishing boats bring back more than fish. They also bring back nets, many of them hundreds of meters long, that have been lost or thrown into the water. Until 2018, there was no place for them. Today, there is a hall behind the fish market where eleven people wash, sort and cut them.

The clean pieces go to a factory in the north, where they are melted and turned into thread. Ten kilometers of net make enough thread for about eight hundred jackets. The clothing company Marea sells them in fourteen countries.

Captains receive no money for the nets, only a flag with a blue whale. "I expected them to laugh," says founder Iria Castro. "Now they call me if they don't get one." More than two hundred boats carry the flag.

The jackets do not really smell of the sea. But so many customers ask that Marea has printed the answer on the label.`, [
    ["What is the article mainly about?", "A new way to catch fish | Clothes made from old nets | A competition between captains | The history of a harbor", 1, "main_idea", "", "Lưới cũ được tái chế thành áo khoác."],
    ["What do captains get for bringing in nets?", "A jacket | A sum of money | A free meal | A flag", 3, "detail", "", "\"Only a flag with a blue whale.\""],
    ["What does Ms. Castro suggest about the captains?", "They are proud to take part. | They want to be paid. | They made fun of her idea at first. | They seldom call her.", 0, "inference", "", "Ai chưa có cờ thì gọi điện hỏi.", 2],
  ]),
  text("p7-187", `
To: All staff at Bramley's Department Store
From: Constance Okoro, Store Manager
Date: November 10
Subject: Gift wrapping

Dear colleagues,

From December 1, we will wrap gifts for our customers at two tables near the main entrance. --[1]-- Last year, the line was so long that it reached the shoe department, so this time, we are doing a few things differently.

First, there will be a number system. Customers take a number and can continue shopping until it appears on the screens. --[2]--

Second, we will offer only three kinds of paper: red, silver and brown. Last year there were eleven, and choosing took longer than wrapping. --[3]--

Third, the service will no longer be free. We will ask for $2 per gift, and all of the money will go to the children's hospital.

We need sixteen volunteers for the tables. --[4]-- If you have never wrapped anything but a sandwich, do not worry. Mr. Pell from the stationery department will show you how it is done on November 26.

Constance Okoro`, [
    ["What is the purpose of the changes?", "To make the service faster | To attract more customers | To save paper | To raise money for the store", 0, "main_idea", "", "Năm ngoái hàng chờ quá dài."],
    ["What will happen to the money that is collected?", "It will pay for the paper. | It will be shared by the volunteers. | It will be used for new screens. | It will be given to a hospital.", 3, "detail", "", "\"All of the money will go to the children's hospital.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"No one will have to stand in line.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Kết quả của hệ thống lấy số vừa nói.", 2],
  ]),
  text("p7-188", `
THE MAN WHO LISTENS TO ELEVATORS

Most people notice an elevator only when it stops working. Teodor Rask notices it long before. For thirty-four years, he has looked after the elevators of Stockholm's city center, 212 of them, and he claims to know each one by its voice.

"A healthy elevator hums," he says. "When it starts to sing, I have about two weeks."

Three years ago, his employer began to put microphones into the machine rooms. A computer program was supposed to learn which sounds mean trouble. The engineers fed it with thousands of hours of recordings, but the results were poor. Then someone had the idea of giving Mr. Rask a pair of headphones and a notebook.

He listened for four months. Next to each recording, he wrote what he heard, in words such as "tired," "dry" or "needs oil on Thursday." The program now finds nine out of ten problems before they happen, and it is used in six countries.

Mr. Rask will retire next spring. The program has been named Teodor. He is not sure that he likes this. "It never takes the stairs," he says.`, [
    ["What is Mr. Rask's job?", "He designs computer programs. | He takes care of elevators. | He records music. | He builds microphones.", 1, "detail", "", "Chăm sóc 212 thang máy ở trung tâm Stockholm."],
    ["Why was Mr. Rask asked to listen to recordings?", "He had complained about the noise. | He was about to retire. | The program did not work well. | The headphones needed to be tested.", 2, "detail", "", "\"The results were poor.\""],
    ["What does the article indicate about the program?", "It is based on Mr. Rask's knowledge. | It is used only in Stockholm. | It repairs the elevators without any help. | It was finished in two weeks.", 0, "inference", "", "Chương trình học từ ghi chép của ông.", 2],
  ]),
  text("p7-189", `
Tamsin Reed (10:05 A.M.) Morning! The wedding couple for Saturday just called. They've got forty more guests than they told us.

Ola Berg (10:07 A.M.) Forty! The big hall holds 120, and we already have 110.

Tamsin Reed (10:08 A.M.) What about the garden?

Ola Berg (10:09 A.M.) Without a tent? In April?

Samir Nasser (10:11 A.M.) The tent company owes us a favor. We let them park here all winter. I'll give them a ring.

Tamsin Reed (10:12 A.M.) You're a star. And the food?

Ola Berg (10:14 A.M.) The kitchen can manage it if I know by noon tomorrow. But we'll need more plates.

Samir Nasser (10:15 A.M.) The school next door has plenty. It's the holidays, so nobody's using them.

Tamsin Reed (10:17 A.M.) Then I'll tell the couple yes, but it'll cost them extra. I'll work out how much.`, [
    ["What are the writers discussing?", "A change in the number of guests | A complaint about a meal last Saturday | A mistake in a bill | A new place to park", 0, "main_idea", "", "Khách đám cưới tăng thêm bốn mươi người."],
    ["At 10:09 A.M., what does Mr. Berg imply when he writes, \"In April\"?", "The tent is already booked. | The wedding should be moved. | The school will be closed. | The weather may be bad.", 3, "speaker_intent", "", "Tháng 4 không có lều thì dễ gặp thời tiết xấu."],
    ["What does Mr. Nasser suggest about the plates?", "Buying new ones | Using paper ones | Borrowing them from a school | Washing them twice", 2, "detail", "", "\"The school next door has plenty.\""],
    ["What will Ms. Reed most likely do next?", "Set up a tent | Calculate a price | Call the kitchen | Visit the couple", 1, "detail", "", "\"I'll work out how much.\""],
  ]),
  text("p7-190", `
A HOTEL WITH NO ADDRESS

The Hotel Nomad opened last month, but do not look for it on a map. It has twelve rooms, a restaurant and a tiny library, and it is made of nineteen trucks. --[1]--

For ten days, it stands on a farm, by a lake or in the middle of a vineyard. Then it is taken down in six hours and moves on. The owner, former circus manager Zita Horvath, tells guests where it will be only two weeks before their stay. "People plan everything," she says. "I sell them a small surprise." --[2]--

The rooms are not cheap. A night costs $310, breakfast included. For this, guests get a real bathroom, a heated floor and a roof that opens so that they can see the stars. --[3]-- Farmers are paid for the use of their land, and Ms. Horvath buys all her food from them.

Critics said that no one would book a room without knowing where it was. By opening day, the hotel was full until October. --[4]-- About a third of the guests, according to Ms. Horvath, have already asked whether they could travel with the trucks to the next stop.

They can. It costs nothing, but they have to help with the washing-up.`, [
    ["What is unusual about the hotel?", "It is run by farmers. | It has no bathrooms. | It changes its location. | It is open only in October.", 2, "main_idea", "", "Khách sạn gồm mười chín xe tải, mười ngày lại chuyển đi."],
    ["What did Ms. Horvath do before?", "She wrote for a newspaper. | She worked for a circus. | She drove a truck. | She owned a vineyard.", 1, "detail", "", "\"Former circus manager Zita Horvath.\""],
    ["What must guests do if they travel with the trucks?", "Pay $310 | Cook breakfast | Bring their own tent | Help with a task", 3, "detail", "", "\"They have to help with the washing-up.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"They were wrong.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "\"They\" là các nhà phê bình; câu trước cho biết khách sạn kín đến tháng 10.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-191", `
[Text 1: Job advertisement]
NIGHT BAKER WANTED
Morgenrood Bakery, Delft

We are looking for a baker to join our team of five from September 1.

You offer:
• at least two years of experience in a bakery
• a driver's license (you will deliver to three cafés each morning)
• good humor at 2 A.M.

We offer:
• working hours from 1 A.M. to 8 A.M., Tuesday to Saturday
• $24 an hour
• as much bread as you can carry

Send your application to Marijke de Wit by July 15. We will invite the best candidates to spend one night with us.

[Text 2: E-mail]
To: Marijke de Wit
From: Kofi Mensah
Date: July 3
Subject: Night baker

Dear Ms. de Wit,

I would like to apply for the position of night baker. I have worked at the Zonnebloem Hotel for four years, where I bake bread and rolls for 300 guests a day.

At present, I start at 5 A.M. Working even earlier would suit me, because my wife starts work at nine, and I could take our daughter to school.

I should mention that I do not have a driver's license yet. My test is on August 12, and my teacher is optimistic.

I am free every night except Friday and would be glad to show you what I can do.

Yours sincerely,
Kofi Mensah`, [
    ["What is part of the job?", "Serving guests in a hotel | Bringing goods to cafés | Training new bakers | Working on Sundays", 1, "detail", "", "\"You will deliver to three cafés each morning.\""],
    ["What are the best applicants asked to do?", "Work for one night | Send some bread | Visit three cafés | Take a written test", 0, "detail", "", "\"Invite the best candidates to spend one night with us.\""],
    ["Why would the working hours suit Mr. Mensah?", "He does not like working alone. | He would earn more money. | He could study in the afternoon. | He would have time for his child in the morning.", 3, "detail", "", "\"I could take our daughter to school.\""],
    ["Which requirement does Mr. Mensah NOT meet at the moment?", "The experience | The working days | The driver's license | The starting date", 2, "cross_reference", "", "Quảng cáo đòi bằng lái, anh chưa thi.", 2],
    ["When will Mr. Mensah's shift most likely end if he gets the job?", "At 5 A.M. | At 8 A.M. | At 9 A.M. | At 1 A.M.", 1, "cross_reference", "", "Giờ làm từ 1 đến 8 giờ sáng.", 2],
  ]),
  text("p7-192", `
[Text 1: Invoice]
CLEARVIEW WINDOW COMPANY
Invoice 2207
Customer: Pearson Dental Practice, 9 Elm Road
Date: May 19

4 windows, double glass, at $320 each: $1,280
Installation: $400
Removal of old windows: $100
Total: $1,780

Please pay within 30 days. Customers who pay within 10 days may take off 5 percent.
All windows are guaranteed for ten years.

[Text 2: E-mail]
To: accounts@clearview.example
From: Rosalie Pearson
Date: May 21
Subject: Invoice 2207

Dear Sir or Madam,

Thank you for your invoice. The new windows are wonderful. For the first time, my patients cannot hear the tram, although they can now hear the drill.

I believe, however, that there is an error. Your employees did not take the old windows away. They are still behind the house, because my neighbor wants to use them for a greenhouse. Mr. Tully, who led the work, told me that I would not have to pay for this.

Could you please send me a corrected invoice? I would like to pay this week in order to receive the discount.

Kind regards,
Dr. Rosalie Pearson`, [
    ["What was installed at the dental practice?", "Some doors | A greenhouse | Some windows | A new drill", 2, "detail", "", "Bốn cửa sổ kính hai lớp."],
    ["What does Dr. Pearson like about the work?", "It has reduced the noise from outside. | It was finished early. | It was much cheaper than she had expected. | It has made the rooms brighter.", 0, "inference", "", "Bệnh nhân không còn nghe tiếng xe điện."],
    ["What amount should be removed from the invoice?", "$400 | $320 | $1,280 | $100", 3, "cross_reference", "", "Phí tháo dỡ cửa sổ cũ: 100 đô la.", 2],
    ["How much of a discount will Dr. Pearson receive if she pays this week?", "10 percent | 5 percent | 30 percent | No discount", 1, "cross_reference", "", "Trả trong vòng mười ngày được bớt 5%.", 2],
    ["Who is Mr. Tully?", "A patient | A neighbor of Dr. Pearson's | An employee of Clearview | A tram driver", 2, "inference", "", "\"Mr. Tully, who led the work.\""],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-193", `
[Text 1: Web page]
THE LISTENING ROOM: CONCERTS IN APRIL

April 4: Ana Duarte Trio, jazz, $22
April 11: The Copper Strings, folk, $18
April 18: Viktor Hahn, piano, $26
April 25: Student Night, various, $8

Doors open at 7 P.M. Concerts begin at 8 P.M.
Tickets can be exchanged for another concert until one day before the event. If the new ticket is cheaper, we do not return the difference.

[Text 2: E-mail]
To: tickets@listeningroom.example
From: Desmond Clarke
Date: April 9
Subject: Two tickets

Hello,

I have two tickets for the Copper Strings on Friday, but I have to go to Zurich for work that day. My sister tells me that your piano evening is not to be missed, so I would like to change to that concert instead. I will gladly pay the difference.

Could you leave the new tickets at the door? I will be coming straight from the airport and may not arrive until just before eight.

Thank you,
Desmond Clarke

[Text 3: E-mail]
To: Desmond Clarke
From: Paloma Reyes, The Listening Room
Date: April 10
Subject: Re: Two tickets

Dear Mr. Clarke,

No problem at all. Your new tickets will be waiting at the door, and you can pay the difference there.

Please do your best to arrive before eight. Mr. Hahn does not like to be interrupted, and we do not let anyone in while he is playing. If you are late, you will have to wait for the break at about nine. There is a comfortable sofa and rather good soup.

Best wishes,
Paloma Reyes`, [
    ["What is true about all the concerts?", "They start at eight. | They cost the same. | They are given by students. | They take place on Mondays.", 0, "detail", "", "\"Concerts begin at 8 P.M.\""],
    ["Why can't Mr. Clarke attend the concert on April 11?", "He is visiting his sister. | He will be on a business trip. | He does not like folk music. | He has lost both of his tickets.", 1, "detail", "", "\"I have to go to Zurich for work that day.\""],
    ["How much more will Mr. Clarke have to pay in total?", "$8 | $26 | $16 | $52", 2, "cross_reference", "", "(26 − 18) × 2 = 16 đô la.", 3],
    ["When will Mr. Clarke go to the concert?", "On April 4 | On April 10 | On April 25 | On April 18", 3, "cross_reference", "", "Đêm piano của Viktor Hahn: 18 tháng 4.", 2],
    ["What will happen if Mr. Clarke arrives late?", "He will not get in until the break. | He will get his money back. | He will have to stand. | He will be given a ticket for another day.", 0, "detail", "", "\"You will have to wait for the break at about nine.\""],
  ]),
  text("p7-194", `
[Text 1: Article]
SMALL TOWN, LONG MEMORY

WINDERMOOR (March 2) — The Windermoor Museum is asking residents to look in their attics. For an exhibition called "What We Kept," it is collecting everyday objects from the years 1950 to 1980. "We have enough swords," says director Philippa Gale. "What we need are lunch boxes, radios and bus tickets."

Each object will be shown with a short text by its owner. The museum hopes to receive a hundred pieces. The exhibition will open on June 14.

Objects can be brought to the museum on any Wednesday in March and April. They will be returned in the autumn.

[Text 2: Form]
WHAT WE KEPT: OBJECT 58

Object: red telephone, 1967
Owner: Harriet Boyle
Your story: This telephone stood in the hall of my parents' hotel, the Swan. It was the only one in the building, and guests had to pay ten cents a minute. In 1971, a man talked to his girlfriend in Canada for four hours. He could not pay. He washed dishes for two weeks, and then my mother gave him a job. He stayed until 1990. He is my husband.

[Text 3: Letter]
June 20

Dear Ms. Boyle,

"What We Kept" has been open for six days, and I wanted to tell you what is happening around your telephone. People do not walk past it. They stand there and read, and then they call their friends over. Yesterday, a woman from the regional newspaper asked me whether the man is still alive. I told her that she could ask him herself, if you both agree.

There is a second thing. We would like to keep the telephone after the exhibition ends and make it part of our permanent collection. Naturally, it is your decision.

Yours sincerely,
Philippa Gale`, [
    ["What kind of objects does the museum want?", "Old weapons | Valuable paintings | Things from daily life | Objects made before 1950", 2, "detail", "", "\"It is collecting everyday objects.\""],
    ["When could Ms. Boyle have brought her telephone to the museum?", "On a Wednesday in April | On June 14 | On a Friday in March | In the autumn", 0, "cross_reference", "", "Nhận đồ vào các thứ Tư tháng 3 và tháng 4.", 2],
    ["Who most likely is the man in the story?", "A guest who became a hotel owner | A telephone technician from Canada | The director of the museum | An employee who married the owners' daughter", 3, "inference", "", "Ông làm ở khách sạn đến 1990 và là chồng của Harriet, con chủ khách sạn.", 3],
    ["What does the woman from the newspaper want to do?", "Buy the telephone | Interview Ms. Boyle's husband | Write about old hotels | Work at the museum", 1, "inference", "", "Cô hỏi ông còn sống không và được mời tự hỏi ông."],
    ["What was originally supposed to happen to the telephone?", "It was going to be sold. | It was going to be repaired. | It was going to be given back. | It was going to be shown in Canada.", 2, "cross_reference", "", "Theo bài báo, đồ vật sẽ được trả lại vào mùa thu.", 3],
  ]),
  text("p7-195", `
[Text 1: Product information]
THE ALBATROSS SUITCASE

Small (cabin size): 38 liters, 2.4 kg, $140
Medium: 65 liters, 3.1 kg, $180
Large: 95 liters, 3.9 kg, $220

• Made of recycled plastic
• Four quiet wheels
• Colors: black, sand, forest green
• Five-year guarantee; wheels and handles are repaired free of charge

[Text 2: Customer review]
★★★★☆
Quiet, light and almost perfect
Ulla Brandt, posted on January 16

I travel for work about forty weeks a year, and I have worn out three suitcases in five years. I bought the medium Albatross in October. The wheels are so quiet that a colleague thought I had forgotten my luggage.

Why not five stars? In December, the handle got stuck at the airport in Oslo, and I had to carry the suitcase for two kilometers. I must say that the company's repair service was excellent. I sent it in on a Monday and had it back on Thursday.

One tip: do not choose the sand color. After three months, mine looks like a map of every airport in Europe.

[Text 3: Reply from the company]
Dear Ms. Brandt,

Thank you for your honest review. You are the ninth customer to write about the handle, and we have listened. From February, all Albatross suitcases will have a new one made of steel. We would like to send you one as well. It takes two minutes to change, and you only need a coin.

As for the color, you are right. We are replacing it with dark blue this spring. We did like the idea of the map, though.

Kind regards,
Henrik Lie
Albatross Customer Service`, [
    ["How much did Ms. Brandt most likely pay for her suitcase?", "$140 | $180 | $220 | $65", 1, "cross_reference", "", "Cô mua cỡ vừa: 180 đô la.", 2],
    ["What is suggested about the repair of Ms. Brandt's suitcase?", "She did not have to pay for it. | It took several weeks. | It was done at the airport. | She had to buy a new handle herself.", 0, "cross_reference", "", "Bảo hành năm năm, tay cầm sửa miễn phí.", 3],
    ["Why does Ms. Brandt advise against the sand color?", "It costs more. | It is hard to find. | It fades in the sun. | It gets dirty easily.", 3, "inference", "", "Sau ba tháng vali loang lổ như bản đồ.", 2],
    ["What will change in February?", "The price of the suitcases | The length of the guarantee | A part of the suitcases | The number of wheels", 2, "detail", "", "\"All Albatross suitcases will have a new one made of steel\": tay cầm mới."],
    ["Which color will no longer be available?", "Sand | Black | Dark blue | Forest green", 0, "cross_reference", "", "Màu bị thay bằng xanh đậm là màu cát cô Brandt chê.", 2],
  ]),
];
