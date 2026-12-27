import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ hai mươi mốt: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam21Part1 = [
  creditedPhoto("121", "123", ["One of the men is playing a violin.", "One of the men is tuning a guitar.", "The men are walking off the stage.", "The men are packing up their instruments."], 0, "people_things", 1,
    "Một người kéo vĩ cầm, người kia chơi đàn hạc. Không ai cất nhạc cụ hay rời sân khấu."),
  creditedPhoto("122", "124", ["A taxi is being washed.", "A passenger is paying a driver.", "A taxi is moving along a street.", "A car door has been left open."], 2, "things", 1,
    "Chiếc taxi vàng đang chạy, phía sau nhòe đi. Cửa xe đóng kín."),
  creditedPhoto("123", "125", ["Some tomatoes are being sliced.", "Some food has been served on a plate.", "Some bread is being put into an oven.", "Some plates are piled up in a sink."], 1, "things", 1,
    "Phần mì lasagna với rau và cà chua đã bày trên đĩa."),
  creditedPhoto("124", "126", ["There are two screens on a desk.", "A keyboard is being repaired.", "Someone is typing on a laptop.", "Some cables are being rolled up."], 0, "things", 1,
    "Trên bàn có máy tính xách tay và một màn hình rời. Trong ảnh không có người."),
  creditedPhoto("125", "127", ["They're fishing from a bridge.", "They're carrying a boat to the water.", "They're swimming across a river.", "They're paddling through rough water."], 3, "people_things", 2,
    "Nhóm người đội mũ bảo hiểm chèo thuyền hơi qua chỗ nước xiết. Họ ngồi trên thuyền chứ không bơi."),
  creditedPhoto("126", "128", ["A helicopter is parked on a roof.", "A helicopter is flying above the land.", "A pilot is climbing out of a helicopter.", "A helicopter is being filled with fuel."], 1, "things", 1,
    "Trực thăng đang bay, bên dưới là đồi núi."),
];

export const exam21Part2 = [
  p2("p2-501", "Who's going to water the plants while you're away?", ["The plant closes at six.", "My neighbor offered to do it.", "Just a glass of water, please."], 1, ["wh_who"],
    "Hỏi người tưới cây. (A) dùng \"plant\" với nghĩa nhà máy."),
  p2("p2-502", "Where should I hang this calendar?", ["Next to the whiteboard, maybe.", "By the end of the calendar year.", "He's a colonel in the army."], 0, ["wh_where"],
    "Chỉ chỗ treo lịch. (C) dùng \"colonel\" gần âm với \"calendar\"."),
  p2("p2-503", "When did you move to this city?", ["The movie starts at eight.", "By train, usually.", "Shortly after graduating."], 2, ["wh_when"],
    "Hỏi thời điểm chuyển đến. (A) dùng \"movie\" gần âm với \"move\", (B) trả lời phương tiện."),
  p2("p2-504", "Why is the traffic so slow today?", ["That's a terrific idea.", "There's been an accident.", "On the main road, mostly."], 1, ["wh_why"],
    "Nêu lý do kẹt xe. (A) dùng \"terrific\" gần âm với \"traffic\"."),
  p2("p2-505", "How would you like your eggs?", ["Scrambled, please.", "I'd like to, thank you.", "One of its legs is broken."], 0, ["wh_how"],
    "Hỏi cách làm món trứng. (C) dùng \"legs\" gần âm với \"eggs\"."),
  p2("p2-506", "Can you recommend a good accountant?", ["I can't count on him anymore.", "My bank account is empty.", "The one we use is excellent."], 2, ["request_offer"],
    "Giới thiệu người đang làm cho mình. (B) dùng \"account\" gần âm với \"accountant\"."),
  p2("p2-507", "Is anybody using this desk?", ["No, go ahead.", "He works at the help desk.", "The discs are in the drawer."], 0, ["yes_no"],
    "Bàn chưa có ai dùng nên mời ngồi. (B) dùng \"desk\" với nghĩa bộ phận hỗ trợ, (C) dùng \"discs\" gần âm với \"desk\"."),
  p2("p2-508", "What's the best way to reach you?", ["She can't reach the top shelf.", "I always answer my cell phone.", "It weighs about ten kilos."], 1, ["wh_what"],
    "Nêu cách liên lạc. (A) dùng \"reach\" với nghĩa với tới."),
  p2("p2-509", "I've never been to this restaurant before.", ["I need to rest for a while.", "Before noon, if possible.", "You'll love the seafood."], 2, ["statement"],
    "Khen món hải sản ở đó. (A) dùng \"rest\" lặp âm với \"restaurant\"."),
  p2("p2-510", "Do you want to drive, or should I?", ["My eyes are a little tired.", "It's a very long driveway.", "Yes, that's what I want."], 0, ["choice_question", "indirect_answer"],
    "Mắt mỏi, tức là nhờ người kia lái. (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-511", "Who designed your new logo?", ["The sign is over there.", "A small agency in Dublin.", "It's a very low price."], 1, ["wh_who"],
    "Nêu nơi thiết kế. (A) dùng \"sign\" lặp âm với \"designed\"."),
  p2("p2-512", "Would you like me to take notes during the meeting?", ["Two of the bank notes were fake.", "It takes about half an hour.", "That would be a great help."], 2, ["request_offer"],
    "Nhận lời đề nghị ghi chép. (A) dùng \"notes\" với nghĩa tờ tiền."),
  p2("p2-513", "Isn't the warranty on this printer over?", ["It still has three months left.", "It's warmer than yesterday.", "The sprinter won two medals."], 0, ["negative_question"],
    "Còn bảo hành ba tháng. (B) dùng \"warmer\" gần âm với \"warranty\"."),
  p2("p2-514", "How much luggage can I bring?", ["The bridge is closed today.", "One suitcase per person.", "It's quite a common language."], 1, ["wh_how"],
    "Hỏi số hành lý. (A) dùng \"bridge\" gần âm với \"bring\", (C) dùng \"language\" gần âm với \"luggage\"."),
  p2("p2-515", "There's a slide missing from your presentation.", ["I'm really going to miss you.", "The children love the slide.", "I'll add it right away."], 2, ["statement"],
    "Hứa thêm vào. (B) dùng \"slide\" với nghĩa cầu trượt."),
  p2("p2-516", "Have you finished reading the contract?", ["I'm on the last page.", "The finish line is near the park.", "She's wearing a red dress."], 0, ["yes_no", "indirect_answer"],
    "Đang đọc trang cuối, tức là gần xong. (C) dùng \"red\" gần âm với \"reading\"."),
  p2("p2-517", "Where do you usually get your hair cut?", ["The bread hasn't been cut yet.", "At a place near the station.", "Every four weeks or so."], 1, ["wh_where"],
    "Hỏi nơi cắt tóc. (A) dùng \"cut\" với nghĩa cắt bánh mì, (C) trả lời bao lâu một lần."),
  p2("p2-518", "When do the winter hours begin?", ["The window is still open.", "It lasts for two hours.", "On the first of November."], 2, ["wh_when"],
    "Hỏi ngày bắt đầu. (A) dùng \"window\" gần âm với \"winter\"."),
  p2("p2-519", "You'll be at the reception tonight, won't you?", ["I wouldn't miss it.", "I've lost the receipt.", "It was a very quiet night."], 0, ["tag_question"],
    "Chắc chắn sẽ đến. (B) dùng \"receipt\" gần âm với \"reception\"."),
  p2("p2-520", "What did the doctor say about your back?", ["I'll be right back.", "That I should sit less.", "The docks are busy today."], 1, ["wh_what"],
    "Bác sĩ khuyên bớt ngồi. (A) dùng \"back\" với nghĩa quay lại."),
  p2("p2-521", "Please remind me to call the landlord.", ["I've made up my mind.", "It's a very cold day.", "At what time?"], 2, ["request_offer", "indirect_answer"],
    "Hỏi lại nhắc lúc mấy giờ, tức là nhận lời. (A) dùng \"mind\" lặp âm với \"remind\"."),
  p2("p2-522", "Which folder contains the sales figures?", ["The red one on the shelf.", "Please fold it twice.", "The boat has two sails."], 0, ["wh_what"],
    "Chỉ tập hồ sơ màu đỏ. (B) dùng \"fold\" lặp âm với \"folder\", (C) dùng \"sails\" đồng âm với \"sales\"."),
  p2("p2-523", "Didn't Mr. Grant order the fish?", ["He's selling his fishing boat.", "He changed his mind.", "The bank granted them a loan."], 1, ["negative_question", "indirect_answer"],
    "Ông đã đổi ý gọi món khác. (C) dùng \"granted\" lặp âm với \"Grant\"."),
  p2("p2-524", "This coffee tastes strange.", ["He's a stranger in this town.", "She has very good taste.", "The machine was just cleaned."], 2, ["statement"],
    "Giải thích vì máy vừa rửa. (B) dùng \"taste\" với nghĩa gu thẩm mỹ."),
  p2("p2-525", "How soon can you start?", ["Right after the holidays.", "My son is five years old.", "The car won't start again."], 0, ["wh_how"],
    "Hỏi khi nào bắt đầu được. (C) dùng \"start\" với nghĩa nổ máy."),
];

export const exam21ShortTraps = `
p1-121 -aaa
p1-122 aa-d
p1-123 a-ao
p1-124 -aaa
p1-125 oaa-
p1-126 d-aa
p2-501 r-r
p2-502 -rs
p2-503 st-
p2-504 s-t
p2-505 -rs
p2-506 ss-
p2-507 -rs
p2-508 r-s
p2-509 sr-
p2-510 -sy
p2-511 s-s
p2-512 rr-
p2-513 -ss
p2-514 s-s
p2-515 rr-
p2-516 -rs
p2-517 r-t
p2-518 sr-
p2-519 -sr
p2-520 r-s
p2-521 ss-
p2-522 -ss
p2-523 s-s
p2-524 sr-
p2-525 -sr`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam21Listening = [
  // ---------- Part 3 ----------
  talk("p3-261", `
Man: Ms. Adler, I've had a look at your warehouse roof. It's flat, it faces south, and there's no shade. It's perfect for solar panels.
Woman: That's good to hear. How much electricity would they produce?
Man: About two-thirds of what you use now. But before we can install anything, an engineer has to check whether the roof is strong enough. The building is forty years old.
Woman: And if it isn't?
Man: Then we could use lighter panels. They cost a little more, but they weigh only half as much.
Woman: All right. When could the engineer come?
Man: Next Thursday. Could you find the original plans of the building by then? That would save a lot of time.`, [
    ["What are the speakers discussing?", "Repairing a roof | Selling a warehouse | Installing solar panels | Planting some trees", 2, "main_idea", "mm-n", "Mái nhà kho rất hợp để lắp tấm pin mặt trời."],
    ["What is the man unsure about?", "The strength of a roof | The price of electricity | The size of a building | The weather next week", 0, "detail", "-mmn", "Tòa nhà bốn mươi năm tuổi nên phải nhờ kỹ sư kiểm tra."],
    ["What does the man ask the woman to find?", "An engineer | Some plans | A ladder | An electricity bill", 1, "next_action", "m-nm", "Bản vẽ gốc của tòa nhà."],
  ]),
  talk("p3-262", `
Woman: Bruno, come quickly! There's a broken pipe in the basement. The shelves with the old files are standing in water.
Man: Oh no, the personnel files are down there! Did you turn off the water?
Woman: Yes, the janitor did. But the two bottom rows are completely wet.
Man: Don't try to open them. Wet paper tears. I once read that you should freeze documents, and then a special company can dry them.
Woman: Freeze them? Where?
Man: The canteen has a big freezer. I'll ask the chef whether he can empty part of it. Could you find some plastic boxes?
Woman: There are some in the mailroom. I'll get them.`, [
    ["What happened in the basement?", "Some files were stolen. | A water pipe broke. | A freezer stopped working. | A shelf fell over.", 1, "main_idea", "m-mm", "Ống nước vỡ, hồ sơ cũ bị ướt."],
    ["What does the man advise against?", "Opening wet files | Using plastic boxes | Calling a company | Turning off the water", 0, "detail", "-mmm", "Giấy ướt dễ rách."],
    ["What will the man do next?", "Go to the mailroom | Dry some papers | Repair a pipe | Talk to a cook", 3, "next_action", "mmm-", "Hỏi bếp trưởng dọn bớt tủ đông ở căng tin."],
  ]),
  talk("p3-263", `
Man: Have you seen this letter? A woman named Teresa Lombardi wants to rent our cafeteria kitchen in the evenings. She'd like to give cooking classes.
Woman: Why not? It's empty after four o'clock anyway. How much would she pay?
Man: A hundred and fifty dollars an evening, three times a week. That's almost two thousand a month.
Woman: That would pay for the new oven. But who'd lock up at night?
Man: The security guard's here until eleven. He could do it.
Woman: Then I'd like to meet her. Could you invite her for Thursday at five, so that she can see the kitchen when it's not in use?`, [
    ["What would Ms. Lombardi like to do?", "Work as a cook in the cafeteria | Rent a room for her classes | Sell an oven to the company | Write about a restaurant", 1, "main_idea", "m-mn", "Thuê bếp căng tin buổi tối để dạy nấu ăn."],
    ["What is the woman concerned about?", "How loud the classes will be | What a new oven will cost | Who will lock the building | How many people will come", 2, "detail", "nm-n", "\"But who'd lock up at night?\""],
    ["What does the woman ask the man to do?", "Order a new oven | Speak to the guard | Take a cooking class | Arrange a meeting", 3, "next_action", "mmm-", "Mời cô Lombardi đến thứ Năm lúc năm giờ."],
  ]),
  talk("p3-264", `
Woman: Hello, my name's Dana Holloway. I canceled my subscription to your design software in March, but you've charged me for another year.
Man: I'm sorry about that, Ms. Holloway. Could you give me your customer number?
Woman: It's four four one nine seven.
Man: Thank you. I can see your e-mail here. It arrived on March thirtieth, but the contract has to be canceled a month before it ends, and it ended on April fifteenth.
Woman: That's only two weeks' difference. And I've been a customer for six years!
Man: I understand. I'll refund the money. In return, would you answer a few questions about why you're leaving us?
Woman: That's fair. Go ahead.`, [
    ["Why is the woman calling?", "To buy some software | To report a technical problem | To change her address | To complain about a charge", 3, "main_idea", "mnn-", "Đã hủy mà vẫn bị tính tiền thêm một năm."],
    ["What mistake did the woman make?", "She gave a wrong number. | She sent her message too late. | She forgot the password for her account. | She paid the bill twice.", 1, "detail", "m-nm", "Phải hủy trước một tháng mà cô gửi trước hai tuần."],
    ["What will the woman most likely do next?", "Take part in a short survey | Renew her contract | Write another e-mail | Speak to a manager", 0, "next_action", "-mmn", "Trả lời vài câu hỏi vì sao ngừng dùng."],
  ]),
  talk("p3-265", `
Man: Sabine, our author just called. His train's been standing outside Hamburg for half an hour. He won't be here before eight.
Woman: But the reading's supposed to start at seven! There are sixty people in the store already.
Man: What if we opened the bar first, and gave everybody a free drink?
Woman: That's a start. But an hour is a long time. Didn't you tell me that your brother translated the book into Dutch?
Man: Yes, he's sitting in the third row.
Woman: Then ask him whether he'd talk about his work. I'm sure that people would find it interesting.
Man: He's a bit shy, but I'll try.`, [
    ["What is the problem?", "A guest has been delayed. | A store is too small. | A book has not been delivered. | A bar has been closed.", 0, "main_idea", "-nmm", "Tàu của tác giả dừng nửa tiếng ngoài Hamburg."],
    ["What does the man suggest offering to the audience?", "A discount on a book | A seat in the front row | A refund | A drink", 3, "detail", "mmn-", "Mở quầy và mời mỗi người một ly."],
    ["Who is the man's brother?", "A bartender | A train driver | A translator | A bookseller", 2, "place_role", "mm-m", "Anh dịch cuốn sách sang tiếng Hà Lan."],
  ]),
  talk("p3-266", `
Woman: Good morning, Mr. Jensen. Did you find out who's been opening the garbage containers behind the hotel? The guests are complaining about the mess.
Man: I did. I looked at the pictures from the security camera. It's a raccoon. It comes every night at about half past two, and it knows exactly how to lift the lid.
Woman: And I thought that it was one of the neighbors!
Man: We could put a heavy stone on top, but then the kitchen staff would have to lift it every time.
Woman: That's not practical. Aren't there containers with locks?
Man: There are. They cost about ninety dollars each. We would need four of them.
Woman: Order them, please. And could I see those pictures? My children will love them.`, [
    ["What problem are the speakers discussing?", "Some guests have not paid. | Some garbage has been scattered. | A camera is not working. | A neighbor has complained about the noise.", 1, "main_idea", "m-mm", "Thùng rác sau khách sạn bị mở ra bừa bãi."],
    ["How did the man find the cause of the problem?", "He spoke to the neighbors. | He stayed awake all night. | He looked at some pictures. | He followed an animal.", 2, "detail", "mn-m", "Xem hình từ máy quay an ninh."],
    ["What does the woman ask the man to do?", "Buy some containers | Put stones on the lids | Call her children | Move the camera", 0, "next_action", "-mmm", "Đặt bốn thùng rác có khóa."],
  ]),
  talk("p3-267", `
Man: We have to decide about the music for the summer party. A live band would cost eighteen hundred dollars, and a DJ about six hundred.
Woman: I'd love to have a band. The one at Marta's wedding was wonderful.
Man 2: I agree that it's nicer, but we have only four thousand dollars for the whole party. If we spend almost half of it on music, there won't be much left for food.
Woman: That's true. People remember the food longer than the music.
Man: And what about our own people? Kevin in the warehouse plays the saxophone, and two of the engineers have a band.
Woman: That's a great idea! They could play for the first hour, and after that, we'd have the DJ.
Man 2: I'll talk to Kevin at lunch.`, [
    ["What are the speakers planning?", "A wedding | A concert tour | A company party | A business lunch", 2, "main_idea", "mm-m", "Tiệc mùa hè của công ty, đang chọn phần nhạc."],
    ["Why do the speakers decide against a professional band?", "It costs too much. | It is too loud. | It is already booked. | It played badly at a wedding.", 0, "detail", "-nnm", "Gần một nửa ngân sách bốn nghìn đô la."],
    ["What is said about some employees?", "They will cook the food. | They can play music. | They are getting married. | They dislike the DJ.", 1, "detail", "m-mm", "Kevin chơi saxophone, hai kỹ sư có ban nhạc."],
  ]),
  talk("p3-268", `
Woman: I've compared what our bank charges us with some other banks. We're paying eighty-five dollars a month just for the account.
Man: That much? What do the others want?
Woman: One of them would charge thirty, and each transfer abroad would be four dollars instead of eleven. We make about fifty of those every month.
Man: That's a big difference. But changing banks means a lot of paperwork. We'd have to inform all our customers.
Woman: Not necessarily. We could show our bank the offer, and see whether they'd lower their fees.
Man: That's clever. They won't want to lose us after twenty years. Would you make an appointment with them?
Woman: I'd be glad to. You should come along, too.`, [
    ["What are the speakers dissatisfied with?", "The location of an office | The fees of a bank | The number of customers | The design of a form", 1, "main_idea", "n-mm", "Riêng tài khoản đã tốn tám mươi lăm đô la một tháng."],
    ["What does the woman suggest?", "Opening an account abroad | Writing to all customers | Making fewer transfers | Negotiating with their bank", 3, "detail", "mmm-", "Đưa báo giá của ngân hàng khác để xin giảm phí."],
    ["What will the woman do next?", "Arrange an appointment | Fill in a form | Visit another bank | Transfer some money", 0, "next_action", "-mmm", "\"Would you make an appointment with them?\""],
  ]),
  talk("p3-269", `
Man: Good afternoon. I'm calling from Olsen Plastics. Some of our employees finish work at one in the morning, when there are no more buses. We'd like to have taxis waiting for them.
Woman: That's possible. How many people are we talking about?
Man: Between eight and ten every night. Most of them live in the eastern part of the city.
Woman: Then I'd suggest two minibuses instead of taxis. They'd leave your gate at ten past one, and each of them would follow a fixed route.
Man: That sounds practical. What would it cost?
Woman: I'd have to work that out. Could you send me a list of the addresses? Without the names, of course.
Man: I'll have it ready by tomorrow morning.`, [
    ["What does the man want to arrange?", "A trip for some customers | A new working schedule | Transportation for employees | The delivery of some plastic", 2, "main_idea", "nm-m", "Xe đưa nhân viên về lúc một giờ sáng."],
    ["What does the woman recommend?", "Using small buses | Finishing work earlier | Moving to the eastern part | Sharing private cars", 0, "detail", "-mmn", "Hai xe buýt nhỏ chạy theo tuyến cố định."],
    ["What does the woman ask for?", "The names of the drivers | A list of addresses | A payment in advance | A map of the city", 1, "next_action", "m-nn", "Danh sách địa chỉ, không cần tên."],
  ]),
  talk("p3-270", `
Woman: Andreas, are you still planning to work on Friday? The building will be closed all day, you know.
Man: That's news to me. Why?
Woman: They're going to test the fire alarm. There was a message on the screen in the lobby on Monday.
Man: I always use the back stairs, so I never see that screen. And I've got a customer coming from Stockholm on Friday at ten!
Woman: You could meet her at the café on the corner. They have a small room in the back, and you can reserve it for free.
Man: That's not a bad idea, actually. She'll probably like it better than our conference room. Do you have the number?
Woman: I'll send it to you.`, [
    ["What will happen on Friday?", "A café will open. | A message will be sent. | Some equipment will be tested. | Some stairs will be repaired.", 2, "main_idea", "mm-m", "Thử chuông báo cháy nên tòa nhà đóng cửa cả ngày."],
    ["What does the man mean when he says, \"That's news to me\"?", "He has just read the newspaper. | He likes to hear about new things. | He does not believe the woman. | He did not know about the closure.", 3, "speaker_intent", "nmn-", "Anh đi cầu thang sau nên không thấy thông báo.", 2],
    ["What does the woman suggest?", "Meeting a customer somewhere else | Postponing a customer's visit until Monday | Flying to Stockholm | Using the back stairs", 0, "next_action", "-mmm", "Gặp khách ở quán cà phê góc phố."],
  ]),
  talk("p3-271", `
Man: Hello, I'm here to check your fire extinguishers.
Woman: Good morning. According to the rules, they have to be checked every two years, and I think that one of them is overdue.
Man: Let me look at the list. Yes, you're right, that one should have been checked in the spring. I'll start there.
Woman: You'll need a key for that floor. Here, take this one.
Man: Thank you. Is there anything else that I should know?
Woman: The one in the kitchen on the first floor was used last month. One of our cooks had a small fire in a pan.
Man: In that case, I have to refill it. I've got everything in my van.`, [
    ["What is the purpose of the man's visit?", "To inspect some equipment | To repair a lock | To teach an evening cooking class | To deliver a package", 0, "main_idea", "-mmn", "Kiểm tra các bình chữa cháy."],
    ["Look at the graphic. Where will the man start?", "On the first floor | On the second floor | On the third floor | On the fourth floor", 2, "graphic", "mm-m", "Kiểm tra lần cuối hai năm trước vào mùa xuân: tầng ba.", 3],
    ["What does the woman say happened last month?", "A key was lost. | A cook was injured. | A van was stolen. | A fire broke out.", 3, "detail", "mmm-", "Chảo bốc cháy nhỏ trong bếp tầng một."],
  ], "Fire Extinguishers: Last Check\nFirst floor: June, last year\nSecond floor: March, last year\nThird floor: May, two years ago\nFourth floor: October, last year"),
  talk("p3-272", `
Woman: Have you seen the new issue of the bicycle magazine? They tested four locks, and ours came in third.
Man: Only third? We were first two years ago.
Woman: I know. They say that our lock is strong, but that the key is difficult to turn in cold weather.
Man: That's fair. My neighbor told me the same thing last winter. How did the others do?
Woman: The winner got ninety-four points. It's also twice as expensive as ours.
Man: Then we should mention that. "The best lock for less than forty dollars."
Woman: Good idea. And let's ask the engineers about the key. I'd like to have a solution before the fall.`, [
    ["What kind of product are the speakers discussing?", "A bicycle | A lock | A calendar | A winter jacket", 1, "main_idea", "m-nm", "Ổ khóa xe đạp được tạp chí thử nghiệm."],
    ["Look at the graphic. Which product does the speakers' company make?", "Titan | Gripfast | Citylock | Velosafe", 2, "graphic", "mm-m", "Đứng thứ ba: Citylock, 81 điểm.", 2],
    ["What does the woman want the engineers to do?", "Lower a price | Write to a magazine | Test another product | Improve a key", 3, "next_action", "mmm-", "Chìa khó vặn khi trời lạnh."],
  ], "Lock Test\nTitan: 94 points\nGripfast: 88 points\nCitylock: 81 points\nVelosafe: 67 points"),
  talk("p3-273", `
Man: Fragile Freight, good morning.
Woman: Good morning. I'm calling from the Marlow Gallery. We've sold a sculpture to a customer in Iceland, and we need a wooden box for it.
Man: No problem. How big is it?
Woman: It's a hundred and ten centimeters tall, and about sixty wide.
Man: You should have at least ten centimeters of space on every side for the packing material. So I'd take the one that's a hundred and fifty high.
Woman: All right. It weighs eighty kilos. Is that too much?
Man: Not at all. Our boxes can hold up to two hundred. Will you pack it yourselves?
Woman: I'd rather leave that to you. It's made of glass.`, [
    ["What does the woman want to send?", "A work of art | A piece of furniture | A window | A musical instrument", 0, "main_idea", "-nmn", "Bức tượng bán cho khách ở Iceland."],
    ["Look at the graphic. How much will the box most likely cost?", "$70 | $95 | $130 | $180", 2, "graphic", "mm-m", "Loại cao 150 phân giá 130 đô la.", 2],
    ["What does the woman want the company to do?", "Reduce the price | Pack an item | Come to the gallery | Call a customer", 1, "next_action", "n-mm", "Tượng bằng thủy tinh nên nhờ họ đóng gói."],
  ], "Wooden Boxes (height x width)\nSize S: 80 x 60 cm, $70\nSize M: 120 x 70 cm, $95\nSize L: 150 x 100 cm, $130\nSize XL: 200 x 120 cm, $180"),

  // ---------- Part 4 ----------
  talk("p4-201", `
Woman: Hello, Mr. Fairbanks. This is Naomi Keller from the architects' office. I've got wonderful news. The city approved the plans for your new workshop this morning. They have only one condition. The roof has to be green, so that it fits in with the houses next door. I hope that's all right with you. We can begin as soon as the ground is no longer frozen, which will probably be in the middle of March. Before that, we have to choose a builder. I've received three offers, and I'd like to go through them with you. Are you free on Tuesday afternoon? I could come to your place, and I'll bring a sample of the roof tiles as well.`, [
    ["What news does the speaker have?", "A workshop has been sold. | A plan has been approved. | A builder has raised his prices. | A house has been painted.", 1, "main_idea", "m-mm", "Thành phố duyệt bản vẽ xưởng mới sáng nay."],
    ["What does the speaker say about the roof?", "It must be a certain color. | It has to be repaired. | It will be finished in March. | It is covered with snow.", 0, "detail", "-nmn", "Mái phải màu xanh lá cho hợp với nhà bên cạnh."],
    ["What does the speaker want to do on Tuesday?", "Begin construction | Visit the city offices | Order some tiles | Discuss some offers", 3, "next_action", "mmm-", "Xem ba báo giá của các nhà thầu."],
  ]),
  talk("p4-202", `
Man: Good afternoon, passengers on flight four seven two to Helsinki. We've had to change the plane for this flight, because the original one has a problem with a window. The good news is that we'll still leave on time. The bad news is that this plane has fewer rows. If your seat is in row twenty-six or higher, it's no longer valid. Please come to the desk, and we'll give you a new one. Everybody else can keep their seat. Families who'd like to sit together should also speak to us now, before boarding begins. We'll start in about twenty minutes. Thank you for your understanding, and we apologize for the extra trouble.`, [
    ["Why was the plane changed?", "It was too small. | It arrived late. | It needs to be repaired. | It was needed for another flight.", 2, "detail", "nm-n", "Máy bay ban đầu bị lỗi một cửa sổ."],
    ["Who should come to the desk?", "Passengers with certain seats | Passengers without luggage | Passengers who want to cancel | Passengers who are traveling alone", 0, "main_idea", "-nnm", "Ai ngồi từ hàng 26 trở lên cần đổi chỗ."],
    ["What does the speaker say about the departure?", "It will take place at a different gate. | It will not be delayed. | It has been moved to the evening. | It depends on the weather.", 1, "detail", "n-nn", "\"We'll still leave on time.\""],
  ]),
  talk("p4-203", `
Woman: More and more people ride their bikes to work. But who repairs them? With the Bicycle Doctors, your employees don't have to worry about that anymore. Our van comes to your company once a month. People leave their bikes with us in the morning, and when they go home, everything's working again, from the brakes to the bell. The company pays for the visit, and the employees pay only for the parts. It's a small present that people really notice. Two hundred companies in the region already work with us. Do you want to know what their employees think? You can read what they say on our Web site. And if you book before the first of May, the first visit is free.`, [
    ["What service is being advertised?", "Bicycle rental | Package delivery | Employee training | Bicycle repair", 3, "main_idea", "mnm-", "Xe van đến công ty sửa xe đạp mỗi tháng một lần."],
    ["What do employees have to pay for?", "The spare parts | The monthly visit | The ride home | The parking space", 0, "detail", "-mmn", "\"The employees pay only for the parts.\""],
    ["What can listeners find on the Web site?", "A price list | A map of the region | Opinions of users | A video of the van", 2, "detail", "nm-m", "Nhận xét của nhân viên các công ty đã dùng."],
  ]),
  talk("p4-204", `
Man: Let's talk about our telephone service. At the moment, customers wait for nine minutes on average, and about a third of them hang up before anybody answers. We can't afford to hire more people, but there's another solution. Starting in June, callers will hear how long the waiting time is. If they don't want to wait, they can press one, and we'll call them back. They won't lose their place in line. A hotel chain that introduced the same system last year now has half as many complaints. Some of you have asked whether this will mean more work. It won't. The number of calls stays the same, but they'll be spread more evenly over the day. Grace will show you the new screen after lunch.`, [
    ["What problem is the speaker discussing?", "Long waiting times | Rude employees | A broken telephone | A loss of profits", 0, "main_idea", "-mmn", "Khách chờ trung bình chín phút."],
    ["What will callers be able to do from June?", "Write a message | Choose a language | Speak to a manager | Ask for a return call", 3, "detail", "mnn-", "Bấm phím một để được gọi lại."],
    ["What will Grace do after lunch?", "Call a hotel chain | Demonstrate a program | Hire some people | Answer the phone", 1, "next_action", "m-mm", "\"Grace will show you the new screen.\""],
  ]),
  talk("p4-205", `
Woman: Welcome to the Halden glass recycling plant. Behind this window, you can see what happened to the bottle that you threw away last week. First, magnets take out the metal lids. Then the bottles are broken into small pieces, and a machine with a camera sorts them by color. It looks at forty thousand pieces a minute. What surprises most of our guests is our biggest enemy. It isn't plastic, and it isn't paper. It's coffee cups! A single broken cup can ruin a whole load, because it doesn't melt. So please never put one into a glass container. We'll now go downstairs to the oven. It's very hot there, so leave your jackets on the hooks.`, [
    ["Where is the talk taking place?", "At a recycling plant | At a coffee shop | At a camera store | At a paper factory", 0, "place_role", "-mmm", "Nhà máy tái chế thủy tinh Halden."],
    ["What does the speaker say about coffee cups?", "They are sold in the gift shop. | They are made of recycled glass. | They can cause serious problems. | They are sorted by color.", 2, "detail", "nm-m", "Một chiếc cốc vỡ có thể làm hỏng cả mẻ vì không tan chảy."],
    ["What are the listeners told to do?", "Put on gloves | Take off their jackets | Stay behind the window | Throw away their bottles", 1, "next_action", "n-mm", "Dưới lò rất nóng nên treo áo khoác lại."],
  ]),
  talk("p4-206", `
Man: And here's some good news for the people of Lauterbach. The company Miller and Sons, which makes toys, has received the largest order in its history. A department store chain in Japan wants to buy ninety thousand wooden trains. The first ones have to be delivered by November, in time for the holidays. The company is now looking for sixty new employees, and it says that no experience is necessary, just patience and steady hands. The mayor's pleased as well. Since the furniture factory closed four years ago, many people have had to drive more than an hour to work. Anyone who's interested can visit the company this Saturday between ten and two. And now for the sports.`, [
    ["What is the report mainly about?", "The closing of a factory | The opening of a department store | A delay in train service | A large order for a local company", 3, "main_idea", "mmm-", "Khách ở Nhật đặt chín mươi nghìn đoàn tàu gỗ."],
    ["What does the company need?", "More workers | A larger building | Experienced managers | Wood from Japan", 0, "detail", "-nmm", "Tìm sáu mươi nhân viên mới."],
    ["What can listeners do on Saturday?", "Buy wooden toys | Go to the company | Watch a sports event | Speak to the mayor", 1, "next_action", "m-mm", "Đến thăm công ty từ mười giờ đến hai giờ."],
  ]),
  talk("p4-207", `
Woman: Good morning, and welcome to your first day at Bellini Pasta. Before you enter the production hall, I have to show you how we keep everything clean. Please take off your rings and watches, and put them in your locker. Last year, we had to throw away two tons of noodles because somebody had lost an earring. Then put on the white coat, the hair net and the blue shoe covers. Why blue? Because no food is blue, so we'd see it right away if a piece of plastic fell in. Wash your hands for thirty seconds, even if you're going to wear gloves. When all of you are ready, I'll come back, and we'll go in together. If you have a cold, please tell me now.`, [
    ["Who most likely are the listeners?", "Customers | New employees | Health inspectors | Laundry workers", 1, "place_role", "n-nn", "\"Welcome to your first day at Bellini Pasta.\""],
    ["Why are the shoe covers blue?", "They are easy to notice. | They match the coats. | They were cheaper than others. | Blue is the company's color.", 0, "detail", "-mnn", "Không món nào màu xanh nên rơi vào là thấy ngay."],
    ["What does the speaker ask people with a cold to do?", "Stay at home | Wear gloves | Inform her | Drink hot tea", 2, "next_action", "nm-n", "\"If you have a cold, please tell me now.\""],
  ]),
  talk("p4-208", `
Man: Good evening, and thank you all for coming. When we started this dinner twelve years ago, there were thirty of us, and we collected enough money for one wheelchair. Last year, we were able to build a whole playground next to the children's hospital. This year, we'd like to buy a bus, so that families from the villages can visit their children more often. You'll find a list on your table with the twenty items in tonight's auction. My personal favorite is number seven, an afternoon with the hospital's clown. We'll begin right after the soup. Raise your card if you'd like to make an offer, and please don't wave to your friends. Last year, somebody bought a boat that way.`, [
    ["What is the purpose of the event?", "To open a new hospital | To thank some doctors | To sell used vehicles | To collect money", 3, "main_idea", "mmm-", "Bữa tối đấu giá gây quỹ cho bệnh viện nhi."],
    ["What does the organization want to buy this year?", "A wheelchair | A boat | A bus | A playground", 2, "detail", "mm-m", "Để gia đình ở các làng đến thăm con thường hơn."],
    ["What can be found on the tables?", "Some tickets | A list of items | The dinner menu | Some photographs", 1, "detail", "n-mn", "Danh sách hai mươi món đấu giá."],
  ]),
  talk("p4-209", `
Woman: Thanks to everybody who took part in the survey about your way to work. As you can see, more than half of you come by car, and that's no surprise. The number that made me think is the one for the bus. There's a stop right in front of our door, but only about one in eight of you uses it. Many wrote that a monthly ticket's too expensive. So from the first of September, the company will pay half of it. And for those who ride their bikes, which is the second-largest group, we're going to build a roof over the stands and put in two showers. If you'd like a bus ticket, please sign the list at the reception desk by the end of next week.`, [
    ["Look at the graphic. Which number does the speaker find too low?", "54% | 21% | 13% | 12%", 2, "graphic", "mm-m", "Đi xe buýt chỉ 13%, khoảng một phần tám.", 2],
    ["What will the company do for people who ride bicycles?", "Pay for their repairs | Give them helmets | Let them start later | Improve the facilities", 3, "detail", "nnn-", "Làm mái che chỗ để xe và hai phòng tắm."],
    ["What should employees who want a bus ticket do?", "Sign a list | Buy it online | Speak to the driver | Take part in a survey", 0, "next_action", "-nnm", "Ký vào danh sách ở quầy lễ tân."],
  ], "How We Get to Work\nBy car: 54%\nBy bicycle: 21%\nBy bus: 13%\nOn foot: 12%"),
  talk("p4-210", `
Man: Good evening, and welcome to the Meridian Building. The reception of the Architects' Association takes place on the twenty-seventh floor. I'm afraid that there's a small problem. The elevator that usually goes up there is being repaired. So please don't follow the signs, but come with me to the big one at the back, which we normally use for furniture. It isn't pretty, but it's very reliable, and it stops on every floor. It can carry thirty people at a time. While you're waiting, you're welcome to leave your coats with my colleague on the left. And when you get upstairs, don't miss the view from the terrace. The sun will be going down in about half an hour.`, [
    ["Look at the graphic. Which elevator will the listeners use?", "Elevator A | Elevator B | Elevator C | Elevator D", 3, "graphic", "mmm-", "Thang C đang sửa nên dùng thang chở đồ, dừng ở mọi tầng: thang D.", 2],
    ["What can the listeners do while they are waiting?", "Hand in their coats | Look at some furniture | Enjoy the view | Study a map", 0, "detail", "-mmn", "Gửi áo khoác cho người ở bên trái."],
    ["What does the speaker recommend?", "Taking the stairs | Visiting the terrace | Leaving before sunset | Joining an association", 1, "next_action", "n-mm", "Đừng bỏ lỡ cảnh nhìn từ sân thượng."],
  ], "Elevators\nElevator A: floors 1 to 10\nElevator B: floors 11 to 20\nElevator C: floors 21 to 30\nElevator D: all floors, furniture"),
];
