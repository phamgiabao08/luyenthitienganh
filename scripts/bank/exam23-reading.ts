import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ hai mươi ba: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam23Part5 = [
  p5(661, "The hotel offers rooms at ------- prices, even in the summer.", "reason|reasonable|reasonably|reasoning", 1, "word_form", 1, "Đứng trước danh từ \"prices\" nên cần tính từ."),
  p5(662, "The new scale weighs even small letters very -------.", "accurate|accuracy|accurately|accurateness", 2, "word_form", 1, "Bổ nghĩa cho động từ \"weighs\" nên cần trạng từ."),
  p5(663, "The ------- of the electric light changed the way people live.", "invent|invention|inventive|inventor", 1, "word_form", 2, "Sau \"The\" cần danh từ; phát minh làm thay đổi cuộc sống, không phải người phát minh ra ánh sáng."),
  p5(664, "Ms. Ogawa was offered a ------- position after six months as a trainee.", "permanent|permanently|permanence|permanency", 0, "word_form", 1, "Đứng trước danh từ \"position\" nên cần tính từ."),
  p5(665, "The shop sells a wide ------- of cheeses from the region.", "vary|various|variety|variously", 2, "word_form", 2, "Sau \"a wide\" cần danh từ: \"a wide variety of\"."),
  p5(666, "The cafeteria usually ------- fish on Fridays.", "serving|is serving|has been serving|serves", 3, "tense", 1, "Việc lặp lại đều đặn, \"usually\", dùng hiện tại đơn."),
  p5(667, "Be careful! That shelf ------- to fall down.", "is going|goes|has gone|will go", 0, "tense", 2, "Thấy dấu hiệu sắp xảy ra: \"is going to\" + động từ."),
  p5(668, "The architect ------- the plans two days ago.", "has finished|finishes|finished|will finish", 2, "tense", 1, "\"Two days ago\" đi với quá khứ đơn."),
  p5(669, "The old bridge ------- by heavy rain last month.", "damaged|has damaged|is damaging|was damaged", 3, "voice", 1, "Cây cầu bị mưa lớn làm hỏng: bị động ở quá khứ."),
  p5(670, "The painting is thought to have ------- stolen in 1962.", "be|been|being|was", 1, "voice", 3, "\"To have been\" + quá khứ phân từ: được cho là đã bị đánh cắp."),
  p5(671, "The scissors in this drawer ------- not sharp enough.", "is|are|was|has been", 1, "agreement", 2, "\"Scissors\" luôn ở dạng số nhiều."),
  p5(672, "There ------- a number of mistakes in the last invoice.", "were|was|is|has been", 0, "agreement", 3, "\"A number of mistakes\" nghĩa là nhiều lỗi, chia số nhiều."),
  p5(673, "The company cannot afford ------- another mistake like this.", "making|make|made|to make", 3, "gerund_infinitive", 2, "\"Afford\" đi với \"to\" + động từ."),
  p5(674, "It is no use ------- about the weather.", "complain|to complain|complaining|complained", 2, "gerund_infinitive", 3, "\"It is no use\" + động từ thêm -ing: phàn nàn cũng vô ích."),
  p5(675, "The people ------- next door have a very loud dog.", "living|lived|live|lives", 0, "participle", 2, "Rút gọn của \"who live next door\" nên dùng -ing."),
  p5(676, "The ------- window will be replaced tomorrow.", "breaking|broken|broke|breaks", 1, "participle", 1, "Cửa sổ đã bị vỡ nên dùng quá khứ phân từ."),
  p5(677, "There was great joy ------- the employees when the news was announced.", "through|along|upon|among", 3, "preposition", 2, "\"Among the employees\": trong số đông nhân viên."),
  p5(678, "Mr. Lund has worked here ------- a driver for nine years.", "as|like|by|of", 0, "preposition", 2, "\"Work as a driver\": làm nghề tài xế. \"Like\" chỉ là giống như."),
  p5(679, "The flight to Santiago goes ------- Madrid.", "among|upon|via|during", 2, "preposition", 2, "\"Via Madrid\": bay qua Madrid."),
  p5(680, "Please speak a little louder; -------, the people in the back cannot hear you.", "therefore|otherwise|moreover|meanwhile", 1, "conjunction", 2, "Nếu không nói to hơn thì phía sau không nghe được: \"otherwise\"."),
  p5(681, "The elevator is being repaired. -------, please use the stairs.", "In the meantime|On the contrary|For example|In spite of", 0, "conjunction", 2, "\"In the meantime\": trong lúc chờ."),
  p5(682, "The new cook talks ------- he had invented soup.", "so that|in case|even though|as if", 3, "conjunction", 3, "\"As if\" + quá khứ hoàn thành: cứ như thể chính anh ta phát minh ra món súp."),
  p5(683, "------- arrives first in the morning should turn on the heating.", "Whom|Whose|Whoever|Which", 2, "relative_clause", 3, "\"Whoever\" vừa là chủ ngữ của \"arrives\" vừa mang nghĩa bất cứ ai."),
  p5(684, "Ms. Blum was sure that the umbrella was -------.", "her|she|herself|hers", 3, "pronoun", 2, "Sau \"was\" cần đại từ sở hữu đứng một mình: của cô ấy."),
  p5(685, "The ------- you book, the less you pay.", "early|earlier|earliest|as early", 1, "comparison", 2, "Cấu trúc \"the + so sánh hơn, the + so sánh hơn\"."),
  p5(686, "If it had not rained, the match ------- on Saturday.", "will be played|is played|would have been played|has been played", 2, "conditional", 3, "Điều kiện loại ba ở thể bị động."),
  p5(687, "------- sides have signed the agreement.", "Both|Each|Every|Much", 0, "determiner", 1, "Trước danh từ số nhiều chỉ hai bên: \"both\"."),
  p5(688, "The board hopes to ------- a decision by the end of the week.", "reach|touch|arrive|catch", 0, "vocabulary", 2, "\"Reach a decision\": đi đến quyết định."),
  p5(689, "The invoice is ------- within thirty days.", "flexible|portable|drinkable|payable", 3, "vocabulary", 2, "\"Payable within thirty days\": phải thanh toán trong ba mươi ngày."),
  p5(690, "Mr. Hale has a lot of ------- with this kind of machine.", "experiment|experience|expense|expert", 1, "vocabulary", 1, "\"Have experience with\": có kinh nghiệm với."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam23Reading = [
  // ---------- Part 6 ----------
  text("p6-89", `
To: All employees
From: Henrike Sand, Human Resources
Date: April 24
Subject: Our rowing boat

Many of you spend your lunch break by the lake. From May 1, you will be able to spend it ---(1)--- the lake as well. The company has bought a small rowing boat, which all employees may use free of charge. ---(2)---

There are just a few rules. No more than four people may be in the boat at the same time. Life jackets must ---(3)--- at all times, even by good swimmers. And please bring the boat back ten minutes before the hour, so that the next group does not have to wait.

You can book the boat on our internal Web site. As we expect a lot of interest, ---(4)--- employee may reserve it more than twice a week.`, [
    ["Chỗ trống (1)", "of | on | to | with", 1, "vocabulary", "", "Chèo thuyền trên mặt hồ: \"on the lake\"."],
    ["Chỗ trống (2)", "Lunch is served until 2 P.M. | The lake is thirty meters deep. | It is tied up behind the cafeteria. | We are looking for new drivers.", 2, "sentence_choice", "", "\"It\" là chiếc thuyền vừa nhắc tới."],
    ["Chỗ trống (3)", "wear | wearing | have worn | be worn", 3, "voice", "", "Áo phao phải được mặc: \"must\" + bị động."],
    ["Chỗ trống (4)", "no | not | none | nothing", 0, "vocabulary", "", "Đứng trước danh từ \"employee\": không nhân viên nào."],
  ]),
  text("p6-90", `
Dear Mr. Tamm,

Our exhibition "A Century of Letters" closed last Sunday. On behalf of the museum, I would like to thank you for ---(1)--- us your grandmother's typewriter.

More than 31,000 people came to see the exhibition. Many of them stayed longer in front of the typewriter than anywhere else. ---(2)---, we had to clean the glass around it twice a day.

We will bring the typewriter back to you in person on Friday, October 10. ---(3)--- You will find them in a small green album. We thought that your family might enjoy reading them.

In the spring, we are planning an exhibition about old radios. If you happen to ---(4)--- one in your attic, please let us know.

With kind regards,

Judith Pohl
Rosenau Museum of Everyday Life`, [
    ["Chỗ trống (1)", "borrowing | lending | paying | hiring", 1, "vocabulary", "", "Ông Tamm cho bảo tàng mượn máy đánh chữ: \"lend\"."],
    ["Chỗ trống (2)", "However | Otherwise | Instead | In fact", 3, "linking", "", "Nói rõ thêm cho ý trước: thực tế là phải lau kính ngày hai lần."],
    ["Chỗ trống (3)", "We have also collected our visitors' comments. | Entrance is free on the first Monday of the month. | Typewriters of this kind are rather heavy. | The museum was built more than ninety years ago.", 0, "sentence_choice", "", "\"Them\" trong cuốn album là lời nhận xét của khách."],
    ["Chỗ trống (4)", "finding | found | find | finds", 2, "word_form", "", "\"Happen to\" + động từ nguyên mẫu: tình cờ tìm thấy."],
  ]),
  text("p6-91", `
MARLBERRY (May 6) — Swimmers in Marlberry will soon enjoy warmer water, and they will have computers to thank for it. The town council and the company Northcloud ---(1)--- an agreement last Tuesday.

Northcloud runs a data center next to the public pool. Its computers produce a great deal of heat, ---(2)--- has simply been released into the air until now. From September, it will travel through a pipe to the pool instead.

According to the council, the town will save about $140,000 a year. ---(3)--- Until now, the doors have been closed from November to February because heating was too expensive.

Not everybody was easy to convince. "My neighbor asked me whether the water would be ---(4)---," says pool manager Rita Olander with a smile. "I told her that only the heat comes over, not the electricity."`, [
    ["Chỗ trống (1)", "sign | will sign | signed | have signed", 2, "tense", "", "\"Last Tuesday\" đi với quá khứ đơn."],
    ["Chỗ trống (2)", "which | what | that | where", 0, "linking", "", "Sau dấu phẩy, thay cho \"heat\" dùng \"which\"."],
    ["Chỗ trống (3)", "The data center was built six years ago. | Swimming lessons cost $12 an hour. | Northcloud is looking for new employees. | The pool will also stay open all year.", 3, "sentence_choice", "", "Câu sau nói trước giờ mùa đông phải đóng cửa."],
    ["Chỗ trống (4)", "safety | safe | safely | save", 1, "word_form", "", "Sau \"would be\" cần tính từ."],
  ]),
  text("p6-92", `
THE PERFECT PASSPORT PHOTO

Nobody loves their passport photo. ---(1)---, with a few simple tricks, you can get one that the officer at the border will recognize.

Choose clothes in a color that is different ---(2)--- the background, which has to be white or light gray. Take off your hat and your sunglasses. Normal glasses are allowed as long as your eyes can be seen ---(3)---.

Look straight into the camera, and keep your mouth closed. ---(4)--- The computers at airports have difficulty recognizing happy people.

Our photo booth is open daily from 8 A.M. to 9 P.M. Four pictures cost $7, and you may try three times.`, [
    ["Chỗ trống (1)", "Therefore | For example | However | Otherwise", 2, "linking", "", "Chẳng ai thích ảnh hộ chiếu, nhưng vẫn có mẹo: hai ý trái nhau."],
    ["Chỗ trống (2)", "of | with | for | from", 3, "vocabulary", "", "\"Different from\": khác với."],
    ["Chỗ trống (3)", "clear | clearly | clearer | clarity", 1, "word_form", "", "Bổ nghĩa cho \"be seen\" nên cần trạng từ."],
    ["Chỗ trống (4)", "Please do not smile. | Ask a friend for help. | Bring your old passport. | The booth is near the exit.", 0, "sentence_choice", "", "Câu sau nói máy khó nhận ra người đang vui."],
  ]),

  // ---------- Part 7: một văn bản ----------
  text("p7-331", `
CLOSED FOR A GOOD REASON

On Saturday, June 14, our bakery will stay closed all day. Our baker Tom and our saleswoman Pia are getting married, luckily to each other, and the whole team is invited.

If you have ordered a cake for that weekend, please pick it up on Friday. We will be open until 8 P.M., two hours longer than usual.

On Monday at 6 A.M., we will be back, a little tired perhaps. Every customer will get a piece of the wedding cake, as long as there is some left.

Winkelmann's Bakery, Station Road`, [
    ["Why will the bakery be closed on June 14?", "An oven is being repaired. | Two employees are getting married. | The owners are moving to another town. | It is a public holiday.", 1, "detail", "", "Thợ bánh Tom và cô bán hàng Pia làm đám cưới."],
    ["What is stated about Friday?", "The bakery will be open longer than usual. | All of the cakes will be sold at half price. | Customers will get a free piece of wedding cake. | The team will start work at six in the morning.", 0, "detail", "", "Mở đến 8 giờ tối, trễ hơn thường lệ hai tiếng."],
  ]),
  text("p7-332", `
Dana Ruiz, 10:22 A.M.
Are you at your desk? There's a man outside my window.

Kofi Mensah, 10:23 A.M.
You're on the seventh floor.

Dana Ruiz, 10:23 A.M.
Exactly. It's the window cleaner. His platform's stuck, and he's holding a piece of paper with a phone number against the glass.

Kofi Mensah, 10:24 A.M.
Read it to me, and I'll call.

Dana Ruiz, 10:25 A.M.
555-0148. Under that, it says, "Coffee?"

Kofi Mensah, 10:29 A.M.
They're sending a technician. He'll be here in twenty minutes.

Dana Ruiz, 10:30 A.M.
I've given our friend a thumbs-up. The window doesn't open, so the coffee will have to wait.`, [
    ["At 10:23 A.M., why does Mr. Mensah write, \"You're on the seventh floor\"?", "He is looking for Ms. Ruiz's new office. | He finds Ms. Ruiz's message hard to believe. | He would like Ms. Ruiz to come downstairs right away. | He is telling a visitor where to find Ms. Ruiz.", 1, "speaker_intent", "", "Tầng bảy mà có người ngoài cửa sổ thì khó tin.", 2],
    ["What did Mr. Mensah do?", "He opened a window. | He made some coffee. | He cleaned an office. | He contacted a company.", 3, "detail", "", "Gọi số điện thoại trên tờ giấy, bên đó cử kỹ thuật viên đến."],
  ]),
  text("p7-333", `
GIFT VOUCHER
Skylark Balloon Rides

For: Mr. Owen Tully
From: Your colleagues in Accounting. Thank you for 30 wonderful years!
Voucher number: SB-2291
Good for: one balloon ride for two people, about 60 minutes

• This voucher is valid for two years from April 30.
• We fly early in the morning or in the evening, from May to October.
• Please call us one day before your ride. If there is too much wind, we will give you a new date.
• Passengers must be at least 1.40 meters tall. Unfortunately, dogs have to stay on the ground.
• This voucher cannot be exchanged for money.`, [
    ["What is suggested about Mr. Tully?", "He won the first prize in a competition. | He complained about a canceled balloon ride. | He worked with some people for a long time. | He helped to organize a balloon festival.", 2, "inference", "", "Đồng nghiệp phòng kế toán cảm ơn ba mươi năm."],
    ["What is NOT true about the voucher?", "It is good for two people. | It can be used in January. | It cannot be paid out in cash. | It expires after two years.", 1, "not_true", "", "Chỉ bay từ tháng 5 đến tháng 10."],
  ]),
  text("p7-334", `
To: All employees
From: Magnus Eklund, Facilities
Date: September 2
Subject: Whose voice should it be?

Dear colleagues,

Our elevators are getting a new control system in October, and with it, a new voice. "Third floor, doors opening" was recorded in 1998 by Margit Strand from the sales department. Margit retired long ago, but as some of you know, she still visits us now and then, just to ride up and down and listen to herself.

The manufacturer offers a ready-made computer voice. We find it a bit cold, and so we would like to record one of you instead. You do not need any experience, only a clear voice and about two hours of time.

If you would like to try, come to the small conference room on Thursday, September 11, between noon and 2 P.M. You will read six sentences into a microphone, which takes less than five minutes. The following week, all of you will be able to listen to the recordings on our internal Web site and choose your favorite. You will see only numbers, no names.

The winner will get a dinner for two, and will be heard about 900 times a day.

Magnus`, [
    ["What is the purpose of the e-mail?", "To announce a retirement party | To find someone for a recording | To explain a new telephone system | To apologize for a broken elevator", 1, "main_idea", "", "Tìm nhân viên thu giọng mới cho thang máy."],
    ["What is suggested about Ms. Strand?", "She is proud of her recording. | She works for the manufacturer. | She will choose the new voice. | She has never liked computers.", 0, "inference", "", "Thỉnh thoảng quay lại chỉ để đi thang máy nghe giọng mình."],
    ["How will the winner be chosen?", "By the facilities department | By the company that makes the elevators | By a vote among the employees | By a manager in the sales department", 2, "detail", "", "Mọi người nghe bản thu trên trang nội bộ rồi chọn."],
  ]),
  text("p7-335", `
SMALL TALK FOR SHY PEOPLE
From our staff magazine, the last issue before the trade fair

You are standing next to a stranger with a cup of coffee in your hand, and your head is empty. It happens to almost everybody. Here are four things that help.

1. Start with the place. "Have you been to this hall before?" is not a brilliant question, but nobody expects a brilliant question. It only has to open the door.

2. Ask questions that need more than one word. Not "Did you have a good trip?" but "How did you get here?" Every trip has a story.

3. Listen to the last word. If somebody says, "I've just come back from Lisbon," you already have your next question.

4. Know how to leave. "It was nice talking to you. I'm going to get something to eat" is perfectly polite. Do not look at your watch or at your telephone. People remember that longer than anything you said.

And if nothing works, tell the truth: "I'm not very good at small talk." You will be surprised how often the answer is, "Neither am I!"`, [
    ["For whom is the text most likely intended?", "Employees who will attend an event | Visitors who have lost their way in a hall | Reporters who write for a travel magazine | Waiters who serve coffee at trade fairs", 0, "inference", "", "Báo nội bộ, số cuối trước hội chợ."],
    ["What should readers avoid?", "Talking about a trip | Mentioning some food | Checking the time | Asking long questions", 2, "detail", "", "\"Do not look at your watch.\""],
    ["The phrase \"open the door\" in the third paragraph is closest in meaning to", "show the way out | leave a building | welcome a visitor | start a conversation", 3, "vocabulary", "", "Câu hỏi chỉ cần mở đầu câu chuyện.", 2],
  ]),
  text("p7-336", `
WIND IS GOOD FOR BUSINESS

"People think that we live from soccer," says Ragna Thorsen, and laughs. "We live from bad weather." Her family has been making flags on the west coast of Norway since 1921. A flag on a ship in the North Atlantic lasts about three weeks before the wind tears it to pieces. Then the ship needs a new one.

The company sews 60,000 flags a year. Almost half go to ships and harbors, and about a third to hotels, which like to show their guests that they are welcome. World championships bring a few extra orders, but most fans buy cheap flags from abroad. "They only have to last for ninety minutes," says Ms. Thorsen.

The most difficult flags are those with animals. The lion on one of them consists of 38 pieces of cloth, and only three of the sixteen employees are able to sew it. Sometimes, a country changes its flag. Then the telephone does not stop ringing for months.

And mistakes? There is one that the family still talks about. In 1974, a hotel in Bergen ordered the Swiss flag for a group of guests. It received the Danish one. "The colors were right," says Ms. Thorsen.`, [
    ["Why does Ms. Thorsen mention bad weather?", "It delays the delivery of the cloth. | It keeps guests away from the hotels. | It makes customers buy new flags. | It makes the sewing more difficult.", 2, "detail", "", "Gió xé rách cờ nên tàu phải mua cờ mới."],
    ["What is indicated about flags with animals?", "Only a few employees can make them. | They are bought mainly by soccer fans. | They are no longer produced in Norway. | They last much longer than other flags.", 0, "detail", "", "Chỉ ba trong mười sáu nhân viên may được con sư tử."],
    ["What happened in 1974?", "A country changed its flag. | A hotel received the wrong product. | The company moved from Denmark to Bergen. | A ship lost its flag in a storm.", 1, "detail", "", "Đặt cờ Thụy Sĩ mà nhận cờ Đan Mạch."],
  ]),
  text("p7-337", `
To: All employees
From: Soledad Vega, IT Department
Date: November 4
Subject: Your old laptop is looking for a home

Next week, all of you will receive a new laptop. That leaves us with 85 old ones. --[1]-- They are four years old, but most of them still work well, and it would be a shame to throw them away.

We have therefore decided to offer them to you for $60 each. --[2]-- All data has been removed, and a basic writing program has been installed. Please understand that we cannot repair the computers or take them back once you have bought them.

To take part, send me an e-mail by November 14. --[3]-- If we receive more than 85 requests, the names will be drawn out of a hat. Mr. Brandt from the legal department has kindly agreed to do this. --[4]-- You can pay in cash when you pick up your computer on November 20.

The money will go to the children's library on Elm Street.`, [
    ["What is the memo mainly about?", "Reporting a computer problem | Buying used equipment | Learning to use a writing program | Donating books to a library", 1, "main_idea", "", "Bán lại 85 máy tính xách tay cũ cho nhân viên."],
    ["What is indicated about the computers?", "They will be delivered to a library. | They can be returned within a week. | They no longer contain any data. | They were repaired by Mr. Brandt.", 2, "detail", "", "\"All data has been removed.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"He has promised to keep his eyes closed.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "\"He\" là ông Brandt, người bốc thăm.", 2],
  ]),
  text("p7-338", `
ASK ROBERTA
Our expert answers your questions about life at work

Dear Roberta,

I work in a small office with nine colleagues, and somebody is eating my lunch. It started with a yogurt. Then it was half a sandwich, and last Tuesday, a whole lasagna disappeared from the refrigerator. I have put my name on everything. It does not help. Should I tell my boss?

Hungry in Halifax

Dear Hungry,

Do not go to your boss yet. He or she will send an angry e-mail to all ten of you, nine of you will feel insulted, and the tenth will simply be more careful.

I would try kindness first. Bring a big pot of soup one day, and put a note next to it: "For everybody. Enjoy!" It is hard to steal from someone who has just fed you. In my experience, this works in two out of three cases.

If it does not, buy a lunch box with a lock. They cost about $15, which is less than a good lasagna.

By the way, have you ever asked who cleans the refrigerator on Tuesdays? In my last office, the "thief" was a cleaner who had been told to throw away everything that was more than a day old.

Roberta`, [
    ["What is the reader's problem?", "The refrigerator is not cold enough. | The cafeteria has become too expensive. | A colleague sends angry e-mails. | Some food keeps disappearing.", 3, "main_idea", "", "Bữa trưa trong tủ lạnh cứ biến mất."],
    ["What does Roberta recommend doing first?", "Sharing some food | Writing an angry note | Speaking to a manager | Buying a lock", 0, "detail", "", "Mang nồi súp to mời mọi người."],
    ["Why does Roberta mention her last office?", "To explain why she changed jobs | To recommend a good cleaning company | To suggest another explanation | To describe a broken refrigerator", 2, "inference", "", "Có thể người dọn tủ lạnh vứt đồ cũ chứ không có ai lấy trộm.", 2],
  ]),
  text("p7-339", `
Beatriz Lobo (10:48 A.M.) Everyone, the travel company has just called. The 48 guests from the cruise ship won't be here at 1:30. They'll be here at 11:45.

Callum Reid (10:49 A.M.) That's in less than an hour! The potatoes aren't even peeled.

Beatriz Lobo (10:50 A.M.) I know. Their museum tour was canceled. What can we serve by then?

Callum Reid (10:52 A.M.) The fish takes 15 minutes, so that's no problem. But forget the potatoes. I could do rice instead.

Yuna Seo (10:53 A.M.) The tables on the terrace are ready, but the big room isn't. I'm alone until noon.

Beatriz Lobo (10:54 A.M.) I'll come down and help you. And I'll ask the bus driver to take the coast road. It's 20 minutes longer, and the guests will love it.

Callum Reid (10:55 A.M.) You're a genius. Could he also stop for photographs?

Yuna Seo (10:56 A.M.) Two of the guests don't eat fish, by the way. It says so on the list.

Callum Reid (10:57 A.M.) They'll get the mushroom pie. There's enough left from yesterday's wedding.`, [
    ["What is the problem?", "Some guests will arrive early. | A delivery has been delayed. | A bus has broken down. | Some tables are missing.", 0, "main_idea", "", "Bốn mươi tám khách đến sớm gần hai tiếng."],
    ["What caused the change?", "A storm at sea | A canceled tour | A mistake on a list | A wedding party", 1, "detail", "", "Buổi tham quan bảo tàng bị hủy."],
    ["At 10:55 A.M., what does Mr. Reid mean when he writes, \"You're a genius\"?", "He is surprised that Ms. Lobo can cook so well. | He would like to see some photographs. | He is pleased to get a little more time. | He prefers to take the coast road home.", 2, "speaker_intent", "", "Đường ven biển lâu hơn hai mươi phút nên bếp kịp chuẩn bị.", 2],
    ["What will two of the guests most likely be served?", "Fish with rice | Fried potatoes | Wedding cake | Mushroom pie", 3, "detail", "", "Hai khách không ăn cá sẽ được bánh nấm."],
  ]),
  text("p7-340", `
THREE SOCKS, PLEASE

It was the most expensive night in the history of the Falk sock factory. On March 3, 2016, a computer mixed up the orders, and by morning, the machines had produced 40,000 socks of which hardly two were the same. --[1]-- There were green ones with yellow dots, red ones with blue stripes and gray ones with small pink elephants.

"My father wanted to throw everything away," remembers Theresa Falk, who was 26 at the time. --[2]-- She took three hundred of the socks, put them in bags of three, and went to the Saturday market. "If one gets lost, you still have two," she wrote on a sign. By noon, she had sold them all.

Today, the factory in the small town of Zell makes very little else. Its socks no longer come in pairs but in threes, and no two are alike. --[3]-- They are sold in 22 countries, and the company has grown from 31 employees to 140. Schools order them as well, because small children can put them on without looking for the right one.

Making different socks is harder than it sounds. "We can't leave it to chance," says Ms. Falk. "If you do, people get two that look almost the same, and then they think it's a mistake." --[4]-- So the computer that caused all the trouble now has a new job: it makes sure that nothing matches.

Her father has come around, too. He wears the elephants on Sundays.`, [
    ["What is the article mainly about?", "A mistake that led to a success | A market that sells used clothes | A school that designs its own socks | A computer that was stolen from a factory", 0, "main_idea", "", "Máy trộn nhầm đơn hàng, cuối cùng thành mặt hàng bán chạy."],
    ["Why do schools order the socks?", "They are cheaper than other socks. | They are decorated with small animals. | They do not get lost so easily. | They are easy for children to put on.", 3, "detail", "", "Trẻ nhỏ mang được mà không phải tìm đúng chiếc."],
    ["What is suggested about Ms. Falk's father?", "He repaired the computer himself. | He was against the idea at first. | He sells socks at the market on Sundays. | He has moved to a different town.", 1, "inference", "", "Ông muốn vứt hết, về sau mới đổi ý.", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"But she had a better idea.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Đối lại ý người cha muốn vứt đi, rồi mới kể cô làm gì.", 2],
  ]),

  // ---------- Part 7: hai văn bản ----------
  text("p7-341", `
[Text 1: Web page]
YOUR COMPANY AS AN ICE CREAM

A pen with your logo ends up in a drawer. An ice cream with your own flavor is remembered. We develop ice cream for company events.

Price per cup:
100 to 299 cups: $4.50
300 to 499 cups: $3.80
500 to 999 cups: $3.20
1,000 cups or more: $2.70

• Developing a new flavor takes three weeks and costs $350. If you choose one of our 40 existing flavors, you save this money.
• For orders of 500 cups or more, we invite you to a free tasting.
• Your logo on the cup costs 20 cents extra per cup.
• We deliver within 100 kilometers. You can rent a freezer on wheels for $60 a day.

[Text 2: E-mail]
To: hello@coldidea.example
From: Priya Anand, Lindner Paints
Date: June 23
Subject: Blue, please

Hello,

On August 9, our company is celebrating its 50th anniversary, and we are expecting about 600 guests. We make paint, and our best-known color is a deep blue called Midnight Sea. We would love to serve an ice cream in exactly this color, one that nobody else has. It may taste of anything except fish.

Two things are important to us. Some of our employees are allergic to nuts, so please do not use any. And the party will be in our yard, so we will need something to keep the ice cream cold.

We do not need our logo on the cups. Everybody will be standing in front of it anyway.

Would it be possible to come for the tasting in the first half of July? After that, I will be on vacation, and my boss would choose vanilla.

Kind regards,
Priya Anand`, [
    ["Why does the Web page mention a pen?", "To describe a free gift for new customers | To explain how a logo should be designed | To give an example of a boring present | To ask readers to sign a contract", 2, "inference", "", "Bút in logo rồi cũng nằm trong ngăn kéo, còn kem thì được nhớ."],
    ["How much will Ms. Anand's company most likely pay per cup?", "$2.70 | $3.20 | $3.40 | $3.80", 1, "cross_reference", "", "Khoảng 600 ly, không in logo: 3,20 đô la.", 2],
    ["What extra cost will Ms. Anand's company most likely have?", "A fee for developing a flavor | A fee for printing a logo on the cups | A fee for taking part in a tasting | A fee for a delivery on the weekend", 0, "cross_reference", "", "Muốn vị màu xanh riêng, chưa ai có, nên phải trả 350 đô la.", 2],
    ["What is indicated about the event?", "It has been moved to July. | It is for employees only. | It will include a fish dinner. | It will take place outdoors.", 3, "detail", "", "\"The party will be in our yard.\""],
    ["Why does Ms. Anand want to come in the first half of July?", "Her boss does not like ice cream. | She will be away after that. | The prices will go up in August. | The anniversary has been moved forward.", 1, "detail", "", "Sau đó cô đi nghỉ."],
  ]),
  text("p7-342", `
[Text 1: Program]
HEALTH DAY AT CASTELL MACHINES
Thursday, May 22

9:00 A.M.: Good morning, back! Exercises for people who sit all day (Cafeteria)
10:30 A.M.: How to sleep better. Talk by Dr. Ines Moreau (Room 2)
1:00 P.M.: Healthy lunches in ten minutes. Cooking with chef Paolo Bassi (Kitchen)
2:30 P.M.: A fast walk around the lake (meet at the main entrance)
4:00 P.M.: Stop smoking in six weeks. Information and advice (Room 2)

All day in the lobby: free eye tests, no appointment necessary

Each employee may take part in two events during working hours. Please register with Judy Weller by May 15. There are only 12 places in the kitchen.
If it rains, the walk will be replaced by a dance lesson in the cafeteria.

[Text 2: E-mail]
To: Judy Weller
From: Arvid Nyman
Date: May 13
Subject: Health Day

Hi Judy,

What a nice program! I would like to sign up for two of the events.

The first one is the talk by Dr. Moreau. Our twins are five months old, so I could probably give a talk on the topic myself, but I am ready to try anything.

For the second one, I was hoping to join the cooking, but Rolf tells me that it is already full. So I will take the walk instead. I have to admit that I have looked at the weather forecast, and I am practicing my dance steps.

One more question. My wife needs new glasses. Would she be allowed to come by for the eye test, even though she does not work here?

Thanks,
Arvid

P.S.: Could we have something like this every year? My back would be grateful.`, [
    ["What are employees asked to do by May 15?", "Sign up for some events | Have their eyes tested in the lobby | Choose a new cafeteria menu | Bring their walking shoes", 0, "detail", "", "\"Please register with Judy Weller by May 15.\""],
    ["When does the talk that Mr. Nyman wants to attend begin?", "At 9:00 A.M. | At 10:30 A.M. | At 1:00 P.M. | At 4:00 P.M.", 1, "cross_reference", "", "Buổi nói chuyện của bác sĩ Moreau lúc 10 giờ 30."],
    ["What does Mr. Nyman suggest about himself?", "He works as a doctor. | He has hurt his back. | He used to be a dancer. | He is not getting enough sleep.", 3, "inference", "", "Hai con sinh đôi năm tháng tuổi, chủ đề ngủ ngon ông rành quá rồi.", 2],
    ["What does Mr. Nyman most likely expect on May 22?", "A full cafeteria | A visit from his twins | A cooking lesson | Some rainy weather", 3, "cross_reference", "", "Trời mưa thì đi bộ đổi thành học nhảy, nên anh tập bước nhảy.", 3],
    ["What does Mr. Nyman ask about?", "The price of a pair of glasses | The number of places in the kitchen | Permission for his wife to attend | The date of next year's program", 2, "detail", "", "Vợ anh không làm ở đây, hỏi có được đến đo mắt không."],
  ]),

  // ---------- Part 7: ba văn bản ----------
  text("p7-343", `
[Text 1: Price list]
THE GOLDEN MASK: COSTUMES FOR EVERY OCCASION

Rental prices for one weekend (Friday to Monday)

Simple costumes (pirates, cooks, cowboys): $25
Historical costumes (kings, knights, dancers): $45
Animal costumes with a head: $55

• For six costumes or more, you get 10 percent off.
• Cleaning is included. Please do not wash the costumes yourself.
• For every day that a costume is returned late, we charge $10.

[Text 2: E-mail]
To: rental@goldenmask.example
From: Corinna Voss, Bellevue Travel
Date: January 27
Subject: Costumes for the weekend of February 14

Hello,

Our travel agency is celebrating its 25th anniversary with a costume party on Saturday, February 14. The topic is "Around the World." My colleagues have given me their wishes:

• two pirates, one size M and one size XL
• one cowboy, size L
• one Spanish dancer, size S
• a king, any size, as our boss will wear whatever he gets
• a polar bear, for me

Could we pick everything up on Friday after 5 P.M.? And does the bear have its zipper at the front or at the back? I will be getting dressed by myself.

Best regards,
Corinna Voss

[Text 3: E-mail]
To: Corinna Voss
From: Leopold Frey, The Golden Mask
Date: January 28
Subject: Re: Costumes for the weekend of February 14

Dear Ms. Voss,

What a lovely list! I have reserved everything for you except the polar bear. A film company has taken him to Iceland, and he will not be back until March. I can offer you a penguin or a camel instead. The camel needs two people, so I would recommend the penguin. The zipper is at the front.

We close at 6 P.M. on Fridays, so there will be enough time to try everything on. And since you have ordered six costumes, you will get the discount, of course.

One piece of advice: the king's crown is heavier than it looks. Last year, a customer fell asleep under it during a speech.

Kind regards,
Leopold Frey`, [
    ["What is included in the rental price?", "The cleaning of the costumes | The delivery of the costumes | An extra day in case of delay | A set of photographs", 0, "detail", "", "\"Cleaning is included.\""],
    ["How much does the costume of the Spanish dancer cost before the discount?", "$10 | $25 | $45 | $55", 2, "cross_reference", "", "Vũ công thuộc nhóm trang phục lịch sử: 45 đô la.", 2],
    ["Why is the polar bear not available?", "It is being cleaned. | It is being used for a film. | It was damaged last year. | It has been sold to a customer.", 1, "detail", "", "Đoàn làm phim mang sang Iceland."],
    ["Why would the penguin most likely suit Ms. Voss?", "It is much lighter than the bear. | It is cheaper than the other animals. | It is large enough for two people. | She can put it on without help.", 3, "cross_reference", "", "Cô mặc một mình, mà khóa kéo của chim cánh cụt ở phía trước.", 3],
    ["What is indicated about Bellevue Travel?", "It offers trips to Iceland. | It is closed on Fridays. | It was founded 25 years ago. | It has several offices.", 2, "detail", "", "Kỷ niệm hai mươi lăm năm thành lập."],
  ]),
  text("p7-344", `
[Text 1: Notice]
THE HARBOR CUP
Soccer tournament for companies, Saturday, July 5

• Teams have six players on the field, and at least two of them must be women.
• Each match lasts 20 minutes.
• All players on a team must wear shirts of the same color.
• The winners of the two morning groups play in the final.
• Every team brings something for the cake table. The money from the cakes goes to the youth club.

Register by June 20 at harborcup.example. The fee is $50 per team.

[Text 2: Schedule]
GROUP A
10:00 A.M.: Seaview Hotel – Moll Shipping
10:30 A.M.: Moll Shipping – City Hospital
11:00 A.M.: City Hospital – Seaview Hotel

GROUP B
10:00 A.M.: United Bakeries – Kranz Elevators
10:30 A.M.: Kranz Elevators – Harbor Radio
11:00 A.M.: Harbor Radio – United Bakeries

FINAL
2:00 P.M.

[Text 3: E-mail]
To: All players, Moll Shipping
From: Rosa Lindgren
Date: July 2
Subject: Saturday

Hi team,

We have a problem. Katja hurt her knee yesterday, so Ingrid is the only woman we have left. Does anybody have a sister who can run? If we do not find someone by Friday evening, we will not be allowed to play.

Please be at the field at 9:30. Our first match is against the team that won last year. They have a cook who used to be a professional. Do not be afraid of him. He is 51 now.

Our blue shirts are back from the laundry. They have become a little smaller, so please do not eat too much on Friday.

As for the cake table, Viktor will bring his chocolate cake. The rest of you may bring your appetite.

And if we win both of our matches, do not make any plans for the afternoon!

Rosa`, [
    ["What will happen to the money from the cakes?", "It will be given to a youth club. | It will be spent on new shirts. | It will be used to rent the field. | It will be shared by the winners.", 0, "detail", "", "\"The money from the cakes goes to the youth club.\""],
    ["What is Moll Shipping's problem?", "It has not paid the fee yet. | It does not have enough women. | Its shirts have different colors. | It registered after June 20.", 1, "cross_reference", "", "Mỗi đội cần ít nhất hai nữ, giờ chỉ còn Ingrid.", 2],
    ["Which team most likely won the tournament last year?", "City Hospital | Kranz Elevators | Seaview Hotel | Harbor Radio", 2, "cross_reference", "", "Trận đầu của Moll Shipping gặp Seaview Hotel, đội vô địch năm ngoái.", 2],
    ["What does Ms. Lindgren say about the shirts?", "They were rather expensive. | They have not been washed yet. | They will be delivered on Friday. | They are smaller than before.", 3, "detail", "", "Giặt xong áo hơi co lại."],
    ["When would Moll Shipping play again if it won its group?", "At 10:30 A.M. | At 11:00 A.M. | At noon | At 2:00 P.M.", 3, "cross_reference", "", "Đội nhất bảng vào chung kết lúc 2 giờ chiều.", 2],
  ]),
  text("p7-345", `
[Text 1: Order confirmation]
ABEL AND DAUGHTERS, PRINTERS
Order number 7714

Customer: Hofmann Garden Supplies
Contact: Edgar Quist
Product: Wall calendar, 12 pages, in color, with your own photographs
Quantity: 2,000
Price: $5,600
Sample pages approved by the customer: November 3
Delivery: November 24

Please check the sample pages carefully. Once you have approved them, we can correct mistakes only at an extra charge.

[Text 2: E-mail]
To: service@abelprinters.example
From: Edgar Quist
Date: November 25
Subject: Order 7714

Dear Ms. Abel,

The calendars arrived yesterday, and they look beautiful. The paper is excellent, and the tulips in April look real. My colleagues were delighted until one of them tried to write down her birthday. In our calendar, February has 30 days.

I have gone back to the sample pages. The mistake was already there. Six of us looked at them for a week, and all six of us were looking at the photographs.

We wanted to send the calendars to our customers in the first week of December. Is there anything that can be done, and what would it cost?

Yours sincerely,
Edgar Quist

[Text 3: E-mail]
To: Edgar Quist
From: Miriam Abel
Date: November 26
Subject: Re: Order 7714

Dear Mr. Quist,

My father used to say that nobody reads a calendar, people only look at it. I am afraid that he was right, and that includes us. We should have noticed it, too.

I see three possibilities:

A. We print everything again. This would cost $4,200 and take three weeks.
B. We print only the page for February and exchange it by hand. This would cost $900 and take five days.
C. We print a small sticker that says, "Two extra days for your garden. Enjoy!" It covers the wrong numbers, would cost $150, and could be ready tomorrow.

In your place, I would choose C. People forget a perfect calendar, but they will talk about this one. And as we share the blame, I will charge you only half the price, whatever you choose.

Please let me know by Friday.

Kind regards,
Miriam Abel`, [
    ["What is the problem with the calendars?", "They were delivered too late. | One of the photographs is missing. | The paper is thinner than expected. | One of the months is incorrect.", 3, "main_idea", "", "Tháng 2 có tới 30 ngày."],
    ["What does Mr. Quist admit?", "He ordered the wrong number of calendars. | His photographs were not sharp enough. | His company overlooked a mistake. | He has not paid the bill yet.", 2, "inference", "", "Sáu người xem bản mẫu cả tuần mà chỉ nhìn ảnh."],
    ["Why can the printers ask for extra money?", "The sample pages had been approved. | The customer has changed some photographs. | The order was increased in November. | The delivery address was incorrect.", 0, "cross_reference", "", "Đã duyệt bản mẫu ngày 3 tháng 11 thì sửa lỗi phải trả thêm.", 2],
    ["How much would Mr. Quist pay for the solution that Ms. Abel recommends?", "$75 | $150 | $450 | $2,100", 0, "inference", "", "Cách C giá 150 đô la, chỉ tính một nửa: 75 đô la.", 3],
    ["What is the disadvantage of solution A for Mr. Quist?", "The photographs would look different. | The stickers would have to be removed. | The calendars would be ready too late. | The paper would be of poorer quality.", 2, "cross_reference", "", "Mất ba tuần, trong khi muốn gửi khách tuần đầu tháng 12.", 2],
  ]),
];
