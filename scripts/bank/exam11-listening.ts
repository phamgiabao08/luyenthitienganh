import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười một: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam11Part1 = [
  creditedPhoto("61", "63", ["They are carrying a boat to the water.", "They are rowing a boat.", "They are fishing from a dock.", "They are putting on life jackets."], 1, "people_things", 1,
    "Ba người đang chèo thuyền trên sông. Thuyền đã ở dưới nước, không ai khiêng thuyền hay câu cá."),
  creditedPhoto("62", "64", ["He is painting the wall of a garage.", "He is playing a guitar.", "He is sitting on a motorcycle.", "He is reaching for a tool on a shelf."], 2, "one_person", 1,
    "Người đàn ông ngồi trên xe máy trong xưởng. Cây đàn treo trên tường, không ai chơi."),
  creditedPhoto("63", "65", ["Some people are working at a table.", "Some flowers are being arranged in a vase.", "A woman is sweeping the ground.", "The cups are being filled with coffee."], 0, "people_things", 2,
    "Nhiều người đứng quanh bàn, đang cho đất vào chậu nhỏ. Trong cốc là đất chứ không phải cà phê."),
  creditedPhoto("64", "66", ["A vendor is closing an umbrella.", "Customers are pushing shopping carts.", "The baskets are empty.", "Vegetables are on display at a market."], 3, "people_things", 1,
    "Cà chua, dưa chuột, xà lách bày trên quầy ở chợ. Các khay đều đầy và không có xe đẩy."),
  creditedPhoto("65", "67", ["A laptop computer is on a desk.", "The curtains are being washed.", "A telephone is ringing in a hallway.", "The laptop has been put in a drawer."], 0, "things", 1,
    "Máy tính xách tay đặt trên bàn, cạnh bàn phím và điện thoại. Ngăn giữa bàn đang mở, nhưng bên trong chỉ có dây cáp."),
  creditedPhoto("66", "68", ["Some rocks are being moved by a truck.", "People are crossing a wooden bridge.", "Water is spraying into the air.", "Leaves are floating in a swimming pool."], 2, "things", 2,
    "Vòi phun giữa hồ đang phun nước lên. Cây cầu gỗ phía sau không có người."),
];

export const exam11Part2 = [
  p2("p2-251", "Where's the training manual kept?", ["In the cabinet behind you.", "It was a long train ride.", "Every new employee needs one."], 0, ["wh_where"],
    "Hỏi chỗ để tài liệu. (B) dùng \"train\" gần âm với \"training\"."),
  p2("p2-252", "When did the auditors leave?", ["On the left side.", "Around half past four.", "An order of office supplies."], 1, ["wh_when"],
    "Hỏi giờ. (A) dùng \"left\" cùng gốc với \"leave\", (C) dùng \"order\" gần âm với \"auditors\"."),
  p2("p2-253", "Who has the key to the supply room?", ["The room is on the ground floor.", "We're out of blue pens.", "Ask the receptionist."], 2, ["wh_who", "indirect_answer"],
    "Bảo hỏi lễ tân. (A) nói vị trí của phòng, không nói ai giữ chìa khóa."),
  p2("p2-254", "Why did you choose this supplier?", ["Their prices were the lowest.", "I was surprised, too.", "Yes, I'll choose one later."], 0, ["wh_why"],
    "Nêu lý do. (B) dùng \"surprised\" gần âm với \"supplier\"."),
  p2("p2-255", "How long does the installation usually take?", ["The instructions are in the box.", "Take the first door on the left.", "No more than twenty minutes."], 2, ["wh_how"],
    "Hỏi thời gian. (A) dùng \"instructions\" gần âm với \"installation\"."),
  p2("p2-256", "Did you remember to call the courier?", ["It's a very good career.", "He's already on his way.", "I can't remember his name."], 1, ["yes_no", "indirect_answer"],
    "Người giao đang đến, tức là đã gọi. (A) dùng \"career\" gần âm với \"courier\"."),
  p2("p2-257", "Would you like the report by e-mail or on paper?", ["Yes, I'd like that.", "He's a news reporter.", "E-mail is fine."], 2, ["choice_question"],
    "Chọn email. (A) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-258", "The air conditioning isn't working in my office.", ["I'll send someone to look at it.", "Yes, I've read the terms and conditions.", "She works in sales."], 0, ["statement"],
    "Hứa cử người đến xem. (B) dùng \"conditions\" gần âm với \"conditioning\"."),
  p2("p2-259", "Isn't Mr. Brennan in charge of recruitment?", ["The battery is fully charged.", "He was, until last month.", "There's a small fee."], 1, ["negative_question"],
    "Trước đây đúng, giờ không còn. (A) dùng \"charged\" với nghĩa sạc pin."),
  p2("p2-260", "What time does the pharmacy open on Saturdays?", ["The farm is outside the city.", "At the corner of Main Street.", "Nine, I believe."], 2, ["wh_what"],
    "Hỏi giờ mở cửa. (A) dùng \"farm\" gần âm với \"pharmacy\", (B) trả lời nơi chốn."),
  p2("p2-261", "Could you show me how to use the scanner?", ["Sure, it's very simple.", "The show starts at eight.", "He can't find it."], 0, ["request_offer"],
    "Nhận lời hướng dẫn. (B) dùng \"show\" với nghĩa buổi diễn."),
  p2("p2-262", "You've met our new director, haven't you?", ["Go directly to the desk.", "Just briefly, at the reception.", "The parking meter needs to be checked."], 1, ["tag_question"],
    "Đã gặp thoáng qua ở buổi tiệc. (A) dùng \"directly\" gần âm với \"director\"."),
  p2("p2-263", "Which of these samples do you like best?", ["The best of luck to you.", "I'd like a simple answer.", "The one on the far left."], 2, ["wh_what"],
    "Chỉ mẫu mình thích. (B) dùng \"simple\" gần âm với \"samples\"."),
  p2("p2-264", "Why don't we move the meeting to the afternoon?", ["That suits me better, too.", "He moved to Chicago.", "Because it was noon."], 0, ["request_offer"],
    "Đồng ý đổi giờ. (C) hiểu nhầm thành câu hỏi lý do."),
  p2("p2-265", "How often are the filters changed?", ["I have some change.", "Once every three months.", "The film was too long."], 1, ["wh_how"],
    "Hỏi mức độ thường xuyên. (A) dùng \"change\" với nghĩa tiền lẻ, (C) dùng \"film\" gần âm với \"filters\"."),
  p2("p2-266", "I heard that Lydia is leaving the company.", ["We have company tonight.", "Please leave the folder on the table by the door.", "Yes, she found a job closer to home."], 2, ["statement"],
    "Xác nhận và nêu lý do. (A) dùng \"company\" với nghĩa khách đến chơi."),
  p2("p2-267", "Where will you be staying in Vienna?", ["With an old friend.", "For about four nights.", "By the end of the week."], 0, ["wh_where"],
    "Ở nhà bạn. (B) trả lời bao lâu, (C) trả lời khi nào."),
  p2("p2-268", "Has the client signed the agreement?", ["I agree with you completely on that.", "She wants to read it once more.", "The sign fell down."], 1, ["yes_no", "indirect_answer"],
    "Còn muốn đọc lại, tức là chưa ký. (A) dùng \"agree\" cùng gốc với \"agreement\"."),
  p2("p2-269", "Who's picking up the guests from the station?", ["The station is closed.", "I guess it's about ten.", "Lars offered to do it."], 2, ["wh_who"],
    "Lars nhận đón khách. (B) dùng \"guess\" gần âm với \"guests\"."),
  p2("p2-270", "Should I print the handouts in color?", ["Black and white will do.", "Hand it to me, please.", "Blue has always been my favorite color."], 0, ["yes_no", "indirect_answer"],
    "Không cần màu. (B) dùng \"hand it\" gần âm với \"handouts\"."),
  p2("p2-271", "There's no milk left for the coffee.", ["Turn left at the café.", "I can get some at lunch.", "It was a hot day."], 1, ["statement"],
    "Đề nghị đi mua. (A) dùng \"left\" với nghĩa bên trái."),
  p2("p2-272", "What did the customer complain about?", ["It isn't very complicated.", "He's a regular customer.", "The delivery was two days late."], 2, ["wh_what"],
    "Nêu nội dung phàn nàn. (A) dùng \"complicated\" gần âm với \"complain\"."),
  p2("p2-273", "Do we have enough brochures for the fair?", ["There are two boxes in the car.", "That seems like a fair price to me.", "I've had enough, thanks."], 0, ["yes_no", "indirect_answer"],
    "Còn hai thùng, tức là đủ. (B) dùng \"fair\" với nghĩa công bằng."),
  p2("p2-274", "When's the best time to reach you?", ["It's on the top shelf.", "Any morning before ten.", "By telephone or e-mail."], 1, ["wh_when"],
    "Hỏi giờ liên lạc. (A) hiểu \"reach\" là với tới, (C) trả lời cách liên lạc."),
  p2("p2-275", "Are we meeting here, or at the client's office?", ["I'm hearing it for the first time.", "They're an important client.", "They're coming to us."], 2, ["choice_question"],
    "Khách đến chỗ mình, tức là họp ở đây. (A) dùng \"hearing\" gần âm với \"here\"."),
];

export const exam11ShortTraps = `
p1-61 a-aa
p1-62 aa-a
p1-63 -oao
p1-64 aad-
p1-65 -aod
p1-66 aa-o
p2-251 -sl
p2-252 r-s
p2-253 rl-
p2-254 -sr
p2-255 sr-
p2-256 s-r
p2-257 ys-
p2-258 -sr
p2-259 r-l
p2-260 st-
p2-261 -rl
p2-262 s-s
p2-263 rs-
p2-264 -rt
p2-265 r-s
p2-266 rr-
p2-267 -tt
p2-268 r-r
p2-269 rs-
p2-270 -sr
p2-271 r-l
p2-272 sr-
p2-273 -rr
p2-274 l-t
p2-275 sr-`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam11Listening = [
  // ---------- Part 3 ----------
  talk("p3-131", `
Man: Hello, this is Victor from the maintenance department. You reported a problem with the lights on the third floor?
Woman: Yes, thank you for calling back. Two of them went out this morning, and a third one is flickering.
Man: I can come up at eleven. Is anybody using the room now?
Woman: We have a client meeting there until noon, I'm afraid.
Man: Then I'll come at half past twelve. It should take about twenty minutes.
Woman: That's perfect. I'll make sure that the door is unlocked.`, [
    ["What is the woman's problem?", "She has lost a key. | Some lights are not working. | A meeting has been canceled. | Her telephone is broken.", 1, "main_idea", "m-mn", "Hai bóng tắt, bóng thứ ba nhấp nháy."],
    ["Why can the man NOT come at eleven?", "He is busy with another repair. | He has to order some parts. | The room is being used. | The building is closed.", 2, "detail", "nn-n", "\"We have a client meeting there until noon.\""],
    ["What does the woman say she will do?", "Leave a door open | Move a meeting | Buy some new bulbs | Call the man at noon", 0, "next_action", "-mnm", "\"I'll make sure that the door is unlocked.\""],
  ]),
  talk("p3-132", `
Woman: Jerome, do you have a minute? I'm reading your article about the tram line.
Man: Is there something wrong with it?
Woman: No, it's very clear. But you say that the line will cost ninety million. The city's Web site says seventy.
Man: Seventy is the old figure. The mayor gave the new one at the press conference yesterday.
Woman: Oh, I understand now. Then could you add a sentence to explain that? Otherwise readers will think that we've made a mistake.
Man: Sure. I'll send you the new version in ten minutes.`, [
    ["Who most likely are the speakers?", "City planners | Bus drivers | Accountants | Journalists", 3, "place_role", "mmn-", "Họ bàn về bài báo và độc giả."],
    ["What is the woman concerned about?", "Two numbers do not match. | An article is too long. | A press conference was canceled. | A photograph is missing.", 0, "detail", "-nmn", "Bài viết ghi chín mươi triệu, trang web thành phố ghi bảy mươi."],
    ["What will the man do next?", "Call the mayor | Visit a Web site | Change a text | Attend a meeting", 2, "next_action", "mm-n", "Thêm một câu giải thích rồi gửi bản mới."],
  ]),
  talk("p3-133", `
Man: Good afternoon, I'd like to join the gym. My company has an agreement with you.
Woman: Which company do you work for?
Man: Westbridge Insurance.
Woman: Oh, yes. Your employees get thirty percent off the monthly fee. I just need to see your staff card.
Man: I left it at the office. Can I show it to you next time?
Woman: Of course. You can start today at the normal price, and we'll return the difference as soon as you bring the card.
Man: Great. Are there any classes this evening?
Woman: There's a yoga class at seven. It's for beginners.`, [
    ["What does the man want to do?", "Become a member | Apply for a job | Buy insurance | Teach a class", 0, "main_idea", "-nmm", "\"I'd like to join the gym.\""],
    ["What did the man forget to bring?", "His sports clothes | Some money | His employee card | A letter from his doctor", 2, "detail", "nn-n", "\"I left it at the office.\""],
    ["What does the woman say about the discount?", "It is only for beginners. | It can be given later. | It ends this evening. | It is no longer available.", 1, "detail", "m-nn", "Mang thẻ đến thì được trả lại phần chênh lệch."],
  ]),
  talk("p3-134", `
Woman: The interviews are finished, and I'd like to hear what you think. We have two strong people for the warehouse job.
Man: I preferred Mr. Santos. He's worked with the same computer system that we use.
Woman: That's true. But Ms. Haddad has managed a bigger team.
Man: We're only looking for somebody to lead six people.
Woman: At the moment, yes. But we'll have fifteen by next summer.
Man: I hadn't thought of that. Could we invite both of them back and show them the warehouse?
Woman: Good idea. I'll call them this afternoon.`, [
    ["What are the speakers trying to decide?", "Where to build a warehouse | Which system to buy | How to train a team | Whom to hire", 3, "main_idea", "mmm-", "Chọn giữa hai ứng viên cho công việc ở kho."],
    ["Why does the woman mention next summer?", "A manager will retire. | The team will be larger then. | A new computer system will arrive. | The interviews will be held again.", 1, "inference", "n-mm", "Hè sau có mười lăm người nên cần người quen quản lý nhóm lớn.", 2],
    ["What does the man suggest?", "Asking for a second visit | Hiring both people | Waiting until the summer | Calling a former employer", 0, "next_action", "-mmn", "\"Could we invite both of them back and show them the warehouse?\""],
  ]),
  talk("p3-135", `
Man: Excuse me, does this shuttle go to the exhibition center?
Woman: It does, but it stops at the two hotels first. If you're in a hurry, the subway is faster.
Man: I have to set up our stand before nine, and I've got these two heavy boxes.
Woman: Then stay with us. The subway station has a lot of stairs. We'll be there by half past eight.
Man: That's fine. Can I pay by card?
Woman: It's free if you have an exhibitor's pass.
Man: I do. It's here somewhere.`, [
    ["Where is the man going?", "To a hotel | To a subway station | To an exhibition | To an airport", 2, "detail", "mm-n", "\"Does this shuttle go to the exhibition center?\""],
    ["Why does the woman advise the man to stay on the shuttle?", "It is faster than the subway. | It is the last one of the day. | The subway is closed. | He is carrying heavy things.", 3, "detail", "mnn-", "Ga tàu điện ngầm nhiều bậc thang, mà anh có hai thùng nặng."],
    ["What will the man probably do next?", "Show a pass | Pay by card | Get off the bus | Open his boxes", 0, "next_action", "-mnm", "Có thẻ của đơn vị triển lãm thì đi miễn phí."],
  ]),
  talk("p3-136", `
Woman: Hi, Anton. I've just had a call from the customer in Bremen. The tiles that we delivered are the wrong size.
Man: Let me look at the order form. They asked for thirty centimeters.
Woman: And we sent thirty-three.
Man: Oh no. The numbers look almost the same in this handwriting.
Woman: They need them by Thursday, because the floor layers are coming.
Man: I have the right ones in stock. If the truck leaves tonight, they'll be there by tomorrow noon.
Woman: Good. And from now on, let's have the orders typed.`, [
    ["What mistake was made?", "The wrong product was sent. | An order was delivered late. | A customer was charged twice. | A truck went to the wrong city.", 0, "main_idea", "-nnm", "Khách đặt gạch 30 phân mà giao 33 phân."],
    ["What caused the mistake?", "A broken machine | A new employee | Unclear handwriting | A change of supplier", 2, "detail", "nn-n", "\"The numbers look almost the same in this handwriting.\""],
    ["What does the woman suggest for the future?", "Using faster trucks | Not writing orders by hand | Keeping more tiles in stock | Visiting the customers", 1, "next_action", "m-mm", "\"Let's have the orders typed.\""],
  ]),
  talk("p3-137", `
Man: Did you see the figures for the online shop? Seven out of ten people put something in their basket and then leave without paying.
Woman: Seven? Do we know why?
Woman 2: I think so. We ask people to open an account before they can pay. I tried it myself, and it took four minutes.
Man: What would happen if we let them pay as guests?
Woman 2: It would be easy to change. Two days of work, maybe.
Woman: Then let's do it this week. And could somebody check how our competitors handle it?
Man: I'll do that this afternoon.`, [
    ["What problem are the speakers discussing?", "A Web site is often out of service. | Orders arrive too late. | Prices are higher than before. | Many people do not complete their purchases.", 3, "main_idea", "nnn-", "Bảy trên mười người bỏ hàng vào giỏ rồi rời đi mà không trả tiền."],
    ["What does the second woman think is the cause?", "People have to create an account. | The shop has too few products. | Delivery is too expensive. | The pages are hard to read.", 0, "detail", "-nnn", "\"We ask people to open an account before they can pay.\""],
    ["What will the man do this afternoon?", "Change a Web page | Look at other companies | Open an account | Call some customers", 1, "next_action", "m-mn", "Xem đối thủ làm thế nào."],
  ]),
  talk("p3-138", `
Woman: Mr. Ferreira, your flight to Lisbon has been moved to gate forty-two. It's at the other end of the terminal, so you may want to start walking.
Man: Thanks for telling me. How long does it take?
Woman: About fifteen minutes. There's a train, but it's not running this morning.
Man: And what time does boarding begin?
Woman: At ten past eleven. You still have time to buy something to eat on the way.
Man: I was hoping to change my seat, too. I'd like to be on the aisle.
Woman: I can do that here. Let me see. Row nineteen?
Man: Perfect.`, [
    ["What does the woman tell the man?", "His flight has been delayed. | His departure gate has changed. | His luggage is too heavy. | His seat has been taken.", 1, "main_idea", "n-nm", "\"Your flight ... has been moved to gate forty-two.\""],
    ["What does the woman say about the train?", "It is out of service. | It takes fifteen minutes. | It leaves at ten past eleven. | It stops near a restaurant.", 0, "detail", "-mmm", "\"There's a train, but it's not running this morning.\""],
    ["What will the woman do for the man?", "Carry his bags | Order a meal | Show him the way | Give him another seat", 3, "next_action", "nmm-", "Đổi sang ghế cạnh lối đi hàng mười chín."],
  ]),
  talk("p3-139", `
Man: How are the plans for the open day coming along, Beatrix?
Woman: Quite well. The invitations are out, and the band has confirmed. The only thing that worries me is the weather.
Man: The forecast says sunshine.
Woman: The forecast said sunshine last year.
Man: Good point. We had two hundred people standing under one tree. Should we rent some tents?
Woman: I've already asked for a price. Three large ones would be nine hundred dollars.
Man: That's a lot, but I'd rather pay it than have everybody go home. Go ahead and order them.`, [
    ["What are the speakers preparing for?", "An outdoor event | A camping trip | A concert tour | A weather report", 0, "main_idea", "-mmm", "Ngày hội mở cửa tổ chức ngoài trời."],
    ["What does the woman mean when she says, \"The forecast said sunshine last year\"?", "Last year's event was a success. | She has not read this year's forecast. | The forecast may be wrong again. | The date should be changed.", 2, "speaker_intent", "mn-n", "Năm ngoái dự báo nắng mà trời lại mưa.", 2],
    ["What does the man tell the woman to do?", "Cancel the band | Rent some equipment | Plant more trees | Send new invitations", 1, "next_action", "m-mm", "\"Go ahead and order them\": đặt ba chiếc lều."],
  ]),
  talk("p3-140", `
Woman: Good morning. My printer has stopped working, and I'd like to have it repaired. It's an Orix 300.
Man: How old is the machine?
Woman: About three years. I bought it here.
Man: Then it's not under guarantee anymore, I'm afraid. Here's our price list. What exactly does it do?
Woman: It pulls the paper in, but the page comes out empty.
Man: That sounds like the print head. We'd have to replace it.
Woman: Hmm. A new printer costs a hundred and fifty. I think that I'll have it fixed.
Man: All right. Could you fill out this form, please?`, [
    ["What is wrong with the printer?", "It makes a loud noise. | It does not print on the page. | It cannot be switched on. | It tears the paper.", 1, "main_idea", "n-nm", "\"The page comes out empty.\""],
    ["Look at the graphic. How much will the repair most likely cost?", "$25 | $40 | $85 | $150", 2, "graphic", "mm-m", "Phải thay đầu in: 85 đô la.", 2],
    ["What does the man ask the woman to do?", "Complete some paperwork | Bring a receipt | Buy a new model | Come back in three days", 0, "next_action", "-nmn", "\"Could you fill out this form, please?\""],
  ], "Printer Repairs\nCleaning: $25\nPaper feed: $40\nPrint head: $85\nMain board: $120"),
  talk("p3-141", `
Man: Hello, I'm calling about the cooking course. I'd like to give it to my wife as a birthday present.
Woman: What a nice idea. We have four courses this autumn. Does she have any experience?
Man: She cooks very well, but she's never made her own bread, and she talks about it all the time.
Woman: Then I know which one she'd enjoy. Is she free on weekday evenings?
Man: Only on Wednesdays.
Woman: That's perfect, because that's when it takes place. Shall I put her name down?
Man: Yes, please. And could you send me a gift card that I can put in an envelope?`, [
    ["Why is the man calling?", "To cancel a dinner | To ask for a recipe | To arrange a gift | To offer to teach", 2, "main_idea", "nn-n", "Anh muốn tặng vợ khóa học nhân sinh nhật."],
    ["Look at the graphic. Which course will the man's wife take?", "Course A | Course B | Course C | Course D", 3, "graphic", "mmm-", "Làm bánh mì, tối thứ Tư: khóa D.", 2],
    ["What does the man ask the woman to send?", "A card | A list of dates | A bill | A cookbook", 0, "next_action", "-nnm", "\"Could you send me a gift card ...?\""],
  ], "Autumn Cooking Courses\nCourse A: Soups and Stews, Mondays\nCourse B: Fish, Wednesdays\nCourse C: Cakes, Thursdays\nCourse D: Bread and Rolls, Wednesdays"),
  talk("p3-142", `
Woman: Hassan, the visitors from Oslo will be here in an hour. Have you looked at the plan for their tour?
Man: Yes, but there's a problem. The paint shop is closed for cleaning until two.
Woman: That's their second stop. Could we show them something else at that time?
Man: Let's simply change the order. They can see the paint shop at the end, and the design studio can go second.
Woman: All right. Is the studio ready for guests that early?
Man: I'll go down there now and tell them.
Woman: Thanks. I'll have the plan printed again.`, [
    ["What is the problem?", "Some guests have arrived early. | A plan has been lost. | An area cannot be visited in the morning. | A guide is ill.", 2, "main_idea", "mm-n", "Xưởng sơn đóng để dọn đến hai giờ."],
    ["Look at the graphic. When will the visitors most likely see the design studio?", "At 10:00 | At 11:00 | At 1:00 | At 2:30", 1, "graphic", "m-mm", "Xưởng thiết kế lấy vị trí thứ hai của xưởng sơn: 11:00.", 3],
    ["What will the man do next?", "Speak to some colleagues | Print a document | Clean a room | Call the visitors", 0, "next_action", "-mmm", "\"I'll go down there now and tell them.\""],
  ], "Factory Tour\n10:00 Assembly hall\n11:00 Paint shop\n12:00 Lunch\n1:00 Test track\n2:30 Design studio"),
  talk("p3-143", `
Man: Good morning. I found this apartment on your Web site, but I have some questions. How far is it from the university?
Woman: Let me show you on the map. The university is here, by the river. The apartments that we have at the moment are marked with numbers.
Man: I'd like to be able to walk to my lectures, and I need a supermarket nearby.
Woman: Then this one would be ideal. It's between the university and the supermarket.
Man: And the rent?
Woman: Six hundred a month. It includes water, but not electricity.
Man: Could I see it today?
Woman: The tenant's at home after four.`, [
    ["What most likely is the man?", "A student | A shop owner | A map maker | A building manager", 0, "place_role", "-mmm", "\"I'd like to be able to walk to my lectures.\""],
    ["Look at the graphic. Which apartment does the woman recommend?", "Apartment 1 | Apartment 2 | Apartment 3 | Apartment 4", 1, "graphic", "m-mm", "Nằm giữa trường đại học và siêu thị: căn số 2.", 2],
    ["What does the woman say about the rent?", "It must be paid by the week. | It is lower for students. | It includes electricity. | It includes water.", 3, "detail", "nnm-", "\"It includes water, but not electricity.\""],
  ], "River Road (west to east)\nApartment 1 - University - Apartment 2 - Supermarket - Apartment 3 - Train station - Apartment 4"),

  // ---------- Part 4 ----------
  talk("p4-101", `
Woman: Hello, residents of Garden Court. The company that collects our waste has changed its timetable. From next week, paper will be picked up on Tuesdays instead of Fridays. Glass and plastic will still be collected on Mondays. Please put your paper out on Monday evening, because the truck comes at six in the morning. If you miss it, you'll have to wait for two weeks. A new calendar will be placed in your mailbox tomorrow. If you don't receive one, please let me know.`, [
    ["What is the message about?", "A broken elevator | A change in a schedule | A new resident | A rise in the monthly rent", 1, "main_idea", "n-mn", "Lịch thu gom giấy đổi từ thứ Sáu sang thứ Ba."],
    ["When should residents put out their paper?", "On Monday evening | On Tuesday evening | On Thursday morning | On Friday morning", 0, "detail", "-mnm", "Sáu giờ sáng thứ Ba xe đến nên để ra từ tối thứ Hai."],
    ["What will residents receive tomorrow?", "A new trash bin | A bill | A key to a mailbox | A calendar", 3, "detail", "nnm-", "\"A new calendar will be placed in your mailbox tomorrow.\""],
  ]),
  talk("p4-102", `
Man: Welcome back to the program. My next guest runs one of the oldest hotels in the country. Elsa Winther took over the Hotel Fjord from her parents when she was only twenty-four. At that time, it was nearly empty for eight months of the year. Today, you have to book a year in advance. Her secret? She closed half of the rooms and turned them into workshops, where guests can learn to make furniture, bread or glass. In a moment, she'll tell us how her parents reacted. But first, let's hear the traffic report.`, [
    ["What is Ms. Winther's profession?", "A furniture maker | A radio host | A hotel owner | A travel agent", 2, "place_role", "mm-n", "Bà điều hành khách sạn Fjord."],
    ["What did Ms. Winther change?", "She made space for courses. | She lowered the prices. | She opened a second hotel abroad. | She stayed open all year.", 0, "detail", "-nnm", "Biến một nửa số phòng thành xưởng học làm đồ gỗ, bánh, thủy tinh."],
    ["What will listeners hear next?", "An interview | A piece of music | An advertisement | Information about traffic", 3, "next_action", "mnn-", "\"But first, let's hear the traffic report.\""],
  ]),
  talk("p4-103", `
Woman: Thank you for calling Northern Rail's lost property office. We're open from Monday to Friday, between ten and four. If you've forgotten something on one of our trains, please wait for twenty-four hours before you call us, as it takes a day for items to reach our office. After the tone, please leave your name, your number and a description of the item. Tell us also which train you were on and, if you can remember, where you were sitting. If we find your property, we'll call you. There's a fee of five dollars for each item that you collect.`, [
    ["Why are callers asked to wait for a day?", "The office is closed. | Items need time to arrive. | The telephone lines are busy. | A form must be checked.", 1, "detail", "m-nn", "\"It takes a day for items to reach our office.\""],
    ["What information should callers leave?", "What the item looks like | How much the item cost | When they bought the item | Who gave them the item", 0, "detail", "-nnn", "\"A description of the item.\""],
    ["What does the speaker say about the fee?", "It is paid by the railway. | It depends on the train. | It is charged for every item. | It must be paid in advance.", 2, "detail", "mm-n", "\"There's a fee of five dollars for each item.\""],
  ]),
  talk("p4-104", `
Man: Good afternoon. As some of you know, I've just come back from our customer in Turin. The good news is that they're extending the contract for three years. The other news is that they want a named contact, somebody who answers within an hour, seven days a week. At the moment, they call the main number, and they never know who they'll get. I've thought about it, and I'd like to divide this between two of you, so that everybody has free weekends. It's extra work, and it will be paid as extra work. If you're interested, please come to my office before Friday.`, [
    ["What did the customer in Turin agree to?", "A visit to the office | A higher price | A new product | A longer contract", 3, "detail", "mnn-", "\"They're extending the contract for three years.\""],
    ["What does the customer want?", "A person who is always available | A much faster delivery of its goods | A lower number of calls | A second supplier", 0, "detail", "-nmn", "Người liên hệ cố định, trả lời trong một giờ, bảy ngày một tuần."],
    ["What are interested listeners asked to do?", "Write a report | Travel to Turin | Talk to the speaker | Work this weekend", 2, "next_action", "nm-m", "\"Please come to my office before Friday.\""],
  ]),
  talk("p4-105", `
Woman: Hi, Mr. Lang, it's Rebecca from the garage. We've changed the oil and checked the brakes, as you asked. While your car was up on the lift, we noticed that there's some rust near the back wheel. It isn't dangerous yet, but it will get worse if nothing is done before the winter. We could take care of it today, and it would cost about a hundred and eighty dollars. If you'd like us to do that, call me before two, and you can still have the car back this evening. Otherwise, it's ready for you now.`, [
    ["What has already been done to the car?", "The rust was removed. | The oil was replaced. | A wheel was changed. | The windows were cleaned.", 1, "detail", "m-mn", "\"We've changed the oil and checked the brakes.\""],
    ["What does the speaker recommend?", "Buying a new car | Driving more slowly | Fixing a problem before winter | Checking the brakes every month", 2, "detail", "nn-m", "Chỗ gỉ sẽ nặng hơn nếu không xử lý trước mùa đông."],
    ["Why should Mr. Lang call before two o'clock?", "To agree to extra work | To cancel an appointment | To pay a bill | To ask for a different mechanic", 0, "next_action", "-nnn", "\"If you'd like us to do that, call me before two.\""],
  ]),
  talk("p4-106", `
Man: Attention, all staff. This is a reminder that the fire alarm will be tested this morning at ten o'clock. You'll hear three short signals, and you don't have to leave the building. At half past ten, however, we'll have a full drill. When the alarm sounds for the second time, please stop what you're doing, leave your bags and go down the stairs. Don't use the elevators. Your floor leaders are wearing orange jackets, and they'll take you to the meeting point behind the parking area. Last time, it took us nine minutes. Let's try to do it in six.`, [
    ["What will happen at ten o'clock?", "A fire drill | A staff meeting | A repair of the elevators | A test of an alarm", 3, "detail", "mnm-", "Mười giờ chỉ thử chuông; mười rưỡi mới diễn tập."],
    ["What should employees do at the second alarm?", "Collect their bags | Take the elevator | Walk down the stairs | Call their floor leader", 2, "detail", "mm-m", "\"Leave your bags and go down the stairs.\""],
    ["What does the speaker hope for?", "A faster result than last time | A larger number of participants | A shorter meeting | A quieter alarm", 0, "inference", "-nnn", "\"Last time, it took us nine minutes. Let's try to do it in six.\""],
  ]),
  talk("p4-107", `
Woman: Are your shelves full of files that you're not allowed to throw away? By law, companies must keep many documents for ten years. But the law doesn't say that you have to keep them in your office. At Safe Pages, we store them for you in a dry, guarded building outside the city. Every box gets a code. If you need a document, tell us before noon, and it'll be on your desk the next morning, or in your e-mail within two hours. The first fifty boxes are free for three months. Call us, and we'll visit your office and count the boxes.`, [
    ["What service is being advertised?", "Document storage | Office cleaning | Legal advice for companies | Book printing", 0, "main_idea", "-nmn", "Lưu giữ hồ sơ giấy cho công ty."],
    ["How quickly can a customer receive a digital copy?", "Before noon | Within two hours | The next morning | In three months", 1, "detail", "m-mm", "\"In your e-mail within two hours.\""],
    ["What is offered to new customers?", "A visit to the building | A lower price for ten years | Free boxes for the office | A free period for some boxes", 3, "detail", "mmm-", "\"The first fifty boxes are free for three months.\""],
  ]),
  talk("p4-108", `
Man: Good evening. It's a pleasure to open this exhibition of photographs by Ingrid Solheim. Most of us walk past building sites without looking. Ingrid stopped. For two years, she visited the new hospital in this city every week, from the first hole in the ground to the opening day. She took more than nine thousand pictures, and forty of them are on these walls. What I like most is that you won't find a single picture of the finished building. You'll see hands, lunch boxes and very dirty boots. Many of the workers are here tonight. If you recognize somebody, please say hello.`, [
    ["What do the photographs show?", "The opening of a museum | The most famous buildings of the world | The construction of a hospital | Patients and their doctors", 2, "main_idea", "nm-m", "Cô chụp công trường bệnh viện mới suốt hai năm."],
    ["What does the speaker like about the exhibition?", "It shows the people behind the work. | It is free for everybody. | It has more pictures than other exhibitions. | It was prepared very quickly.", 0, "detail", "-nmn", "Không có ảnh tòa nhà hoàn thiện, chỉ có bàn tay, hộp cơm, đôi ủng bẩn."],
    ["What are the guests invited to do?", "Buy a photograph | Speak with some workers | Visit the hospital | Take pictures of each other", 1, "next_action", "n-mm", "\"Many of the workers are here tonight ... please say hello.\""],
  ]),
  talk("p4-109", `
Woman: Good morning, and welcome to the library's information session. My name is Odette. As you can see on your sheet, the building has four floors, and each has its own rules. On the ground floor, you may talk, eat and drink. Please don't do any of that on the floor where the reading rooms are. That's the quietest place in the building, and people take it seriously. The group rooms can be reserved for up to three hours. And if you're looking for old newspapers, take the stairs down, not up. Are there any questions before we start our walk?`, [
    ["Who most likely are the listeners?", "New library users | Newspaper reporters | Building inspectors | Restaurant workers", 0, "place_role", "-mnm", "Buổi giới thiệu về thư viện cho người mới."],
    ["Look at the graphic. On which floor must people be especially quiet?", "The basement | The ground floor | The first floor | The second floor", 3, "graphic", "mmm-", "Phòng đọc ở tầng hai.", 2],
    ["What does the speaker say about the group rooms?", "They are often full. | They can be booked for a limited time. | They are in the basement. | They can only be used by members of the staff.", 1, "detail", "n-mn", "\"Can be reserved for up to three hours.\""],
  ], "Library Floors\nSecond floor: Reading rooms\nFirst floor: Group rooms\nGround floor: Café, front desk\nBasement: Newspapers"),
  talk("p4-110", `
Man: Thanks for coming in early. I'd like to look at the results of our customer survey. We asked people why they stopped using our delivery service. As you can see, the biggest group said that it was the price. We can't change that this year, because fuel is so expensive. But look at the second reason. Almost a third of the people left because they never knew when we'd arrive. That's something that we can solve. From May, every customer will get a message thirty minutes before the driver comes. Nina's team has tested it in two districts, and complaints there have dropped by half.`, [
    ["What was the purpose of the survey?", "To learn why customers left | To choose a new price | To find new drivers | To name a product", 0, "main_idea", "-mmn", "\"We asked people why they stopped using our delivery service.\""],
    ["Look at the graphic. Which reason does the speaker want to work on?", "Price | Damaged goods | Unclear arrival times | Unfriendly drivers", 2, "graphic", "mm-m", "Lý do thứ hai: không biết khi nào hàng tới, 31%.", 2],
    ["What does the speaker say about Nina's team?", "It carried out the survey. | It has reduced the price of fuel. | It will hire two drivers. | It has tried out a solution.", 3, "detail", "nmm-", "\"Nina's team has tested it in two districts.\""],
  ], "Why Customers Left\nPrice: 38%\nUnclear arrival times: 31%\nDamaged goods: 19%\nUnfriendly drivers: 12%"),
];
