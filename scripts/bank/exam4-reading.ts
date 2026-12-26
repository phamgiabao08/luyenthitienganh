import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ tư: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam4Part5 = [
  p5(91, "The instructions for the coffee machine are written very -------.", "clearly|clear|clarity|clearer", 0, "word_form", 1, "Bổ nghĩa cho \"are written\" nên cần trạng từ \"clearly\"."),
  p5(92, "Ms. Duval's ------- of the old theater took almost three years.", "restore|restored|restoration|restorable", 2, "word_form", 1, "Sau sở hữu cách \"Ms. Duval's\" và trước \"of\" cần danh từ."),
  p5(93, "The hikers found the mountain path surprisingly -------.", "difficulty|difficult|difficulties|more difficultly", 1, "word_form", 2, "\"Find + tân ngữ + tính từ\": thấy con đường khó."),
  p5(94, "All visitors must wear ------- footwear inside the factory.", "protect|protection|protects|protective", 3, "word_form", 1, "Đứng trước danh từ \"footwear\" nên cần tính từ."),
  p5(95, "The committee will make its final ------- after Thursday's meeting.", "decide|decision|decisive|decisively", 1, "word_form", 1, "Sau tính từ \"final\" cần danh từ, và \"make a decision\" là cụm cố định."),
  p5(96, "Last night, the storm ------- several trees along Harbor Road.", "damages|has damaged|is damaging|damaged", 3, "tense", 1, "\"Last night\" là mốc quá khứ đã xong nên dùng quá khứ đơn."),
  p5(97, "By the end of next month, Mr. Osei ------- all twelve of our branches.", "will have visited|visited|has visited|visits", 0, "tense", 3, "\"By the end of next month\": việc hoàn tất trước một mốc tương lai."),
  p5(98, "The lobby ------- when the first guests came in, so they were asked to use the side door.", "painted|was painting|was being painted|has been painted", 2, "voice", 3, "Sảnh đang được sơn đúng lúc khách đến: quá khứ tiếp diễn bị động."),
  p5(99, "Lunch ------- on the terrace whenever the weather is good.", "serves|is served|is serving|serving", 1, "voice", 1, "Bữa trưa được phục vụ, việc lặp lại nên dùng hiện tại đơn bị động."),
  p5(100, "Each of the new apartments ------- a small balcony facing the river.", "have|are having|has|having", 2, "agreement", 2, "Chủ ngữ là \"each\", luôn chia số ít."),
  p5(101, "A number of customers ------- about the new packaging this week.", "have complained|has complained|complains|is complaining", 0, "agreement", 3, "\"A number of\" + danh từ số nhiều đi với động từ số nhiều."),
  p5(102, "The hotel manager apologized for ------- the reservation by mistake.", "cancel|canceled|to cancel|canceling", 3, "gerund_infinitive", 1, "Sau giới từ \"for\" dùng danh động từ."),
  p5(103, "We would like ------- you for your help with the summer festival.", "thank|to thank|thanking|thanked", 1, "gerund_infinitive", 1, "\"Would like\" đi với \"to\" + động từ."),
  p5(104, "The documents ------- to this e-mail explain how to register.", "attaching|attach|attached|attachment", 2, "participle", 1, "Rút gọn của \"which are attached\": tài liệu được đính kèm."),
  p5(105, "Many viewers said that the ending of the film was -------.", "disappointing|disappointed|disappoint|disappointment", 0, "participle", 2, "Cái kết gây cảm giác thất vọng nên dùng đuôi -ing. Đuôi -ed tả người có cảm giác đó."),
  p5(106, "The pharmacy is located directly ------- the bus station.", "opposite|between|along|into", 0, "preposition", 1, "\"Opposite\": đối diện. \"Between\" cần hai nơi."),
  p5(107, "The meeting has been postponed ------- next Wednesday.", "since|within|during|until", 3, "preposition", 1, "\"Postpone until\": hoãn đến một thời điểm."),
  p5(108, "------- its small size, the camera takes excellent pictures.", "Although|Because|Despite|However", 2, "preposition", 2, "Theo sau là cụm danh từ nên dùng giới từ \"despite\". \"Although\" cần một mệnh đề."),
  p5(109, "Please turn off the lights ------- you are the last person to leave the office.", "unless|if|so|or", 1, "conjunction", 1, "Điều kiện: nếu bạn là người về sau cùng."),
  p5(110, "The store was so crowded ------- we decided to come back another day.", "when|than|as|that", 3, "conjunction", 2, "Cấu trúc \"so + tính từ + that\": đến mức mà."),
  p5(111, "The bakery sells not only bread ------- a wide choice of cakes.", "but also|as well|and|or else", 0, "conjunction", 1, "Cặp \"not only ... but also\"."),
  p5(112, "The house in ------- the writer was born is now a museum.", "that|where|which|whom", 2, "relative_clause", 3, "Sau giới từ \"in\" chỉ ngôi nhà nên dùng \"which\". \"Where\" không đi sau giới từ."),
  p5(113, "Mr. Lindgren repaired the old bicycle by -------.", "him|himself|his|he", 1, "pronoun", 1, "\"By himself\": tự mình làm."),
  p5(114, "Of the three proposals, Ms. Tanaka's is the ------- expensive.", "less|lesser|little|least", 3, "comparison", 2, "So trong ba đề xuất và có \"the\" nên dùng so sánh nhất."),
  p5(115, "If the museum ------- longer hours, more people would visit it.", "offered|offers|will offer|has offered", 0, "conditional", 2, "Vế chính có \"would\" + động từ nguyên mẫu nên vế \"if\" dùng quá khứ đơn."),
  p5(116, "There is ------- parking behind the building, so please come by bus.", "few|a few|little|many", 2, "determiner", 2, "\"Parking\" không đếm được, và ý câu là hầu như không có: \"little\"."),
  p5(117, "The technician will ------- the new software on every computer tonight.", "inform|install|invest|insist", 1, "vocabulary", 1, "\"Install software\": cài phần mềm."),
  p5(118, "The price of the tour ------- all meals and a boat trip.", "contains|concludes|consists|includes", 3, "vocabulary", 2, "Giá tour đã gồm các bữa ăn: \"includes\". \"Consists\" phải có \"of\"."),
  p5(119, "Guests are asked to show ------- identification when they check in.", "valid|loyal|fluent|vacant", 0, "vocabulary", 2, "\"Valid identification\": giấy tờ còn hiệu lực."),
  p5(120, "The company offers a full ------- on any item returned within thirty days.", "receipt|charge|refund|expense", 2, "vocabulary", 1, "\"Refund\": hoàn tiền, khớp với \"returned\"."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam4Reading = [
  // ---------- Part 6 ----------
  text("p6-13", `
To: All members
From: Riverside Fitness Club
Date: August 28
Subject: Changing rooms

Dear members,

The changing rooms on the first floor ---(1)--- from September 4 to September 15. New showers and larger lockers will be installed during this time.

While the work is being done, please use the changing rooms on the second floor, next to the yoga studio. ---(2)---, please take all of your belongings home after each visit, since there will be fewer lockers than usual. ---(3)---

We apologize for any inconvenience and thank you for your ---(4)---.

Riverside Fitness Club`, [
    ["Chỗ trống (1)", "were closed | have closed | closing | will be closed", 3, "tense", "", "Thư gửi ngày 28 tháng 8, việc diễn ra vào tháng 9 nên dùng tương lai."],
    ["Chỗ trống (2)", "In addition | For instance | As a result | Nevertheless", 0, "linking", "", "Thêm một lời nhắc nữa cho hội viên."],
    ["Chỗ trống (3)", "The yoga studio has a new teacher. | Any items left overnight will be moved to the front desk. | Our club opened twelve years ago. | Showers use a great deal of water, especially in the summer.", 1, "sentence_choice", "", "Nối tiếp lời nhắc mang đồ về: đồ để lại qua đêm sẽ bị chuyển đi."],
    ["Chỗ trống (4)", "patient | patiently | patience | patients", 2, "word_form", "", "Sau \"your\" cần danh từ: sự kiên nhẫn. \"Patients\" là bệnh nhân."],
  ]),
  text("p6-14", `
Dear Ms. Whitfield,

Thank you for ---(1)--- your apartment with Baxter Movers. This letter confirms that our team will arrive at 24 Orchard Lane on Saturday, May 17, at 8 A.M.

To help us work quickly, please make sure that all boxes are closed and ---(2)--- with the name of the room they belong in. ---(3)--- We recommend that you carry jewelry, passports and other valuable items yourself.

The balance of $320 is due when the move is complete. You may pay ---(4)--- by card or in cash.

Sincerely,
Owen Baxter`, [
    ["Chỗ trống (1)", "trust | to trust | trusting | trusted", 2, "gerund_infinitive", "", "Sau giới từ \"for\" dùng danh động từ. \"Trust us with something\": giao cho chúng tôi."],
    ["Chỗ trống (2)", "marked | marking | marks | marker", 0, "participle", "", "Hộp được ghi tên phòng, song song với \"closed\"."],
    ["Chỗ trống (3)", "Orchard Lane is a quiet street. | Our trucks were bought last year and are very comfortable. | The apartment has two bedrooms. | Our insurance does not cover small personal items.", 3, "sentence_choice", "", "Nêu lý do cho câu sau: nên tự mang đồ quý giá."],
    ["Chỗ trống (4)", "both | either | neither | whether", 1, "conjunction", "", "Cặp \"either ... or\": bằng thẻ hoặc tiền mặt."],
  ]),
  text("p6-15", `
HARBOR CITY (March 12) — The city's first night market will open on Friday, April 4, in the parking area ---(1)--- the old fish hall.

More than fifty stalls will offer food, clothing and handmade gifts from 6 P.M. until midnight. Local musicians will perform on a small stage every hour. ---(2)---

The idea came from a group of students at Harbor City College, who ---(3)--- it to the mayor last summer. "At first we thought she would say no," said Ines Moreau, one of the students. "Instead, she asked how soon we could start."

If the market is ---(4)---, the city plans to hold it every weekend until October.`, [
    ["Chỗ trống (1)", "among | behind | through | onto", 1, "preposition", "", "Bãi đỗ xe nằm phía sau chợ cá cũ."],
    ["Chỗ trống (2)", "Fish has become more expensive this year. | The mayor was elected in 2022. | Parking will not be allowed downtown. | Entrance to the market is free of charge.", 3, "sentence_choice", "", "Đoạn đang giới thiệu khu chợ có gì, câu về vé vào cửa hợp nhất."],
    ["Chỗ trống (3)", "proposed | propose | will propose | proposing", 0, "tense", "", "\"Last summer\" nên dùng quá khứ đơn."],
    ["Chỗ trống (4)", "success | succeed | successful | successfully", 2, "word_form", "", "Sau \"is\" cần tính từ."],
  ]),
  text("p6-16", `
FREQUENTLY ASKED QUESTIONS: Library Cards

Who can get a library card?
Anyone who lives, works or studies in Norwood can apply. Children under twelve need the ---(1)--- of a parent.

How do I apply?
Fill out the form on our Web site, and then visit any branch to pick up your card. ---(2)---

How many items can I borrow?
You may borrow up to ten items at a time. Most items can be kept for three weeks, ---(3)--- new films must be returned after seven days.

What if I lose my card?
Please tell us as soon as possible so that nobody else can use it. A new card ---(4)--- $2.`, [
    ["Chỗ trống (1)", "permission | permit | permitted | permissive", 0, "word_form", "", "Sau \"the\" cần danh từ: sự cho phép của phụ huynh."],
    ["Chỗ trống (2)", "The library has a large garden. | We have five branches in total. | Don't forget to bring something that shows your address. | Films are kept on the second floor, next to the music collection.", 2, "sentence_choice", "", "Đang hướng dẫn đến lấy thẻ nên câu nhắc mang giấy tờ có địa chỉ là hợp nhất."],
    ["Chỗ trống (3)", "because | but | so | once", 1, "linking", "", "Hai vế đối lập: phần lớn ba tuần, phim mới chỉ bảy ngày."],
    ["Chỗ trống (4)", "spends | pays | prices | costs", 3, "vocabulary", "", "Vật có giá bao nhiêu dùng \"cost\". \"Spend\" và \"pay\" cần chủ ngữ là người."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-46", `
DELIVERY NOTICE

Sorry we missed you!

We tried to deliver a package to you today, June 11, at 2:20 P.M. It is too large for your mailbox, and it requires a signature.

[ ] We will try again tomorrow.
[X] Your package is with your neighbor at number 36.
[ ] Please collect it from our depot.

Driver: Kofi`, [
    ["Why was the package not left in the mailbox?", "The address was wrong. | The mailbox was locked. | The package did not fit. | The driver was in a hurry.", 2, "detail", "", "\"It is too large for your mailbox.\""],
    ["What should the person do to get the package?", "Visit someone nearby | Stay home the next day | Go to a depot | Call the driver", 0, "detail", "", "Ô được đánh dấu ghi gói hàng đang ở nhà hàng xóm số 36."],
  ]),
  text("p7-47", `
Marcin Nowak, 9:12 A.M.
Hi, Aiko. I'm at the florist's. They don't have any white roses today.

Aiko Mori, 9:13 A.M.
Oh no. The dinner starts at six. What do they have?

Marcin Nowak, 9:15 A.M.
Yellow tulips and some pink lilies. The tulips are really fresh.

Aiko Mori, 9:16 A.M.
The tablecloths are pink.

Marcin Nowak, 9:17 A.M.
Lilies it is, then. Twelve bunches?

Aiko Mori, 9:19 A.M.
Make it fourteen. They've added two tables. And please keep the receipt.`, [
    ["At 9:16 A.M., why does Ms. Mori most likely write, \"The tablecloths are pink\"?", "To correct a mistake about the tables | To complain about a color | To explain why she is late | To help Mr. Nowak choose some flowers", 3, "speaker_intent", "", "Khăn bàn màu hồng nên chọn hoa ly hồng. Anh Nowak hiểu ngay: \"Lilies it is, then.\""],
    ["Why does Ms. Mori ask for more flowers?", "Some flowers are not fresh. | There will be extra tables. | The price is low. | The dinner has been moved to a larger room.", 1, "detail", "", "\"They've added two tables.\""],
  ]),
  text("p7-48", `
CEDAR GROVE CINEMA
Monday Is Family Day!

Every Monday in July and August, children under 12 watch for free when they come with an adult who has bought a full-price ticket. One free ticket per adult.

Films start at 10 A.M. and 1 P.M. Doors open thirty minutes earlier.

Bring your own snacks if you like, but please, no hot food. Free tickets cannot be booked online. Pick them up at the counter on the day of the film.`, [
    ["What is needed to receive a free ticket?", "A membership card | A paying adult | An online booking | A birthday invitation", 1, "detail", "", "Trẻ dưới 12 tuổi đi cùng người lớn mua vé đủ giá."],
    ["What is NOT allowed at the cinema?", "Cold snacks | Children under 12 | Arriving thirty minutes early | Hot meals", 3, "not_true", "", "\"Please, no hot food.\""],
  ]),
  text("p7-49", `
To: Lena Fischer
From: Dominic Reyes, Parkview Dental
Date: November 6
Subject: Your appointment

Dear Ms. Fischer,

I am writing about your appointment with Dr. Aldridge on Tuesday, November 12, at 3:15 P.M. Unfortunately, Dr. Aldridge has to attend a conference that day.

We can offer you two choices. You can see Dr. Aldridge on Thursday, November 14, at 9:40 A.M., or you can keep your original time and see Dr. Sato instead. Dr. Sato joined us in the spring and has read your file.

Please call us at 555-0162 by Friday to let us know which you prefer. If we do not hear from you, we will book the Thursday appointment for you.

Kind regards,
Dominic Reyes`, [
    ["Why must the appointment be changed?", "A dentist will be away. | An office will be closed. | A file has been lost. | A patient is ill.", 0, "main_idea", "", "Bác sĩ Aldridge phải dự hội nghị hôm đó."],
    ["What is indicated about Dr. Sato?", "She works only on Thursdays. | She will speak at a conference. | She started working there this year. | She has treated Ms. Fischer several times before.", 2, "inference", "", "\"Dr. Sato joined us in the spring.\" Bác sĩ chỉ mới đọc hồ sơ, chưa chữa cho cô Fischer."],
    ["What will happen if Ms. Fischer does not call?", "Her appointment will be canceled without notice. | She will be given the later appointment. | She will see Dr. Sato. | She will have to pay a fee.", 1, "detail", "", "\"We will book the Thursday appointment for you\": thứ Năm 14, muộn hơn ngày cũ."],
  ]),
  text("p7-50", `
HOW TO RETURN YOUR RENTAL SKIS

1. Dry the skis and boots with one of the towels by the door. Wet equipment cannot be stored safely.

2. Place the skis on the rack that matches the color of the sticker on them. Boots go on the shelves below.

3. Tell us if anything is broken or loose. There is no charge for normal wear, and it helps us keep the next person safe.

4. Hand in your rental card at the desk. We will give you back your deposit in the same way that you paid it.

Returning after 6 P.M.? Leave everything in the locked room next to the ticket office. The code is printed on your rental card. Your deposit will be sent to you the following day.`, [
    ["What are customers asked to do first?", "Show a card | Dry the equipment | Remove a sticker | Choose a shelf", 1, "detail", "", "Bước 1 là lau khô ván và giày."],
    ["How can customers find the right rack?", "By asking at the desk | By checking the size of the boots | By reading a number on the card | By looking at a colored sticker", 3, "detail", "", "\"The rack that matches the color of the sticker.\""],
    ["What is true about people who return skis after 6 P.M.?", "They will not get their deposit on the same day. | They must pay an extra charge. | They have to call the ticket office. | They should keep their rental card for the next visit.", 0, "inference", "", "\"Your deposit will be sent to you the following day.\""],
  ]),
  text("p7-51", `
LETTERS TO THE EDITOR

I read with interest your article about the plan to remove the benches from Station Square ("A Tidier Square," April 9). According to the city, the benches attract litter.

I have had lunch on one of those benches almost every working day for sixteen years. I have met a retired sailor there, a young violinist, and the woman who is now my business partner. In all that time, I have seen exactly one trash can in the square, and it is usually full by noon.

Perhaps the city could try adding a few more before it takes away the only place where people can sit down without buying a coffee.

Harold Pym
Station Road`, [
    ["Why did Mr. Pym write the letter?", "To advertise his business | To thank the city for its work | To disagree with a plan | To correct a date in an article", 2, "main_idea", "", "Ông không đồng ý với kế hoạch dỡ ghế ở quảng trường."],
    ["What is suggested about Mr. Pym?", "He goes to the square regularly. | He is retired. | He works for the city council. | He plays the violin with a partner.", 0, "inference", "", "Ông ăn trưa ở đó gần như mỗi ngày làm việc suốt mười sáu năm."],
    ["What does Mr. Pym recommend?", "Opening a café | Moving the benches | Cleaning the square at noon | Providing more trash cans", 3, "inference", "", "\"Adding a few more\" là thêm thùng rác, vì cả quảng trường chỉ có một chiếc."],
  ]),
  text("p7-52", `
To: All staff
From: Beatriz Campos, Operations
Date: January 20
Subject: Company bicycles

Our six company bicycles were used more than 900 times last year. --[1]-- That is good news for our health and for our taxi budget, which fell by a third.

However, three of the bicycles are now in poor condition. Two have been repaired so often that it would be cheaper to replace them. --[2]-- We have therefore ordered three new electric bicycles, which will arrive in the first week of February.

Because electric bicycles are heavier and faster, everyone who wants to use one must first take a short safety course. --[3]-- Courses will be held in the parking area on February 6 and 7, and each lasts about forty minutes.

The old system of signing your name on a sheet of paper will end. --[4]-- From February 10, you will book a bicycle with the same phone application that we use for meeting rooms.`, [
    ["What is suggested about the bicycles last year?", "They helped the company spend less on taxis. | They were used less often than the company had expected. | They were all repaired twice. | They were bought in February.", 0, "inference", "", "Ngân sách taxi giảm một phần ba."],
    ["What must employees do before using an electric bicycle?", "Sign a sheet of paper | Pay a deposit | Complete some training | Pass a health check", 2, "detail", "", "\"Must first take a short safety course.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"The third was damaged in an accident in December.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Ba chiếc hỏng: hai chiếc sửa quá nhiều lần, câu này nói về chiếc thứ ba.", 2],
  ]),
  text("p7-53", `
A SECOND LIFE FOR SAILS

A sail on a racing boat lasts about two seasons. After that, it loses its shape and is usually thrown away. In 2016, Teresa Vidal, who repaired sails in the port of Valencia, began to wonder what else could be done with them.

Her first idea was a tent. It leaked. Her second was a set of curtains, which nobody bought. Then a friend asked her for a bag that would survive a winter of cycling to work. She made one in an evening from an old sail, and within a week eleven people had asked her where it came from.

Today, Vidal's workshop turns about nine hundred sails a year into bags, and boat owners from six countries send her their old ones without asking for anything in return. Each bag carries a small label with the name of the boat. "People write to tell me where their boat has been," she says. "One of them had crossed the Atlantic four times before it went to the supermarket."`, [
    ["What is the article mainly about?", "A sailing competition | A repair shop that closed | A business that reuses materials | A sailing trip across the Atlantic Ocean", 2, "main_idea", "", "Xưởng biến buồm cũ thành túi."],
    ["What is indicated about Ms. Vidal's first two ideas?", "They were not successful. | They were suggested by a friend. | They were sold in six countries. | They took an evening to make.", 0, "inference", "", "Lều thì bị dột, rèm thì không ai mua."],
    ["What is true about the old sails?", "They are bought at a high price. | They are cut from new material. | They come only from boats in the port of Valencia. | They are given to Ms. Vidal free of charge.", 3, "detail", "", "\"Without asking for anything in return\": không đòi gì.", 2],
  ]),
  text("p7-54", `
Priya Nair (1:30 P.M.) Hi, both. The new brochure goes to the printer at five. Any last changes?

Callum Byrne (1:33 P.M.) The phone number on the back page is our old one.

Priya Nair (1:34 P.M.) Good catch! I'll fix it right now. Renata, did the travel agency send the photo of the castle?

Renata Costa (1:36 P.M.) They did, but it's very small. It won't look good on a full page.

Callum Byrne (1:38 P.M.) I went there with my family in May. I took about two hundred pictures.

Priya Nair (1:39 P.M.) Really? Could we see a few?

Callum Byrne (1:40 P.M.) They're on my computer at home, but I can be back here with them by three.

Renata Costa (1:42 P.M.) That gives us two hours. I can prepare the page with an empty space and drop the picture in when you're back.

Priya Nair (1:43 P.M.) Perfect. And I'll call the printer to say that they might get it a little after five, just in case.`, [
    ["What are the people working on?", "A travel booking | A printed document | A family photo album | A telephone list", 1, "main_idea", "", "Tờ giới thiệu sẽ gửi cho nhà in lúc năm giờ."],
    ["What mistake did Mr. Byrne find?", "A wrong telephone number | A missing page | An old photograph | An incorrect price", 0, "detail", "", "\"The phone number on the back page is our old one.\""],
    ["At 1:38 P.M., what does Mr. Byrne imply when he writes, \"I took about two hundred pictures\"?", "He needs more time for his work. | He is tired after his vacation. | One of his photos might be used. | The agency should pay him.", 2, "speaker_intent", "", "Ảnh của công ty du lịch quá nhỏ, anh gợi ý dùng ảnh của mình."],
    ["What will Ms. Nair do next?", "Go home to get a file | Prepare an empty page | Visit a castle | Contact the printer", 3, "next_action", "", "\"I'll call the printer.\" Việc chuẩn bị trang là của Renata."],
  ]),
  text("p7-55", `
SMALL TOWN, BIG SCREEN

LOCHMERE (September 14) — For three weeks this summer, the population of Lochmere doubled. The film company Northlight Pictures chose the fishing town as the setting for *The Lighthouse Keeper's Daughter*, and 1,100 actors, builders and drivers moved in. --[1]--

"Every room was taken," says Agnes Muir, who runs a guesthouse on the harbor. "I even rented out my son's bedroom. He slept in the kitchen and told everyone about it." --[2]--

Not everybody was delighted. Fishing boats had to leave before 4 A.M. so that they would not appear in the morning scenes, and Main Street was closed for six days. --[3]-- The company paid each shop on the street $300 a day, but some owners say that they normally earn more in the high season.

Still, most residents hope for a lasting effect. After a television series was filmed in nearby Craigdon, the number of visitors there rose by forty percent. Lochmere's council has already printed a map of the places used in the film. --[4]-- It will be available from the tourist office when the film opens in March.`, [
    ["What is the purpose of the article?", "To review a new film | To describe how filming affected a town | To announce that a street will be closed | To advertise a guesthouse", 1, "main_idea", "", "Kể về ba tuần quay phim và ảnh hưởng tới Lochmere."],
    ["What is suggested about some shop owners?", "They appeared in the film. | They moved to Craigdon. | They rented out rooms to the actors and builders. | They were not satisfied with a payment.", 3, "inference", "", "Họ nói mùa cao điểm bình thường kiếm được hơn 300 đô la một ngày."],
    ["Why is Craigdon mentioned?", "It shows how filming can bring tourists. | It was the company's first choice for the film. | It is where the actors stayed. | It has printed a similar map.", 0, "inference", "", "Lượng khách ở đó tăng bốn mươi phần trăm sau khi có phim.", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Delivery trucks were sent around the hill, which added twenty minutes to every trip.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Nêu thêm hậu quả của việc đóng đường Main Street.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-56", `
[Text 1: Web page]
THE COPPER KETTLE COOKING SCHOOL
Evening classes, all from 6:30 P.M. to 9 P.M.

Mondays: Bread for Beginners, $45
Tuesdays: Fresh Pasta, $55
Wednesdays: Vegetarian Indian Dishes, $50
Thursdays: Fish and Seafood, $70

All ingredients are included. Classes have no more than ten people. Bring a friend, and each of you will receive $5 off. You may change your booking up to three days before the class. After that, we cannot return your money, but you are welcome to send someone in your place.

[Text 2: E-mail]
To: info@copperkettle.example
From: Julian Marsh
Date: Wednesday, October 8
Subject: My booking

Hello,

I booked two places in tomorrow's class for my wife and me. It was going to be a birthday surprise for her. Unfortunately, I have just learned that I have to fly to Oslo for work in the morning.

I know that it is too late to change the booking, so my wife will come with her sister Clara instead of me. Could you tell me whether Clara can wear contact lenses while cutting onions? She is a little worried about it!

One more question. My wife cannot eat shrimp. Will there be another dish that she can prepare?

Thank you,
Julian Marsh`, [
    ["What is indicated about the classes?", "They take place on weekends. | They are for small groups. | They last three hours. | They are only for beginners.", 1, "detail", "", "\"Classes have no more than ten people.\""],
    ["Which class did Mr. Marsh book?", "Bread for Beginners | Fresh Pasta | Vegetarian Indian Dishes | Fish and Seafood", 3, "cross_reference", "", "Thư viết thứ Tư, lớp học vào ngày mai là thứ Năm."],
    ["How much did Mr. Marsh most likely pay in total?", "$130 | $140 | $65 | $70", 0, "cross_reference", "", "Hai người, mỗi người 70 - 5 = 65 đô la, tổng cộng 130.", 3],
    ["Why can Mr. Marsh NOT attend the class?", "It is his birthday. | He does not eat seafood. | He has to travel for work. | He forgot to pay.", 2, "detail", "", "\"I have to fly to Oslo for work in the morning.\""],
    ["What is true about Clara?", "She will replace Mr. Marsh in the class. | She works at the cooking school on Thursdays. | She cannot eat shrimp. | She is Mr. Marsh's sister.", 0, "inference", "", "Clara là chị em của vợ anh và đi thay anh. Người không ăn được tôm là vợ anh."],
  ]),
  text("p7-57", `
[Text 1: Memo]
To: All sales representatives
From: Gloria Hansen, Travel Desk
Date: April 2
Subject: New travel rules

Starting on May 1, the following rules will apply to all business trips.

• Trips of less than four hours must be made by train, not by plane.
• Hotels may cost up to $140 a night, or $190 in capital cities.
• Meals will be paid for up to $45 a day. Receipts are required for anything over $10.
• Expense reports must be sent to me within ten days of your return.

If you need to spend more than these limits, ask your manager for permission before you travel.

[Text 2: Expense report]
Name: Viktor Dahl
Trip: Client visit, Bergstad (not a capital city)
Dates: May 12 to May 14
Date sent: May 20

Train, return: $118
Hotel, two nights at $165: $330
Meals, May 12: $38
Meals, May 13: $44
Meals, May 14: $21
Taxi from station: $9

Note: A medical conference was being held in Bergstad that week, and every cheaper hotel was full. Ms. Lindqvist gave her approval on May 6. Her e-mail is attached. I do not have a receipt for the taxi.`, [
    ["What is the purpose of the memo?", "To announce a sales meeting | To explain rules about travel costs | To recommend some hotels | To ask employees for missing receipts", 1, "main_idea", "", "Nêu các quy định mới về đi công tác."],
    ["Which of Mr. Dahl's costs was higher than the usual limit?", "The train | The meals on May 13 | The hotel | The taxi", 2, "cross_reference", "", "Bergstad không phải thủ đô nên mức tối đa là 140 đô la, anh ở phòng 165."],
    ["Who most likely is Ms. Lindqvist?", "Mr. Dahl's manager | A client in Bergstad | A hotel employee | A doctor", 0, "cross_reference", "", "Muốn chi vượt mức phải xin quản lý, và cô ấy là người đồng ý.", 2],
    ["Why is the missing taxi receipt probably NOT a problem?", "The taxi was shared with a client. | Ms. Hansen paid for the taxi. | A copy was sent by e-mail. | The cost was under a certain amount.", 3, "cross_reference", "", "Chỉ cần hóa đơn cho khoản trên 10 đô la, tiền taxi là 9.", 3],
    ["What does Mr. Dahl say about Bergstad?", "It is a capital city. | An event made hotel rooms hard to find. | It cannot be reached by train in less than four hours. | Its restaurants are expensive.", 1, "detail", "", "Có hội nghị y khoa nên các khách sạn rẻ hơn đều kín phòng."],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-58", `
[Text 1: Notice]
WESTBROOK COMMUNITY GARDEN
Plots available!

Twelve garden plots will be free from March 1. The yearly fee is $40 for a small plot and $65 for a large one. Water is included, and tools can be borrowed from the shed.

Members agree to work for the whole garden on two Saturdays a year. To apply, write to Noel Brandt at noel@westbrookgarden.example by February 10. If we receive more than twelve requests, people who live in Westbrook will be given a plot first.

[Text 2: E-mail]
To: Noel Brandt
From: Samira Haddad
Date: February 3
Subject: Garden plot

Dear Mr. Brandt,

I would love to have a small plot in the garden. I live in Eastfield, but I work at the Westbrook post office and pass the garden every day.

I grew up on a farm, so I know how to look after vegetables. I would be happy to teach a class for children in the summer if that would be useful.

I do have one question. I work every Saturday. Would it be possible to do my share of the work on a Sunday?

Kind regards,
Samira Haddad

[Text 3: E-mail]
To: Samira Haddad
From: Noel Brandt
Date: February 14
Subject: Re: Garden plot

Dear Ms. Haddad,

Good news! We had only nine requests, so everybody will get a plot. The small ones are all taken, however. I can offer you a large one at the same price as a small one for the first year.

Sundays are no problem at all. In fact, I am usually there myself on Sunday mornings.

We have wanted to do something for families for a long time, so I would like to take you up on your kind offer. Could we meet at the garden on February 22 to talk about it? I will give you the key to the shed then as well.

Best wishes,
Noel Brandt`, [
    ["What is included in the yearly fee?", "Seeds | Water | A set of tools | A parking space", 1, "detail", "", "\"Water is included.\" Dụng cụ thì mượn ở nhà kho."],
    ["Why might Ms. Haddad have been refused a plot if there had been many requests?", "She applied too late. | She has no experience with vegetables. | She does not live in Westbrook. | She wanted a large plot.", 2, "cross_reference", "", "Người sống ở Westbrook được ưu tiên, còn cô sống ở Eastfield.", 2],
    ["How much will Ms. Haddad pay for the first year?", "$40 | $65 | $25 | $105", 0, "cross_reference", "", "Ô lớn nhưng tính bằng giá ô nhỏ: 40 đô la.", 2],
    ["In the third text, the phrase \"take you up on\" is closest in meaning to", "ask about | pay for | think over | accept", 3, "vocabulary", "", "\"Take someone up on an offer\": nhận lời đề nghị."],
    ["What will Ms. Haddad and Mr. Brandt probably discuss on February 22?", "A class for children | A change of price | A job at the post office | A new water system", 0, "cross_reference", "", "Cô đề nghị dạy trẻ em vào mùa hè, anh hẹn gặp để bàn việc đó.", 2],
  ]),
  text("p7-59", `
[Text 1: Advertisement]
BRIGHTLINE WINDOW CLEANING
Homes and offices since 1998

Basic: outside of windows, $60
Standard: outside and inside, $95
Complete: outside, inside and frames, $130
Prices are for buildings with up to fifteen windows. Add $4 for each extra window.

This month only: new customers get 20 percent off any service!

[Text 2: Online form]
Name: Theo Lambert
Address: 7 Quarry Street
Number of windows: 15
Service: Standard
Have you used Brightline before? No
Preferred day: Any weekday morning
Notes: We have a large dog. He is friendly, but he will be in the kitchen, so please do the inside of the kitchen window last and call me before you go in.

[Text 3: Customer review]
★★★★☆

I booked Brightline for the first time last month. Two people came exactly on time, wore covers over their shoes and moved every plant back to its place. The windows look wonderful.

My only complaint is about communication. I had asked them to phone me before going into one of the rooms. They didn't, and it took me half an hour to catch my dog! To be fair, the owner called the same evening to apologize and offered me a free cleaning in the spring. I will certainly say yes.

Theo L.`, [
    ["What is stated about Brightline?", "It cleans only private homes. | It has been in business since 1998. | It works only on weekday mornings. | It sells windows.", 1, "detail", "", "\"Homes and offices since 1998.\""],
    ["How much did Mr. Lambert most likely pay?", "$95 | $60 | $48 | $76", 3, "cross_reference", "", "Gói Standard 95 đô la, khách mới giảm 20 phần trăm: 95 - 19 = 76.", 3],
    ["Which room does Mr. Lambert refer to in his review?", "The kitchen | The living room | The bathroom | The office", 0, "cross_reference", "", "Trong đơn, anh nhờ gọi trước khi vào bếp vì có chó ở đó.", 2],
    ["What did Mr. Lambert like about the service?", "The low price | The regular phone calls | The careful workers | The friendly dog", 2, "detail", "", "Họ đúng giờ, bọc giày và đặt lại cây đúng chỗ."],
    ["What will Mr. Lambert probably do in the spring?", "Ask for his money back | Use Brightline again | Buy new plants | Try another company", 1, "inference", "", "Chủ công ty mời một lần lau miễn phí, anh nói chắc chắn nhận lời."],
  ]),
  text("p7-60", `
[Text 1: Schedule]
NORTHERN BOOKSELLERS' CONFERENCE
Saturday, June 14, Aldgate Hotel

9:30 Opening talk: Why Readers Come Back (Main Hall) — Oscar Lindholm
11:00 Selling Books to Teenagers (Room 1) — Mei-Ling Chow
11:00 Small Shops, Big Rents (Room 2) — Patrick Doyle
2:00 Running a Book Club (Room 1) — Esther Quaye
3:30 Group discussion with all speakers (Main Hall)

[Text 2: E-mail]
To: Oscar Lindholm
From: Hannah Weiss, Conference Organizer
Date: June 12
Subject: Small change

Dear Mr. Lindholm,

I hope you are looking forward to Saturday. Mr. Doyle has just told us that his train will not get in until one o'clock. We would therefore like to give him the two o'clock time, in the same room, and move Ms. Quaye's talk to eleven. She has kindly agreed.

Your own talk is not affected. We have placed a microphone and a glass of water on the stage for you, and copies of your new book will be on sale outside the hall. Would you be willing to sign some of them during the lunch break?

Best regards,
Hannah Weiss

[Text 3: Article]
BOOKSELLERS LOOK TO THE FUTURE

More than 200 owners of small bookshops met at the Aldgate Hotel on Saturday. Opening speaker Oscar Lindholm told them to stop worrying about online stores. "Nobody ever made a friend on a shopping page," he said, to loud applause.

The most crowded event of the day was the afternoon talk on rising rents, where people had to stand along the walls. Many shared stories of their own. Celia Hart, who owns a shop in Dunmore, said that she now rents half of her space to a tea seller. "We send each other customers all day long," she said.

The next conference will be held in Dunmore in June of next year.`, [
    ["Who will speak at 11:00 according to the new plan?", "Mr. Lindholm and Mr. Doyle | Ms. Chow and Mr. Doyle | Ms. Chow and Ms. Quaye | Ms. Quaye and Ms. Weiss", 2, "cross_reference", "", "Cô Chow giữ giờ cũ, cô Quaye đổi sang 11 giờ thay ông Doyle.", 2],
    ["What does Ms. Weiss ask Mr. Lindholm to do?", "Sign copies of his book | Shorten his talk | Bring a microphone | Meet Mr. Doyle at the station", 0, "detail", "", "\"Would you be willing to sign some of them during the lunch break?\""],
    ["In which room was the most crowded event held?", "The Main Hall | Room 1 | A restaurant | Room 2", 3, "cross_reference", "", "Buổi về tiền thuê là của ông Doyle, đổi giờ nhưng vẫn ở phòng 2.", 3],
    ["What does Mr. Lindholm suggest about small bookshops?", "They should sell books online. | They offer a personal contact that Web sites cannot. | They should lower their prices. | They need larger spaces for events with famous speakers.", 1, "inference", "", "\"Nobody ever made a friend on a shopping page.\"", 2],
    ["What is indicated about Ms. Hart?", "She shares her shop with another business. | She gave a talk about rent. | She sells tea and coffee at the Aldgate Hotel. | She organized the conference.", 0, "detail", "", "Cô cho một người bán trà thuê nửa cửa hàng."],
  ]),
];
