import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ sáu: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam6Part5 = [
  p5(151, "The staff at the clinic were very ------- during my visit.", "helpful|helpfully|help|helpfulness", 0, "word_form", 1, "Sau \"were very\" cần tính từ."),
  p5(152, "Ms. Pacheco gave a short ------- of the new safety rules.", "explain|explanatory|explained|explanation", 3, "word_form", 1, "Sau tính từ \"short\" cần danh từ."),
  p5(153, "The two sisters run the family farm -------.", "success|successfully|successful|succeeding", 1, "word_form", 1, "Bổ nghĩa cho động từ \"run\" nên cần trạng từ."),
  p5(154, "The view from the tower is truly -------.", "impress|impression|impressive|impressively", 2, "word_form", 2, "Sau \"is truly\" cần tính từ tả cảnh đẹp ấn tượng."),
  p5(155, "Payment is due ------- after the work has been completed.", "immediately|immediate|immediacy|more immediate", 0, "word_form", 2, "Bổ nghĩa cho cụm \"after the work ...\" nên cần trạng từ."),
  p5(156, "The gallery ------- its opening hours at the beginning of last summer.", "extends|will extend|has extended|extended", 3, "tense", 1, "\"Last summer\" nên dùng quá khứ đơn."),
  p5(157, "The two companies ------- together on several projects since 2015.", "work|have worked|worked|are working", 1, "tense", 1, "\"Since 2015\" đi với hiện tại hoàn thành."),
  p5(158, "This time tomorrow, we ------- over the Alps.", "fly|have flown|will be flying|flew", 2, "tense", 3, "Việc đang diễn ra tại một lúc trong tương lai: tương lai tiếp diễn."),
  p5(159, "Dinner will not ------- until all of the guests have arrived.", "be served|serve|serving|have served", 0, "voice", 1, "Bữa tối được dọn, sau \"will not\" dùng \"be\" + quá khứ phân từ."),
  p5(160, "The old maps ------- in a special room to protect them from light.", "keep|are keeping|have kept|are kept", 3, "voice", 1, "Bản đồ được cất giữ, sự thật hiện tại: bị động hiện tại đơn."),
  p5(161, "The news about the factory ------- very encouraging.", "are|is|have been|were", 1, "agreement", 2, "\"News\" có đuôi -s nhưng là số ít."),
  p5(162, "One of the windows in the storage rooms ------- broken.", "are|have been|is|were", 2, "agreement", 2, "Chủ ngữ là \"one\", số ít."),
  p5(163, "Ms. Reyes offered ------- the visitors around the city.", "showing|show|shown|to show", 3, "gerund_infinitive", 1, "\"Offer\" đi với \"to\" + động từ."),
  p5(164, "We look forward to ------- you at the opening next month.", "seeing|see|seen|saw", 0, "gerund_infinitive", 2, "\"To\" trong \"look forward to\" là giới từ nên dùng danh động từ."),
  p5(165, "Fans had to wait for over an hour in the ------- rain.", "froze|freezing|frozen|freeze", 1, "participle", 2, "\"Freezing rain\": mưa lạnh cóng."),
  p5(166, "The report ------- by Ms. Chandra will be discussed at the meeting.", "writing|writes|written|wrote", 2, "participle", 1, "Rút gọn của \"which was written by\"."),
  p5(167, "Mr. Boone has been ------- vacation since last Thursday.", "on|in|at|for", 0, "preposition", 1, "Cụm cố định \"on vacation\"."),
  p5(168, "The new road runs ------- the river for about six kilometers.", "between|among|until|along", 3, "preposition", 2, "Đường chạy dọc theo sông: \"along\"."),
  p5(169, "The tickets can be used at any time ------- the next six months.", "since|by|within|from", 2, "preposition", 2, "Trong khoảng sáu tháng tới: \"within\"."),
  p5(170, "The shop will stay open late tonight ------- customers can finish their holiday shopping.", "in case|so that|as if|even though", 1, "conjunction", 2, "Nêu mục đích, theo sau là mệnh đề có \"can\"."),
  p5(171, "------- the rain stopped, the children ran outside to play.", "As soon as|As well as|In addition|Due to", 0, "conjunction", 1, "\"As soon as\" + mệnh đề: ngay khi."),
  p5(172, "We can meet in my office ------- in the café across the street.", "nor|but|so|or", 3, "conjunction", 1, "Hai lựa chọn: \"or\"."),
  p5(173, "The restaurant, ------- opened in May, is already fully booked for July.", "that|where|which|who", 2, "relative_clause", 2, "Mệnh đề bổ sung nằm giữa hai dấu phẩy nên không dùng \"that\"."),
  p5(174, "Ms. Orlova said that she would lock the doors -------.", "she|herself|hers|her", 1, "pronoun", 1, "Đại từ phản thân nhấn mạnh: chính cô ấy khóa."),
  p5(175, "The second half of the film is much ------- than the first.", "funnier|funny|funniest|more funny", 0, "comparison", 1, "Có \"than\", tính từ ngắn tận cùng -y đổi thành \"funnier\"."),
  p5(176, "Unless the weather -------, the boat trip will be canceled.", "will improve|improved|improve|improves", 3, "conditional", 2, "Vế \"unless\" chỉ tương lai vẫn dùng hiện tại đơn, chủ ngữ số ít."),
  p5(177, "There were ------- mistakes in the second version, but none of them was serious.", "a little|much|a few|any", 2, "determiner", 2, "\"Mistakes\" đếm được số nhiều, câu khẳng định: \"a few\"."),
  p5(178, "Please write your name ------- so that we can read it.", "legibly|loudly|recently|equally", 0, "vocabulary", 3, "\"Legibly\": rõ ràng, dễ đọc."),
  p5(179, "The museum hopes to ------- more young visitors with its new program.", "distract|attract|extract|subtract", 1, "vocabulary", 1, "\"Attract visitors\": thu hút khách."),
  p5(180, "Because of the storm, there may be a ------- in the delivery of your order.", "decay|display|delight|delay", 3, "vocabulary", 1, "\"A delay in delivery\": sự chậm trễ khi giao hàng."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam6Reading = [
  // ---------- Part 6 ----------
  text("p6-21", `
To: All staff
From: Nadia Petrov, Facilities
Date: February 11
Subject: Heating

Dear colleagues,

As many of you have noticed, the heating on the fourth floor ---(1)--- properly since Monday. A technician visited us this morning and found that a part must be replaced.

The new part has been ordered and should arrive on Thursday. ---(2)---, anyone who works on the fourth floor is welcome to use the empty desks on the second floor. ---(3)---

I know that this has been uncomfortable, and I am ---(4)--- for your patience.

Nadia Petrov`, [
    ["Chỗ trống (1)", "does not work | has not been working | will not work | was not worked", 1, "tense", "", "\"Since Monday\" và vẫn còn hỏng: hiện tại hoàn thành tiếp diễn."],
    ["Chỗ trống (2)", "Meanwhile | Similarly | However | Therefore", 0, "linking", "", "Trong lúc chờ linh kiện: \"Meanwhile\"."],
    ["Chỗ trống (3)", "The fourth floor was painted two years ago. | Winters here are usually short, mild and rather wet. | The technician has a new telephone number. | We have also bought six small electric heaters.", 3, "sentence_choice", "", "\"Also\" nêu thêm một biện pháp tạm thời giúp nhân viên đỡ lạnh."],
    ["Chỗ trống (4)", "grateful | gratefully | gratitude | gratify", 0, "word_form", "", "Sau \"am\" cần tính từ."],
  ]),
  text("p6-22", `
WELCOME TO PEBBLE BEACH CAMPSITE

We are glad that you have chosen to stay with us. Please take a minute to read these simple rules.

Fires are allowed only in the stone circles ---(1)--- each tent space. Never leave a fire alone, and put it out completely before you go to bed. ---(2)---

Quiet hours are from 10 P.M. to 7 A.M. During these hours, please keep voices and music ---(3)---.

The beach is safe for swimming when the green flag is flying. If the flag is red, do not go into the water, ---(4)--- calm it looks.`, [
    ["Chỗ trống (1)", "into | during | beside | until", 2, "preposition", "", "Vòng đá nằm cạnh mỗi chỗ dựng lều."],
    ["Chỗ trống (2)", "The campsite has space for sixty tents. | A bucket of water is provided for this purpose. | Our shop sells bread and milk each morning. | Many families come back to the campsite every single year.", 1, "sentence_choice", "", "\"For this purpose\" là để dập lửa, ý của câu trước."],
    ["Chỗ trống (3)", "low | lowly | lower than | lowering", 0, "word_form", "", "\"Keep something low\": giữ cho nhỏ tiếng, cần tính từ."],
    ["Chỗ trống (4)", "whatever | whenever | whichever | however", 3, "conjunction", "", "\"However calm it looks\": dù trông êm đến đâu."],
  ]),
  text("p6-23", `
KARLSBERG (September 30) — After three years of work, the new city library will open its doors on Saturday. The building was designed by local architect Sanne Holm, ---(1)--- won an international competition for the project.

Its most unusual feature is the roof, which is covered with grass. Visitors ---(2)--- to walk on it and enjoy a view of the old town. ---(3)---

The library holds 90,000 books, twice as many as the old one. "But we did not build it just for books," says director Emil Brandt. "We built it for people who need a quiet place, a warm place or simply ---(4)--- to meet."`, [
    ["Chỗ trống (1)", "she | who | whose | which", 1, "relative_clause", "", "Thay cho người (Sanne Holm) và làm chủ ngữ của \"won\"."],
    ["Chỗ trống (2)", "invite | are inviting | are invited | inviting", 2, "voice", "", "Khách được mời: bị động."],
    ["Chỗ trống (3)", "On clear days, even the sea can be seen. | The old library was built in 1931. | Books must be returned within a month. | Ms. Holm also designs furniture for schools.", 0, "sentence_choice", "", "Nói tiếp về tầm nhìn từ mái nhà."],
    ["Chỗ trống (4)", "nobody | anything | everyone | somewhere", 3, "pronoun", "", "Một nơi nào đó để gặp nhau: \"somewhere to meet\"."],
  ]),
  text("p6-24", `
Dear Ms. Albright,

I am writing to recommend Tobias Engel, who worked in our bakery from 2019 to 2024.

Tobias came to us as a student with no experience. Within a year, he ---(1)--- how to run the morning shift on his own. He is honest, hardworking and always on time, ---(2)--- is not easy when the day begins at three in the morning.

He is also popular with customers. ---(3)---

We were very sorry to lose him when his family moved to your city. I am sure that he would be a valuable ---(4)--- to your team. Please call me if you have any questions.

Sincerely,
Greta Nyman`, [
    ["Chỗ trống (1)", "learns | will learn | is learning | had learned", 3, "tense", "", "Kể chuyện quá khứ, việc hoàn tất trước mốc \"within a year\"."],
    ["Chỗ trống (2)", "that | which | what | it", 1, "relative_clause", "", "\"Which\" thay cho cả ý phía trước: việc luôn đúng giờ."],
    ["Chỗ trống (3)", "Several of them still ask me how he is doing. | Our bakery is closed on public holidays. | The morning shift ends at eleven o'clock. | We have raised our prices only once since we opened.", 0, "sentence_choice", "", "Minh họa cho việc khách quý mến anh; \"them\" là khách hàng."],
    ["Chỗ trống (4)", "add | additional | addition | additionally", 2, "word_form", "", "Sau tính từ \"valuable\" cần danh từ."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-76", `
GOLDEN SCISSORS HAIR SALON

Your appointment: Friday, March 14, 4:15 P.M.
With: Paloma
Service: cut and color (about two hours)

Please arrive with dry hair. If you need to change or cancel, call us at least 24 hours before your appointment. Otherwise, we must charge half of the price.

Parking is free behind the building after 4 P.M.`, [
    ["What is the customer asked to do?", "Come with wet hair | Pay before the visit | Bring a photograph of a hairstyle | Give notice of any changes", 3, "detail", "", "Muốn đổi hay hủy phải gọi trước ít nhất 24 giờ."],
    ["What is suggested about the appointment?", "It will end after 6 P.M. | It will be shorter than usual. | It includes free coffee. | It was changed once before.", 0, "inference", "", "Bắt đầu 4:15 và kéo dài khoảng hai tiếng."],
  ]),
  text("p7-77", `
Helen Marsh, 3:15 P.M.
Hi, Ravi. Are you still at the hardware store?

Ravi Shah, 3:16 P.M.
In the parking lot, about to leave. Why?

Helen Marsh, 3:17 P.M.
The screws you bought yesterday are too long. They go right through the shelf.

Ravi Shah, 3:19 P.M.
Oh! What length do you need?

Helen Marsh, 3:20 P.M.
Three centimeters. A box of fifty should do.

Ravi Shah, 3:21 P.M.
Going back in. Anything else while I'm here?

Helen Marsh, 3:22 P.M.
Just some tape. The customer wants the shelves finished today.`, [
    ["At 3:21 P.M., what does Mr. Shah mean when he writes, \"Going back in\"?", "He will return to the office. | He has forgotten his keys. | He will buy the correct screws. | He is going to fix the shelf himself.", 2, "speaker_intent", "", "Anh quay vào cửa hàng để mua đinh vít đúng cỡ."],
    ["What are Ms. Marsh and Mr. Shah most likely doing?", "Moving to a new house | Working for a customer | Opening a store | Repairing a car", 1, "inference", "", "\"The customer wants the shelves finished today.\""],
  ]),
  text("p7-78", `
CITY OF ALDERTON
Street Tree Program

Would you like a tree in front of your home? The city will plant one for free!

How it works:
• Fill out the form at alderton.example/trees by September 1.
• A city worker will check that there is enough space.
• Choose from five kinds of trees.
• We will plant your tree in October or November.

In return, we ask you to water the tree twice a week during its first two summers. A green water bag will be provided.`, [
    ["What must residents do after a tree is planted?", "Pay a yearly fee | Give it water regularly | Cut its branches | Report its height to the city", 1, "detail", "", "Tưới hai lần một tuần trong hai mùa hè đầu."],
    ["What is true about the program?", "Trees are planted in the summer. | Residents plant the trees themselves. | Every home in Alderton will receive a tree. | A city employee visits before planting.", 3, "not_true", "", "\"A city worker will check that there is enough space.\""],
  ]),
  text("p7-79", `
To: Marketing team
From: Joel Abrams
Date: June 20
Subject: Photo day

Hi all,

The photographer is coming on Wednesday, June 25, to take new pictures for our Web site. The old ones are from 2016, and three of the people in them have since retired.

Each person will need about ten minutes. I have put a schedule on the kitchen door, so please write your name next to a time that suits you. Wear whatever you would normally wear to meet a customer, but avoid thin stripes, as they look strange on a screen.

If you would rather not have your picture taken, that is perfectly fine. Just let me know, and we will use a drawing instead. Our intern Mina is very good at them.

Joel`, [
    ["Why are new photographs needed?", "The company has a new name. | The camera was broken. | The current ones are out of date. | The office walls have been painted.", 2, "detail", "", "Ảnh cũ chụp từ 2016, ba người trong ảnh đã nghỉ hưu."],
    ["How should employees choose a time?", "By signing a list | By calling the photographer | By replying to the e-mail | By speaking with Mina", 0, "detail", "", "Ghi tên vào lịch dán ở cửa bếp."],
    ["What will happen if an employee does not want a photograph?", "The old picture will be kept. | Only a name will be shown. | The manager will talk to the employee. | A picture will be drawn.", 3, "detail", "", "\"We will use a drawing instead.\""],
  ]),
  text("p7-80", `
RECIPE CARD: Grandmother's Bean Soup
Serves six

The night before: cover 500 grams of dried beans with cold water.

1. Cook two onions and three carrots slowly in olive oil until soft.
2. Add the beans, two liters of fresh water and a bay leaf. Do not add salt yet, or the beans will stay hard.
3. Cook on low heat for ninety minutes.
4. Crush a cup of the beans with a fork and stir them back in. This makes the soup thick.
5. Now add salt, pepper and a little lemon juice.

It is even better the next day. It can be frozen for up to three months.`, [
    ["What must be done one day in advance?", "The vegetables must be cut and washed. | The beans must be put in water. | The soup must be frozen. | The oil must be warmed.", 1, "detail", "", "\"The night before: cover ... beans with cold water.\""],
    ["Why should salt NOT be added at the beginning?", "It would make the soup too thick. | It would change the color of the carrots. | It would keep the beans from getting soft. | It would burn in the oil with the onions.", 2, "detail", "", "\"Or the beans will stay hard.\""],
    ["How is the soup made thicker?", "By crushing some of the beans | By adding lemon juice | By cooking it for three hours | By using less water", 0, "detail", "", "Nghiền một cốc đậu rồi khuấy lại vào nồi."],
  ]),
  text("p7-81", `
To: Customer Service, Northway Rail
From: Ingrid Solberg
Date: November 4
Subject: The 7:52 to Bergholt

To whom it may concern,

I have taken the 7:52 train to Bergholt nearly every working day for eleven years. I am not writing to complain about delays, although I could.

I am writing about the conductor on that train yesterday, a young man with a red beard. An elderly passenger had boarded the wrong train and was very upset. He sat down next to her, called her daughter, and arranged for a colleague to meet her at the next station with a cup of tea. He did all this while checking everybody's tickets.

I did not ask for his name. I hope that you can find out who he is, and that you will show him this letter. People should hear about it when they do something well.

Yours faithfully,
Ingrid Solberg`, [
    ["Why did Ms. Solberg write the e-mail?", "To complain about a late train | To ask for a refund | To praise an employee | To report a lost item", 2, "main_idea", "", "Khen người soát vé đã giúp một hành khách lớn tuổi."],
    ["What did the conductor do for the elderly passenger?", "He contacted a member of her family. | He gave her a free ticket. | He drove her home after his shift ended. | He stopped the train.", 0, "detail", "", "\"Called her daughter.\""],
    ["What does Ms. Solberg want the company to do?", "Hire more conductors | Serve tea on the train | Change the train's morning schedule | Share her message with someone", 3, "detail", "", "\"I hope ... that you will show him this letter.\""],
  ]),
  text("p7-82", `
BUILDING NEWS: JANUARY

New tenants
A warm welcome to Tidewater Travel, who have moved into Suite 310. --[1]-- They are giving away a weekend in Bruges to celebrate, so drop a business card into the bowl at their door by January 31.

Lobby café
Many of you asked for longer hours, and we listened. From January 13, the café will open at 7 A.M. instead of 8. --[2]-- Closing time stays the same.

Security
Two laptops were taken from unlocked offices in December. --[3]-- If you see somebody that you do not recognize, a friendly "Can I help you?" is often enough.

Parking
Spaces 40 to 52 are now for electric cars only. --[4]-- Six chargers have been installed, and six more will follow in March.`, [
    ["How can readers enter Tidewater Travel's contest?", "By booking a trip | By leaving a business card | By visiting the café in January | By sending an e-mail", 1, "detail", "", "Thả danh thiếp vào chiếc bát ở cửa công ty."],
    ["What is changing at the café?", "Its closing time | Its menu | Its prices | Its opening time", 3, "detail", "", "Mở cửa lúc 7 giờ thay vì 8 giờ."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Please lock your door, even if you leave for only a few minutes.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Lời nhắc hợp nhất ngay sau tin mất hai máy tính ở phòng không khóa.", 2],
  ]),
  text("p7-83", `
THE LIBRARY OF THINGS

Do you own an electric drill? If so, when did you last use it? Studies suggest that the average drill is used for less than fifteen minutes in its whole life. That number stayed in Oskar Blom's mind for months. In 2018, he rented a former butcher's shop in Malmö and filled it with things that people need only once in a while.

Members of his "library" pay $4 a month and may borrow up to three items at a time: drills, tents, sewing machines, even a chocolate fountain. There are now 1,900 members and 740 items, nearly all of them donated.

Blom expected that things would come back broken. In fact, they often come back better. One member returned a tent with a new zipper. Another sharpened every knife in a picnic set. "When something belongs to everybody," says Blom, "it turns out that people take care of it."

The chocolate fountain is booked every weekend until April.`, [
    ["Why does the article mention an electric drill?", "To explain how to repair one | To describe Mr. Blom's first job | To compare the prices of tools in several shops | To give an example of something rarely used", 3, "inference", "", "Cả đời một chiếc máy khoan chỉ dùng chưa đến mười lăm phút."],
    ["What is indicated about the items in the library?", "Most were given for free. | They must be returned in a week. | They are bought from members. | They are sold at the end of the year.", 0, "detail", "", "\"Nearly all of them donated.\""],
    ["What surprised Mr. Blom?", "The number of members | The popularity of tents | The way members treated the items | The high cost of renting a shop", 2, "inference", "", "Anh tưởng đồ sẽ hỏng, thực tế nhiều món trả lại còn tốt hơn.", 2],
  ]),
  text("p7-84", `
Leila Haddad (11:02 A.M.) Hi, everyone. The Ferreira family has just called. They'd like to move their boat trip from Saturday to tomorrow.

Duncan Reid (11:04 A.M.) Tomorrow? The big boat's in the workshop until Friday.

Leila Haddad (11:05 A.M.) There are only five of them. Would they fit on the *Sandpiper*?

Duncan Reid (11:06 A.M.) Easily. It takes eight. But I'm teaching a sailing class all day.

Mei Tanaka (11:08 A.M.) I'm free after lunch, and I got my captain's license last month!

Leila Haddad (11:09 A.M.) Of course you did! Congratulations again. Would two o'clock work?

Mei Tanaka (11:10 A.M.) Perfect. The tide will be high, so we can go right up to the seal rocks.

Duncan Reid (11:12 A.M.) Remember to fill the tank first. I used most of the fuel yesterday.

Mei Tanaka (11:13 A.M.) Will do. Any children in the group?

Leila Haddad (11:14 A.M.) Two, aged six and nine. I'll put the small life jackets on board for you.`, [
    ["What do the people most likely do?", "They repair boats. | They take people on trips. | They sell sailing equipment. | They study sea animals.", 1, "inference", "", "Khách đặt chuyến đi thuyền, họ sắp thuyền và người lái."],
    ["Why will Mr. Reid NOT take the Ferreira family?", "He does not have a license. | He is on vacation. | He has to teach. | He will be repairing the big boat.", 2, "detail", "", "\"I'm teaching a sailing class all day.\""],
    ["At 11:09 A.M., what does Ms. Haddad mean when she writes, \"Of course you did\"?", "She now remembers Ms. Tanaka's news. | She does not believe Ms. Tanaka. | She thinks the captain's test was easy. | She is worried about the trip.", 0, "speaker_intent", "", "Cô nhớ ra Tanaka vừa có bằng lái thuyền, và đã từng chúc mừng (\"again\").", 2],
    ["What will Ms. Tanaka do before the trip?", "Call the Ferreira family | Look for life jackets | Check the time of the tide | Put fuel in the boat", 3, "next_action", "", "\"Remember to fill the tank first.\" - \"Will do.\""],
  ]),
  text("p7-85", `
THE COMPANY THAT ASKS YOU TO BUY LESS

Most clothing companies send their customers a message when something is on sale. Harrow & Pike sends one when something needs washing.

"Our jackets should be cleaned twice a year, not twice a month," says founder Imogen Pike. "Every wash makes the cloth a little weaker." --[1]-- The company, which began in a garage in Leeds in 2011, now has forty-three employees. Nine of them do nothing but repairs.

Customers can send back any Harrow & Pike product, no matter how old, and have it mended free of charge. Last year, the repair team fixed 6,200 items. --[2]-- The oldest was a pair of trousers that had been to Antarctica.

It sounds like a strange way to do business, and Pike's bank thought so too. --[3]-- Yet the numbers tell another story. Eight out of ten customers come back within three years, and the company spends almost nothing on advertising. "People tell their friends about a jacket that lasts," Pike says. "Nobody talks about a discount."

This spring, Harrow & Pike will open a shop in Bristol. --[4]-- There will be a sewing table in the window, where anyone can learn to replace a button.`, [
    ["What is unusual about Harrow & Pike?", "It sells only used clothes. | It helps customers keep their clothes longer. | It washes clothes for its customers. | It has no employees apart from the repair team.", 1, "main_idea", "", "Công ty khuyên ít giặt và sửa miễn phí để đồ bền hơn."],
    ["What is indicated about repairs?", "They cost nothing. | They take three years. | They are done in Bristol. | They are only for new products.", 0, "detail", "", "\"Have it mended free of charge.\""],
    ["According to Ms. Pike, how do most people hear about the company?", "From advertisements | From its bank | From discounts | From people they know", 3, "inference", "", "\"People tell their friends about a jacket that lasts.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"It refused to lend her money twice.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"It\" là ngân hàng của Pike, vừa nhắc ở câu trước.", 3],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-86", `
[Text 1: Announcement]
RIVERSIDE RUNNING CLUB: AUTUMN PROGRAM

New to running? Our ten-week course will take you from the sofa to five kilometers.

Group A: Mondays and Thursdays, 6:30 A.M., with Coach Bello
Group B: Tuesdays and Fridays, 7 P.M., with Coach Lindgren
Group C: Saturdays and Sundays, 9 A.M., with Coach Bello

The course starts in the week of September 8 and costs $60. Club members pay half. Each group is limited to fifteen runners.

You will need proper running shoes. Show this page at Stride Sports on Quay Street and get 15 percent off.

[Text 2: E-mail]
To: info@riversiderunning.example
From: Tamsin Oakley
Date: August 27
Subject: Autumn course

Hello,

I would like to join the autumn course. My doctor has been telling me to exercise for years, and I have finally run out of excuses.

I work at a hospital, and my shifts end at six in the evening, from Monday to Friday. I could never manage a morning run, and I spend every weekend with my parents in the country. That leaves only one group!

I have been a member of the club since the spring, although so far I have only come to the parties. I already have good shoes. My brother works at Stride Sports and chose them for me.

Is there somewhere to leave a bag while we run?

Thank you,
Tamsin Oakley`, [
    ["Who is the course designed for?", "Hospital workers | Beginners | Fast runners | Children", 1, "main_idea", "", "\"New to running?\" - từ ghế sofa đến chạy được năm cây số."],
    ["Who will most likely be Ms. Oakley's coach?", "Coach Lindgren | Coach Bello | Her doctor | Her brother", 0, "cross_reference", "", "Cô chỉ đi được buổi tối trong tuần: nhóm B của huấn luyện viên Lindgren.", 2],
    ["How much will Ms. Oakley pay for the course?", "$15 | $51 | $60 | $30", 3, "cross_reference", "", "Hội viên trả một nửa của 60 đô la.", 2],
    ["What is suggested about Ms. Oakley?", "She lives in the country. | She has run five kilometers before. | She has not run with the club yet. | She works at a sports store.", 2, "inference", "", "\"So far I have only come to the parties.\""],
    ["What does Ms. Oakley ask about?", "The price of shoes | A place for her belongings | The length of the course | A discount for her brother", 1, "detail", "", "\"Is there somewhere to leave a bag while we run?\""],
  ]),
  text("p7-87", `
[Text 1: Letter]
Brightwater Insurance
March 6

Dear Mr. Kowalczyk,

We have received your report about the damage to your kitchen on February 27. Before we can make a payment, we need the following:

1. Photographs of the damage
2. The plumber's bill, with the date and the cause of the leak
3. A list of damaged items, with their age and price
4. The enclosed form, signed by you

Please send these to us by March 31. Payments are normally made within ten working days. Please note that your policy does not cover the first $200 of any loss, nor any item that is more than ten years old.

Sincerely,
Amara Nwosu
Claims Department

[Text 2: E-mail]
To: claims@brightwater.example
From: Jan Kowalczyk
Date: March 11
Subject: Kitchen damage

Dear Ms. Nwosu,

Please find attached eight photographs, the plumber's bill and the signed form. The plumber found that an old pipe behind the sink had cracked in the cold.

These items were damaged:
• Wooden floor (laid in 2021): $900
• Two cupboards (2021): $450
• Refrigerator (bought in 2009): $600

The refrigerator still works, surprisingly, but it makes a noise like a helicopter. My wife has started calling it "the pilot."

If you need anything else, I can be reached most easily in the morning, as I teach in the afternoon.

Yours sincerely,
Jan Kowalczyk`, [
    ["What is the purpose of the letter?", "To refuse a payment | To offer a new policy | To request some documents | To recommend a good plumber", 2, "main_idea", "", "Công ty bảo hiểm xin ảnh, hóa đơn, danh sách và mẫu đơn."],
    ["What caused the damage?", "A broken pipe | A noisy refrigerator | A fire in the kitchen | A badly laid floor", 0, "detail", "", "Ống nước cũ sau bồn rửa bị nứt vì lạnh."],
    ["Which item will the company most likely NOT pay for?", "The floor | The cupboards | The pipe | The refrigerator", 3, "cross_reference", "", "Tủ lạnh mua năm 2009 đã hơn mười năm.", 2],
    ["How much will Mr. Kowalczyk most likely receive?", "$1,350 | $1,150 | $1,950 | $1,750", 1, "cross_reference", "", "900 + 450 = 1.350, trừ 200 đô la đầu tiên còn 1.150.", 3],
    ["When is the best time to call Mr. Kowalczyk?", "In the morning | At noon | In the afternoon | In the evening", 0, "detail", "", "\"I can be reached most easily in the morning.\""],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-88", `
[Text 1: Web page]
COMMUNITY HALL: ROOM RENTAL

Small Room (20 people): $15 an hour
Garden Room (50 people): $30 an hour, with doors to the garden
Main Hall (150 people): $55 an hour, with stage and sound system

Kitchen use: $25 per event
Charities pay half price for rooms. The kitchen fee stays the same.
The building closes at 10 P.M. Please allow time for cleaning.

[Text 2: E-mail]
To: bookings@communityhall.example
From: Rosa Martinelli
Date: April 3
Subject: Room for May 10

Hello,

I am a volunteer with Paws and Claws, a charity that finds homes for old dogs. We would like to hold a dinner on Saturday, May 10, from 5 P.M. to 9 P.M. We expect about forty guests, and some of them will have four legs, so a garden would be wonderful.

We will cook the food ourselves, so we need the kitchen, too. I can send proof that we are a registered charity.

Do you have any tables? We can borrow chairs from the school.

Best wishes,
Rosa Martinelli

[Text 3: E-mail]
To: Rosa Martinelli
From: Frank Osei, Hall Manager
Date: April 4
Subject: Re: Room for May 10

Dear Ms. Martinelli,

What a lovely idea. The room you want is free that evening, and dogs are welcome as long as they stay off the stage in the Main Hall. (There is a story behind that rule.)

We have twelve round tables and sixty chairs, so you can leave the school's where they are. The only thing we do not have is tablecloths.

Please send me the proof you mentioned, and I will prepare the contract. By the way, my wife and I lost our old dog last winter. Would you have two places left at that dinner?

Kind regards,
Frank Osei`, [
    ["What is indicated about the hall?", "It must be empty by 10 P.M. | It is owned by a school. | It has no kitchen. | It is closed on Saturdays.", 0, "detail", "", "\"The building closes at 10 P.M.\""],
    ["Which room will Ms. Martinelli most likely use?", "The Small Room | The Main Hall | The kitchen only | The Garden Room", 3, "cross_reference", "", "Bốn mươi khách và muốn có vườn: Garden Room.", 2],
    ["How much will the charity most likely pay in total?", "$145 | $85 | $60 | $120", 1, "cross_reference", "", "Bốn giờ × 30 = 120, giảm nửa còn 60, cộng bếp 25 là 85 đô la.", 3],
    ["What will Ms. Martinelli need to find elsewhere?", "Chairs | Tables | Tablecloths | A sound system", 2, "detail", "", "\"The only thing we do not have is tablecloths.\""],
    ["What does Mr. Osei suggest in his e-mail?", "He would like to attend the event. | He owns two dogs. | He will cook the food for the guests. | He does not allow animals.", 0, "inference", "", "\"Would you have two places left at that dinner?\""],
  ]),
  text("p7-89", `
[Text 1: Article]
FERRY TO RETURN AFTER TEN YEARS

PORT ELLERY (March 18) — The ferry between Port Ellery and Sealand Island will run again this summer, ten years after the last boat was sold.

The new ferry, the *Island Rose*, runs on electricity and carries 90 passengers and 12 cars. The trip takes 35 minutes. From June 1, there will be four trips a day. A ticket will cost $8, and islanders will travel for half price.

"My children have never known the island with a ferry," said Elsie Rowe, who runs Sealand's only guesthouse. "I'm building two more rooms."

[Text 2: Timetable]
ISLAND ROSE: SUMMER TIMETABLE (from June 1)

Leaves Port Ellery: 8:00, 11:00, 2:30, 5:30
Leaves Sealand Island: 9:30, 12:45, 4:00, 7:00

On Sundays, there is no first trip in either direction.
Cars must be booked by telephone. Bicycles travel free.

[Text 3: Online review]
★★★★★ "Worth the wait"

My friend and I spent a sunny Sunday on Sealand in June. We took the first boat of the day with our bicycles and rode around the whole island in three hours. There are more sheep than people.

We had lunch at the guesthouse, where the owner was painting a door and serving fish soup at the same time. She told us that both of her new rooms are booked until September.

One tip: bring cash. The nearest bank machine is back on the mainland. We caught the last ferry home, tired and happy.

— Gwen T.`, [
    ["What is true about the new ferry?", "It is faster than any other boat. | It is ten years old. | It carries only passengers. | It is powered by electricity.", 3, "detail", "", "\"Runs on electricity.\""],
    ["How much does a ticket cost for people who live on the island?", "$8 | $4 | $12 | Nothing", 1, "detail", "", "Dân đảo đi nửa giá của 8 đô la."],
    ["What time did Gwen most likely leave Port Ellery?", "At 8:00 | At 9:30 | At 11:00 | At 2:30", 2, "cross_reference", "", "Chủ nhật không có chuyến đầu nên chuyến sớm nhất là 11:00.", 3],
    ["Who served Gwen lunch?", "Ms. Rowe | Ms. Rowe's children | A ferry captain | A sheep farmer", 0, "cross_reference", "", "Bà Rowe là chủ nhà khách duy nhất trên đảo.", 2],
    ["What does Gwen suggest about the island?", "It is too crowded in June. | It has no place to get cash. | It is dangerous for cyclists. | It has several restaurants.", 1, "inference", "", "Máy rút tiền gần nhất nằm trên đất liền."],
  ]),
  text("p7-90", `
[Text 1: Memo]
To: Warehouse team
From: Priscilla Oyelaran, Operations Manager
Date: August 4
Subject: Suggestions, please

Every year we throw away around nine tons of cardboard. I am sure that we can do better, and I am sure that the best ideas will come from the people who handle the boxes.

Send me your suggestion by August 22. The writer of the best one will receive two extra days of vacation. The idea must cost less than $5,000 to start and must save money within one year.

[Text 2: Suggestion form]
Name: Bogdan Ilic
Date: August 19

My idea: a machine that cuts old boxes into soft strips. We could use the strips to protect glass and other breakable goods, instead of buying plastic.

Cost: a used machine is $3,800. I have found one in Dortmund.
Savings: we spend about $700 a month on plastic wrap.

Problem: the machine is noisy. I suggest that we put it in the old garage and run it on Friday afternoons, when there are fewer people around.

[Text 3: E-mail]
To: All staff
From: Priscilla Oyelaran
Date: September 1
Subject: And the winner is...

Dear all,

I received thirty-four suggestions, and I read every one of them twice. Several were excellent, and two were illegal.

The winner is Bogdan Ilic. The machine arrives next Tuesday. We will follow his plan exactly, except for one thing: the garage roof leaks, so we will put the machine in the loading area and give ear protection to anybody who works nearby.

Bogdan tells me that he will use his prize to visit his mother in Novi Sad. Thank you all for thinking so hard about boxes.

Priscilla`, [
    ["What is the purpose of the memo?", "To announce a new machine | To ask employees for ideas | To thank the warehouse team | To explain a change in vacation rules", 1, "main_idea", "", "Quản lý xin sáng kiến giảm rác bìa cứng."],
    ["Why does Mr. Ilic's idea meet the rule about cost?", "The strips can be sold. | The machine in Dortmund is free to use. | The machine costs less than the limit. | The company already owns a machine.", 2, "cross_reference", "", "Máy giá 3.800 đô la, dưới mức 5.000.", 2],
    ["What will the company be able to stop buying?", "Plastic wrap | Glass | Cardboard boxes | Ear protection", 0, "inference", "", "Dùng dải bìa thay cho màng nhựa."],
    ["What part of Mr. Ilic's plan was changed?", "The price | The day of the week | The type of machine | The location", 3, "cross_reference", "", "Mái nhà để xe bị dột nên đặt máy ở khu bốc hàng.", 2],
    ["What will Mr. Ilic most likely do with his prize?", "Buy a new machine | Take a trip | Repair a roof | Give it to a colleague", 1, "cross_reference", "", "Giải thưởng là hai ngày nghỉ thêm, anh dùng để về thăm mẹ.", 2],
  ]),
];
