import { type CompactQuestion, group } from "./compact";

/** Đề thứ hai: Part 3 và Part 4. Tự soạn, chưa qua giáo viên duyệt. */
const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam2Listening = [
  // ---------- Part 3 ----------
  talk("p3-14", `
Man: Good morning. Hillside Auto. This is Victor.
Woman: Hi, Victor. It's Dana Kim. I dropped off my gray van yesterday because it was making a strange noise.
Man: Yes, Ms. Kim. It was only a loose belt, so we've already fixed it. But we noticed that two of your tires are badly worn.
Woman: Oh. Is it safe to drive like that? I have to visit a client in Weston tomorrow.
Man: I wouldn't go that far on them. We have the right size in stock, so we could put on new ones this afternoon.
Woman: Go ahead, then. I'll come by for the van at five.`, [
    ["Where does the man work?", "At a car rental agency | At a repair shop | At a delivery company | At a parking garage", 1, "place_role", "n-mn", "Anh ấy đã sửa xe và đề nghị thay lốp cho khách."],
    ["What problem did the man notice?", "Some tires are in poor condition. | A window is cracked. | A part is out of stock. | A key is missing.", 0, "detail", "-nmn", "\"Two of your tires are badly worn\": hai lốp đã mòn nhiều."],
    ["What will the woman do at five o'clock?", "Meet a client | Call the man back | Order some tires | Pick up a vehicle", 3, "next_action", "mnm-", "\"I'll come by for the van at five\": đến lấy xe."],
  ]),
  talk("p3-15", `
Woman: Leo, have you booked the flights for the Chicago conference yet?
Man: Not yet. I was going to do it this morning, but the prices have gone up by almost a hundred dollars since Friday.
Woman: Hmm. What about the train? It takes longer, but we could work on our presentation on the way.
Man: That's not a bad idea. We still haven't practiced it even once.
Woman: And the station is right across from the hotel, so we wouldn't need a taxi.
Man: You've convinced me. I'll look up the departure times now.`, [
    ["What are the speakers mainly discussing?", "A hotel reservation | A change to a presentation | How to travel to a conference | Who will attend a conference", 2, "main_idea", "mm-m", "Họ so sánh máy bay và tàu để đi dự hội nghị ở Chicago."],
    ["What does the man say about the flights?", "They have become more expensive. | They are fully booked. | They leave too early. | They have been canceled.", 0, "detail", "-nnn", "\"The prices have gone up.\""],
    ["What does the man imply when he says, \"We still haven't practiced it even once\"?", "He wants to cancel a talk. | He is unhappy with the woman's work. | He forgot to finish some slides. | He would welcome time to prepare.", 3, "speaker_intent", "nnn-", "Đi tàu sẽ có thời gian tập bài thuyết trình, nên anh ấy thấy ý kiến đó hay.", 3],
  ]),
  talk("p3-16", `
Woman: Hello, I'm here to pick up a cake. The name is Farrell.
Man: Farrell. Here it is. One chocolate cake for twenty people.
Woman: It looks beautiful, but the message is wrong. It should say "Congratulations, Tom", not "Happy Birthday, Tom".
Man: Oh no, I'm so sorry. Our decorator can fix that in about fifteen minutes. Can you wait?
Woman: I can, but I have to be back at the office by noon. We're surprising him before lunch.
Man: You'll have it well before then. And please choose something from the counter while you wait. It's on us.`, [
    ["What is wrong with the order?", "The writing is incorrect. | The cake is too small. | The flavor is wrong. | It is not ready.", 0, "detail", "-nmn", "Dòng chữ trên bánh sai: \"the message is wrong\"."],
    ["What will probably happen before lunch?", "A store will close. | A decorator will be hired. | A coworker will be congratulated. | A meeting will be postponed.", 2, "inference", "nm-n", "\"We're surprising him before lunch\" cùng chiếc bánh ghi lời chúc mừng Tom."],
    ["What does the man offer the woman?", "A discount on her next visit | A free item | A delivery service | A larger cake", 1, "detail", "n-nn", "\"It's on us\" nghĩa là cửa hàng mời, không tính tiền.", 2],
  ]),
  talk("p3-17", `
Man: Thanks for coming, both of you. As I said in my e-mail, the lease on this office ends in September, and the owner is raising the rent.
Woman: By how much?
Man: Twenty percent. So I'd like to look at other places. Priya, you know the area around the harbor, don't you?
Woman 2: I used to work there. There are some lovely old buildings, but parking is a real problem.
Woman: Most of our staff take the bus anyway. I'd be more worried about space. We're hiring four people this summer.
Man: Good point. Priya, could you put together a list of places with room for at least thirty?
Woman 2: Sure. I'll have it ready by Monday.`, [
    ["Why does the man want to move?", "The office is too noisy. | The rent will increase. | The building is being sold. | The staff have complained.", 1, "detail", "n-mm", "\"The owner is raising the rent.\""],
    ["What does Priya say about the harbor area?", "It has few buses. | It is very expensive. | It is being renovated. | It is difficult to park there.", 3, "detail", "mnn-", "Người nói thứ hai là Priya: \"parking is a real problem\"."],
    ["What will Priya prepare?", "A list of properties | A hiring plan | A bus schedule | A new lease", 0, "next_action", "-mmm", "\"A list of places with room for at least thirty.\""],
  ]),
  talk("p3-18", `
Woman: Welcome to Marlow Gardens. Would you like to join a tour?
Man: Maybe. We only have about an hour, though. Our bus leaves at one.
Woman: Then the rose garden walk won't work. It's nearly two hours. There's a short one through the greenhouse, but it started ten minutes ago.
Man: What time is the next one that would suit us?
Woman: Let me see. You could do the pond walk. It's forty-five minutes, and it starts in just a moment.
Man: Perfect. Two tickets, please. Is there somewhere we can leave our bags?
Woman: Yes, there are lockers beside the gift shop.`, [
    ["Why can the man stay for only a short time?", "He has another tour. | He has to catch a bus. | The garden is closing. | It is about to rain.", 1, "detail", "m-mn", "\"Our bus leaves at one.\""],
    ["Look at the graphic. At what time does the speakers' chosen walk begin?", "10:00 | 11:30 | 11:40 | 11:50", 3, "graphic", "mmm-", "Họ chọn đi dạo quanh hồ (pond walk). Bảng ghi giờ bắt đầu là 11:50.", 2],
    ["What does the woman say is near the gift shop?", "Some lockers | A ticket office | A bus stop | A café", 0, "detail", "-mmn", "\"There are lockers beside the gift shop.\""],
  ], `GUIDED WALKS
Rose garden: 10:00
Forest path: 11:30
Greenhouse: 11:40
Pond: 11:50`),
  talk("p3-19", `
Man: Excuse me, Ms. Ortiz. The new uniforms have arrived, but there's a problem.
Woman: Don't tell me they sent the wrong color.
Man: No, the color's fine. It's the sizes. We ordered twelve mediums, and we got twelve larges.
Woman: And the hotel opens on Saturday. Did you call the supplier?
Man: I did. They can send the right ones by Thursday, but we have to return these first.
Woman: All right. Ask the front desk to arrange a courier today. And let's have everyone try theirs on as soon as the new box comes.`, [
    ["What is the problem with the uniforms?", "They are the wrong size. | They are the wrong color. | They have not arrived. | They are too expensive.", 0, "detail", "-mmn", "Đặt cỡ vừa nhưng nhận được cỡ lớn."],
    ["What will take place on Saturday?", "A staff party | A training session | The opening of a hotel | A meeting with a supplier", 2, "detail", "nn-m", "\"The hotel opens on Saturday.\""],
    ["What does the woman ask the man to do?", "Try on a uniform | Have a package picked up | Pay an invoice | Speak to a guest", 1, "next_action", "m-nn", "\"Arrange a courier today\": gọi người đến lấy gói hàng gửi trả."],
  ]),
  talk("p3-20", `
Woman: Hi, Martin. I've just finished your report on the customer survey. Very clear.
Man: Thanks. Were you surprised by the results?
Woman: A little. I expected complaints about our prices, but most people said the Web site was hard to use.
Man: Right. A lot of them couldn't find the page for returns. One person gave up and called us three times.
Woman: We should show this to the design team. Are you free tomorrow morning?
Man: I'm at the warehouse until eleven. After that I'm open.
Woman: Let's say eleven thirty, then. I'll reserve the small meeting room.`, [
    ["What did most customers complain about?", "High prices | Slow deliveries | A Web site | Rude employees", 2, "detail", "mn-n", "\"Most people said the Web site was hard to use.\" Giá cả chỉ là điều người nữ đoán trước."],
    ["What does the woman suggest doing?", "Repeating a survey | Sharing some results with another team | Closing a warehouse | Hiring a designer", 1, "next_action", "m-mm", "\"We should show this to the design team.\""],
    ["When will the speakers most likely meet?", "Today at eleven | Today at eleven thirty | Tomorrow at eleven | Tomorrow at eleven thirty", 3, "detail", "mmm-", "Họp vào sáng mai lúc mười một rưỡi, sau khi Martin rời nhà kho.", 2],
  ]),
  talk("p3-21", `
Man: Pine Street Clinic, how may I help you?
Woman: Hello, this is Renee Walsh. I got a message asking me to call about my blood test.
Man: Yes, Ms. Walsh. The results are back, and everything is normal. Dr. Osei just wanted you to know.
Woman: That's a relief. Do I still need to come in on the fourteenth?
Man: He'd like to see you, but it doesn't have to be in person. We could make it a video call instead.
Woman: That would save me an hour on the road. Let's do that.
Man: Great. I'll send you a link by e-mail the day before.`, [
    ["Why did the clinic contact the woman?", "To collect a payment | To give her some test results | To cancel a video call | To introduce a new doctor", 1, "main_idea", "n-mm", "Phòng khám báo kết quả xét nghiệm máu bình thường."],
    ["Why does the woman prefer a video call?", "She will not need to travel. | She can speak to a different doctor. | It costs less. | It can be recorded.", 0, "detail", "-mnn", "\"That would save me an hour on the road.\""],
    ["What will the man send the woman?", "A map | A bill | A form | A link", 3, "next_action", "nnn-", "\"I'll send you a link by e-mail.\""],
  ]),
  talk("p3-22", `
Woman: Did you hear that Bellweather Foods chose another company for their advertising?
Man: I did. After all that work! We had the best ideas in the room.
Woman: They told me our ideas were strong, but they were worried about the timing. We said we needed ten weeks, and the other firm promised six.
Man: Six weeks? For a television campaign? I'll believe it when I see it.
Woman: Me, too. Anyway, I'm going to stay in touch with them. If things go wrong, I want them to think of us.
Man: Smart. I'll send you the drawings, so you have everything in one place.`, [
    ["What industry do the speakers most likely work in?", "Advertising | Food production | Transportation | Education", 0, "place_role", "-mnn", "Họ vừa thua hợp đồng quảng cáo cho Bellweather Foods."],
    ["Why did Bellweather Foods choose a different company?", "It charged less. | It had better ideas. | It offered to finish sooner. | It had more employees.", 2, "detail", "nm-n", "Công ty kia hứa sáu tuần, họ cần mười tuần."],
    ["What does the man mean when he says, \"I'll believe it when I see it\"?", "He plans to visit a client. | He enjoyed a television program. | He wants to read a contract. | He doubts that a schedule is realistic.", 3, "speaker_intent", "nmn-", "Anh ấy không tin một chiến dịch truyền hình làm xong trong sáu tuần.", 3],
  ]),
  talk("p3-23", `
Man: Hi, I'm interested in the evening photography course. Is it too late to sign up?
Woman: Not at all. It begins next Tuesday. Do you have your own camera?
Man: I have an old one that was my father's. Would that be all right?
Woman: As long as you can change the settings by hand. Some of the very small ones don't let you do that.
Man: It does, I think. And how much is the course?
Woman: It's a hundred and eighty dollars for eight weeks, or one sixty if you're a member of the library.
Man: I am, actually. Let me find my card.`, [
    ["When does the course start?", "This evening | Next Tuesday | In eight weeks | At the end of the month", 1, "detail", "m-mn", "\"It begins next Tuesday.\""],
    ["What does the woman say about cameras?", "They can be rented. | They must be new. | They should allow manual settings. | They should be very small.", 2, "detail", "nm-m", "\"As long as you can change the settings by hand\": chỉnh tay được.", 2],
    ["How much will the man probably pay?", "$160 | $180 | $200 | $240", 0, "inference", "-mnn", "Anh ấy là thành viên thư viện nên trả 160 đô la.", 2],
  ]),
  talk("p3-24", `
Woman: Sam, I'm looking at the seating plan for the charity dinner. Where are you putting the speakers?
Man: As close to the stage as possible, so they can get up easily.
Woman: That makes sense. But the band needs the space on the left of the stage, so we can't use the table there.
Man: Then the one on the right. It has ten places, and we only have six speakers.
Woman: Could the photographers sit there, too? There are three of them.
Man: Good idea. I'll print new name cards for them tonight.`, [
    ["What event are the speakers planning?", "A concert | A charity dinner | A photography exhibition | A wedding", 1, "main_idea", "m-mn", "\"The seating plan for the charity dinner.\""],
    ["Look at the graphic. Where will the speakers at the event sit?", "Table 1 | Table 2 | Table 3 | Table 4", 1, "graphic", "m-mm", "Bàn bên phải sân khấu là bàn 2; bàn bên trái nhường chỗ cho ban nhạc.", 2],
    ["What will the man do tonight?", "Order some flowers | Call the photographers | Move some tables | Prepare name cards", 3, "next_action", "nmm-", "\"I'll print new name cards for them tonight.\""],
  ], `SEATING PLAN
Table 1: left of the stage
Table 2: right of the stage
Table 3: near the entrance
Table 4: near the kitchen`),
  talk("p3-25", `
Man: Ms. Novak, thank you for coming in. I see that you've managed a bookstore for six years. Why do you want to leave?
Woman: I've enjoyed it, but the owner is retiring, and the store will close in the spring.
Man: I'm sorry to hear that. Now, this job involves a lot of travel. You'd be visiting our stores in four different cities.
Woman: That's one of the reasons I applied. I like seeing how different teams work.
Man: Good. If we offered you the position, when could you start?
Woman: Any time after the first of April.`, [
    ["What is the purpose of the conversation?", "To plan a trip | To order some books | To discuss a job | To sell a business", 2, "main_idea", "mm-m", "Đây là buổi phỏng vấn: \"If we offered you the position\"."],
    ["Why will the bookstore close?", "Its owner is retiring. | Sales have fallen. | The building is old. | It is moving to another city.", 0, "detail", "-nnm", "\"The owner is retiring.\""],
    ["What does the woman say she likes?", "Working at weekends | Reading reports | Living in a small town | Meeting different teams", 3, "detail", "nnn-", "\"I like seeing how different teams work.\""],
  ]),
  talk("p3-26", `
Woman: Good afternoon. Are you both here for the apartment on the third floor?
Man: Yes, I'm Eric, and this is my brother Paul. We spoke on the phone.
Woman: Of course. Come in. As you can see, the living room gets a lot of sun.
Man 2: It's nice and bright. Is that a new kitchen?
Woman: It was put in last year. The washing machine is new as well.
Man: What about the street? Is it noisy at night?
Woman: Not really. The bakery downstairs starts early, though, so you may smell fresh bread at five in the morning.
Man 2: I could live with that!
Man: Me, too. Could we see the bedrooms?`, [
    ["Who most likely is the woman?", "A baker | A property agent | A cleaner | An electrician", 1, "place_role", "m-nn", "Cô ấy dẫn hai anh em xem căn hộ."],
    ["What is mentioned about the kitchen?", "It is on the ground floor. | It has no windows. | It was recently installed. | It is shared with neighbors.", 2, "detail", "mn-n", "\"It was put in last year\": lắp năm ngoái."],
    ["What does Paul mean when he says, \"I could live with that\"?", "He does not mind the smell of bread. | He would like to share a room. | He wants to work at a bakery. | He plans to sign a lease today.", 0, "speaker_intent", "-nmn", "Mùi bánh mì buổi sớm không làm anh ấy khó chịu.", 3],
  ]),
  // ---------- Part 4 ----------
  talk("p4-11", `
Woman: Good morning, shoppers, and welcome to Fairway Supermarket. Today only, all of our fresh fish is half price. You'll find the fish counter at the back of the store, next to the bakery. And don't forget that we now have a café on the second floor. Show your receipt there, and you'll get a free cup of coffee with any slice of cake. If you came by car, please remember that parking is free for the first two hours. Thank you for shopping at Fairway.`, [
    ["What is on sale today?", "Bread | Coffee | Cake | Fish", 3, "detail", "mmm-", "\"All of our fresh fish is half price.\""],
    ["How can customers get a free drink?", "By showing a receipt | By joining a club | By arriving early | By filling out a form", 0, "detail", "-nnn", "Đưa hóa đơn ở quán cà phê tầng hai và mua một miếng bánh."],
    ["What does the speaker say about parking?", "It is on the second floor. | It is closed today. | It is free for a limited time. | It is behind the store.", 2, "detail", "mn-m", "\"Free for the first two hours\": miễn phí trong hai giờ đầu."],
  ]),
  talk("p4-12", `
Man: Hi, Ms. Alvarez. It's Ben from Corner Print Shop. Your two hundred menus are ready, but before you come in, I wanted to check something. The price of the fish soup is listed as eighty dollars. I'm guessing it should be eight. We can print that page again at no charge, but I'd need your answer by three o'clock today, because we're closed tomorrow for the holiday. You can reach me at 5 5 5, 0 1 7 6. Thanks.`, [
    ["What kind of business does Ms. Alvarez most likely run?", "A print shop | A restaurant | A fish market | A travel agency", 1, "place_role", "m-mn", "Cô ấy đặt in hai trăm cuốn thực đơn."],
    ["Why is the speaker calling?", "To confirm a price | To ask for payment | To apologize for a delay | To announce new opening hours", 0, "main_idea", "-nnm", "Anh ấy nghi giá món súp bị ghi sai."],
    ["Why must Ms. Alvarez reply today?", "A sale is ending. | The price will rise. | A machine must be repaired. | The shop will be closed tomorrow.", 3, "detail", "nmn-", "\"We're closed tomorrow for the holiday.\""],
  ]),
  talk("p4-13", `
Woman: Thank you all for joining the tour of our chocolate factory. My name is Ingrid. Before we go in, please put on the white coat and the hat that you'll find on your chair. We'll start in the roasting room. It's very warm in there, so you may want to leave your jackets here. After that, we'll see how the chocolate is poured and wrapped. The part everyone loves comes last, when you can taste six kinds, including one that isn't in the stores yet. Any questions before we begin?`, [
    ["Where are the listeners?", "At a cooking school | At a clothing store | At a factory | At a museum", 2, "place_role", "nm-n", "\"The tour of our chocolate factory.\""],
    ["What are the listeners asked to do first?", "Put on special clothing | Take a seat | Wash their hands | Turn off their phones", 0, "next_action", "-mnn", "Mặc áo choàng trắng và đội mũ trước khi vào."],
    ["What will happen at the end of the tour?", "A film will be shown. | Visitors will try some products. | A prize will be given. | Visitors will wrap a gift.", 1, "detail", "n-nm", "\"You can taste six kinds\": nếm thử sáu loại."],
  ]),
  talk("p4-14", `
Man: Good evening. This is Channel 6 News, and I'm Theo Grant. After three years of work, the Eastgate Bridge will finally open to traffic this Sunday. The city expects it to cut the drive from the airport to the center by twenty minutes. To celebrate, the bridge will belong to walkers and cyclists on Saturday afternoon. There will be food, live music and a fireworks show at nine. The mayor says that ten thousand people may come, so leave your car at home. Free buses will run from Central Station all day.`, [
    ["What is the news report mainly about?", "A train station | A music festival | The election of a mayor | The opening of a bridge", 3, "main_idea", "mmm-", "Cầu Eastgate mở cho xe lưu thông vào Chủ nhật."],
    ["What will happen on Saturday?", "Traffic will be allowed on the bridge. | People will be able to walk across the bridge. | The airport will be closed. | A building will be taken down.", 1, "detail", "m-mn", "Thứ Bảy dành cho người đi bộ và đi xe đạp; Chủ nhật mới cho xe chạy.", 2],
    ["What does the speaker recommend?", "Taking a bus | Buying tickets early | Bringing some food | Staying indoors", 0, "next_action", "-nmn", "\"Leave your car at home. Free buses will run...\""],
  ]),
  talk("p4-15", `
Woman: All right, everyone, let's get started. First, some good news. Our spring catalog brought in more orders than any other in the past ten years. The bad news is that our packing team can't keep up. Some customers have waited three weeks. So, starting on Monday, we'll need volunteers from other departments to help in the warehouse for two hours a day. I know what you're thinking. You have your own work to do. But without these customers, none of us would. There's a sign-up sheet by the coffee machine.`, [
    ["What does the speaker say about the spring catalog?", "It was printed late. | It was very successful. | It contained mistakes. | It was smaller than usual.", 1, "detail", "n-nn", "Danh mục mùa xuân mang về nhiều đơn nhất trong mười năm."],
    ["What problem does the speaker mention?", "Orders are being sent out slowly. | A machine is out of order. | Prices are too high. | Several employees have quit.", 0, "detail", "-mnn", "Đội đóng gói làm không kịp, có khách chờ ba tuần."],
    ["Why does the speaker say, \"But without these customers, none of us would\"?", "To thank some volunteers | To correct a number | To persuade people to help | To announce the end of a project", 2, "speaker_intent", "mn-n", "Không có khách thì không ai có việc, nên mọi người cần giúp.", 3],
  ]),
  talk("p4-16", `
Man: Hello, and welcome back to Better at Work. Today we're talking about meetings. A recent study found that office workers spend almost a third of their week in them. My guest, Dr. Hana Sato, says that most could be half as long. In her new book, she suggests one simple rule. Before you invite anyone, write down the decision you need to make. If you can't, send an e-mail instead. We'll hear more from her in a moment. But first, a short message from the company that makes this program possible.`, [
    ["What is the topic of today's program?", "Office furniture | Writing e-mails | Making meetings shorter | Finding a new job", 2, "main_idea", "nm-n", "Chương trình nói về các cuộc họp và cách rút ngắn chúng."],
    ["Who is Dr. Sato?", "An author | A radio host | A company owner | A travel guide", 0, "place_role", "-mmn", "\"In her new book\": cô ấy viết sách."],
    ["What will listeners hear next?", "An interview | A weather report | Some music | An advertisement", 3, "next_action", "mnn-", "\"A short message from the company that makes this program possible\" là lời quảng cáo của nhà tài trợ.", 2],
  ]),
  talk("p4-17", `
Woman: Attention, all passengers waiting for the ferry to Gull Island. Because of strong winds, the eleven o'clock boat will not run. We hope to have the next one leave on time, but please listen for further announcements. Your ticket can be used on any boat today. If you'd rather travel another day, take it to the ticket window, and we'll change it for you. The waiting room is open, and hot drinks are being served there free of charge. We're sorry for the inconvenience.`, [
    ["Why has a ferry been canceled?", "The weather is bad. | The boat needs repairs. | There are too few passengers. | A crew member is ill.", 0, "detail", "-nmn", "\"Because of strong winds.\""],
    ["Look at the graphic. When will the next ferry most likely leave?", "11:00 | 12:30 | 2:00 | 3:30", 1, "graphic", "m-mm", "Chuyến 11:00 bị hủy, chuyến kế tiếp trong bảng là 12:30.", 2],
    ["What is available in the waiting room?", "Free drinks | Blankets | A telephone | Maps of the island", 0, "detail", "-nnm", "\"Hot drinks are being served there free of charge.\""],
  ], `FERRIES TO GULL ISLAND
Morning: 9:30
Morning: 11:00
Afternoon: 12:30
Afternoon: 2:00
Afternoon: 3:30`),
  talk("p4-18", `
Man: Thank you, Claire, for that kind introduction. When I joined Norwood Paper as a driver thirty-one years ago, I thought I'd stay for one summer. I never expected to end up running the place. I've been lucky. I had managers who trusted me before I trusted myself. So here is my advice to those of you who lead teams. Give people a job that's a little too big for them, and then stand close by. That's what was done for me. Now, I'm told there's a cake, and I've promised my wife I won't talk for long.`, [
    ["What was the speaker's first job at the company?", "Manager | Baker | Driver | Trainer", 2, "detail", "mn-n", "\"When I joined Norwood Paper as a driver.\""],
    ["What does the speaker advise managers to do?", "Give staff challenging work | Hire people with experience | Hold shorter meetings | Take longer vacations", 0, "detail", "-nnn", "Giao việc \"a little too big for them\" và ở gần để giúp.", 2],
    ["What does the speaker imply at the end of the talk?", "He has to catch a train. | He baked a cake himself. | He will introduce his wife. | He will finish soon.", 3, "inference", "nmm-", "\"I've promised my wife I won't talk for long\": sắp nói xong."],
  ]),
  talk("p4-19", `
Woman: You have reached the office of Kessler and Moore, attorneys at law. We have moved. Since June first, you can find us at 48 Garden Street, on the corner of Garden and Fifth, just above the bank. Our telephone number has not changed. If you know the extension of the person you're calling, enter it now. For directions to our new office, press one. To make an appointment, press two. If you're calling about a bill, please contact us by e-mail so that we have a written record.`, [
    ["What type of business recorded the message?", "A bank | A law firm | A moving company | A telephone company", 1, "place_role", "m-mm", "\"Attorneys at law\": văn phòng luật sư."],
    ["What has recently changed?", "The address | The telephone number | The opening hours | The name of the business", 0, "detail", "-mnn", "\"We have moved.\" Số điện thoại thì giữ nguyên."],
    ["What should callers do if they have a question about a bill?", "Press one | Press two | Visit the office | Send an e-mail", 3, "next_action", "mmm-", "\"Please contact us by e-mail.\""],
  ]),
  talk("p4-20", `
Man: Good morning, everyone. I'm Raul, and I'll be training you this week. By Friday, you'll be answering calls on your own, but don't worry, someone will always be nearby. Let me tell you about today. This morning, we'll learn how to use the phone system. After lunch, you'll listen to some real calls and tell me what went well and what didn't. One thing before we start. Please don't write customers' card numbers on paper, ever. I know it feels quicker. It's also the fastest way to lose this job.`, [
    ["What will the listeners most likely do in their new job?", "Repair telephones | Speak to customers | Sell credit cards | Train new staff", 1, "inference", "m-mm", "\"By Friday, you'll be answering calls on your own.\""],
    ["What will happen after lunch?", "Listeners will take a test. | Listeners will tour the office. | Listeners will review recorded calls. | Listeners will meet some customers.", 2, "detail", "nn-m", "\"Listen to some real calls\" rồi nhận xét."],
    ["What does the speaker warn listeners about?", "Writing down private information | Arriving late | Talking too quickly | Leaving early", 0, "detail", "-nmn", "Không được ghi số thẻ của khách ra giấy."],
  ]),
];
