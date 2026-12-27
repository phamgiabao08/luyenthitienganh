import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười lăm: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam15Part5 = [
  p5(421, "The guide's comments about the painting were very -------.", "information|inform|informatively|informative", 3, "word_form", 1, "Sau \"were very\" cần tính từ."),
  p5(422, "Mr. Duarte checks the machines ------- to avoid accidents.", "regularly|regular|regularity|regulation", 0, "word_form", 1, "Bổ nghĩa cho động từ \"checks\" nên cần trạng từ."),
  p5(423, "The council will announce its ------- on the new road tomorrow.", "decide|decisive|decision|decided", 2, "word_form", 1, "Sau \"its\" cần danh từ."),
  p5(424, "This ladder is not ------- enough to hold two people.", "strength|strong|strongly|strengthen", 1, "word_form", 1, "Trước \"enough\", sau \"is not\" cần tính từ."),
  p5(425, "Ms. Halloran is an ------- accountant with thirty years in the field.", "experiences|experiencing|experience|experienced", 3, "word_form", 2, "Trước danh từ chỉ người cần tính từ: giàu kinh nghiệm."),
  p5(426, "The ferry ------- the harbor ten minutes ago.", "left|has left|leaves|was left", 0, "tense", 1, "\"Ten minutes ago\" đi với quá khứ đơn."),
  p5(427, "I ------- for a reply from the bank since last Monday.", "wait|am waiting|have been waiting|waited", 2, "tense", 2, "\"Since last Monday\" và vẫn còn chờ: hiện tại hoàn thành tiếp diễn."),
  p5(428, "When you arrive at the station, a driver ------- for you at the exit.", "waited|will be waiting|has waited|had waited", 1, "tense", 2, "Hành động đang diễn ra tại một thời điểm tương lai."),
  p5(429, "The winning design ------- by a group of students from Turin.", "created|creates|has created|was created", 3, "voice", 1, "Thiết kế được tạo ra, có \"by\": bị động."),
  p5(430, "All bags ------- before passengers board the ship.", "are checked|are checking|have checked|check", 0, "voice", 1, "Túi được kiểm tra: bị động."),
  p5(431, "Half of the apartments in this building ------- empty.", "is|has been|are|was", 2, "agreement", 2, "\"Half of\" + danh từ số nhiều: động từ số nhiều."),
  p5(432, "The news about the merger ------- everyone by surprise.", "take|took|have taken|are taking", 1, "agreement", 2, "\"News\" là số ít; trong các lựa chọn chỉ \"took\" hợp với chủ ngữ số ít."),
  p5(433, "It is worth ------- the museum on a weekday, when it is quieter.", "visit|to visit|visited|visiting", 3, "gerund_infinitive", 2, "\"Be worth\" đi với danh động từ."),
  p5(434, "The manager reminded us ------- the windows before leaving.", "to close|closing|close|closed", 0, "gerund_infinitive", 1, "\"Remind someone to\" + động từ."),
  p5(435, "The report ------- yesterday contains several errors.", "publishes|publishing|published|publish", 2, "participle", 2, "Rút gọn của \"which was published\"."),
  p5(436, "After eight hours on the road, the drivers were -------.", "exhausting|exhausted|exhaust|exhaustingly", 1, "participle", 1, "Người có cảm giác nên dùng đuôi -ed."),
  p5(437, "The bakery is open every day ------- Sunday.", "without|beside|instead|except", 3, "preposition", 1, "\"Except\": trừ."),
  p5(438, "The keys are hanging ------- the wall next to the fridge.", "on|in|to|at", 0, "preposition", 1, "\"On the wall\": trên tường."),
  p5(439, "The number of visitors rose ------- 400 to 650 in one year.", "between|within|from|at", 2, "preposition", 1, "\"From ... to ...\": từ bao nhiêu lên bao nhiêu."),
  p5(440, "We can offer you either a refund ------- a new pair of shoes.", "and|or|but|nor", 1, "conjunction", 1, "\"Either ... or ...\"."),
  p5(441, "------- it is raining, the players will continue the match.", "Because of|Despite|During|Although", 3, "conjunction", 1, "Hai ý đối lập, theo sau là mệnh đề."),
  p5(442, "The shop will stay open ------- the last customer has left.", "until|by|since|within", 0, "conjunction", 1, "Mở đến khi khách cuối cùng về."),
  p5(443, "The colleague with ------- I share an office is from Peru.", "who|that|whom|which", 2, "relative_clause", 3, "Sau giới từ \"with\", chỉ người: \"whom\"."),
  p5(444, "Mr. and Ms. Lang built the house by -------.", "themselves|them|their|theirs", 0, "pronoun", 1, "\"By themselves\": tự mình."),
  p5(445, "The earlier you book, the ------- the ticket will be.", "cheap|cheapest|more cheap|cheaper", 3, "comparison", 2, "Cấu trúc \"the + so sánh hơn ..., the + so sánh hơn ...\"."),
  p5(446, "If I had known about the traffic, I ------- the train.", "took|would have taken|will take|had taken", 1, "conditional", 3, "Điều kiện không có thật trong quá khứ: \"would have\" + quá khứ phân từ."),
  p5(447, "There were hardly ------- seats left when we arrived.", "some|no|any|much", 2, "determiner", 2, "\"Hardly\" mang nghĩa phủ định nên đi với \"any\"."),
  p5(448, "Please ------- the attached form and return it by Friday.", "complete|compete|complain|compare", 0, "vocabulary", 1, "\"Complete the form\": điền đủ mẫu đơn."),
  p5(449, "The new policy will take ------- on the first of January.", "part|result|action|effect", 3, "vocabulary", 2, "\"Take effect\": có hiệu lực."),
  p5(450, "The company offers a wide ------- of courses for beginners.", "length|range|size|amount", 1, "vocabulary", 1, "\"A wide range of\": nhiều loại."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam15Reading = [
  // ---------- Part 6 ----------
  text("p6-57", `
To: All staff
From: Reception
Date: December 1
Subject: Parcels

In December, many of you have private parcels sent to the office. Last year, there were so many that we could hardly ---(1)--- the front door.

This year, we have rented a cupboard with twenty lockers. It is standing in the hallway, next to the elevator. When something arrives for you, you will receive a code ---(2)--- e-mail. ---(3)--- After that, the locker will be needed for someone else.

Please do not order anything that has to be kept cold. The lockers are not refrigerated, and we still remember the ---(4)--- of last year's cheese.`, [
    ["Chỗ trống (1)", "opened | opening | open | to open", 2, "word_form", "", "Sau \"could hardly\" dùng động từ nguyên mẫu."],
    ["Chỗ trống (2)", "by | to | with | from", 0, "vocabulary", "", "\"By e-mail\": qua email."],
    ["Chỗ trống (3)", "The elevator was repaired in November. | Parcels are often sent by train. | Our front door is made of glass. | Please pick up your parcel within two days.", 3, "sentence_choice", "", "\"After that\" ở câu sau: sau hạn hai ngày."],
    ["Chỗ trống (4)", "sound | smell | price | color", 1, "vocabulary", "", "Phô mai để lâu: mùi."],
  ]),
  text("p6-58", `
Dear Ms. Petrakis,

Congratulations! Your short story "The Lighthouse Keeper's Radio" ---(1)--- for this year's Harbor Prize. It is one of six stories on the list, out of more than four hundred that we received.

The winner will be announced at a dinner in Portsmouth on September 27. ---(2)--- We will of course pay for your journey and for one night in a hotel.

As is our custom, each of the six authors reads a page from his or her story ---(3)--- the evening. Please let us know which page you would like to read.

We look forward to ---(4)--- you.

Warm regards,
Edmund Fairley`, [
    ["Chỗ trống (1)", "nominates | nominated | is nominating | has been nominated", 3, "voice", "", "Truyện được đề cử: hiện tại hoàn thành bị động."],
    ["Chỗ trống (2)", "Radio stations are often on the coast. | We would be delighted if you could attend. | The prize was first given in 1962. | Six is a lucky number.", 1, "sentence_choice", "", "Mời dự tiệc; câu sau nói trả tiền đi lại và khách sạn."],
    ["Chỗ trống (3)", "during | while | meanwhile | since", 0, "vocabulary", "", "Trước danh từ \"the evening\" dùng \"during\"."],
    ["Chỗ trống (4)", "meet | met | meeting | have met", 2, "word_form", "", "\"Look forward to\" đi với danh động từ."],
  ]),
  text("p6-59", `
OLD PHONE BOOTHS FIND A NEW ROLE

DUNLEY (April 22) — Nobody has made a call from Dunley's three red phone booths since 2017. The telephone company wanted to remove them, but the residents ---(1)---.

Today, one of the booths is a tiny library, ---(2)--- another holds a machine that can restart a person's heart in an emergency. The third one was the most difficult. ---(3)--- In the end, a nine-year-old girl suggested filling it with plants.

The village paid one dollar for each booth. Volunteers did the painting, and the plants were a gift from a local farm. "It is the ---(4)--- investment we have ever made," said Mayor Ruth Ellison.`, [
    ["Chỗ trống (1)", "protested | protesting | protest | have protested", 0, "tense", "", "Kể việc đã qua, song song với \"wanted\": quá khứ đơn."],
    ["Chỗ trống (2)", "during | because of | while | unless", 2, "linking", "", "Đối chiếu hai bốt: \"while\", trong khi."],
    ["Chỗ trống (3)", "Red is an easy color to see. | For months, no one had a good idea. | The mayor lives near the library. | Most people own a cell phone.", 1, "sentence_choice", "", "\"In the end\" ở câu sau: rốt cuộc có người nghĩ ra."],
    ["Chỗ trống (4)", "good | better | well | best", 3, "word_form", "", "\"... we have ever made\": so sánh nhất."],
  ]),
  text("p6-60", `
HOW TO CARE FOR YOUR WOODEN CUTTING BOARD

A good board can last for thirty years if it is treated ---(1)---. Wash it by hand with warm water and a little soap. Never put it in the dishwasher, ---(2)--- the heat will cause the wood to break.

Dry the board immediately and let it stand on its side. ---(3)---

Once a month, rub a few drops of oil into the wood. Olive oil is not ---(4)---, because it starts to smell after a while. Use the small bottle that came with your board instead.`, [
    ["Chỗ trống (1)", "proper | properly | property | properness", 1, "word_form", "", "Bổ nghĩa cho \"is treated\" nên cần trạng từ."],
    ["Chỗ trống (2)", "or | but | so | as", 3, "linking", "", "Nêu lý do: \"as\" nghĩa là \"vì\"."],
    ["Chỗ trống (3)", "In this way, air can reach both sides. | Our boards are made in Finland. | A sharp knife is safer than a dull one. | Soap was invented a long time ago.", 0, "sentence_choice", "", "Giải thích vì sao dựng nghiêng tấm thớt."],
    ["Chỗ trống (4)", "accurate | punctual | suitable | convinced", 2, "vocabulary", "", "\"Suitable\": thích hợp."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-211", `
LOST: ONE GRAY PARROT

Her name is Duchess. She flew out of a window on Birch Street on Sunday morning. She is friendly, but she does not like hats.

If you see her, please do not try to catch her. Whistle the first line of "Happy Birthday," and she will usually answer. Then call me at 555-0191, at any hour.

There is a reward of $100. The person who finds her will also get a cake.

Ottilie Grant`, [
    ["What should people do first if they see the parrot?", "Put on a hat | Try to catch her | Make a certain sound | Open a window", 2, "detail", "", "Huýt sáo câu đầu bài \"Happy Birthday\"."],
    ["What is offered to the finder?", "Money and something to eat | A free birthday party for two people | A new pet | A phone call every day", 0, "detail", "", "100 đô la và một chiếc bánh."],
  ]),
  text("p7-212", `
Malik Osman, 5:42 P.M.
Hi, Greta. Are you still at the office? I think I left the heater on.

Greta Lund, 5:44 P.M.
I'm in the parking lot. Which room?

Malik Osman, 5:44 P.M.
The small one behind the archive. I'm so sorry.

Greta Lund, 5:51 P.M.
It was off. But your sandwich wasn't in the refrigerator, and the archive mouse has been busy.

Malik Osman, 5:52 P.M.
We have a mouse?

Greta Lund, 5:53 P.M.
We do now.`, [
    ["Why does Mr. Osman write to Ms. Lund?", "He would like her to check something. | He has lost his car. | He wants to have lunch with her tomorrow. | He is locked in a room.", 0, "main_idea", "", "Nhờ xem máy sưởi đã tắt chưa."],
    ["At 5:53 P.M., what does Ms. Lund imply when she writes, \"We do now\"?", "She has bought a pet. | The archive has just been opened. | The heater has been repaired. | The food has attracted an animal.", 3, "speaker_intent", "", "Chiếc bánh để quên đã dụ chuột đến."],
  ]),
  text("p7-213", `
NORTH STAR LAUNDRY

Wash: $4 a load (45 minutes)
Dry: $1 for 10 minutes
Soap: $1, or bring your own

Open every day from 6 A.M. to 11 P.M. The last wash starts at 10 P.M.

Too busy to wait? Leave your laundry with us before noon, and pick it up, washed and folded, after 5 P.M. on the same day. $12 a bag.`, [
    ["How much does it cost to wash one load and dry it for thirty minutes, with your own soap?", "$5 | $8 | $7 | $12", 2, "detail", "", "Giặt 4 + sấy 3 × 1 = 7 đô la.", 2],
    ["What is stated about the $12 service?", "It takes two days. | It includes folding. | It is available only on weekdays. | It starts at 5 P.M.", 1, "detail", "", "\"Pick it up, washed and folded.\""],
  ]),
  text("p7-214", `
To: Percival Dunn
From: Yasmin Khoury, Khoury Insurance
Date: November 6
Subject: Your claim

Dear Mr. Dunn,

Thank you for reporting the damage to your kitchen. I have read your description twice, and I would like to say how sorry I am about the soufflé.

Your policy covers damage caused by water and fire. As both were involved, we will pay for the ceiling, the curtains and the new oven door. We cannot, however, pay for the oven itself, because it was nineteen years old. The limit for electrical equipment is ten years.

Before we can transfer the money, I need two things from you: photographs of the kitchen and the bill from the painter.

If you send them this week, you will receive $1,460 by the end of the month.

Kind regards,
Yasmin Khoury`, [
    ["Why did Ms. Khoury write to Mr. Dunn?", "To sell him a policy | To invite him to an evening cooking class | To ask when the fire started | To explain what the company will pay", 3, "main_idea", "", "Cho biết khoản nào được bồi thường."],
    ["What will Mr. Dunn have to pay for himself?", "The oven | The ceiling | The curtains | The work of the painter", 0, "detail", "", "Lò nướng đã mười chín năm, quá hạn mười năm."],
    ["What is Mr. Dunn asked to send?", "A description of the accident | A copy of his policy | Some pictures | The old oven door", 2, "detail", "", "\"Photographs of the kitchen and the bill from the painter.\""],
  ]),
  text("p7-215", `
VOLUNTEER GUIDES: WHAT WE EXPECT

Thank you for helping at the Botanical Garden. These few points will make your first day easier.

Arrive fifteen minutes before your tour. Put on the green vest, which you will find in the wooden hut, and check the board for news. Paths are sometimes closed after a storm.

Walk slowly. A group is as fast as its slowest member. Stop often, and ask questions instead of giving speeches. People forget numbers, but they remember a smell.

You do not have to know everything. If a visitor asks something that you cannot answer, write the question and an e-mail address in the blue notebook. One of our gardeners will reply within a week.

Never pick anything, not even a leaf that is lying on the ground. Children watch what you do, not what you say.`, [
    ["What should guides do before a tour?", "Read the news on a board | Close the paths | Collect some leaves | Clean the old wooden hut first", 0, "detail", "", "\"Check the board for news.\""],
    ["What advice is given about talking to visitors?", "Guides should mention many numbers. | Guides should speak loudly. | Guides should prepare a speech. | Guides should ask questions.", 3, "detail", "", "\"Ask questions instead of giving speeches.\""],
    ["What happens to questions that guides cannot answer?", "They are put on a Web site. | They are answered later by an expert. | They are discussed by the group. | They are sent to a professor at a university.", 1, "detail", "", "\"One of our gardeners will reply within a week.\""],
  ]),
  text("p7-216", `
THE RESTAURANT WITH ONE TABLE

There are eight chairs at Mirela Popa's restaurant, and they all stand around the same table. People who come alone sit next to people who come alone, and couples have to share. There is one menu a night, and it is not written down anywhere. "If you ask me what there is," says Ms. Popa, "I will tell you. But most people like to be surprised."

She opened the place in 2020 in a former hairdresser's shop in Cluj. The size was not a plan but a problem: the city allowed no more than eight guests in a room with a single exit. Friends told her to look for something bigger. Four years later, there is a waiting list of five weeks, and two couples who met at the table have married.

Dinner starts at eight sharp. Whoever is late gets no soup. Telephones go into a basket by the door, next to a pair of scissors that nobody dared to throw away.

Ms. Popa has been offered a larger room three times. "And then?" she asks. "Then I would have a restaurant like everybody else."`, [
    ["What is true about guests at the restaurant?", "They choose from a long menu. | They must come with a friend. | They all sit together. | They pay when they reserve.", 2, "detail", "", "Tám ghế quanh một chiếc bàn duy nhất."],
    ["Why is the restaurant so small?", "Because of a safety rule | Because Ms. Popa likes to work alone | Because the rent is high | Because there are few customers", 0, "detail", "", "Phòng một lối ra chỉ được tối đa tám khách."],
    ["What can be inferred about Ms. Popa?", "She used to be a hairdresser. | She is looking for a larger place. | She does not like telephones. | She does not want to change her restaurant.", 3, "inference", "", "Ba lần được mời phòng lớn hơn đều từ chối.", 2],
  ]),
  text("p7-217", `
To: Editorial team
From: Gwendolyn Marsh
Date: April 11
Subject: Our summer issue

Dear all,

The theme of our summer issue will be "Silence." --[1]-- We need twelve articles of between 800 and 1,500 words. I am thinking of monks, of course, but also of libraries, of electric cars and of the two minutes before a concert begins.

Please send me your ideas by April 20. --[2]-- One or two sentences are enough at this stage. We will choose the articles together at our meeting on April 23.

The final texts have to be ready by May 25. --[3]-- As some of you will remember, last summer we were still changing headlines while the machines were running, and I would like to avoid that.

Bao will be responsible for the pictures. --[4]-- He has suggested leaving one page completely white. I am still thinking about it.

Gwendolyn`, [
    ["What should the team send by April 20?", "Finished articles | Suggestions for articles | Photographs | Headlines", 1, "detail", "", "\"Please send me your ideas by April 20.\""],
    ["What was the problem last summer?", "Some articles were too long. | There were not enough pictures. | Changes were made too late. | The machines were too loud.", 2, "inference", "", "Máy in đã chạy mà vẫn còn sửa tiêu đề."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"This is a week earlier than usual, and there is a reason.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Sau hạn 25 tháng 5, trước lý do: năm ngoái bị trễ.", 2],
  ]),
  text("p7-218", `
A CITY COUNTS ITS BENCHES

How far can you walk before you need to sit down? For most people under sixty, this is not an interesting question. For Leopold Achen, eighty-three, it decides whether he can go to the market.

Two years ago, Mr. Achen took a map of his city, Ghent, and marked every public bench. Then he drew a circle of 150 meters around each one. The white areas between the circles were the places where he could not go. There were many.

He sent the map to the newspaper, which printed it on a full page. Within a month, more than three hundred readers had added places where a bench was needed. A furniture maker offered to build twenty for free. The city, slightly embarrassed, paid for a hundred and ten more.

Since then, something unexpected has happened. Shops near the new benches report more customers of all ages. Parents use them, and so do office workers and tourists. "We thought that we were doing something for the old," says city planner Femke Baert. "It turns out that everybody likes to sit."

Mr. Achen now reaches the market in forty minutes, with three stops. "It used to be faster," he says, "but I never met anyone."`, [
    ["What did Mr. Achen's map show?", "The best shops in the city | The history of the market | The homes of elderly people in the city | The parts of the city without benches", 3, "main_idea", "", "Vùng trắng là nơi không có ghế trong 150 mét."],
    ["Who paid for most of the new benches?", "The newspaper | The city | A furniture maker | The shops", 1, "detail", "", "Thành phố trả 110 chiếc, thợ mộc làm 20 chiếc.", 2],
    ["What surprised the city planner?", "The benches are popular with everyone. | Older people walk faster now. | Some of the new benches have been stolen. | The market has become smaller.", 0, "inference", "", "\"It turns out that everybody likes to sit.\""],
  ]),
  text("p7-219", `
Priscilla Tan (8:47 A.M.) Good morning. The new coffee machine has arrived, but it's in Italian. The manual, too.

Dominic Reyes (8:49 A.M.) Doesn't Chiara speak Italian?

Priscilla Tan (8:50 A.M.) She's in a meeting until eleven, and there are nine people standing here with empty cups.

Sven Aalto (8:52 A.M.) Send me a photo of the buttons. I spent a summer in Naples.

Priscilla Tan (8:54 A.M.) Here you are. The red one is flashing.

Sven Aalto (8:55 A.M.) "Riempire" means "fill." It wants water.

Priscilla Tan (8:58 A.M.) Sven, nine people are cheering.

Dominic Reyes (8:59 A.M.) Could you translate the other buttons, too? I'll print some labels for the machine.

Sven Aalto (9:01 A.M.) With pleasure. But I'd like a cup before you all empty it.`, [
    ["What is the problem with the machine?", "It is broken. | It is too small. | Its buttons are in a foreign language. | It was delivered to the wrong office.", 2, "main_idea", "", "Máy và sách hướng dẫn đều bằng tiếng Ý."],
    ["Why can't Chiara help at the moment?", "She is busy. | She is in Naples. | She does not drink coffee. | She does not know the machine.", 0, "detail", "", "\"She's in a meeting until eleven.\""],
    ["At 8:58 A.M., what does Ms. Tan mean when she writes, \"nine people are cheering\"?", "The meeting has ended. | Mr. Aalto's advice was helpful. | Chiara has arrived. | Everyone is happy with the labels.", 1, "speaker_intent", "", "Đổ nước vào là máy chạy."],
    ["What will Mr. Reyes do?", "Learn some Italian | Buy another machine | Bring Mr. Aalto a cup | Make some labels", 3, "detail", "", "\"I'll print some labels for the machine.\""],
  ]),
  text("p7-220", `
THE HOTEL DETECTIVE OF LOST THINGS

Every year, guests leave about nine thousand objects behind at the Hotel Meridian in Lisbon. Most of them are chargers. The rest is the business of Graça Pinho.

Ms. Pinho has an office without a window, three shelves of socks and an excellent memory. --[1]-- Her job is to find out who owns what, and she does it with a patience that her colleagues call frightening. A single glove led her to a dentist in Oslo. A love letter without a name took eleven weeks.

"People think that it is about the objects," she says. "It is about the telephone call." When she rings someone up and describes a small wooden elephant, there is often a silence at the other end. --[2]-- Then they tell her everything.

The hotel did not always see the value of this. In 2012, a new manager wanted to close her office and give the job to a computer. --[3]-- Before he could do so, a guest from Osaka wrote a letter to the owners. Ms. Pinho had found his late wife's reading glasses inside a curtain. He has stayed at the Meridian every spring since then, and he brings eleven friends.

The manager has since become her greatest supporter. --[4]-- Last Christmas, he left his own umbrella in her office. She returned it within the hour, with a label on it: "Too easy."`, [
    ["What does Ms. Pinho do?", "She returns lost items to their owners. | She cleans hotel rooms. | She sells objects that guests have left. | She investigates thefts.", 0, "main_idea", "", "Tìm chủ của những món đồ để quên."],
    ["What does Ms. Pinho think is the most important part of her work?", "Having a good memory | Labeling every object | Keeping the shelves in order | Talking to people", 3, "inference", "", "\"It is about the telephone call.\"", 2],
    ["Why does the article mention a guest from Osaka?", "To describe an unusual object | To show why the office was kept | To explain how hotels find new guests | To criticize the manager's memory", 1, "inference", "", "Lá thư của ông khiến văn phòng không bị đóng.", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"It would have saved the hotel a salary.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Lý do quản lý muốn giao việc cho máy tính.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-221", `
[Text 1: Notice]
CROWN STREET MARKET HALL: NEW STALLS

From October 1, six stalls will be available in the Market Hall.

Size A (4 square meters): $320 a month
Size B (8 square meters): $540 a month
Size C (12 square meters): $760 a month

Water and electricity are included. Stalls must be open from Thursday to Saturday, 8 A.M. to 4 P.M.
We are especially interested in products that are not yet sold here: tea, cheese, handmade paper, repairs of all kinds.
People under thirty pay half the rent for the first three months.

Applications to the market office, Mr. Abiodun Cole, by September 5.

[Text 2: Letter]
August 24

Dear Mr. Cole,

I would like to apply for a stall in the Market Hall. I am twenty-six years old, and I repair shoes, bags and, if I am asked nicely, accordions.

Until last month, I worked for my uncle, who has now closed his shop. I would bring his machines with me. They are old, heavy and beautiful, and they need space, so a stall of eight square meters would be ideal.

I have one question. On the first Saturday of every month, I play in a band, and we usually leave at two in the afternoon. My sister could look after the stall for the last two hours. She cannot repair shoes, but she can take orders, and people like her better than me.

Yours sincerely,
Rafferty Quinn`, [
    ["What is included in the rent?", "Water | Cleaning | Machines | Advertising", 0, "detail", "", "\"Water and electricity are included.\""],
    ["Why might the market be interested in Mr. Quinn?", "He sells tea. | He offers a service that is not available there. | He knows Mr. Cole's uncle. | He has worked at the market before.", 1, "cross_reference", "", "Chợ đang tìm \"repairs of all kinds\".", 2],
    ["How much would Mr. Quinn pay for the first month?", "$160 | $320 | $540 | $270", 3, "cross_reference", "", "Cỡ B 540, dưới ba mươi tuổi trả nửa giá: 270 đô la.", 3],
    ["What is indicated about Mr. Quinn's machines?", "They are new. | They belong to the market office. | They belonged to his uncle. | They are easy to carry.", 2, "detail", "", "\"I would bring his machines with me.\""],
    ["Why does Mr. Quinn mention his sister?", "She would like to rent a stall, too. | She could replace him at certain times. | She plays in the same band. | She is much better at repairing shoes than he is.", 1, "detail", "", "Trông quầy hai tiếng cuối vào thứ Bảy đầu tháng."],
  ]),
  text("p7-222", `
[Text 1: Travel plan]
MOUNTAIN RAIL ADVENTURE: FIVE DAYS IN MAY

Day 1: Arrival in Zell, welcome dinner
Day 2: Steam train to Hohenstein, lunch at the summit
Day 3: Free day (optional: glass museum, $18, or boat trip, $25)
Day 4: Night train to Marbach, sleeping cars with two beds
Day 5: Breakfast on board, departure

Price per person: $890 in a double room, $990 in a single room
Included: all trains, hotels, breakfasts and two other meals

[Text 2: Online review]
★★★★☆
"Bring earplugs"
Cordelia Banks, posted on May 27

I took this trip alone, for my seventieth birthday, and I am very glad that I did. The steam train was the highlight. I was allowed to stand next to the driver for ten minutes, and my face was black until the evening.

On the free day, I had planned to go on the lake, but there was a storm, so I went to see the glass instead. It was so good that I bought a vase, which arrived at home before me.

My only criticism concerns the night train. I shared my cabin with a very nice woman from Leeds, who snored like the steam engine. As I had paid extra for a single room, I expected to sleep alone there, too. The company should make this clearer.

Our guide, Emil, was a treasure.`, [
    ["How many meals, apart from breakfasts, are included in the price?", "None | One | Three | Two", 3, "detail", "", "\"Breakfasts and two other meals.\""],
    ["How much did Ms. Banks pay for the trip itself?", "$990 | $890 | $908 | $1,008", 0, "cross_reference", "", "Cô trả thêm để ở phòng đơn: 990 đô la.", 2],
    ["What did Ms. Banks do on Day 3?", "She went on a boat trip. | She stayed at the hotel. | She visited a museum. | She drove a steam train.", 2, "cross_reference", "", "Trời bão nên cô đi xem bảo tàng thủy tinh.", 2],
    ["When was Ms. Banks disappointed?", "On Day 1 | On Day 4 | On Day 2 | On Day 3", 1, "cross_reference", "", "Tàu đêm là ngày thứ tư.", 2],
    ["What does Ms. Banks suggest that the company do?", "Hire a different guide | Leave earlier in the morning | Give better information about the cabins | Sell earplugs on the train", 2, "inference", "", "\"The company should make this clearer.\""],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-223", `
[Text 1: Advertisement]
THE LONG TABLE: COOKING EVENINGS FOR TEAMS

Cook together, eat together. Our chef shows you how, and nobody has to do the dishes.

Pasta by hand (up to 12 people): $55 a person
A taste of Lebanon (up to 16 people): $60 a person
Fish and fire, outdoors (up to 20 people, May to September): $70 a person

Every evening lasts four hours and includes water and juice. Wine can be ordered for $15 a person.
Please choose your menu three weeks in advance.

[Text 2: E-mail]
To: hello@longtable.example
From: Tobias Reinholt
Date: March 3
Subject: An evening for our team

Hello,

I am planning an evening for our department on Friday, April 4. There will be fourteen of us, and we would like to do some serious cooking.

One colleague cannot eat gluten, and two do not eat meat. Is this a problem? We would like wine for everyone except the three people who will drive.

We are coming straight from work and could be there at six.

Best regards,
Tobias Reinholt

[Text 3: Thank-you note]
April 7

Dear Long Table team,

On Friday, our head of accounting, who has not smiled since 2019, danced with a frying pan. We have a video, and we are keeping it in a safe place.

The food was wonderful. Chef Nadim had made special bread for Isolde, so that she did not have to go without. She says that it was the first time in years that everybody wanted to eat hers.

We will be back in the summer. Next time, we would like to cook in the open air.

Gratefully,
Tobias Reinholt and thirteen others`, [
    ["What is included in the price of every evening?", "Wine | Washing the dishes | Transportation | A cookbook", 1, "inference", "", "\"Nobody has to do the dishes.\""],
    ["Which menu did Mr. Reinholt's group most likely choose?", "Pasta by hand | Fish and fire | A taste of Lebanon | The menu is not mentioned.", 2, "cross_reference", "", "Mười bốn người, tháng 4: chỉ món Lebanon tối đa 16 người.", 3],
    ["How much did the group most likely pay for wine?", "$165 | $210 | $195 | $225", 0, "cross_reference", "", "14 − 3 = 11 người × 15 = 165 đô la.", 3],
    ["What is suggested about Isolde?", "She does not eat meat. | She works in accounting. | She drove some colleagues home. | She cannot eat gluten.", 3, "cross_reference", "", "Đầu bếp làm bánh mì riêng cho cô.", 2],
    ["What would the group like to do in the summer?", "Make a video | Cook outdoors | Invite Chef Nadim to the office | Learn to bake bread", 1, "detail", "", "\"We would like to cook in the open air.\""],
  ]),
  text("p7-224", `
[Text 1: Company memo]
To: All employees of Farrow Instruments
From: Lucinda Farrow, President
Date: February 3
Subject: An experiment

From March 1 to May 31, no meetings will take place at our company on Wednesdays. No exceptions, not even for me.

I hope that the day will give all of us time to think, to finish things and to answer the e-mails that we have been hiding from. In June, we will decide whether to continue.

Please write down what you notice. Milan Horak from Human Resources will collect your comments.

[Text 2: Survey results]
WEDNESDAYS WITHOUT MEETINGS
Answers from 212 employees, collected in May

I get more done on Wednesdays: 81%
I feel less stressed: 64%
Tuesdays and Thursdays have become too full: 58%
I would like to continue: 77%

Most frequent suggestion: a maximum length of 30 minutes for all other meetings

[Text 3: E-mail]
To: All employees of Farrow Instruments
From: Lucinda Farrow
Date: June 8
Subject: The experiment

Dear all,

Thank you for your honest answers. I have read every comment, including the one that was written as a poem.

We will continue. More than three quarters of you want to, and I am one of them. On my first free Wednesday, I found a letter from a customer that I had not answered for five weeks. He is now our largest client in Canada.

At the same time, I have taken note of the problem that more than half of you mentioned. I will therefore follow your most frequent suggestion, starting next Monday. Each meeting room will get a kitchen timer in the shape of a tomato.

When it rings, please stand up. Even if I am speaking.

Lucinda Farrow`, [
    ["How long did the experiment last?", "Three months | One month | Five weeks | A year", 0, "detail", "", "Từ 1 tháng 3 đến 31 tháng 5."],
    ["What was Mr. Horak's task?", "To cancel meetings | To write a poem | To gather employees' comments | To answer letters from customers", 2, "detail", "", "\"Milan Horak ... will collect your comments.\""],
    ["What problem does Ms. Farrow refer to in her e-mail?", "Employees feel more stressed. | Other days have become too busy. | Too few people answered the survey. | Customers have complained.", 1, "cross_reference", "", "Vấn đề hơn nửa nêu: thứ Ba và thứ Năm quá đầy, 58%.", 3],
    ["What will change next Monday?", "Wednesdays will be free of meetings again. | The office will be closed on Wednesdays. | Employees will receive kitchen tools. | No meeting will be longer than thirty minutes.", 3, "cross_reference", "", "Góp ý nhiều nhất: mỗi cuộc họp tối đa 30 phút.", 3],
    ["What does Ms. Farrow suggest about her first Wednesday without meetings?", "It helped the company win a client. | It was a stressful day. | She spent it in Canada. | She wrote a poem.", 0, "inference", "", "Nhờ có thời gian, bà trả lời thư của người nay là khách lớn nhất ở Canada.", 2],
  ]),
  text("p7-225", `
[Text 1: Article]
THE VILLAGE THAT BOUGHT ITS PUB

LLANFAIR (March 15) — When the owners of the Red Kite announced that they were retiring, it looked like the end of the last pub in the valley. The nearest one is now eleven miles away.

But the residents had other plans. At a meeting in the church, 170 of them decided to buy the building together. Each share costs $250, and nobody may own more than twenty. So far, they have collected $140,000. They need $200,000 by May 1.

"I'm not even fond of beer," said retired teacher Bronwen Pugh, who leads the group. "But where else would I hear the news?"

[Text 2: Letter]
April 12

Dear Ms. Pugh,

I left Llanfair forty-one years ago, when I was eighteen, and I now live in Toronto. My cousin sent me the article about the Red Kite.

My parents met there. My father proposed to my mother at the table by the fire, and she made him wait for an answer until closing time.

I would like to buy the largest number of shares that is allowed. I have only one condition. Please do not change the table.

Yours sincerely,
Gareth Vaughan

[Text 3: Invitation]
YOU ARE INVITED

The Red Kite opens its doors again on Saturday, June 7, at 5 P.M.

Welcome speech by Bronwen Pugh
Music by the Valley Fiddlers
First drink free for all 236 owners

Special guest: Mr. Gareth Vaughan, who has traveled the longest distance. The table by the fire is reserved for him.`, [
    ["Why were the residents worried?", "Their church was going to be sold. | Their last pub was going to close. | A new pub was too expensive. | A teacher was going to retire.", 1, "main_idea", "", "Chủ quán nghỉ hưu, quán cuối cùng trong thung lũng sắp mất."],
    ["What does Ms. Pugh suggest about pubs?", "They are places to meet people. | They should serve better beer. | They are bad for a village. | They should be run by teachers.", 0, "inference", "", "\"But where else would I hear the news?\""],
    ["How much money did Mr. Vaughan most likely send?", "$250 | $1,000 | $2,500 | $5,000", 3, "cross_reference", "", "Tối đa hai mươi cổ phần × 250 = 5.000 đô la.", 3],
    ["What does Mr. Vaughan ask the residents to do?", "Invite his parents | Write to his cousin | Keep a piece of furniture | Wait with a decision until closing time", 2, "detail", "", "\"Please do not change the table.\""],
    ["What can be concluded from the invitation?", "The residents reached their goal. | The pub has moved to another village. | Mr. Vaughan will play music. | All drinks will be free.", 0, "cross_reference", "", "Quán mở lại, tức là đã gom đủ tiền.", 2],
  ]),
];
