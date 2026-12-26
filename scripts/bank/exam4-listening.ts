import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { photo } from "./part1";

/** Đề thứ tư: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam4Part1 = [
  photo("21", "23", "Roman Arkhipov", "Busy_New_York_City_restaurant_(Unsplash).jpg",
    ["Some people are standing outside a restaurant.", "Workers are putting up a sign.", "A man is getting into a car.", "Diners are sitting at outdoor tables."], 0, "people_things", 2,
    "Nhiều người đứng trên vỉa hè trước nhà hàng. Tấm biển đã treo sẵn, không ai đang lắp, và ngoài trời không có bàn ăn."),
  photo("22", "24", "Hannah Rodrigo", "Concert_crowd_(Unsplash).jpg",
    ["Musicians are packing up their instruments.", "Some people are leaving a theater.", "The seats are arranged in rows.", "Some people in a crowd have raised their hands."], 3, "people_things", 1,
    "Trong đám đông có vài người giơ tay. Không thấy nhạc cụ hay hàng ghế nào."),
  photo("23", "25", "Davide Cantelli", "Library_Books_Bookshelves_(Unsplash).jpg",
    ["Some books are being put into boxes.", "Shelves are filled with books.", "A librarian is climbing a ladder.", "The chairs have been stacked against a wall."], 1, "people_things", 2,
    "Kệ bên phải đầy sách. Mọi người đang ngồi ở bàn, không ai xếp sách vào thùng hay leo thang."),
  photo("24", "26", "Jordan Sanchez", "Passenger_airplane_(Unsplash).jpg",
    ["Passengers are boarding an airplane.", "A plane is parked at a gate.", "An airplane is flying in the sky.", "Luggage is being loaded onto a cart."], 2, "things", 1,
    "Máy bay đang bay giữa bầu trời, nên \"parked at a gate\" (đỗ ở cổng) là sai."),
];

export const exam4Part2 = [
  p2("p2-76", "Who's going to pick up the clients at the airport?", ["At Terminal 2, near the taxis.", "Raymond said he would.", "I picked the blue one."], 1, ["wh_who"],
    "Hỏi \"Who\" nên chọn người. (A) trả lời nơi chốn, (C) dùng \"picked\" với nghĩa chọn."),
  p2("p2-77", "When does your lease end?", ["At the end of March.", "At least three rooms.", "To the last station."], 0, ["wh_when"],
    "Hỏi thời điểm. (B) dùng \"least\" đồng âm với \"leased\", (C) lặp ý \"end\"."),
  p2("p2-78", "Where did you buy that jacket?", ["It was fifty dollars.", "Because it was cold outside.", "At a shop near the station."], 2, ["wh_where"],
    "Hỏi nơi mua. (A) trả lời giá, (B) trả lời lý do."),
  p2("p2-79", "Why is the printer making that noise?", ["I think some paper is stuck.", "About forty pages a minute.", "Yes, it's very noisy in here."], 0, ["wh_why"],
    "Nêu nguyên nhân: giấy bị kẹt. (B) nói về tốc độ in, (C) lặp lại \"noise\"."),
  p2("p2-80", "How long have you worked at this branch?", ["Seven kilometers from here.", "Since last September.", "It's a tree branch."], 1, ["wh_how"],
    "Hỏi khoảng thời gian, đáp bằng mốc \"since\". (C) dùng \"branch\" với nghĩa cành cây."),
  p2("p2-81", "What did the manager say about my request?", ["He's still thinking about it.", "Yes, I'll take a rest.", "It's in the manager's new office."], 0, ["wh_what", "indirect_answer"],
    "Chưa có quyết định. (B) dùng \"rest\" gần âm với \"request\"."),
  p2("p2-82", "Do you have this shirt in a larger size?", ["It's a large company.", "No, I haven't seen her.", "Let me look in the back."], 2, ["yes_no", "indirect_answer"],
    "Người bán đi xem trong kho. (A) lặp lại \"large\" với ý khác."),
  p2("p2-83", "Didn't you order the vegetable soup?", ["The orders are in the folder.", "No, I asked for the salad.", "They grow their own vegetables."], 1, ["negative_question"],
    "\"No\" nghĩa là không gọi súp, rồi nói món đã gọi."),
  p2("p2-84", "You've been to our Berlin office, haven't you?", ["Yes, twice last year.", "The official has left.", "No, it's a German car."], 0, ["tag_question"],
    "Câu hỏi đuôi trả lời như câu hỏi Yes/No. (B) dùng \"official\" gần âm với \"office\"."),
  p2("p2-85", "Would you like to sit inside or on the terrace?", ["Yes, I'd love to.", "The terrace looks lovely.", "It's on the inside pocket."], 1, ["choice_question"],
    "Chọn một trong hai nơi. Câu hỏi lựa chọn không trả lời bằng \"Yes\"."),
  p2("p2-86", "Could you send me the photos from the event?", ["He's a professional photographer.", "It was a sunny afternoon.", "I'll do it right after lunch."], 2, ["request_offer"],
    "Nhận lời làm sau bữa trưa. (A) dùng \"photographer\" cùng gốc với \"photos\"."),
  p2("p2-87", "The bus is running late again.", ["Maybe we should share a taxi.", "I run every morning.", "He'll return it later this afternoon."], 0, ["statement"],
    "Câu nêu sự cố, đáp án đưa ra giải pháp. (B) dùng \"run\" với nghĩa chạy bộ."),
  p2("p2-88", "Which floor is the accounting department on?", ["The wooden floor is new.", "It moved to the sixth.", "No, count them again."], 1, ["wh_what"],
    "Hỏi tầng mấy: tầng sáu. (A) dùng \"floor\" với nghĩa sàn nhà."),
  p2("p2-89", "How was the food at the new restaurant?", ["At seven thirty.", "Yes, I'm hungry.", "A little too salty for me."], 2, ["wh_how"],
    "Hỏi nhận xét về món ăn. (A) trả lời giờ giấc."),
  p2("p2-90", "Has the maintenance crew fixed the heater?", ["They're coming back tomorrow.", "It's hotter than yesterday.", "The main entrance is closed for repairs."], 0, ["yes_no", "indirect_answer"],
    "\"Mai họ quay lại\" tức là chưa sửa xong. (C) dùng \"main\" gần âm với \"maintenance\"."),
  p2("p2-91", "When should I submit my travel expenses?", ["It was quite expensive this time.", "By the last day of the month.", "To the finance office."], 1, ["wh_when"],
    "Hỏi hạn nộp. (C) trả lời nơi nộp, (A) dùng \"expensive\" gần âm với \"expenses\"."),
  p2("p2-92", "Why don't you ask Helen to translate it?", ["Because it was late.", "Yes, there's a bus to the center.", "That's what I was going to do."], 2, ["request_offer"],
    "\"Why don't you\" là lời gợi ý. Người đáp nói cũng định làm vậy."),
  p2("p2-93", "Who should I talk to about parking?", ["The park closes at nine.", "The security desk can help you.", "We talked for more than an hour."], 1, ["wh_who"],
    "Hỏi nên gặp ai: quầy bảo vệ. (A) dùng \"park\" gần âm với \"parking\"."),
  p2("p2-94", "I'd like to return these headphones.", ["Do you have the receipt?", "I'll return at three o'clock.", "My head hurts, too."], 0, ["statement"],
    "Nhân viên hỏi hóa đơn để làm thủ tục trả hàng. (B) dùng \"return\" với nghĩa quay lại."),
  p2("p2-95", "Isn't the library open on Sundays?", ["I bought it last Sunday.", "It's a very long book.", "Only until one o'clock."], 2, ["negative_question", "indirect_answer"],
    "Có mở, nhưng chỉ đến một giờ. (A) lặp lại \"Sunday\"."),
  p2("p2-96", "What time are we meeting the architect?", ["He designed our lobby.", "She changed it to four thirty.", "In the second meeting room."], 1, ["wh_what"],
    "Hỏi giờ: đã đổi sang bốn rưỡi. (C) trả lời nơi chốn."),
  p2("p2-97", "Should we hire a band or just play recorded music?", ["A live band would be more fun.", "Yes, the higher shelf.", "I left all of my records at home."], 0, ["choice_question"],
    "Chọn ban nhạc. (B) dùng \"higher\" đồng âm với \"hire\"."),
  p2("p2-98", "How do I get a visitor's badge?", ["I visited them last week.", "It's a bad idea.", "Just show your ID at the front desk."], 2, ["wh_how"],
    "Hỏi cách lấy thẻ khách. (B) dùng \"bad\" gần âm với \"badge\"."),
  p2("p2-99", "This contract is missing a page, isn't it?", ["I missed the train.", "Oh, you're right. Page four.", "You can contact me at any time."], 1, ["tag_question"],
    "Người đáp xác nhận thiếu trang bốn. (C) dùng \"contact\" gần âm với \"contract\"."),
  p2("p2-100", "The conference hotel is already full.", ["Then let's try the one across the street.", "Yes, a full breakfast is included.", "He's giving a talk on Friday."], 0, ["statement"],
    "Khách sạn hết phòng nên đề nghị chỗ khác. (B) dùng \"full\" với nghĩa đầy đủ."),
];

export const exam4ShortTraps = `
p1-21 -aad
p1-22 ooo-
p1-23 a-od
p1-24 ad-o
p2-76 t-r
p2-77 -sl
p2-78 tt-
p2-79 -lr
p2-80 t-r
p2-81 -sr
p2-82 rl-
p2-83 r-r
p2-84 -sl
p2-85 y-r
p2-86 sl-
p2-87 -rs
p2-88 r-l
p2-89 ty-
p2-90 -ls
p2-91 s-t
p2-92 ts-
p2-93 s-r
p2-94 -rs
p2-95 rl-
p2-96 l-t
p2-97 -sr
p2-98 rs-
p2-99 r-s
p2-100 -rl`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam4Listening = [
  // ---------- Part 3 ----------
  talk("p3-40", `
Woman: Excuse me, I think I left my scarf on the number nine bus this morning. It's gray wool with a white edge.
Man: Let me check the shelf. We've had two scarves today, but one is red and the other is cotton.
Woman: Oh dear. It was a present from my daughter.
Man: Don't give up yet. Drivers hand in anything they find at the end of their shift, so there may be more this evening.
Woman: Should I come back tomorrow, then?
Man: There's no need. Just fill out this card, and we'll call you if it turns up.`, [
    ["What is the woman's problem?", "She missed her bus. | She lost an item of clothing. | She bought the wrong size. | She forgot a driver's name.", 1, "main_idea", "m-nn", "Cô ấy để quên khăn quàng trên xe buýt."],
    ["What does the man say about drivers?", "They start work early. | They wear gray uniforms. | They turn in lost items after work. | They sell lost items at the station.", 2, "detail", "nm-n", "\"Drivers hand in anything they find at the end of their shift.\""],
    ["What does the man ask the woman to do?", "Complete a card | Come back the next day | Call the bus company | Speak to her daughter", 0, "next_action", "-mnm", "\"Just fill out this card.\" Anh ấy nói không cần quay lại."],
  ]),
  talk("p3-41", `
Man: Ingrid, the tasting for the new menu is on Thursday, and I still can't get enough mushrooms.
Woman: What happened to our usual supplier?
Man: The heavy rain ruined part of his crop. He can only send us half of what we ordered.
Woman: Could you serve something else instead?
Man: I'd rather not. The mushroom tart is the dish the owners are most excited about.
Woman: My neighbor runs a stall at the Saturday market, and she grows her own. Let me give her a call this afternoon.`, [
    ["Where do the speakers most likely work?", "At a farm | At a flower shop | At a supermarket | At a restaurant", 3, "place_role", "mnn-", "Họ chuẩn bị buổi nếm thử thực đơn mới với món bánh nấm."],
    ["Why is there a shortage?", "An order was sent late. | Bad weather damaged a crop. | A truck broke down. | A price went up.", 1, "detail", "n-nn", "\"The heavy rain ruined part of his crop.\""],
    ["What will the woman probably do next?", "Contact her neighbor | Change the menu | Visit the owners | Cancel the tasting", 0, "next_action", "-mmn", "\"Let me give her a call this afternoon\": gọi cho người hàng xóm trồng nấm."],
  ]),
  talk("p3-42", `
Woman: Hi, Tomas. The projector in the main hall is ready, but the sound isn't working at all.
Man: Did you try the second cable? The first one has been causing trouble since the spring.
Woman: I tried both. There's no sound from either of the speakers.
Man: Then it might be the amplifier. I'm across town at the moment, but Yuki in our office knows the system even better than I do.
Woman: The audience arrives in forty minutes, so I need someone quickly.
Man: I'm sending her a message right now. She'll be with you in ten.`, [
    ["What are the speakers mainly discussing?", "A broken screen | A travel delay | A sound problem | A change of audience", 2, "main_idea", "nm-m", "Màn chiếu ổn nhưng không có âm thanh."],
    ["What does the man say about Yuki?", "She knows the equipment well. | She is across town. | She bought new cables. | She will speak at the event.", 0, "detail", "-wnn", "\"Yuki knows the system even better than I do.\" Người đang ở đầu kia thành phố là người nam."],
    ["What does the woman mean when she says, \"The audience arrives in forty minutes\"?", "She wants to start the event early. | She thinks the hall is too small. | She has finished her work. | She needs help urgently.", 3, "speaker_intent", "nnn-", "Cô ấy nói tiếp \"so I need someone quickly\": cần người đến gấp.", 2],
  ]),
  talk("p3-43", `
Man: Good afternoon. I'm here to see about the evening job at the front desk.
Woman: Oh, yes. You're Mr. Pereira? Please have a seat. Have you worked in a gym before?
Man: Not in a gym, but I was a receptionist at a dental office for three years.
Woman: That's useful. The main thing is to be friendly, because we have a lot of regular members. Would you be able to work until eleven?
Man: On weekdays, that's fine. On Saturdays, I teach a swimming class in the morning, so I'd need to finish earlier on Fridays.
Woman: I'm sure we can arrange that. Let me show you around, and then we'll talk about the pay.`, [
    ["What is the purpose of the man's visit?", "To join a gym | To apply for a job | To see a dentist | To sign up for a class", 1, "main_idea", "m-mm", "\"I'm here to see about the evening job.\""],
    ["What does the man do on Saturday mornings?", "He works at a dental office. | He exercises at a gym. | He visits his family. | He teaches swimming.", 3, "detail", "mmn-", "\"On Saturdays, I teach a swimming class in the morning.\""],
    ["What will the speakers do next?", "Take a tour of the building | Talk about a salary | Meet some of the members | Look at the weekly schedule", 0, "next_action", "-mmn", "\"Let me show you around, and then we'll talk about the pay\": đi xem trước, bàn lương sau.", 2],
  ]),
  talk("p3-44", `
Woman: I've just been to see the site on Mercer Street. The foundation is finished, and it looks very good.
Man: So we're still on schedule?
Woman: Actually, we're a week ahead. The only thing that worries me is the windows. The factory hasn't confirmed the delivery date.
Man: We ordered them in February. They should have been here by now.
Woman: That's what I told them. They say a machine broke down, and they're catching up.
Man: If they aren't here by the tenth, the painters will have nothing to do. I'll call the factory manager myself.`, [
    ["What industry do the speakers most likely work in?", "Construction | Furniture sales | Car repair | Interior painting", 0, "place_role", "-nnm", "Họ nói về công trường, nền móng, cửa sổ và thợ sơn."],
    ["What is the woman concerned about?", "The cost of the project | The quality of the foundation | A late delivery | A lack of workers", 2, "detail", "nm-n", "Nhà máy chưa xác nhận ngày giao cửa sổ."],
    ["What does the man say he will do?", "Hire more painters | Visit the site | Order from a different factory | Speak with a manager", 3, "next_action", "mmn-", "\"I'll call the factory manager myself.\""],
  ]),
  talk("p3-45", `
Man: Lina, I read your article about the old tram line. It's wonderful, but it's nearly two thousand words.
Woman: I know. I couldn't decide what to take out.
Man: We only have space for twelve hundred in the June issue. What about moving the interview with the driver to our Web site?
Woman: That's not a bad idea. Readers could listen to the recording there, too.
Man: Exactly. And do we have permission to use the photographs?
Woman: The city museum sent it yesterday. I'll shorten the text tonight, and you'll have it by nine tomorrow.`, [
    ["What problem does the man mention?", "An article is too long. | A photograph is unclear. | An interview was canceled. | A magazine is late.", 0, "main_idea", "-mmn", "Bài gần hai nghìn từ, trong khi chỉ có chỗ cho một nghìn hai."],
    ["What does the man suggest?", "Printing a longer issue | Choosing another topic | Putting part of the work online | Interviewing a second driver", 2, "detail", "nn-m", "\"Moving the interview with the driver to our Web site.\""],
    ["What did the museum provide?", "Some free tickets | Permission to use pictures | A sound recording | A map of the tram line", 1, "detail", "n-mn", "Hỏi về quyền dùng ảnh, cô ấy đáp \"The city museum sent it yesterday.\"", 2],
  ]),
  talk("p3-46", `
Woman: Welcome to Fairmont Optical. Are your new glasses ready to pick up?
Man: They should be. The name is Osman. I got a text message this morning.
Woman: Here they are. Try them on and look at the chart on the wall. How do they feel?
Man: I can see very clearly, but they keep sliding down my nose.
Woman: That's easy to fix. I'll adjust the frame. It'll take five minutes.
Man: Great. While I wait, could I look at some sunglasses? My sister's birthday is next week.
Woman: Of course. The ones by the window are twenty percent off.`, [
    ["What is wrong with the man's glasses?", "The lenses are unclear. | They are the wrong color. | They do not fit well. | They have a scratch.", 2, "main_idea", "mn-n", "Kính cứ tuột xuống mũi, tức là gọng chưa vừa."],
    ["How did the man know that his order was ready?", "He received a message. | He called the store. | His sister told him. | He saw a sign.", 0, "detail", "-nmn", "\"I got a text message this morning.\""],
    ["What does the woman say about some sunglasses?", "They are out of stock. | They are on sale. | They can be adjusted. | They come with a case.", 1, "detail", "n-mn", "\"The ones by the window are twenty percent off.\""],
  ]),
  talk("p3-47", `
Man: Thanks for coming in on a Saturday, both of you. I want to finish the inventory before we open on Monday.
Woman: No problem. Where should we start?
Man: Could you do the garden tools? And Bella, you take the paint. Just count the cans and scan the label on each shelf.
Woman 2: Is the scanner working now? It kept turning itself off last month.
Man: It has a new battery. If it gives you any trouble, use the paper forms by the register.
Woman: And what about lunch? I didn't bring anything.
Man: It's on me. There's a noodle place next door, and they deliver.
Woman 2: In that case, let's order before noon. They get very busy.`, [
    ["What are the speakers preparing to do?", "Open a second store | Count the items in a store | Paint the shelves in a store | Clean a garden", 1, "main_idea", "m-mm", "\"I want to finish the inventory\": kiểm kê hàng."],
    ["What was the problem with the scanner last month?", "It was lost. | It printed the wrong labels. | It was too heavy. | It turned off by itself.", 3, "detail", "nmn-", "\"It kept turning itself off last month.\""],
    ["What does the man offer to do?", "Pay for a meal | Repair a scanner | Close the store early | Drive the women home", 0, "next_action", "-mnn", "\"It's on me\" nghĩa là tôi mời.", 2],
  ]),
  talk("p3-48", `
Woman: Leo, how is the plan for the Tanaka visit coming along?
Man: Nearly done. They land at ten, and I've booked a car to bring them here. After the factory tour, I thought we'd take them to the seafood place on the harbor.
Woman: Mr. Tanaka is allergic to shellfish.
Man: Oh! I had no idea. I'm glad you told me.
Woman: The Italian restaurant near the park has a private room. We took the Swiss team there, and they loved it.
Man: Perfect. I'll cancel the harbor booking and call them this minute.`, [
    ["What are the speakers planning?", "A business trip abroad | A visit from some guests | A factory opening | A birthday dinner", 1, "main_idea", "n-mn", "Họ sắp xếp chuyến thăm của đoàn Tanaka."],
    ["Why does the woman say, \"Mr. Tanaka is allergic to shellfish\"?", "To explain why he will be late | To ask for medical help | To suggest a different menu for the tour | To show that a choice is not suitable", 3, "speaker_intent", "nnm-", "Người nam định đưa khách đi ăn hải sản, câu này báo là không phù hợp.", 2],
    ["What does the woman say about the Italian restaurant?", "It has a private room. | It is on the harbor. | It is owned by a Swiss team. | It is closed for repairs.", 0, "detail", "-mmn", "\"The Italian restaurant near the park has a private room.\""],
  ]),
  talk("p3-49", `
Man: Hello, this is Peter Lam in apartment 14. I'm calling about my water bill. It's twice as high as last month's.
Woman: Let me pull up your account, Mr. Lam. Hmm. You used a lot more water in the second half of the month. Have you noticed a leak?
Man: No, but my brother's family stayed with me for two weeks. There were six of us.
Woman: That would explain it. Still, I can send someone to check the pipes, just to be safe. There's no charge for the inspection.
Man: That would put my mind at rest. Could they come after five?
Woman: The last appointment is at four thirty, I'm afraid. Would Friday suit you?`, [
    ["Why is the man calling?", "To report a broken pipe | To pay a bill | To ask about a high charge | To change his address", 2, "main_idea", "mm-n", "Hóa đơn nước cao gấp đôi tháng trước."],
    ["What most likely caused the increase?", "A price change | Extra people in the home | A leak in the kitchen | A mistake in the account", 1, "inference", "n-mn", "Gia đình anh trai ở lại hai tuần, nhà có sáu người."],
    ["What does the woman offer?", "A free inspection | A lower rate | A new meter | An evening appointment", 0, "next_action", "-nnm", "\"There's no charge for the inspection.\" Hẹn muộn nhất là bốn rưỡi, không có buổi tối."],
  ]),
  talk("p3-50", `
Woman: Hi, I'd like to send this package to Lisbon. It's a gift, and it has to be there by the fifteenth.
Man: Let's see. It weighs just under two kilos. Today's the eighth, so you have a few choices. Here's the price list.
Woman: The cheapest one would be too slow, wouldn't it?
Man: I'm afraid so. And the next one takes up to eight working days, so I wouldn't risk it.
Woman: Then I'll take the one that takes four days. I don't need it there overnight.
Man: Good choice. Please write down what's inside on this customs form.`, [
    ["What does the woman say about the package?", "It is a present. | It is fragile. | It was returned to her. | It is for a customer.", 0, "detail", "-nnn", "\"It's a gift.\""],
    ["Look at the graphic. How much will the woman pay?", "$12 | $19 | $34 | $58", 2, "graphic", "mm-m", "Cô chọn loại mất bốn ngày: Priority, 34 đô la. \"Overnight\" là loại Express.", 2],
    ["What does the man ask the woman to do?", "Weigh the package | Fill out a form | Buy a larger box | Show some identification", 1, "next_action", "m-nn", "\"Please write down what's inside on this customs form.\""],
  ], "Shipping to Europe (up to 2 kg)\nEconomy, 15–20 days: $12\nStandard, 6–8 days: $19\nPriority, 4 days: $34\nExpress, next day: $58"),
  talk("p3-51", `
Man: Have you decided which workshop to go to after lunch?
Woman: I wanted to hear the talk on social media, but Karen went to it this morning, and she says it's mostly for beginners.
Man: Then why don't you come with me to the one on customer surveys? The speaker wrote the book we used last year.
Woman: When does it start?
Man: Let me check the program. Oh, it's at the same time as the panel you're helping with.
Woman: No, the panel has been moved to four o'clock. There was an e-mail about it. So I'm free until then.
Man: Great. Let's go early, because the room is quite small.`, [
    ["What did Karen say about the social media talk?", "It was canceled. | It was much too crowded. | It is mainly for beginners. | It lasted longer than planned.", 2, "detail", "nm-n", "\"She says it's mostly for beginners.\""],
    ["Look at the graphic. In which room will the speakers be at 2:00?", "Room A | Room B | Room C | Room D", 1, "graphic", "m-mm", "Họ đi buổi về khảo sát khách hàng lúc 2:00, ở phòng B.", 2],
    ["Why does the man want to go early?", "To meet the speaker | To buy a book | To help with a panel discussion | To be sure of getting a seat", 3, "inference", "mmm-", "\"The room is quite small\": sợ hết chỗ."],
  ], "Afternoon Workshops\n2:00 Social Media Basics: Room A\n2:00 Better Customer Surveys: Room B\n3:00 Writing for the Web: Room C\n3:00 Working with Video: Room D"),
  talk("p3-52", `
Woman: Good morning. I have tickets for tonight's concert, but I'd like to change them if I can. My husband uses a wheelchair, and I've just seen that our seats are upstairs.
Man: I'm sorry about that. Let me look at the plan. There's an elevator, but it only goes to the first balcony.
Woman: We're in the second one.
Man: Then you'll definitely need to move. I have space on the ground floor, right beside the side door. It's normally more expensive, but I won't charge you the difference.
Woman: That's very kind. Will we be able to sit together?
Man: Yes, there's a chair next to the wheelchair space. I'll print the new tickets now.`, [
    ["Why does the woman want different seats?", "She wants to be closer to the stage. | She bought too many tickets. | Her husband cannot climb stairs. | Her friends are downstairs.", 2, "main_idea", "nn-n", "Chồng cô ấy ngồi xe lăn, mà chỗ ngồi ở tầng trên."],
    ["Look at the graphic. Which section will the couple sit in?", "Section 1 | Section 2 | Section 3 | Section 4", 0, "graphic", "-mmm", "Chỗ ở tầng trệt, cạnh cửa hông: khu 1.", 2],
    ["What does the man say about the new seats?", "They are next to the elevator. | They are the last two left. | They must be paid for in cash. | They will not cost extra.", 3, "detail", "mnn-", "\"I won't charge you the difference.\""],
  ], "Seating Plan\nSection 1: Ground floor, by the side door\nSection 2: Ground floor, center\nSection 3: First balcony\nSection 4: Second balcony"),

  // ---------- Part 4 ----------
  talk("p4-31", `
Man: Good morning, shoppers. This is a reminder that our garden center is closing early today, at four o'clock, so that staff can attend a training session. If you're planning to buy large plants or bags of soil, please go to the outdoor checkout, where someone will help you load your car. And while you're here, don't miss our seed table by the main door. Every packet is half price until Sunday. Thank you for shopping at Greenway.`, [
    ["Why will the business close early?", "A holiday is beginning. | Employees have training. | The weather is bad. | A delivery is expected.", 1, "detail", "n-nn", "\"So that staff can attend a training session.\""],
    ["What can customers get at the outdoor checkout?", "Free seeds | A store map | A customer discount card | Help with heavy items", 3, "detail", "mnn-", "\"Someone will help you load your car.\""],
    ["What is on sale until Sunday?", "Seeds | Soil | Large plants | Garden tools", 0, "detail", "-mmn", "\"Every packet is half price until Sunday\": gói hạt giống."],
  ]),
  talk("p4-32", `
Woman: Hi, Mr. Doyle. This is Sandra from Quick Fix Computers. I've had a look at your laptop, and I have good news. The hard drive is fine, so none of your files are lost. The problem is the battery. It has swollen, and it's pushing against the keyboard. Please don't worry, but it does need to be replaced. I can have the part here by Wednesday, and the total would be seventy dollars. I won't order it until I hear from you. We're open until six tonight.`, [
    ["What is the good news?", "The repair is free. | The laptop is already fixed. | The files are safe. | A part is in stock.", 2, "detail", "nn-m", "\"None of your files are lost.\""],
    ["What is wrong with the computer?", "The battery | The screen | The hard drive | The keyboard", 0, "detail", "-nmm", "\"The problem is the battery.\" Bàn phím chỉ bị pin đẩy lên."],
    ["What is the speaker waiting for?", "A delivery | The customer's approval | A manager's signature | The end of the week", 1, "inference", "m-nn", "\"I won't order it until I hear from you.\""],
  ]),
  talk("p4-33", `
Man: Welcome aboard the Silver Heron. My name is Marco, and I'll be with you for the next ninety minutes as we travel up the river to the old mill. On your left, you'll soon see the painted houses that the town is famous for. Now, a few safety points. Life jackets are under your seats, and children must wear one at all times. Please stay seated when we go under the bridges. They're lower than they look! There's hot soup and coffee at the back of the boat, and it's all included in your ticket.`, [
    ["Where is the talk most likely taking place?", "On a boat | On a bus | At a mill | At a restaurant", 0, "place_role", "-nmm", "\"Welcome aboard\", áo phao, đi ngược dòng sông."],
    ["Why should listeners stay seated at certain times?", "The water is rough. | The seats are numbered. | The guide will take a photo. | Some bridges are low.", 3, "detail", "nnn-", "\"They're lower than they look!\""],
    ["What does the speaker say about the food?", "It is sold at the mill. | It is served after the trip. | It is part of the ticket price. | It is only for children under twelve.", 2, "detail", "nn-m", "\"It's all included in your ticket.\""],
  ]),
  talk("p4-34", `
Woman: Before we finish, I'd like to talk about the front entrance. As you know, we've had complaints about the long line in the mornings. Starting on Monday, we'll have two security desks instead of one. The new desk is only for employees, so please have your card in your hand when you arrive. Visitors will still use the main desk. I know some of you like to come in through the loading area to save time. That door is for deliveries only. We've asked before, and we really mean it this time.`, [
    ["What will change on Monday?", "The working hours | The number of security desks | The color of employee cards | The location of the loading area", 1, "main_idea", "n-mm", "\"We'll have two security desks instead of one.\""],
    ["What are employees asked to do?", "Have their cards ready | Arrive earlier | Greet visitors at the door | Report long lines", 0, "next_action", "-nmm", "\"Please have your card in your hand when you arrive.\""],
    ["What does the speaker imply when she says, \"we really mean it this time\"?", "She is pleased with a result. | She has changed her mind. | A rule has not been followed. | A delivery is important.", 2, "speaker_intent", "nn-m", "Đã nhắc trước đây mà vẫn có người đi cửa giao hàng.", 2],
  ]),
  talk("p4-35", `
Man: You're listening to City Voices. My guest today never planned to become a baker. Amina Yusuf was a tax accountant for fifteen years. Then, during a very long winter, she started making flatbread for her neighbors. Within months, people were lining up outside her kitchen window. Today she runs three bakeries and trains young people who have left school without a job. In a moment, she'll tell us how she did it. If you have a question for her, send it to us now by text message.`, [
    ["What was Ms. Yusuf's former job?", "Baker | Teacher | Radio host | Accountant", 3, "detail", "mnm-", "\"Amina Yusuf was a tax accountant for fifteen years.\""],
    ["What does Ms. Yusuf do for young people?", "She gives them free bread. | She trains them. | She pays for their school. | She rents them a kitchen.", 1, "detail", "n-nn", "\"Trains young people who have left school without a job.\""],
    ["What are listeners invited to do?", "Send in a question | Visit a bakery | Share a recipe | Enter a contest", 0, "next_action", "-nnn", "\"If you have a question for her, send it to us now by text message.\""],
  ]),
  talk("p4-36", `
Woman: Hello, everyone, and welcome to your first day at Kestrel Air. I'm Joan, and I look after new cabin crew. This morning, we'll take your photographs and measure you for your uniforms. After that, you'll meet your group leader, who'll be your contact person for the whole six weeks. The afternoon is at the pool. Yes, really! Everyone must pass a swimming test before we go any further. Towels are provided, but I hope you remembered to bring something to swim in.`, [
    ["Who is the speaker most likely addressing?", "Airline passengers | New employees | Photographers | Swimming teachers", 1, "place_role", "m-mn", "\"Welcome to your first day at Kestrel Air. I look after new cabin crew.\""],
    ["What will the listeners do in the morning?", "Take a tour of an airport | Pass a test | Choose a group leader | Have their pictures taken", 3, "detail", "nmm-", "\"We'll take your photographs and measure you for your uniforms.\""],
    ["What were the listeners asked to bring?", "Clothes for swimming | A towel | A recent photograph | A uniform", 0, "inference", "-mmm", "Khăn có sẵn, nhưng phải tự mang đồ bơi.", 2],
  ]),
  talk("p4-37", `
Man: This is the weather report for the coast. If you have washing on the line, now is the time to bring it in. A band of rain will reach us from the west by early afternoon, and it could be heavy at times. The wind will pick up too, so ferry passengers should check with their company before leaving home. The good news is that it won't last. By tomorrow morning, the sky will be clear again, and the weekend looks warm and dry. Perfect for the kite festival on Saturday.`, [
    ["What does the speaker suggest that listeners do now?", "Bring in their laundry | Close their windows | Buy ferry tickets | Go to the beach", 0, "detail", "-nmn", "\"If you have washing on the line, now is the time to bring it in.\""],
    ["Who should contact a company?", "Festival visitors | People working outdoors | People taking a ferry | Drivers on the coast road", 2, "detail", "mn-n", "\"Ferry passengers should check with their company.\""],
    ["What will the weather be like on Saturday?", "Rainy | Windy and cold | Cloudy | Warm and dry", 3, "detail", "mmn-", "\"The weekend looks warm and dry.\""],
  ]),
  talk("p4-38", `
Woman: Let me end with a short story. Last year, a hotel in the mountains came to us with a strange request. Guests kept asking for a map of the walking paths, and the hotel was printing hundreds of them every week. Most ended up in the trash. So we built a simple page that guests can open on their phones. It shows the paths, the weather and even how busy each one is. The hotel spends nine thousand dollars less on paper every year. That's what good software does. It takes away a problem that you had stopped noticing.`, [
    ["What was the hotel's problem?", "Guests got lost on the paths. | It wasted a lot of paper. | Its phones did not work. | It had too few visitors.", 1, "detail", "n-nn", "In hàng trăm bản đồ mỗi tuần rồi phần lớn bị vứt đi."],
    ["What did the speaker's company create?", "A printed guide | A weather station | A page for phones | A new walking path", 2, "detail", "mm-m", "\"We built a simple page that guests can open on their phones.\""],
    ["What field does the speaker most likely work in?", "Hotel management | Mountain sports | Printing | Software", 3, "place_role", "mmm-", "\"That's what good software does.\""],
  ]),
  talk("p4-39", `
Man: Good evening, and thank you for joining this tasting. You have four cups in front of you, and I'd like you to try them from left to right. The first is our lightest coffee, from Ethiopia. Drink some water before you move on, because each cup is stronger than the one before. The one from Guatemala is my personal favorite. It has a taste of chocolate, and it's excellent with dessert. When you've finished, write down the number you liked best. Everyone will take home a small bag of it at the end.`, [
    ["Look at the graphic. Which cup does the speaker like best?", "Cup 1 | Cup 2 | Cup 3 | Cup 4", 2, "graphic", "mm-m", "\"The one from Guatemala is my personal favorite\": cốc số 3.", 2],
    ["Why should the listeners drink water?", "The coffee is very hot. | It is good for their health. | The cups must be washed between tastings. | The coffee gets stronger each time.", 3, "detail", "nnn-", "\"Because each cup is stronger than the one before.\""],
    ["What will each listener receive?", "A bag of coffee | A set of cups | A dessert | A price list", 0, "detail", "-mmn", "\"Everyone will take home a small bag of it.\""],
  ], "Tonight's Coffees\nCup 1: Ethiopia\nCup 2: Costa Rica\nCup 3: Guatemala\nCup 4: Sumatra"),
  talk("p4-40", `
Woman: Good morning. This is a message for all residents of Elmwood Tower. Our elevator inspection begins tomorrow, and I want to go over the schedule once more. Only one elevator will be out of service at a time, so nobody will have to use the stairs. There is one change. The service elevator was supposed to be checked on the last day, but someone on the eighth floor is moving out on Friday and needs it. So that inspection will now take place on Wednesday, after the east elevator. If you're expecting a large delivery this week, please let me know.`, [
    ["What is the message mainly about?", "A building inspection schedule | A new resident on the eighth floor | A power failure | A change of address", 0, "main_idea", "-mnn", "Lịch kiểm tra thang máy của tòa nhà."],
    ["Look at the graphic. Which date is no longer correct?", "Tuesday | Wednesday | Thursday | Friday", 3, "graphic", "mmm-", "Thang dịch vụ vốn kiểm tra thứ Sáu, nay chuyển sang thứ Tư.", 3],
    ["Who should contact the speaker?", "Residents who use the stairs | Residents on the eighth floor | Residents who expect a big delivery | Residents who are away on Friday", 2, "next_action", "mm-m", "\"If you're expecting a large delivery this week, please let me know.\""],
  ], "Elevator Inspections\nTuesday: West elevator\nWednesday: East elevator\nThursday: North elevator\nFriday: Service elevator"),
];
