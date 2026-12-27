import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ sáu: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam6Part1 = [
  creditedPhoto("31", "33", ["A man is swimming in a river.", "Some boats are tied to a dock.", "A man is standing in a boat.", "Passengers are putting on life jackets."], 2, "one_person", 1,
    "Người đàn ông đứng trên thuyền và hắt nước ra ngoài. Anh không bơi, và không có bến hay hành khách nào."),
  creditedPhoto("32", "34", ["She is reaching for a book on a shelf.", "She is reading a newspaper at a table.", "She is packing some books into a cardboard box.", "She is wiping the shelves with a cloth."], 0, "one_person", 1,
    "Tay cô đang với tới một cuốn sách trên kệ. Không có báo, thùng giấy hay khăn lau."),
  creditedPhoto("33", "35", ["Passengers are lined up at a ticket window.", "Some people are on a train platform.", "A worker is washing the front of a train.", "A train is passing through a tunnel."], 1, "people_things", 1,
    "Hai người ở trên sân ga, cạnh đoàn tàu đang dừng. Không có quầy vé, đường hầm, cũng không ai rửa tàu."),
  creditedPhoto("34", "36", ["Chairs are being folded and put away.", "A tent is being set up in a field.", "The tables have been cleared of dishes.", "Many people are seated at round tables."], 3, "people_things", 2,
    "Khách ngồi quanh các bàn tròn trong một lều lớn. Lều đã dựng xong và trên bàn vẫn còn bát đĩa."),
  creditedPhoto("35", "37", ["A table is covered with a cloth.", "Candles are being lit by a waiter.", "Some benches are stacked against a wall.", "Plants are hanging from the ceiling."], 0, "things", 2,
    "Bàn được phủ khăn kẻ ô, trên có ba cây nến. Không có người thắp nến, và băng ghế đặt cạnh bàn chứ không xếp chồng."),
  creditedPhoto("36", "38", ["He is conducting an orchestra.", "He is turning the pages of a book.", "He is playing a musical instrument.", "He is moving a piano across a room."], 2, "one_person", 1,
    "Ông đang chơi đàn phong cầm (accordion), trước mặt là giá để bản nhạc. Phím đàn dễ làm bạn nhầm với đàn piano."),
];

export const exam6Part2 = [
  p2("p2-126", "Who's teaching the pottery class this evening?", ["It's on the second floor.", "Ms. Lindahl, as usual.", "About twelve students."], 1, ["wh_who"],
    "Hỏi người dạy. (A) trả lời nơi chốn, (C) trả lời số lượng."),
  p2("p2-127", "When's the deadline for the photo contest?", ["The end of April.", "A new digital camera.", "The line is very long today."], 0, ["wh_when"],
    "Hỏi hạn chót. (C) dùng \"line\" gần âm với \"deadline\"."),
  p2("p2-128", "Where can I leave my umbrella?", ["It should stop raining soon.", "I'm leaving at half past five.", "There's a stand by the door."], 2, ["wh_where"],
    "Có giá để ô cạnh cửa. (B) dùng \"leaving\" với nghĩa ra về."),
  p2("p2-129", "Why did Marcus take the day off?", ["Turn it off when you go, please.", "He's moving to a new apartment.", "The day after tomorrow, I think."], 1, ["wh_why"],
    "Nêu lý do nghỉ. (A) và (C) lặp lại \"off\" và \"day\" với ý khác."),
  p2("p2-130", "Do you know how to use this coffee machine?", ["Just press the green button.", "No, I'll have tea instead, thank you.", "It was used by the whole team."], 0, ["yes_no", "indirect_answer"],
    "Chỉ luôn cách dùng. (B) nói về đồ uống, không phải cách dùng máy."),
  p2("p2-131", "What did you think of the guest speaker?", ["Two speakers and a microphone.", "I guess it's about eight dollars.", "I wish she had talked longer."], 2, ["wh_what"],
    "Khen bài nói. (A) dùng \"speakers\" với nghĩa cái loa, (B) dùng \"guess\" gần âm với \"guest\"."),
  p2("p2-132", "Should I send the package by plane or by ship?", ["Yes, the new shipment came today.", "By plane, if it's not too expensive.", "It arrived in perfect condition."], 1, ["choice_question"],
    "Chọn máy bay. (A) dùng \"shipment\" cùng gốc với \"ship\" và trả lời \"Yes\" cho câu hỏi lựa chọn."),
  p2("p2-133", "Haven't they repaired the elevator yet?", ["No, we'll have to take the stairs.", "A pair of new shoes, I believe.", "It's on the eleventh of the month."], 0, ["negative_question"],
    "Chưa sửa xong nên phải đi thang bộ. (B) dùng \"pair\" gần âm với \"repaired\"."),
  p2("p2-134", "How do you like your new neighborhood?", ["My cousin's neighbor is a pilot.", "I'd like the soup of the day.", "It's quieter than I expected."], 2, ["wh_how"],
    "Nhận xét về khu mới. (B) dùng \"like\" với nghĩa muốn gọi món."),
  p2("p2-135", "Could you water my plants while I'm away?", ["The plant opened in the spring.", "Of course. How often?", "A glass of water with ice, please."], 1, ["request_offer"],
    "Nhận lời và hỏi thêm. (A) dùng \"plant\" với nghĩa nhà máy."),
  p2("p2-136", "The museum's closed on Mondays.", ["Then let's go on Tuesday.", "They have wonderful clothes there.", "Yes, it's very close to the station."], 0, ["statement"],
    "Đổi sang ngày khác. (B) dùng \"clothes\" gần âm với \"closed\", (C) dùng \"close\" với nghĩa gần."),
  p2("p2-137", "Whose phone is ringing?", ["She's wearing a gold ring.", "I'll call you back this evening.", "I think it's Benjamin's."], 2, ["wh_who"],
    "Hỏi điện thoại của ai. (A) dùng \"ring\" với nghĩa chiếc nhẫn."),
  p2("p2-138", "You haven't seen my glasses, have you?", ["Two glasses of orange juice, please.", "They're on top of your head.", "The scene was filmed in Rome."], 1, ["tag_question"],
    "Chỉ chỗ cặp kính. (A) dùng \"glasses\" với nghĩa ly, (C) dùng \"scene\" đồng âm với \"seen\"."),
  p2("p2-139", "Which color did the client choose?", ["The dark green one.", "They're a very important client.", "Yes, I chose the chicken."], 0, ["wh_what"],
    "Hỏi màu nào. (C) dùng \"chose\" cùng gốc với \"choose\"."),
  p2("p2-140", "Is there somewhere I can charge my laptop?", ["There's no charge for children under six.", "It fits on top of a small desk.", "You can use the outlet behind you."], 2, ["yes_no"],
    "Chỉ ổ cắm điện. (A) dùng \"charge\" với nghĩa tính tiền."),
  p2("p2-141", "Why don't you try the shoes in a larger size?", ["Because I tried to call you.", "Do you have a nine and a half?", "The prize is quite large this year."], 1, ["request_offer"],
    "Nghe gợi ý rồi hỏi cỡ lớn hơn. (C) dùng \"prize\" gần âm với \"size\"."),
  p2("p2-142", "How far is the hotel from the conference center?", ["You can walk there in ten minutes.", "Around three hundred rooms.", "I haven't seen him so far."], 0, ["wh_how"],
    "Hỏi khoảng cách. (C) dùng \"so far\" với nghĩa cho đến nay."),
  p2("p2-143", "We're out of paper towels again.", ["The tower was built in 1920.", "They went out for dinner.", "I'll pick some up on my way home."], 2, ["statement"],
    "Hứa sẽ mua thêm. (A) dùng \"tower\" gần âm với \"towels\"."),
  p2("p2-144", "What's the soup of the day?", ["Every day except Sunday.", "Let me ask the kitchen.", "It opens at eleven o'clock."], 1, ["wh_what", "indirect_answer"],
    "Chưa biết nên đi hỏi bếp. (A) lặp lại \"day\" với ý khác."),
  p2("p2-145", "Did the painters finish the hallway?", ["They have one more wall to do.", "A painting of a mountain lake.", "At the end of the hallway."], 0, ["yes_no", "indirect_answer"],
    "Còn một bức tường nữa, tức là chưa xong. (B) dùng \"painting\" cùng gốc với \"painters\"."),
  p2("p2-146", "Would you rather meet in person or online?", ["He's a very nice person.", "Yes, I met them last week.", "Whatever is easier for you."], 2, ["choice_question", "indirect_answer"],
    "Cách nào cũng được. (A) dùng \"person\" với nghĩa con người."),
  p2("p2-147", "Where did Ms. Osei work before she came here?", ["She came by bus this morning.", "At a law firm in Accra.", "For almost seven years."], 1, ["wh_where"],
    "Hỏi nơi làm trước đây. (C) trả lời khoảng thời gian."),
  p2("p2-148", "When are you going to clean out the garage?", ["As soon as the weather gets warmer.", "It holds two cars and a boat.", "I'm meeting Mr. Klein at three."], 0, ["wh_when"],
    "Mốc thời gian: khi trời ấm hơn. (C) dùng \"Klein\" gần âm với \"clean\"."),
  p2("p2-149", "Don't we need a permit to put up a tent here?", ["Ten people have signed up.", "It rained the entire weekend.", "I applied for one last week."], 2, ["negative_question"],
    "Cần, và đã xin rồi. (A) dùng \"ten\" gần âm với \"tent\"."),
  p2("p2-150", "I've never driven a van before.", ["The driver has already left.", "It's just like driving a car.", "No, I've never met Ivan."], 1, ["statement"],
    "Trấn an người nói. (A) dùng \"driver\" cùng gốc với \"driven\", (C) dùng \"Ivan\" gần âm với \"van\"."),
];

export const exam6ShortTraps = `
p1-31 ao-o
p1-32 -aoa
p1-33 o-ao
p1-34 aad-
p1-35 -ada
p1-36 aa-a
p2-126 t-t
p2-127 -ls
p2-128 lr-
p2-129 r-r
p2-130 -lr
p2-131 rs-
p2-132 r-l
p2-133 -st
p2-134 sr-
p2-135 r-r
p2-136 -ss
p2-137 sl-
p2-138 r-s
p2-139 -rs
p2-140 rl-
p2-141 r-s
p2-142 -lr
p2-143 sr-
p2-144 r-l
p2-145 -sr
p2-146 rr-
p2-147 r-t
p2-148 -ls
p2-149 sl-
p2-150 s-s`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam6Listening = [
  // ---------- Part 3 ----------
  talk("p3-66", `
Woman: Hi. I bought this lamp here last week, but the switch doesn't work.
Man: I'm sorry to hear that. Did you bring your receipt?
Woman: I threw it away, unfortunately. But I paid by card, if that helps.
Man: It does. I can find the sale that way. Would you like your money back, or a new lamp?
Woman: A new one, please. It looks perfect next to my sofa.
Man: Let me get one from the back. And this time, we'll plug it in before you leave.`, [
    ["What is wrong with the lamp?", "It is the wrong color. | It does not turn on properly. | It is too tall for the room. | It arrived with a broken shade.", 1, "main_idea", "n-nn", "\"The switch doesn't work.\""],
    ["How will the man find the record of the sale?", "By checking a card payment | By looking at a receipt | By calling the manager | By asking for a telephone number", 0, "detail", "-mnn", "Cô mất hóa đơn nhưng trả bằng thẻ, và anh tìm được nhờ đó."],
    ["What will the man do next?", "Return some money | Move a sofa | Repair the switch | Get another lamp", 3, "next_action", "mmm-", "Cô chọn đổi đèn mới, anh vào kho lấy."],
  ]),
  talk("p3-67", `
Man: Ms. Okada, the caterer needs a final number for Friday's lunch. How many people are coming?
Woman: Forty-two have replied, but the engineers haven't answered yet. There are six of them.
Man: So should I say forty-eight?
Woman: Make it fifty, to be safe. And please ask for more vegetarian dishes. Last time, they were gone in five minutes.
Man: I remember. I ended up eating bread.
Woman: Me too! Oh, and check whether they can bring real plates. I don't want to throw away so much paper again.`, [
    ["What are the speakers planning?", "A trip for some engineers | A cooking class | A company lunch | A visit to a restaurant", 2, "main_idea", "mn-n", "Họ chốt số người cho bữa trưa hôm thứ Sáu."],
    ["How many people will the man tell the caterer to expect?", "Fifty | Forty-two | Forty-eight | Fifty-six", 0, "detail", "-mmn", "\"Make it fifty, to be safe.\""],
    ["What does the woman say about the last event?", "The food was too expensive. | Some guests arrived late. | There was not enough bread for everyone. | A type of food ran out quickly.", 3, "detail", "nnm-", "Món chay hết trong năm phút."],
  ]),
  talk("p3-68", `
Woman: Excuse me, is this where I sign up for the city half marathon?
Man: You're in the right place. Have you run in it before?
Woman: No, it's my first one. I'm a bit nervous about the hills.
Man: Don't worry. They changed the course this year, and it follows the river the whole way. It's almost completely flat.
Woman: That's great news! How much does it cost to enter?
Man: Thirty-five dollars, and that includes a T-shirt. I just need you to fill out this health form first.`, [
    ["What is the woman doing?", "Registering for a race | Buying a T-shirt | Asking for directions | Visiting a doctor", 0, "main_idea", "-mnn", "\"Sign up for the city half marathon.\""],
    ["What does the man say about this year's course?", "It is shorter. | It crosses a bridge. | It has few hills. | It starts at the city hall.", 2, "detail", "nn-n", "\"It's almost completely flat.\""],
    ["What must the woman do first?", "Pay a fee | Complete a form | Choose a shirt size | Run a short distance", 1, "next_action", "m-mn", "\"I just need you to fill out this health form first.\""],
  ]),
  talk("p3-69", `
Man: Good morning, Dr. Patel's office.
Woman: Hello. I had some blood tests on Monday, and I was told the results would be ready today.
Man: May I have your name and date of birth, please? Thank you. Yes, they've come in, but the doctor hasn't looked at them yet. She's with patients until noon.
Woman: Should I call again this afternoon?
Man: She prefers to phone people herself. Will you be at this number?
Woman: I'll be in a meeting from two to three. Any other time is fine.
Man: I'll make a note of that.`, [
    ["Why is the woman calling?", "To cancel an appointment | To ask about some test results | To get a prescription | To change her telephone number", 1, "main_idea", "n-nm", "Cô hỏi kết quả xét nghiệm máu."],
    ["Why can the man NOT give the woman the information yet?", "The tests were lost. | The computer is not working. | She did not give her full name. | A doctor has not reviewed it.", 3, "detail", "nnn-", "\"The doctor hasn't looked at them yet.\""],
    ["When should the doctor NOT call the woman?", "Between two and three | Before noon | After five | At lunchtime", 0, "detail", "-mnn", "Từ hai đến ba giờ cô đang họp."],
  ]),
  talk("p3-70", `
Woman: Viktor, the new sign for the shop has arrived, but I think there's a mistake.
Man: Is it the color?
Woman: No, the color's fine. Look at the opening hours. It says we close at six on Saturdays.
Man: But we've closed at four for years! I checked the drawing myself before I sent it.
Woman: Here's the drawing. It says four. So it isn't our fault.
Man: That's a relief. I'll call the company and ask them to make a new one. Until then, let's put a piece of tape over it.`, [
    ["What is wrong with the sign?", "It shows an incorrect time. | It is the wrong color. | It is too small to read. | It has the wrong address.", 0, "main_idea", "-mnn", "Biển ghi thứ Bảy đóng cửa lúc sáu giờ, thật ra là bốn giờ."],
    ["Why is the man relieved?", "The sign arrived on time. | The store can stay open later. | The mistake was not theirs. | The drawing has been found.", 2, "inference", "nn-m", "Bản vẽ gửi đi ghi đúng, nên lỗi là của bên làm biển.", 2],
    ["What does the man suggest doing for now?", "Closing at six | Covering part of the sign | Drawing a new design | Calling some customers", 1, "next_action", "m-mn", "\"Let's put a piece of tape over it.\""],
  ]),
  talk("p3-71", `
Man: Thanks for the ride, Joanna. My bicycle's still at the repair shop.
Woman: It's no trouble. I drive past your street anyway. How long have you been cycling to work?
Man: About four years. I used to take the bus, but it took fifty minutes.
Woman: That long? It's only twenty by car.
Man: And it's twenty-five by bicycle. Plus, I don't have to look for a parking space.
Woman: You know, I've been thinking about getting one. I just don't know what to buy.
Man: The shop on Kemp Road rents them by the week. Why don't you try one first?`, [
    ["Why is the man riding with the woman?", "He missed his bus. | He has hurt his leg. | His car is parked far away. | His bicycle is being fixed.", 3, "detail", "mnn-", "\"My bicycle's still at the repair shop.\""],
    ["How long does the man's trip usually take now?", "Twenty minutes | Twenty-five minutes | Fifty minutes | An hour and a quarter", 1, "detail", "m-mn", "\"It's twenty-five by bicycle.\""],
    ["What does the man recommend?", "Renting a bicycle | Taking the bus | Parking on Kemp Road | Sharing a car every day", 0, "next_action", "-mmm", "Tiệm ở đường Kemp cho thuê xe theo tuần, nên thử trước."],
  ]),
  talk("p3-72", `
Woman: So, Mr. Delgado, what do you think of the house?
Man: I love the kitchen, and the garden's bigger than I imagined. But the bathroom needs a lot of work.
Woman: It does. The owners know that, and it's already in the price.
Man: They're asking two hundred and ninety thousand.
Woman: The house next door sold for three hundred and thirty in May.
Man: Hmm. When you put it like that... Could I come back with my brother? He's a plumber, and I'd like to know what a new bathroom would cost.
Woman: Certainly. I have the keys until Friday.`, [
    ["Who most likely is the woman?", "A plumber | A gardener | A real estate agent | The owner of the house", 2, "place_role", "mn-m", "Cô dẫn khách xem nhà và giữ chìa khóa."],
    ["Why does the woman mention the house next door?", "To show that the price is reasonable | To suggest a different house | To complain about the neighbors | To explain why the garden is large", 0, "speaker_intent", "-mnm", "Nhà bên cạnh bán giá cao hơn, nên giá này là hợp lý.", 2],
    ["Why does the man want to bring his brother?", "To help him move | To choose some furniture | To sign some documents | To get advice about a repair", 3, "detail", "nnn-", "Anh trai làm thợ ống nước, sẽ ước tính được tiền làm phòng tắm."],
  ]),
  talk("p3-73", `
Man: All right, everyone, the van leaves at five tomorrow morning. Is all the camera equipment packed?
Woman: Almost. I'm still charging the batteries.
Woman 2: And I've printed the map. The lighthouse is at the end of a dirt road, so we should allow an extra half hour.
Man: Good thinking. I really want to film the sunrise. If we miss it, we'll have to wait another day.
Woman: What if it's cloudy?
Man: Then we'll do the interview with the lighthouse keeper first. He said he'd be ready any time.
Woman 2: I'll bring some coffee for him. And for us!`, [
    ["What are the speakers preparing to do?", "Repair a lighthouse | Film at a lighthouse | Go on a camping vacation | Deliver some equipment", 1, "main_idea", "m-nm", "Họ chuẩn bị máy quay để quay cảnh bình minh ở hải đăng."],
    ["What does the second woman say about the road?", "It may slow them down. | It is closed at night. | It is not on the map. | It passes a coffee shop.", 0, "detail", "-nmn", "Đường đất nên phải tính thêm nửa tiếng."],
    ["What will the speakers do if it is cloudy?", "Return the next day | Drive to another place | Wait in the van | Begin with an interview", 3, "detail", "mnm-", "\"Then we'll do the interview with the lighthouse keeper first.\""],
  ]),
  talk("p3-74", `
Woman: Raj, have you read the comments on our new phone application?
Man: Some of them. People seem to like the maps.
Woman: They do. But nearly half of them say that it uses too much battery.
Man: I was afraid of that. It checks your location every ten seconds. We could change that to once a minute.
Woman: Would the maps still be correct?
Man: For someone who's walking, yes. For drivers, it might be a problem.
Woman: Then let people choose. A walking setting and a driving setting.
Man: That's simple enough. I can have it ready to test by Wednesday.`, [
    ["What complaint have customers made?", "The maps are not correct. | The application costs too much. | The battery runs down quickly. | The text is difficult to read.", 2, "main_idea", "mn-n", "\"It uses too much battery.\""],
    ["What does the woman suggest?", "Offering two settings | Removing the maps | Interviewing some drivers | Making a larger battery", 0, "detail", "-mmm", "\"A walking setting and a driving setting.\""],
    ["What does the man say about the change?", "It will be expensive. | It can be done easily. | It must wait a month. | It needs the manager's approval.", 1, "detail", "n-nn", "\"That's simple enough.\""],
  ]),
  talk("p3-75", `
Man: Hello, you're through to Castle Tours. This is Neil.
Woman: Hi, Neil. I'm supposed to be on your ten o'clock tour, but I'm standing at the main gate and there's nobody here.
Man: Oh, I'm sorry. The main gate is closed today because of a wedding. Didn't you get our e-mail?
Woman: I haven't checked since last night.
Man: The group's meeting at the south entrance. If you turn left and follow the wall, you'll see a red flag.
Woman: It's five past already. Will they wait?
Man: I'm texting the guide now. She's always happy to tell one more story.`, [
    ["What is the woman's problem?", "She has lost her ticket. | She is at the wrong entrance. | She cannot open an e-mail. | She was not invited to a wedding.", 1, "main_idea", "n-mm", "Nhóm tập trung ở cổng nam, cô lại đứng ở cổng chính."],
    ["Why is the main gate closed?", "It is being repaired. | It is too early in the day. | The weather is bad. | A private event is being held.", 3, "detail", "nnn-", "\"Because of a wedding.\""],
    ["What does the man mean when he says, \"She's always happy to tell one more story\"?", "The guide will wait for the woman. | The tour is longer than usual. | The guide enjoys writing books for children. | The woman should ask questions.", 0, "speaker_intent", "-nnn", "Hướng dẫn viên sẽ kể thêm chuyện trong lúc chờ cô.", 3],
  ]),
  talk("p3-76", `
Woman: Welcome to the garden center. Can I help you find something?
Man: I hope so. I'd like a tree for my front yard, but the space is quite narrow, only about two meters wide.
Woman: Then you'll want something that grows up, not out. Here's a chart of our most popular trees.
Man: Oh, that's handy. I'd love some fruit, too, if that's possible.
Woman: You're in luck. One of these stays narrow and gives fruit in the fall.
Man: That's the one, then. Do you deliver?
Woman: We do, for fifteen dollars. We can even plant it for you, if you like.`, [
    ["What does the man say about his yard?", "It gets a lot of sun. | It has several trees. | It does not have much room. | It is behind his house, near a road.", 2, "detail", "nn-n", "\"The space is quite narrow.\""],
    ["Look at the graphic. Which tree will the man most likely buy?", "The Silver Birch | The Column Apple | The Garden Cherry | The White Oak", 1, "graphic", "m-mm", "Cần cây hẹp dưới 2 mét và có quả: táo Column.", 3],
    ["What does the woman offer?", "To plant the tree | To deliver for free | To cut an old tree down | To visit the yard first", 0, "detail", "-mnn", "\"We can even plant it for you.\" Giao hàng tính 15 đô la."],
  ], "Popular Trees (full-grown width)\nSilver Birch: 1.5 m, no fruit\nColumn Apple: 1 m, fruit\nGarden Cherry: 5 m, fruit\nWhite Oak: 15 m, no fruit"),
  talk("p3-77", `
Man: Excuse me. The screen says that the train to Halston has been canceled.
Woman: Yes, I'm afraid there's a problem with the engine. The next direct train isn't until six fifteen.
Man: I have to be there by five thirty. My daughter's in a school play.
Woman: Let me see. If you don't mind changing trains, you could go through Merton. That one leaves in eight minutes.
Man: That sounds fine. Do I need a new ticket?
Woman: No, yours is good on any route. Just hurry, because it's a long walk to that platform!`, [
    ["What does the man have to do by 5:30?", "Collect a ticket | Meet a customer | Attend a performance | Pick up his daughter at the station", 2, "detail", "mn-n", "\"My daughter's in a school play.\""],
    ["Look at the graphic. From which platform will the man leave?", "Platform 1 | Platform 4 | Platform 6 | Platform 9", 3, "graphic", "mmm-", "Anh đi tàu qua Merton: sân ga 9.", 2],
    ["What does the woman say about the man's ticket?", "It can still be used. | It must be exchanged. | It is for the wrong day. | It is more expensive than usual.", 0, "detail", "-mnn", "\"Yours is good on any route.\""],
  ], "Departures\n4:20 Halston (direct): Platform 1, CANCELED\n4:32 Ashby: Platform 4\n4:35 Port Lowe: Platform 6\n4:38 Merton (change for Halston): Platform 9"),
  talk("p3-78", `
Woman: I've drawn up the schedule for painting the offices. What do you think?
Man: It looks good, but could we switch two of the days? The sales team has visitors on Tuesday, and I don't want them to smell the paint.
Woman: Sure. Who could go on Tuesday instead?
Man: The design team will be at a trade show then, so their room will be empty.
Woman: Perfect. I'll swap those two. And where should people work while their office is being painted?
Man: The training room has twelve desks. I'll have some extra lamps brought in, because it's rather dark.`, [
    ["What are the speakers discussing?", "A plan for painting | A visit to a trade show | A new sales strategy | A course for designers", 0, "main_idea", "-mmm", "Lịch sơn các văn phòng."],
    ["Look at the graphic. When will the sales office be painted?", "On Monday | On Tuesday | On Wednesday | On Thursday", 3, "graphic", "mmm-", "Phòng bán hàng đổi với phòng thiết kế, vốn là thứ Năm.", 3],
    ["What does the man say about the training room?", "It smells of paint. | It needs more light. | It is being used on Tuesday. | It is on a different floor.", 1, "detail", "m-nn", "\"It's rather dark\": cần thêm đèn."],
  ], "Painting Schedule\nMonday: Reception\nTuesday: Sales\nWednesday: Accounting\nThursday: Design"),

  // ---------- Part 4 ----------
  talk("p4-51", `
Man: Good evening, and welcome to the Bellwood Hotel. Before you go up to your rooms, here's some information for tomorrow. Breakfast is served from six thirty in the Garden Room. The bus for the glacier leaves at eight sharp, and it can't wait, because the park only lets us in at nine. Please bring sunglasses. I know it sounds strange in this cold, but the light on the ice is very strong. If you've forgotten yours, the front desk has some that you can borrow.`, [
    ["Who most likely are the listeners?", "New hotel employees | Members of a tour group | Bus drivers | Park rangers", 1, "place_role", "m-mm", "Nhóm khách du lịch sáng mai đi xem sông băng."],
    ["Why must the bus leave on time?", "The road closes at nine. | Another group needs it. | The driver has a second trip. | The entry time is fixed.", 3, "detail", "mnn-", "\"The park only lets us in at nine.\""],
    ["What can listeners get at the front desk?", "Sunglasses | Warm coats | Breakfast tickets | A map of the park", 0, "detail", "-nmm", "\"The front desk has some that you can borrow.\""],
  ]),
  talk("p4-52", `
Woman: Hi, this message is for Mr. Aldo Ferri. It's Christine from the framing shop. The photograph you left with us is ready, and it looks lovely in the dark wood. There's just one thing. When we took it out of the old frame, we found a letter behind it. It's dated 1952, and I think it's in Italian. We haven't read it, of course. I didn't want to put it in the mail, so I've locked it in my desk until you come in. We're open until six, and on Saturdays until one.`, [
    ["What did the shop do for Mr. Ferri?", "It sold him a camera. | It translated a letter. | It framed a photograph. | It built a wooden desk.", 2, "detail", "nm-m", "\"The photograph you left with us is ready, and it looks lovely in the dark wood.\""],
    ["What did the speaker find?", "An old letter | A second photograph | Some money | A broken piece of glass", 0, "detail", "-mnn", "Bức thư đề năm 1952 nằm sau tấm ảnh."],
    ["What did the speaker do with the item?", "She mailed it. | She kept it in a safe place. | She gave it to a translator. | She put it back in the frame.", 1, "detail", "m-nm", "\"I've locked it in my desk until you come in.\""],
  ]),
  talk("p4-53", `
Man: Tired of cooking after a long day? So were we. That's why three friends and I started Pot Luck. Every Sunday, we deliver five dinners to your door, all in glass jars. You simply heat them, eat, and leave the empty jars outside for us the next week. We use vegetables from farms within thirty miles, and the menu is never the same two weeks in a row. This month, new customers get their first Sunday free. Just enter the word "spoon" when you order online.`, [
    ["What does Pot Luck provide?", "Cooking classes | Fresh vegetables | Prepared meals | Glass dishes", 2, "main_idea", "nm-m", "Mỗi Chủ nhật giao năm bữa tối nấu sẵn trong lọ thủy tinh."],
    ["What are customers asked to do with the jars?", "Return them | Wash them by hand | Throw them away | Fill them with vegetables", 0, "detail", "-nnm", "\"Leave the empty jars outside for us the next week.\""],
    ["How can new customers get a free delivery?", "By inviting three friends | By calling before Sunday | By visiting a farm | By using a special word", 3, "detail", "mmm-", "Nhập chữ \"spoon\" khi đặt qua mạng."],
  ]),
  talk("p4-54", `
Woman: Thanks for coming, everyone. As you know, our department has shared a printer with the third floor since the flood. Well, the new one was supposed to come today. I've just been told that it's in Rotterdam. We're not in Rotterdam. The company says that it'll take another two weeks, and they've offered to pay for our printing at the copy shop downstairs until then. So please keep every receipt, even the small ones, and give them to Tomas on Fridays.`, [
    ["What is the speaker mainly discussing?", "A flood on the third floor | A delayed delivery | A business trip to Rotterdam | A plan to share an office", 1, "main_idea", "m-mm", "Máy in mới bị giao nhầm sang Rotterdam nên trễ hai tuần."],
    ["What does the speaker imply when she says, \"We're not in Rotterdam\"?", "A mistake has been made. | She would like to travel. | The office will move soon. | She did not attend a meeting.", 0, "speaker_intent", "-nnn", "Hàng bị gửi sai chỗ, cô nói mỉa nhẹ.", 2],
    ["What should listeners give to Tomas?", "Their paper orders | Their travel plans | Their documents to print | Their receipts", 3, "next_action", "nnm-", "\"Keep every receipt ... and give them to Tomas on Fridays.\""],
  ]),
  talk("p4-55", `
Man: Good afternoon, and welcome to the final of the Young Inventors' Contest. Over two hundred students sent us their ideas this year, and the five best are on this stage today. Each of them has four minutes to show you what they've made. You'll see a lunch box that keeps itself cold, a lamp that runs on salt water, and something for people who can't find their keys. I need one of those myself. When all five have finished, you'll vote with the card on your seat. Please don't vote for your own child until you've seen the others!`, [
    ["What is taking place?", "A school lunch | A contest for students | A sale of new products | A job fair for engineers", 1, "main_idea", "m-mn", "Vòng chung kết cuộc thi nhà sáng chế trẻ."],
    ["What does the speaker suggest about himself?", "He won the contest once. | He is a teacher. | He invented a lamp. | He often loses his keys.", 3, "inference", "nnm-", "\"I need one of those myself\", nói về món đồ tìm chìa khóa.", 2],
    ["How will the winner be chosen?", "The audience will vote. | The speaker will decide. | Teachers will give points. | Students will take a test.", 0, "detail", "-nnn", "\"You'll vote with the card on your seat.\""],
  ]),
  talk("p4-56", `
Woman: This is a recorded message from the Riverton Water Company. On Wednesday, the ninth, we'll be cleaning the pipes under Garden Street and Hill Road. Between ten and two, your water may look brown. It isn't dangerous, but we suggest that you don't wash white clothes during that time. If your water is still brown after four o'clock, let the cold tap run for five minutes. If that doesn't help, press one now to speak to someone. Otherwise, there's nothing you need to do.`, [
    ["What is the purpose of the message?", "To ask for a payment | To report a dangerous leak | To announce some work on the pipes | To advertise a cleaning service", 2, "main_idea", "nm-m", "Công ty nước báo ngày làm sạch đường ống."],
    ["What are listeners advised NOT to do on Wednesday?", "Wash certain clothes | Drink hot water | Drive on Hill Road | Use the telephone", 0, "detail", "-nmn", "\"We suggest that you don't wash white clothes during that time.\""],
    ["Why would a listener press one?", "To hear the message again | To talk to an employee | To change an address | To choose another day", 1, "detail", "n-nn", "\"Press one now to speak to someone.\""],
  ]),
  talk("p4-57", `
Man: Next on the program, a question that many of you have sent us: is it too late to learn an instrument? Last week I visited a music school in Leith where the average student is sixty-eight. Their newest member, Hilda, is ninety-one, and she chose the trumpet, because her neighbors, she says, are "a little deaf anyway." Her teacher told me that older students practice more and complain less. We'll hear the whole school play in just a moment. But first, here's Anya with the weather.`, [
    ["What topic is the speaker discussing?", "Learning music later in life | Problems with noisy neighbors | The history of the trumpet | Hiring music teachers", 0, "main_idea", "-mmm", "Câu hỏi: học nhạc cụ khi lớn tuổi có muộn không."],
    ["What did the teacher say about older students?", "They prefer quiet instruments. | They need shorter lessons. | They often forget their music. | They practice more than others.", 3, "detail", "nnn-", "\"Older students practice more and complain less.\""],
    ["What will listeners hear next?", "A trumpet lesson | An interview with Hilda | A weather report | A piece of music", 2, "next_action", "mm-m", "\"But first, here's Anya with the weather.\" Phần nhạc phát sau đó.", 2],
  ]),
  talk("p4-58", `
Woman: Welcome to the third day of your training at Hollis and Grey. Yesterday, you learned how to answer the phones. Today, we'll talk about what to do when a customer is angry. The first rule is simple. Let them finish. Most people calm down once somebody has really listened. In a moment, I'll play a recording of a real call. Write down everything that the employee did well and one thing that you'd have done differently. After the break, you'll work in pairs, and one of you gets to be the angry customer. People usually enjoy that.`, [
    ["What will the listeners learn about today?", "Answering the telephone quickly | Dealing with upset customers | Writing business letters | Making a sales presentation", 1, "main_idea", "m-nn", "\"What to do when a customer is angry.\""],
    ["What does the speaker say is important?", "Speaking slowly | Offering a refund | Calling a manager immediately | Listening to the whole complaint", 3, "detail", "nnn-", "\"Let them finish.\""],
    ["What will the listeners do after the break?", "Practice with a partner | Listen to a recording | Call some customers | Take a written test", 0, "next_action", "-mmn", "\"After the break, you'll work in pairs.\" Bản ghi âm nghe trước giờ nghỉ."],
  ]),
  talk("p4-59", `
Man: Attention, shoppers. We're doing something a little different this week at Corner Books. If you look at the tables by the window, you'll see books wrapped in brown paper. You can't see the title or the writer. All you get is one sentence about the story. Each table has its own price, and the travel stories are on the cheapest one. If you don't like what you find inside, you can bring it back by Sunday and swap it for another. Nobody has done that yet, by the way. Happy reading.`, [
    ["What is special about the books on the tables?", "They are signed by the writers. | They are printed on brown paper. | Their titles are hidden. | They are for children only.", 2, "main_idea", "mm-n", "Sách bọc giấy nâu, không thấy tựa và tác giả."],
    ["Look at the graphic. On which table are the travel stories?", "Table 1 | Table 2 | Table 3 | Table 4", 3, "graphic", "mmm-", "Truyện du lịch ở bàn rẻ nhất: bàn 4, giá 5 đô la.", 2],
    ["What can customers do until Sunday?", "Exchange a book | Meet a writer | Win a prize | Get a second book for free", 0, "detail", "-mnn", "\"You can bring it back by Sunday and swap it for another.\""],
  ], "Mystery Books\nTable 1: $12\nTable 2: $9\nTable 3: $7\nTable 4: $5"),
  talk("p4-60", `
Woman: Good morning, everyone. I'd like to go over today's cooking demonstrations before the doors open. There are two changes. Chef Moreau's flight was delayed, so he'll be here this afternoon instead. He's taking the last time, and everyone else moves up by one. That means the bread demonstration will be first. The second change is about the seats. We've sold more tickets than we expected, so please carry in the folding chairs from the storage room. Leave the front row free. It's for visitors who have trouble hearing.`, [
    ["Why was the program changed?", "A guest will arrive late. | An oven is broken. | The doors will open early. | Too few tickets were sold.", 0, "detail", "-nmm", "Chuyến bay của đầu bếp Moreau bị trễ."],
    ["Look at the graphic. What time will the demonstration on Thai soups begin?", "At 10:00 | At 11:30 | At 1:00 | At 2:30", 1, "graphic", "m-mm", "Mọi người dời lên một bậc: bánh mì 10:00, súp Thái 11:30.", 3],
    ["Who should sit in the front row?", "Chefs | People with tickets for the afternoon | People who cannot hear well | Members of the press", 2, "detail", "mm-n", "\"It's for visitors who have trouble hearing.\""],
  ], "Cooking Demonstrations\n10:00 French Sauces: Chef Moreau\n11:30 Bread at Home: Chef Adeyemi\n1:00 Thai Soups: Chef Suwan\n2:30 Simple Cakes: Chef Lindt"),
];
