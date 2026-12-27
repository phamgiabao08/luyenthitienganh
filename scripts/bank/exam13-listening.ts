import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười ba: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam13Part1 = [
  creditedPhoto("73", "75", ["They're clearing the table.", "Some people are seated in a row.", "A man is closing a laptop.", "Drinks are being served by a waiter."], 1, "people_things", 1,
    "Nhiều người ngồi thành hàng bên bàn dài có máy tính. Không có người phục vụ và không ai dọn bàn."),
  creditedPhoto("74", "76", ["Some shelves are being taken apart.", "Books are being sold at a counter.", "The hallway has been cleared of paper.", "The shelves are filled with files."], 3, "people_things", 1,
    "Hai bên lối đi là kệ chất đầy hồ sơ. Giấy tờ còn xếp cả dưới sàn nên (C) sai."),
  creditedPhoto("75", "77", ["She's sitting at a piano.", "She's hanging a picture on the wall.", "She's closing the blinds.", "She's carrying a wooden bench."], 0, "one_person", 1,
    "Người phụ nữ ngồi bên cây đàn piano. Khung ảnh đã treo sẵn, rèm không ai kéo."),
  creditedPhoto("76", "78", ["A cashier is weighing some fruit.", "The carts are lined up outside.", "Potatoes are piled up in a store.", "Some signs are being removed."], 2, "people_things", 1,
    "Khoai tây chất thành đống trong cửa hàng. Xe đẩy ở trong cửa hàng, không xếp hàng bên ngoài."),
  creditedPhoto("77", "79", ["Flowers are being planted by a gardener.", "A fountain is surrounded by grass.", "A road is being repaired.", "Some boats are tied to a dock."], 1, "things", 2,
    "Đài phun nước nằm giữa bãi cỏ. Hoa đã trồng sẵn, không có người làm vườn."),
  creditedPhoto("78", "80", ["Some people are rowing a boat.", "Some people are swimming in a river.", "A boat is being lifted out of the water.", "They're walking across a bridge."], 0, "people_things", 1,
    "Một nhóm người chèo thuyền trên sông. Không ai bơi và thuyền vẫn ở dưới nước."),
];

export const exam13Part2 = [
  p2("p2-301", "Where should these chairs go?", ["Along the back wall.", "He's a fair chairman.", "At about half past two."], 0, ["wh_where"],
    "Hỏi chỗ đặt ghế. (B) dùng \"chairman\" lặp âm với \"chairs\"."),
  p2("p2-302", "Who's going to replace Mr. Dubois?", ["It's a beautiful place.", "They haven't told us yet.", "He's going home by bus this evening."], 1, ["wh_who", "indirect_answer"],
    "Chưa được cho biết. (A) dùng \"place\" gần âm với \"replace\"."),
  p2("p2-303", "When did you buy this camera?", ["At a small shop in Kyoto.", "It takes very good pictures.", "Just before my vacation."], 2, ["wh_when"],
    "Hỏi thời điểm mua. (A) trả lời nơi mua."),
  p2("p2-304", "How far is the hotel from the airport?", ["It's a short taxi ride.", "On the twelfth floor.", "By next Friday at the latest."], 0, ["wh_how"],
    "Hỏi khoảng cách. (B) nói tầng trong khách sạn."),
  p2("p2-305", "Why isn't the heating on?", ["We're meeting at nine.", "The technician is still working on it.", "On the wall by the door."], 1, ["wh_why"],
    "Nêu lý do. (A) dùng \"meeting\" gần âm với \"heating\"."),
  p2("p2-306", "What color should we paint the lobby?", ["He's a well-known painter.", "In the lobby after lunch.", "Something light, I think."], 2, ["wh_what"],
    "Gợi ý màu sáng. (A) dùng \"painter\" cùng gốc với \"paint\"."),
  p2("p2-307", "Do you know how to fix this printer?", ["Try turning it off and on.", "About a hundred copies.", "The price is fixed."], 0, ["yes_no", "indirect_answer"],
    "Chỉ cách thử. (C) dùng \"fixed\" với nghĩa cố định."),
  p2("p2-308", "Are you coming by train or by car?", ["Yes, I'm coming, too.", "I haven't decided yet.", "The training was useful."], 1, ["choice_question", "indirect_answer"],
    "Chưa quyết định. (C) dùng \"training\" gần âm với \"train\"."),
  p2("p2-309", "Shouldn't we wait for Angela?", ["The weight is printed on the label.", "She's an angel.", "She said to start without her."], 2, ["negative_question"],
    "Cô ấy bảo cứ bắt đầu. (A) dùng \"weight\" đồng âm với \"wait\"."),
  p2("p2-310", "I'd like to change my appointment.", ["What day would suit you?", "I don't have any change.", "At the pointed end."], 0, ["statement"],
    "Hỏi ngày mới. (B) dùng \"change\" với nghĩa tiền lẻ."),
  p2("p2-311", "You're from the Lisbon office, aren't you?", ["It's an official document.", "No, I work in Porto.", "She's off this week."], 1, ["tag_question"],
    "Trả lời làm ở Porto. (A) dùng \"official\" gần âm với \"office\"."),
  p2("p2-312", "How do I get a parking permit?", ["No, it isn't permitted.", "The park closes at dusk.", "Fill in this form."], 2, ["wh_how"],
    "Chỉ cách xin giấy phép. (A) dùng \"permitted\", (B) dùng \"park\" lặp âm."),
  p2("p2-313", "Can I borrow your umbrella for an hour?", ["Sure, it's by the door.", "Until tomorrow morning.", "It hasn't rained for weeks."], 0, ["request_offer"],
    "Đồng ý cho mượn. (C) liên tưởng \"umbrella\" với mưa."),
  p2("p2-314", "Who left this bag in the meeting room?", ["Turn left at the stairs.", "It might be Peter's.", "The room is quite big."], 1, ["wh_who", "indirect_answer"],
    "Đoán chủ chiếc túi. (A) dùng \"left\" với nghĩa bên trái, (C) dùng \"big\" gần âm với \"bag\"."),
  p2("p2-315", "Has the mail arrived yet?", ["He's in the mail room.", "They arrived by plane on Sunday.", "Not until eleven, normally."], 2, ["yes_no", "indirect_answer"],
    "Thường mười một giờ mới tới, tức là chưa. (B) lặp từ \"arrived\"."),
  p2("p2-316", "Where do we keep the old contracts?", ["We scanned them all last year.", "For at least ten years.", "He keeps very good records, I think."], 0, ["wh_where", "indirect_answer"],
    "Đã quét hết, tức là không còn giữ bản giấy. (B) trả lời bao lâu."),
  p2("p2-317", "Would you like some help with the boxes?", ["In the storage room downstairs.", "That's kind, but I'm almost done.", "I liked it very much."], 1, ["request_offer"],
    "Từ chối lịch sự. (C) dùng \"liked\" lặp gốc với \"like\"."),
  p2("p2-318", "What's the matter with the coffee machine?", ["Black, with sugar, please.", "It doesn't matter to me.", "It needs to be cleaned."], 2, ["wh_what"],
    "Nêu vấn đề của máy. (B) dùng \"matter\" với nghĩa quan trọng."),
  p2("p2-319", "Our flight's been delayed again.", ["Then let's get something to eat.", "The light is too bright.", "Three hours from Rome to Oslo."], 0, ["statement"],
    "Đề nghị đi ăn trong lúc chờ. (B) dùng \"light\" gần âm với \"flight\"."),
  p2("p2-320", "Isn't this seat taken?", ["It takes about an hour.", "No, please sit down.", "He sent it yesterday."], 1, ["negative_question"],
    "Ghế còn trống. (A) dùng \"takes\" cùng gốc với \"taken\"."),
  p2("p2-321", "How much paper should I order?", ["In alphabetical order.", "I read it in the paper.", "The same as last month."], 2, ["wh_how"],
    "Hỏi số lượng. (A) dùng \"order\" với nghĩa thứ tự."),
  p2("p2-322", "Why don't you join us for dinner?", ["I'd love to.", "Because it was delicious.", "She joined the company in May."], 0, ["request_offer"],
    "Nhận lời mời. (B) hiểu nhầm là câu hỏi lý do."),
  p2("p2-323", "When will the bakery open again?", ["The bread was baked today.", "There's a sign in the window with the date.", "Next to the pharmacy."], 1, ["wh_when", "indirect_answer"],
    "Chỉ chỗ có ghi ngày. (A) dùng \"baked\" cùng gốc với \"bakery\"."),
  p2("p2-324", "Did the client like our proposal?", ["I suppose it's too late to call.", "They look very much alike.", "She asked for two small changes."], 2, ["yes_no", "indirect_answer"],
    "Khách xin sửa hai chỗ. (B) dùng \"alike\" gần âm với \"like\"."),
  p2("p2-325", "Which bus goes to the stadium?", ["Any one that stops here.", "The game starts at six.", "He goes there every day."], 0, ["wh_what"],
    "Xe nào dừng ở đây cũng tới. (B) liên tưởng \"stadium\" với trận đấu."),
];

export const exam13ShortTraps = `
p1-73 a-ao
p1-74 aoa-
p1-75 -aaa
p1-76 oa-a
p1-77 a-ao
p1-78 -aaa
p2-301 -st
p2-302 s-r
p2-303 tl-
p2-304 -lt
p2-305 s-t
p2-306 sr-
p2-307 -lr
p2-308 y-s
p2-309 ss-
p2-310 -rs
p2-311 s-s
p2-312 rs-
p2-313 -tl
p2-314 r-s
p2-315 rr-
p2-316 -tr
p2-317 l-r
p2-318 lr-
p2-319 -sl
p2-320 r-s
p2-321 rr-
p2-322 -lr
p2-323 s-l
p2-324 ss-
p2-325 -lr`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam13Listening = [
  // ---------- Part 3 ----------
  talk("p3-157", `
Woman: Hi, Oscar. How do you like the new office chair? We've had it on trial for a week.
Man: My back has never felt better. But it's too high for some people. Lucy's feet don't touch the floor.
Woman: Can't she lower it?
Man: That's as low as it goes. The company also makes a smaller version, though.
Woman: Then we'd need two kinds. I'll have to find out how many people want which one.
Man: I could go from desk to desk tomorrow and let everybody try mine.
Woman: That would help me a lot. I need the numbers by Thursday.`, [
    ["What are the speakers discussing?", "A back injury | A larger office | A piece of furniture | A new colleague", 2, "main_idea", "nm-m", "Chiếc ghế văn phòng đang dùng thử."],
    ["What problem does the man mention?", "The chair is not suitable for everyone. | The chair makes a loud noise. | The chair was delivered to the wrong desk. | The chair costs more than expected.", 0, "detail", "-nmn", "Ghế quá cao với vài người, chân Lucy không chạm sàn."],
    ["What does the man offer to do?", "Call the manufacturer about a lower price | Ask his colleagues to test something | Put the chairs together | Write a report by Thursday", 1, "next_action", "n-nm", "Mang ghế đi từng bàn cho mọi người thử."],
  ]),
  talk("p3-158", `
Man: Excuse me, I rented this audio guide at the entrance, but it's playing in Italian, and I don't speak a word of it.
Woman: I'm sorry about that. Did you press the blue button?
Man: I did, and then it switched to Japanese.
Woman: Let me have a look. Hmm, the battery is nearly empty. I'll give you a different one.
Man: Thanks. Do I have to go back to the beginning? I'm already in the third room.
Woman: No, just enter the number that you see next to each painting. It'll start from there.`, [
    ["Where most likely are the speakers?", "In a museum | In a language school | In an electronics store | In a train station", 0, "place_role", "-nnm", "Máy thuyết minh, số bên cạnh mỗi bức tranh."],
    ["What is the man's problem?", "He has lost his ticket. | He cannot find the third room. | He has to pay an extra fee. | He cannot understand a device.", 3, "main_idea", "mmn-", "Máy phát tiếng Ý mà anh không biết tiếng Ý."],
    ["What does the woman tell the man to do?", "Return to the entrance | Type in some numbers | Speak more slowly | Charge the battery", 1, "next_action", "m-nm", "\"Just enter the number that you see next to each painting.\""],
  ]),
  talk("p3-159", `
Woman: Raymond, I'm booking your flight to Mumbai. Your passport's valid until February, isn't it?
Man: That's right. The trip's in November, so there shouldn't be a problem.
Woman: Actually, there is. It has to be valid for six months after you arrive.
Man: Oh no. How long does it take to get a new one?
Woman: Four weeks, normally. But there's a fast service that takes three days. It's more expensive, but the company will pay for it.
Man: Then I'll go to the passport office this afternoon. What do I need?
Woman: Two photographs and your old passport.`, [
    ["What is the problem?", "A flight is fully booked. | A trip has been moved to February. | A document will not be valid long enough. | A photograph has been lost.", 2, "main_idea", "nm-m", "Hộ chiếu phải còn hạn sáu tháng sau ngày tới."],
    ["What does the woman say about the fast service?", "It takes four weeks. | The employer will cover the cost. | It is available only in Mumbai. | The office is closed in the afternoon.", 1, "detail", "m-mm", "\"The company will pay for it.\""],
    ["What will the man do this afternoon?", "Fly to Mumbai | Take some photographs of an office | Change his hotel | Go to a government office", 3, "next_action", "mmn-", "\"I'll go to the passport office this afternoon.\""],
  ]),
  talk("p3-160", `
Man: So, these are the four dishes that we could serve at your anniversary party. Please try a little of everything.
Woman: Mmm. The mushroom pie is excellent. The fish is a bit salty for me.
Man: I'll tell the chef. How many guests are you expecting?
Woman: Around eighty. But I should mention that we'll be standing. There won't be enough tables.
Man: Then I'd suggest smaller portions that people can eat with one hand. We could make the pie the size of a cookie.
Woman: That sounds perfect. Could you send me a new offer with that change?`, [
    ["What are the speakers preparing for?", "A cooking class | A celebration | The opening of a restaurant | A visit from a chef", 1, "main_idea", "m-nm", "\"Your anniversary party.\""],
    ["What does the woman say about the fish?", "It has too much salt. | It is too expensive to serve. | It should be served in larger portions. | It is better than the pie.", 0, "detail", "-nmm", "\"The fish is a bit salty for me.\""],
    ["What does the man recommend?", "Inviting fewer guests | Renting some more tables | Changing the date | Making the food easier to hold", 3, "next_action", "mmn-", "Làm phần nhỏ để cầm ăn bằng một tay."],
  ]),
  talk("p3-161", `
Woman: The delegation from Osaka arrives on Monday, and I've just heard that our interpreter is ill.
Man: Mr. Hayashi? He's been with us for years. Can the agency send somebody else?
Woman: They have someone, but she specializes in medicine. Our meeting is about train engines.
Man: Hmm. What about Naomi in the design department? She grew up in Osaka, and she knows our engines.
Woman: I hadn't thought of her! But interpreting for a whole day is exhausting.
Man: Then use both of them. They could change places every half hour.
Woman: Good idea. I'll ask Naomi right away.`, [
    ["What is the woman's problem?", "A visitor has missed a train. | A meeting has been canceled. | A person is unable to work. | An engine has broken down.", 2, "main_idea", "mn-m", "Phiên dịch viên bị ốm."],
    ["What does the man say about Naomi?", "She has the right knowledge. | She used to be an interpreter. | She studied medicine in Osaka. | She has been with the company for years.", 0, "detail", "-mmm", "Lớn lên ở Osaka và hiểu động cơ của công ty."],
    ["What does the man suggest?", "Meeting on another day | Having two people share a job | Shortening the visit to half an hour | Calling Mr. Hayashi at home", 1, "next_action", "n-mm", "\"Then use both of them.\""],
  ]),
  talk("p3-162", `
Man: Is anybody else having trouble with the online shop? I've been looking at the same white page for ten minutes.
Woman: It isn't just you. Three customers have called already.
Woman 2: It's my fault. I put the new photos on the site this morning, and the files are far too big.
Man: Can you take them off again?
Woman 2: I'm doing it now. It should be back to normal in a quarter of an hour.
Woman: In the meantime, I'll put a message on our social media page. People get nervous when they've just paid for something.
Man: Good. And next time, let's test it at night.`, [
    ["What are the speakers talking about?", "A complaint about a photograph | An increase in online orders | A delivery to three customers | A Web site that is not working", 3, "main_idea", "mnm-", "Cửa hàng trực tuyến chỉ hiện trang trắng."],
    ["What caused the problem?", "Some files were too large. | A bill was not paid. | A message was deleted. | Too many customers called.", 0, "detail", "-mnm", "\"The files are far too big.\""],
    ["What will the first woman do next?", "Take new photographs | Inform the public | Return some payments | Test a program at night", 1, "next_action", "m-mm", "Đăng thông báo lên trang mạng xã hội."],
  ]),
  talk("p3-163", `
Woman: Have you noticed the plants in the lobby? They look terrible.
Man: I know. Somebody from the garden center waters them every week, so I don't understand it.
Woman: I think that it's the new glass doors. There's a cold draft every time somebody comes in.
Man: You may be right. The ones by the elevator are fine.
Woman: Let's move them all over there, then.
Man: The big ones weigh about fifty kilos. I'll ask the building manager for a cart.
Woman: And I'll call the garden center. Maybe they can recommend something that likes the cold.`, [
    ["What does the woman think has harmed the plants?", "Too much water | A lack of light | Cold air from the entrance | The heat from the elevator", 2, "detail", "mn-m", "Cửa kính mới mở ra là gió lạnh lùa vào."],
    ["Why does the man need a cart?", "Some plants are very heavy. | The elevator is out of order. | The doors must be taken away. | A delivery will arrive soon.", 0, "inference", "-mmn", "Chậu lớn nặng khoảng năm mươi ký."],
    ["Why will the woman call the garden center?", "To complain about a worker | To cancel a weekly service | To ask for a refund | To get some advice", 3, "next_action", "nmn-", "Hỏi loại cây chịu lạnh."],
  ]),
  talk("p3-164", `
Man: Ms. Lindqvist, the first copies of the spring magazine have come from the printer. I'm afraid that there's a mistake on the cover.
Woman: Don't tell me that it's the date.
Man: No, it's your name. They've left out the "q."
Woman: Again? Well, I can live with that. How many have been printed so far?
Man: Two thousand. They've stopped the machine and are waiting for our answer.
Woman: Then let's use those for the trade fair, and have the rest corrected. Nobody there knows how to spell it, anyway.
Man: That's very kind of you. I'll call them right back.`, [
    ["What is wrong with the magazine cover?", "The date is missing. | A name is spelled incorrectly. | The colors are too dark. | A photograph is printed upside down.", 1, "main_idea", "m-nn", "Thiếu chữ q trong tên cô Lindqvist."],
    ["What does the woman decide to do?", "Print everything again | Look for a new printer | Use the copies with the mistake | Cancel a trip to a trade fair", 2, "detail", "mm-m", "Dùng 2.000 bản lỗi cho hội chợ, phần còn lại sửa."],
    ["What will the man do next?", "Contact the printer | Correct the text by hand | Pack two thousand magazines | Visit a trade fair", 0, "next_action", "-nmm", "\"I'll call them right back.\""],
  ]),
  talk("p3-165", `
Woman: Emil, table six is still waiting for their drinks, and there's a couple at the door.
Man: I've only got two hands, Rosa. Where's Dario?
Woman: He called half an hour ago. His motorcycle won't start, so he's coming by bus.
Man: On a Saturday evening! All right. You seat the couple, and I'll do the drinks.
Woman: And the phone?
Man: Let it ring. We're full tonight, anyway.
Woman: I could ask my sister to help out. She lives around the corner, and she used to work here.
Man: Would she? Call her, please. Of course, I'd pay her double.`, [
    ["Where most likely do the speakers work?", "At a bus station | At a repair shop | At a restaurant | At a call center", 2, "place_role", "mm-m", "Bàn sáu chờ đồ uống, khách ở cửa."],
    ["What does the man mean when he says, \"I've only got two hands\"?", "He has hurt himself. | He is already very busy. | He needs a cart for the drinks. | He would like to go home.", 1, "speaker_intent", "n-mn", "Anh không làm kịp nhiều việc cùng lúc.", 2],
    ["What does the woman suggest?", "Closing the doors early | Answering the telephone | Picking up a colleague | Getting help from a relative", 3, "next_action", "nmm-", "\"I could ask my sister to help out.\""],
  ]),
  talk("p3-166", `
Man: Good morning. I'd like to go to the harbor, but I'm not sure which bus to take.
Woman: Here's a map with the four lines. Do you have to be there at a certain time?
Man: I'm taking the ferry at twelve o'clock. And I've got this big suitcase, so I'd rather not change.
Woman: Two of our lines go to the harbor without a change. But one of them only runs in the evening.
Man: Then that makes it easy. Where does it leave from?
Woman: From the stop across the street. You can buy the ticket from the driver, but he only takes coins.`, [
    ["What will the man do at noon?", "Meet a friend at the harbor | Buy a map | Return a suitcase | Take a ship", 3, "detail", "mmm-", "\"I'm taking the ferry at twelve o'clock.\""],
    ["Look at the graphic. Which bus will the man most likely take?", "Bus 12 | Bus 27 | Bus 40 | Bus 55", 1, "graphic", "m-mm", "Đi thẳng tới bến cảng và chạy cả ngày: tuyến 27.", 2],
    ["What does the woman say about the ticket?", "It must be paid for in coins. | It is cheaper at the counter. | It is valid for two lines. | It has to be bought in advance.", 0, "detail", "-nmn", "\"He only takes coins.\""],
  ], "Bus Lines\nBus 12: Station to Zoo, all day\nBus 27: Station to Harbor, all day\nBus 40: Station to Market (change for Harbor), all day\nBus 55: Station to Harbor, after 6 P.M."),
  talk("p3-167", `
Woman: Hi, I'd like to rent a storage room for about three months. We're moving, and the new apartment isn't ready.
Man: We have four sizes. How much would you like to store?
Woman: Everything from three rooms, but no large furniture. My brother's taking the sofa and the beds.
Man: Then the smallest one won't be enough. For three rooms without furniture, we recommend ten square meters.
Woman: And the price is per month?
Man: Yes, but if you pay for three months at once, you get the first week free.
Woman: All right. I'll do that. Can I bring my things on Sunday?
Man: Any time. The door opens with a code.`, [
    ["Why does the woman need a storage room?", "She is starting a business. | She has bought a new sofa. | Her new home is not ready. | Her brother is visiting her.", 2, "detail", "nm-m", "\"The new apartment isn't ready.\""],
    ["Look at the graphic. How much will the woman pay per month?", "$95 | $60 | $140 | $190", 0, "graphic", "-mmm", "Phòng mười mét vuông: 95 đô la.", 2],
    ["What will the woman receive?", "Help from a driver | A free week | A key to the building | A discount on furniture", 1, "detail", "n-nm", "Trả ba tháng một lần thì tuần đầu miễn phí."],
  ], "Storage Rooms (per month)\n5 square meters: $60\n10 square meters: $95\n15 square meters: $140\n25 square meters: $190"),
  talk("p3-168", `
Man: Hello, I need two tickets for the aquarium, please.
Woman: Are you both adults?
Man: Yes, but I'm a student. Here's my card. And my grandmother is seventy-one.
Woman: Then you both pay less. Would you like to see the dolphin show as well? It's included in the day ticket, but not in the short visit.
Man: How long does the short visit last?
Woman: Two hours, and you'd have to leave by noon.
Man: We'd better take the day ticket, then. My grandmother likes to sit down between the fish tanks.
Woman: The show starts at three. I'd get there early if you'd like a seat in the shade.`, [
    ["Who is the man visiting the aquarium with?", "His teacher | His students | A member of his family | A colleague from his office", 2, "detail", "mm-n", "Đi cùng bà."],
    ["Look at the graphic. How much will the man pay for the two tickets?", "$14 | $18 | $30 | $22", 3, "graphic", "mmm-", "Vé cả ngày: sinh viên 12 + người trên 65 tuổi 10 = 22 đô la.", 3],
    ["What does the woman recommend?", "Arriving early for a show | Buying some food for the fish | Leaving before noon | Coming back another day", 0, "next_action", "-nmn", "\"I'd get there early if you'd like a seat in the shade.\""],
  ], "Aquarium Tickets\nAdult: short visit $11, day $15\nStudent: short visit $8, day $12\nOver 65: short visit $6, day $10"),
  talk("p3-169", `
Woman: Here's the plan for the photo of our department, Mr. Sorensen. The numbers show where people should stand.
Man: Let me see. Why am I in the back row?
Woman: Because you're the tallest.
Man: Fair enough. But put Helga in the middle of the front row, please. She's retiring next month.
Woman: That's where the director is supposed to stand.
Man: Then the two of them can change places. I'm sure that he won't mind.
Woman: I'll ask him. The photographer's coming at eleven, and he wants everybody to wear something dark.`, [
    ["What are the speakers planning?", "A group picture | A farewell dinner | A theater performance | A move to another floor", 0, "main_idea", "-mnm", "Sơ đồ chỗ đứng cho ảnh chụp cả phòng."],
    ["Look at the graphic. In which position will the director most likely stand?", "Position 1 | Position 2 | Position 3 | Position 5", 2, "graphic", "nm-m", "Giám đốc (số 2) đổi chỗ với Helga (số 3).", 3],
    ["What are people asked to do?", "Arrive before nine | Bring a photograph | Stand up straight | Put on dark clothes", 3, "detail", "nmn-", "\"He wants everybody to wear something dark.\""],
  ], "Department Photo\nFront row: 1 Ivan, 2 Director, 3 Helga\nBack row: 4 Yuki, 5 Mr. Sorensen, 6 Carla"),

  // ---------- Part 4 ----------
  talk("p4-121", `
Man: Good morning, Ms. Farrow. This is Dr. Abel's office. You have an appointment with us this Wednesday at two. I'm calling because Dr. Abel has to attend a conference that day, and we have to move all his patients. He could see you on Friday at the same time, or you could keep your appointment and see his colleague, Dr. Novak. She has your records, and she's very good with nervous patients. Please call us back by this evening, and tell us what you'd prefer. If we don't hear from you, we'll put you down for Friday.`, [
    ["Why is the man calling?", "To ask about a bill | To change an appointment | To invite a patient to a conference | To welcome a new patient", 1, "main_idea", "n-mm", "Bác sĩ dự hội nghị nên phải dời hẹn."],
    ["What is Ms. Farrow asked to do?", "Choose between two possibilities | Arrive two hours earlier | Send her medical records | Bring a colleague with her", 0, "next_action", "-mmm", "Thứ Sáu với bác sĩ Abel hoặc giữ hẹn với bác sĩ Novak."],
    ["What will happen if Ms. Farrow does not call back?", "She will have to pay a fee. | She will see Dr. Novak. | Her name will be removed from a list. | Her appointment will be on Friday.", 3, "detail", "nmn-", "\"We'll put you down for Friday.\""],
  ]),
  talk("p4-122", `
Woman: Hello, and welcome to Small Change, the podcast about money for people who don't like to talk about it. My name is Judith Amani, and I spent twenty years working in a bank before I started this program. Today, we'll talk about something that happens to almost everybody. You open an envelope, and there's a bill that you'd completely forgotten. I'll tell you about a simple trick with four glass jars. My mother taught it to me, and it works better than any app. But before we begin, thank you for all your letters about last week's guest. We'll have him back in May.`, [
    ["What is the podcast about?", "Managing money | Making glass | Writing letters | Raising children", 0, "main_idea", "-mmn", "\"The podcast about money.\""],
    ["What did the speaker do in the past?", "She taught at a school. | She created an app. | She worked at a bank. | She wrote for a newspaper.", 2, "detail", "nm-n", "\"I spent twenty years working in a bank.\""],
    ["What does the speaker say about last week's guest?", "He forgot to pay a bill. | He will return to the program. | He is a member of her family. | He received some angry letters.", 1, "detail", "m-mm", "\"We'll have him back in May.\""],
  ]),
  talk("p4-123", `
Man: We're now standing in the kitchen of the castle. Two hundred years ago, sixty people worked in this room, and they began at four in the morning. Look at the size of that fireplace. A whole ox could be roasted in it. What visitors usually like best is the small door over there. It leads to a tunnel, which the cooks used so that the food would still be warm when it reached the dining hall. We'll walk through it in a minute. It's rather low, so please watch your heads. If you'd prefer not to, you can go across the courtyard with my colleague Ines.`, [
    ["Who most likely is the speaker?", "A cook | A tour guide | A building worker | A hotel manager", 1, "place_role", "m-mn", "Dẫn khách tham quan lâu đài."],
    ["Why was the tunnel built?", "To protect people from attacks | To store meat and vegetables | To hide the workers from guests | To keep the food warm", 3, "detail", "nmn-", "\"So that the food would still be warm when it reached the dining hall.\""],
    ["What are the listeners warned about?", "A low ceiling | A hot fireplace | A wet floor | A heavy door", 0, "detail", "-mnm", "\"It's rather low, so please watch your heads.\""],
  ]),
  talk("p4-124", `
Woman: Good morning, everybody. I have some news about our sports day in June. Last year, most of you watched, and only a few of you played. So this year, there won't be a football match. Instead, we'll have ten short games that anybody can do in office shoes. Each department sends a team of five, and at least one person has to be a manager. The winners will get something that money can't buy. The directors will serve them breakfast at their desks for a week. Teams can sign up on the board outside the canteen until the end of the month.`, [
    ["What is the speaker announcing?", "A new canteen | A company event | A change of managers | A football championship", 1, "main_idea", "m-mm", "Ngày hội thể thao của công ty."],
    ["Why has the event been changed?", "It was too expensive. | It rained last year. | Some of the players were injured. | Few people took part last year.", 3, "inference", "nnn-", "\"Most of you watched, and only a few of you played.\""],
    ["What will the winners receive?", "A pair of shoes | A week of vacation | A special breakfast | A sum of money", 2, "detail", "mm-m", "Giám đốc phục vụ bữa sáng tại bàn trong một tuần."],
  ]),
  talk("p4-125", `
Man: Moving to a new office? Most companies lose three working days when they move. With Overnight Movers, you lose none. We arrive on Friday at six, after your last employee has gone home. Every desk gets a color, and every box gets a number. On Monday morning, your people sit down in the new building, and even their coffee cups are where they left them. Our customers include two banks, a school and a small zoo. We'll visit you, count your desks and give you a fixed price, with no surprises on the bill. Call us before the first of March, and we'll provide all the boxes for free.`, [
    ["What is the advantage of the service?", "It is the cheapest in the city. | It repairs old furniture. | It does not interrupt work. | It employs people from many countries.", 2, "main_idea", "nn-n", "Chuyển cuối tuần nên không mất ngày làm nào."],
    ["What does the speaker say about the price?", "It is agreed on in advance. | It depends on the weather that day. | It is lower on Fridays. | It must be paid in cash.", 0, "detail", "-nmn", "\"Give you a fixed price, with no surprises on the bill.\""],
    ["What can customers get if they call before March?", "A set of coffee cups | A free day of work | A visit to a zoo | Free packing materials", 3, "detail", "mmm-", "\"We'll provide all the boxes for free.\""],
  ]),
  talk("p4-126", `
Woman: Before you start your shift, let me introduce your new colleagues. As you can see, they're small, orange and very quiet. These robots will carry the boxes from the shelves to the packing tables, so you won't have to walk fifteen kilometers a day anymore. They'll stop if you stand in front of them, so there's no need to be afraid. But please don't put your coffee on top of them. Two of them had to be repaired last week in our Lyon warehouse. If one of them gets stuck, press the green button on its back. If that doesn't help, call Mathis, not me.`, [
    ["What are the listeners being told about?", "Some new machines | A change in working hours | A visitor from Lyon | A shortage of boxes", 0, "main_idea", "-nmm", "Robot chở thùng trong kho."],
    ["What will be different for the workers?", "They will earn more money. | They will work in smaller teams. | They will start later in the morning. | They will not have to walk so far.", 3, "detail", "nnm-", "\"You won't have to walk fifteen kilometers a day anymore.\""],
    ["What should the listeners do first if a robot stops moving?", "Call Mathis | Press a button | Push it to a table | Switch off the lights", 1, "next_action", "m-mn", "\"Press the green button on its back.\""],
  ]),
  talk("p4-127", `
Man: This is Radio Westland with the news at eight. The old bridge over the Marn will be closed from tomorrow for at least six weeks. During a routine check, engineers found cracks in two of the stone columns. There's no danger at the moment, the city says, but heavy trucks could make the damage worse. Drivers will have to use the highway bridge, four kilometers to the north. Pedestrians and cyclists can still cross, and the city is giving away five hundred used bicycles to people who live on the east side. They can be picked up at the town hall, one per household.`, [
    ["Why will the bridge be closed?", "It is damaged. | It is being painted. | It is too narrow for trucks. | It is under water.", 0, "main_idea", "-nmn", "Kỹ sư phát hiện vết nứt ở hai trụ đá."],
    ["Who can still use the bridge?", "Bus drivers | People who live nearby | People on foot | Truck drivers", 2, "detail", "nm-m", "\"Pedestrians and cyclists can still cross.\""],
    ["What is the city offering?", "A free ferry | Some free bicycles | Parking spaces on the east side | A map of the highway", 1, "detail", "n-mm", "\"The city is giving away five hundred used bicycles.\""],
  ]),
  talk("p4-128", `
Woman: I promised Albert that I wouldn't make a long speech, so I'll tell you just one story. When I started here as a trainee, I sent four hundred invitations with the wrong date. I was sure that I'd lose my job. Albert didn't say a word. He took off his jacket, sat down next to me and wrote four hundred corrections by hand. It took us until midnight. Since then, he's trained thirty-two young people, and I'd bet that each of them has a story like mine. Albert, you're leaving us tomorrow, but your jacket is staying. We've had it framed.`, [
    ["What is the purpose of the speech?", "To train new employees | To invite people to a party | To apologize for a mistake | To say goodbye to a colleague", 3, "main_idea", "mmm-", "Ngày mai Albert nghỉ."],
    ["What did Albert do for the speaker?", "He lent her a jacket for the party. | He helped her correct an error. | He gave her a better job. | He told her a story.", 1, "detail", "m-nm", "Ngồi viết tay bốn trăm thư đính chính cùng bà."],
    ["What does the speaker imply about Albert?", "He has helped many people. | He often made mistakes. | He does not like his gift. | He will continue to train people.", 0, "inference", "-mnm", "Ông đã đào tạo ba mươi hai người trẻ, ai cũng có câu chuyện như vậy."],
  ]),
  talk("p4-129", `
Man: Good morning, and welcome to the Craft Weekend. You should all have a program in your hands. I'm afraid that I have to announce a change. The woman who teaches the glass workshop has burned her hand. It isn't serious, but she can't work today, so her workshop will take place tomorrow at the same time. If you've signed up for it and you're only here today, you can join the pottery group instead. They have a few places left. All the workshops start on the hour. Please leave your bags in the lockers, because some of the rooms are very small.`, [
    ["Why has a workshop been moved?", "A room is too small. | A teacher is injured. | Some material has not arrived. | Few people have signed up.", 1, "detail", "m-nm", "Cô giáo dạy làm thủy tinh bị bỏng tay."],
    ["Look at the graphic. When will the glass workshop take place tomorrow?", "At 9:00 | At 11:00 | At 2:00 | At 4:00", 2, "graphic", "mm-m", "Cùng giờ như lịch hôm nay: 2:00.", 2],
    ["What are the listeners asked to do with their bags?", "Put them in a locker | Carry them with them | Leave them in a workshop | Write their names on them", 0, "next_action", "-nmn", "\"Please leave your bags in the lockers.\""],
  ], "Craft Weekend: Saturday\n9:00 Basket making\n11:00 Pottery\n2:00 Glass\n4:00 Bookbinding"),
  talk("p4-130", `
Woman: Thanks for joining the call. I'd like to start with the results of our mystery shoppers. As you know, they visited all four of our stores in October and gave points for friendliness. The highest possible score is ten. Congratulations to the winner, who beat everybody else by a full point. But I'd rather talk about the store that has improved the most. In spring, they had four points. Now they have seven. I've asked the manager, Tomasz, to tell us what he's changed. After that, we'll plan the training for the store at the bottom of the list. Tomasz, please go ahead.`, [
    ["What did the shoppers judge?", "The prices | The size of the stores | The friendliness of the staff | The quality of the new products", 2, "detail", "nm-m", "\"Gave points for friendliness.\""],
    ["Look at the graphic. Which store does Tomasz manage?", "Riverside | Old Town | Airport | Westgate", 1, "graphic", "m-mm", "Cửa hàng hiện có 7 điểm: Old Town.", 2],
    ["What will the listeners do after Tomasz speaks?", "Visit a store | Vote for a winner | Go shopping together | Discuss a training program", 3, "next_action", "mmm-", "\"After that, we'll plan the training ...\""],
  ], "Friendliness Scores, October\nRiverside: 9\nOld Town: 7\nAirport: 8\nWestgate: 5"),
];
