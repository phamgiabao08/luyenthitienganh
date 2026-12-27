import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ chín: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam9Part1 = [
  creditedPhoto("49", "51", ["They are washing some dishes.", "They are taking off their aprons.", "The man is cooking food in a pan.", "The woman is closing an oven door."], 2, "people_things", 1,
    "Đầu bếp đang nấu thức ăn trong chảo, người phụ nữ đứng nhìn. Lò nướng phía sau đã đóng sẵn."),
  creditedPhoto("50", "52", ["Some people are seated in a lobby.", "A plant is being moved to a corner.", "Some men are shaking hands by a door.", "A sofa is being delivered to an office."], 0, "people_things", 1,
    "Ba người đàn ông ngồi trên ghế ở sảnh. Chậu cây đứng yên, không ai bắt tay hay giao ghế."),
  creditedPhoto("51", "53", ["He is cleaning a whiteboard.", "He is hanging up a jacket.", "He is handing out some papers.", "He is writing on a board."], 3, "one_person", 1,
    "Anh cầm bút viết lên bảng trắng. Áo khoác vắt sẵn trên ghế, không ai đang treo."),
  creditedPhoto("52", "54", ["A road is being repaired.", "Many vehicles are on the street.", "Pedestrians are crossing a bridge.", "Taxis are lined up inside a garage."], 1, "things", 1,
    "Nhiều taxi và xe hơi trên đường phố. Không có cầu, nhà xe hay công nhân sửa đường."),
  creditedPhoto("53", "55", ["Shoes are on display in a store.", "A clerk is measuring a customer's foot.", "Some boxes are being carried outside.", "A sign is being painted above a window."], 0, "things", 2,
    "Giày bày trên các bàn và kệ phía trước cửa hàng. Tấm biển đã treo sẵn, không ai đang sơn."),
  creditedPhoto("54", "56", ["The audience is applauding a singer.", "The chairs have been stacked in a corner.", "Instruments are being put into their cases.", "Some musicians are performing together."], 3, "people_things", 2,
    "Các nhạc công ngồi chơi đàn cùng nhau trước giá nhạc. Không thấy khán giả hay hộp đàn."),
];

export const exam9Part2 = [
  p2("p2-201", "Who's in charge of the marketing budget?", ["It's a large supermarket.", "Mr. Okafor, since January.", "There's no extra charge for that."], 1, ["wh_who"],
    "Hỏi người phụ trách. (A) dùng \"supermarket\" gần âm với \"marketing\", (C) dùng \"charge\" với nghĩa phí."),
  p2("p2-202", "Where will the new branch be located?", ["In the center of Hanover.", "At the start of next year.", "He cut the branches himself."], 0, ["wh_where"],
    "Hỏi địa điểm chi nhánh. (B) trả lời thời điểm, (C) dùng \"branches\" với nghĩa cành cây."),
  p2("p2-203", "When is the safety inspection?", ["It's perfectly safe to use.", "In the main warehouse.", "The day after tomorrow."], 2, ["wh_when"],
    "Hỏi ngày kiểm tra. (A) dùng \"safe\" cùng gốc với \"safety\", (B) trả lời nơi chốn."),
  p2("p2-204", "Why was the staff meeting postponed?", ["For about an hour.", "Several people were out sick.", "I'll post it later this afternoon."], 1, ["wh_why"],
    "Nêu lý do hoãn họp. (C) dùng \"post\" gần âm với \"postponed\"."),
  p2("p2-205", "Have the invoices been sent out yet?", ["I mailed them this morning.", "Yes, his voice is very clear.", "It cost less than a dollar."], 0, ["yes_no"],
    "Đã gửi sáng nay. (B) dùng \"voice\" gần âm với \"invoices\"."),
  p2("p2-206", "How many applicants are we going to interview?", ["The application is online.", "At ten and at two.", "Six, if they all show up."], 2, ["wh_how"],
    "Hỏi số người. (A) dùng \"application\" cùng gốc với \"applicants\", (B) trả lời giờ."),
  p2("p2-207", "Could you proofread this letter for me?", ["The roof was repaired in May.", "Sure, just leave it on my desk.", "He hasn't read that novel of hers yet."], 1, ["request_offer"],
    "Nhận lời đọc soát. (A) dùng \"roof\" gần âm với \"proofread\"."),
  p2("p2-208", "Should we meet in your office or in the cafeteria?", ["My office is quieter.", "Yes, that would be fine.", "The coffee was cold."], 0, ["choice_question"],
    "Chọn văn phòng. (B) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-209", "The client asked for a lower price.", ["The prize is a trip to Rome.", "It's on the lower shelf, over there.", "How much did they have in mind?"], 2, ["statement"],
    "Hỏi lại mức giá khách muốn. (A) dùng \"prize\" gần âm với \"price\"."),
  p2("p2-210", "Wasn't the shipment supposed to arrive today?", ["It's been held up at customs.", "He arrived by ship, I suppose.", "I don't have any today."], 0, ["negative_question", "indirect_answer"],
    "Hàng bị giữ ở hải quan nên chưa đến. (B) lặp lại \"ship\" và \"arrive\"."),
  p2("p2-211", "Which conference room has a projector?", ["The project starts in June.", "The one next to the elevator.", "I'll confirm the room by e-mail."], 1, ["wh_what"],
    "Chỉ phòng cạnh thang máy. (A) dùng \"project\" gần âm với \"projector\"."),
  p2("p2-212", "You'll be at the trade show next week, won't you?", ["We could trade seats.", "It showed a small profit.", "Only on the first two days."], 2, ["tag_question"],
    "Có, nhưng chỉ hai ngày đầu. (A) dùng \"trade\" với nghĩa đổi, (B) dùng \"showed\" với nghĩa cho thấy."),
  p2("p2-213", "What's the best way to reach Ms. Holloway?", ["Try her mobile number.", "It's within easy reach.", "She's doing very well."], 0, ["wh_what"],
    "Hỏi cách liên lạc. (B) dùng \"reach\" với nghĩa tầm với."),
  p2("p2-214", "I haven't received my new ID card.", ["No, I have no idea.", "Have you asked the security office?", "The card game starts at nine this evening."], 1, ["statement"],
    "Gợi ý hỏi phòng an ninh. (A) dùng \"idea\" gần âm với \"ID\", (C) dùng \"card\" với nghĩa bài."),
  p2("p2-215", "Do you mind working the late shift on Friday?", ["The gift is for my niece.", "It arrived late again.", "Not if I can have Monday off."], 2, ["request_offer"],
    "Đồng ý kèm điều kiện. (A) dùng \"gift\" gần âm với \"shift\"."),
  p2("p2-216", "How did the presentation go?", ["They want to see more details.", "Go straight past the bank.", "It's a present from all of my team."], 0, ["wh_how", "indirect_answer"],
    "Khách quan tâm và muốn xem thêm. (C) dùng \"present\" gần âm với \"presentation\"."),
  p2("p2-217", "Is Mr. Lindholm available this afternoon?", ["The table is quite heavy.", "He's flying back at three.", "It's available in two colors."], 1, ["yes_no", "indirect_answer"],
    "Ba giờ ông ấy bay về nên không rảnh. (C) dùng \"available\" với nghĩa có bán."),
  p2("p2-218", "Who approved these changes?", ["It was a group decision.", "I don't have any change.", "They improved a great deal."], 0, ["wh_who", "indirect_answer"],
    "Quyết định của cả nhóm. (B) dùng \"change\" với nghĩa tiền lẻ, (C) dùng \"improved\" gần âm với \"approved\"."),
  p2("p2-219", "The copier on this floor is out of order.", ["Yes, I ordered two of them.", "In alphabetical order, please.", "There's another one downstairs."], 2, ["statement"],
    "Chỉ máy khác ở tầng dưới. (A) và (B) dùng \"order\" với nghĩa khác."),
  p2("p2-220", "Where can I find last year's sales figures?", ["She has a very good figure.", "They're in the shared folder.", "The summer sale ends on Sunday."], 1, ["wh_where"],
    "Chỉ thư mục dùng chung. (C) dùng \"sale\" với nghĩa đợt giảm giá."),
  p2("p2-221", "Would you like a window seat or an aisle seat?", ["The windows need cleaning.", "I'll be there in a while.", "Whichever is closer to the front."], 2, ["choice_question", "indirect_answer"],
    "Ghế nào gần phía trước cũng được. (B) dùng \"I'll\" đồng âm với \"aisle\"."),
  p2("p2-222", "Why don't we ask the supplier for a discount?", ["I was about to suggest that.", "Because the count was wrong.", "The supplies are in the closet."], 0, ["request_offer"],
    "Đồng ý với đề nghị. (B) dùng \"count\" gần âm với \"discount\"."),
  p2("p2-223", "When did Sylvia start working here?", ["She works in accounting.", "A few weeks before me.", "It starts with an S."], 1, ["wh_when"],
    "Mốc thời gian so với người nói. (A) trả lời bộ phận."),
  p2("p2-224", "Can the technician come any earlier than Thursday?", ["The technique is quite simple.", "Yes, it's early in the morning.", "I'm afraid he's fully booked."], 2, ["yes_no"],
    "Kín lịch nên không đến sớm hơn được. (A) dùng \"technique\" gần âm với \"technician\"."),
  p2("p2-225", "What did they decide about the logo?", ["They're keeping the old one.", "We'll go by train.", "Turn left at the first sign."], 0, ["wh_what"],
    "Giữ biểu tượng cũ. (B) dùng \"go\" gần âm với \"logo\"."),
];

export const exam9ShortTraps = `
p1-49 aa-a
p1-50 -aoa
p1-51 aao-
p1-52 a-oo
p1-53 -aaa
p1-54 ooa-
p2-201 s-r
p2-202 -tr
p2-203 rt-
p2-204 t-s
p2-205 -sl
p2-206 rt-
p2-207 s-r
p2-208 -yl
p2-209 sr-
p2-210 -rr
p2-211 s-s
p2-212 rr-
p2-213 -rl
p2-214 s-r
p2-215 sr-
p2-216 -rs
p2-217 s-r
p2-218 -rs
p2-219 rr-
p2-220 r-r
p2-221 rs-
p2-222 -ss
p2-223 t-r
p2-224 sr-
p2-225 -sl`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam9Listening = [
  // ---------- Part 3 ----------
  talk("p3-105", `
Man: Good morning. I'm calling from Delmont Engineering. We ordered forty office chairs from you, and only thirty-two were delivered.
Woman: I'm sorry about that. Could you give me the order number?
Man: It's six oh four one.
Woman: Thank you. I see what happened. Eight of the chairs were in a different color, and they're coming from our other warehouse. You should have them by Wednesday.
Man: That's fine. But the invoice we received is for all forty.
Woman: I'll have it corrected right away. You won't need to pay for the rest until they arrive.`, [
    ["Why is the man calling?", "To change a color | To order some chairs | To ask about missing items | To cancel a delivery", 2, "main_idea", "mm-m", "Đặt bốn mươi ghế mà chỉ nhận ba mươi hai."],
    ["What caused the problem?", "Some items are stored elsewhere. | An address on a form was incorrect. | A truck broke down on the way. | An order number was lost.", 0, "detail", "-nnm", "Tám ghế màu khác gửi từ nhà kho khác."],
    ["What does the woman say she will do?", "Offer a refund | Visit the man's office | Send more chairs today | Change a bill", 3, "next_action", "nnm-", "\"I'll have it corrected right away\": sửa hóa đơn."],
  ]),
  talk("p3-106", `
Woman: Hi, Rafael. How's the training manual coming along?
Man: The text is finished, but I'm still waiting for the diagrams. The designer has been busy with the annual report.
Woman: The new employees start on the fifteenth. Will it be ready by then?
Man: It should be. If the diagrams come this week, I can send everything to the printer on Monday.
Woman: Let me talk to her manager. This really needs to come first.
Man: Thanks. In the meantime, could you look over chapter four? You know the returns process better than I do.`, [
    ["What is the man working on?", "An annual report | A product catalog | A training document | A job advertisement", 2, "main_idea", "mn-n", "\"How's the training manual coming along?\""],
    ["What is causing a delay?", "Some drawings are not finished. | A printer is out of order. | New staff have not been hired. | The text contains mistakes.", 0, "detail", "-nmm", "\"I'm still waiting for the diagrams.\""],
    ["What does the man ask the woman to do?", "Call a printing company | Review part of a text | Meet the new employees | Return a product", 1, "next_action", "m-mm", "\"Could you look over chapter four?\""],
  ]),
  talk("p3-107", `
Man: Thank you for coming in, Ms. Varga. I see that you've managed a hotel restaurant for six years. Why do you want to leave?
Woman: I've enjoyed it, but there's no room to grow. I'd like to be responsible for more than one location.
Man: We have four restaurants, and we're opening a fifth in the spring. The person in this job would visit each of them every week.
Woman: That's exactly the kind of work I'm looking for.
Man: Wonderful. Could you start before March?
Woman: I have to give two months' notice, so the middle of March would be the earliest.`, [
    ["What is taking place?", "A job interview | A restaurant opening | A staff meeting | A hotel inspection", 0, "main_idea", "-mnm", "Người nam hỏi vì sao cô muốn rời chỗ làm cũ."],
    ["Why does the woman want to leave her current job?", "She would like a higher salary. | She has to travel too often. | She does not like her colleagues. | She wants more responsibility.", 3, "detail", "nmn-", "\"I'd like to be responsible for more than one location.\""],
    ["When could the woman begin?", "In January | In the middle of March | At the end of April or later | In May", 1, "detail", "n-nn", "Phải báo nghỉ trước hai tháng, sớm nhất là giữa tháng Ba."],
  ]),
  talk("p3-108", `
Woman: Excuse me. I'm trying to print my boarding pass, but the machine isn't accepting my booking code.
Man: May I see it? Ah, this is for the ferry company, not for us. Your flight code should have six letters.
Woman: Oh, how silly of me. It must be in the other e-mail. Here it is.
Man: That one will work. Are you checking any luggage?
Woman: Just this suitcase. It's twenty-four kilos. Is that a problem?
Man: The limit is twenty-three. If you move a book or two into your hand luggage, you won't have to pay extra.`, [
    ["Where does the conversation take place?", "At a hotel | At an airport | At a bookstore | At a ferry terminal", 1, "place_role", "n-mm", "Cô in thẻ lên máy bay và gửi hành lý."],
    ["What mistake did the woman make?", "She used the wrong code. | She forgot her passport. | She arrived at the wrong time. | She lost an e-mail.", 0, "detail", "-nnm", "Cô nhập mã của hãng phà."],
    ["What does the man suggest?", "Buying another ticket | Paying a fee | Leaving the suitcase behind | Moving some items", 3, "next_action", "mmm-", "Chuyển một hai cuốn sách sang hành lý xách tay để khỏi trả thêm tiền."],
  ]),
  talk("p3-109", `
Man: Priscilla, have you looked at the results from the new packaging machine?
Woman: I have. It's faster than the old one, but it's wasting a lot of cardboard. Almost ten percent.
Man: That's strange. It was under three percent during the tests.
Woman: The tests used a thicker cardboard. We changed suppliers last month to save money.
Man: So we're saving on the material and losing it again on the floor.
Woman: Exactly. I'd like to go back to the old supplier for two weeks and compare the numbers.
Man: Do it. And send me a short report when you've finished.`, [
    ["What is the problem with the machine?", "It is too slow. | It is too noisy. | It needs a new part. | It wastes material.", 3, "main_idea", "mnn-", "Lãng phí gần mười phần trăm bìa cứng."],
    ["What did the company do last month?", "It began buying from another supplier. | It repaired an old machine. | It moved its machines to a larger factory. | It trained some employees.", 0, "detail", "-mnn", "\"We changed suppliers last month to save money.\""],
    ["What does the woman want to do?", "Return the machine | Run a comparison | Raise some prices | Hire an engineer", 1, "next_action", "m-nn", "Dùng lại nhà cung cấp cũ hai tuần rồi so sánh số liệu."],
  ]),
  talk("p3-110", `
Woman: Hello, this is Annette from Rowan Dental. I'm calling to confirm your appointment for tomorrow at three.
Man: Oh, I'm glad you called. Something's come up at work. Is there anything on Thursday?
Woman: Dr. Ellis is fully booked until the twentieth, I'm afraid. But Dr. Moreno could see you on Thursday at eleven.
Man: I'd prefer to stay with Dr. Ellis. She knows my history.
Woman: Of course. Shall I put you down for the twentieth, then, at nine fifteen?
Man: That works. And could you send me a reminder by text message? I don't always check my voice mail.`, [
    ["Why does the man want a different appointment?", "He is feeling better. | He has moved to another town. | He has a conflict at work. | He would like a later time of day.", 2, "detail", "nn-n", "\"Something's come up at work.\""],
    ["Why does the man choose the twentieth?", "He wants to see a particular dentist. | It is his day off. | The office is open longer on that day of the week. | It is less expensive.", 0, "inference", "-nnn", "Anh muốn gặp bác sĩ Ellis, người biết hồ sơ của anh."],
    ["What does the man ask for?", "A copy of his records | A phone call | A new prescription | A text message", 3, "next_action", "mmn-", "\"Could you send me a reminder by text message?\""],
  ]),
  talk("p3-111", `
Man: I've just spoken to the caterer for the awards dinner. They've raised their price to fifty-two dollars a person.
Woman: Fifty-two? We agreed on forty-five.
Man: They say that the cost of seafood has gone up.
Woman: Then let's take the seafood off the menu. Chicken would be fine.
Man: I thought of that. With chicken, it's forty-four, and they'd include coffee.
Woman: Perfect. That leaves us a little extra for flowers. Could you get the new price in writing?
Man: I'll e-mail them now, and I'll copy you.`, [
    ["What are the speakers discussing?", "The cost of a meal | The location of a dinner | The winner of an award | The price of some flowers", 0, "main_idea", "-mmm", "Giá tiệc tối trao giải bị tăng."],
    ["What does the woman suggest?", "Finding another caterer | Inviting fewer guests | Changing the menu | Moving the date", 2, "detail", "nn-n", "\"Let's take the seafood off the menu.\""],
    ["What does the woman ask the man to get?", "A list of guests | A written price | Some coffee | A receipt for flowers", 1, "next_action", "n-mm", "\"Could you get the new price in writing?\""],
  ]),
  talk("p3-112", `
Woman: Thanks for joining the call, everyone. The software update goes live on Sunday night. Kenji, is the help desk ready?
Man: We have four people coming in on Monday at six instead of eight. I expect a lot of calls about passwords.
Woman: Good. And Lucia, has the notice gone out to the customers?
Woman 2: It went out yesterday. About two hundred of them have already asked whether their data will be safe.
Man: That's not surprising. After last year, people are nervous.
Woman: Then let's send a second message, just about that. Lucia, can you write it today?
Woman 2: You'll have it by four.`, [
    ["What will happen on Sunday night?", "A help desk will close. | Some software will be updated. | A new office will open. | Customers will receive a bill.", 1, "main_idea", "m-nm", "\"The software update goes live on Sunday night.\""],
    ["What are customers worried about?", "The price of a service | The length of time for the update | The safety of their information | The number of passwords", 2, "detail", "nm-m", "\"Whether their data will be safe.\""],
    ["What will Lucia do today?", "Write a message | Answer some calls | Come in early | Test a program", 0, "next_action", "-mmn", "Viết thông báo thứ hai về an toàn dữ liệu, xong trước bốn giờ."],
  ]),
  talk("p3-113", `
Man: I'd like to talk about the parking situation. Three visitors complained this week that they couldn't find a space.
Woman: That's because our own staff are using the visitors' area. I counted eleven cars there this morning.
Man: Should we put up a barrier?
Woman: It would cost over four thousand dollars. I was thinking of something simpler. The hotel across the road has sixty spaces, and it's half empty on weekdays.
Man: Would they rent some to us?
Woman: I know the manager. I'll be having lunch there on Thursday anyway.
Man: Great. Let me know what she says.`, [
    ["What problem are the speakers discussing?", "A lack of hotel rooms | Visitors cannot park easily. | A barrier has been damaged. | Staff often arrive late.", 1, "main_idea", "m-mn", "Ba khách phàn nàn không tìm được chỗ đỗ."],
    ["Why does the woman mention four thousand dollars?", "To describe a hotel's prices | To ask for a raise | To thank a visitor | To reject an idea", 3, "inference", "mnm-", "Lắp rào chắn quá đắt nên cô đề nghị cách khác.", 2],
    ["What does the woman imply when she says, \"I'll be having lunch there on Thursday anyway\"?", "She will speak to the manager then. | She cannot attend a meeting. | She recommends the food at the hotel. | She will leave her car at home.", 0, "speaker_intent", "-nnm", "Tiện bữa trưa sẽ hỏi thuê chỗ đỗ xe.", 2],
  ]),
  talk("p3-114", `
Woman: Good afternoon. I'm interested in renting a car for three days, from Friday to Sunday.
Man: Certainly. What size do you need? This chart shows what's available this weekend.
Woman: There are five of us, and we'll have camping equipment. So nothing too small.
Man: Then I'd suggest one of these two. The bigger one has nine seats, though, and it uses a lot of fuel.
Woman: Seven seats will be plenty. Does the price include insurance?
Man: Basic insurance, yes. And there's no charge for a second driver this month.
Woman: Oh, that's good. My husband will want to drive, too.`, [
    ["What does the woman plan to do this weekend?", "Go camping | Move to a new house | Buy a car | Visit a car show", 0, "inference", "-nmn", "\"We'll have camping equipment.\""],
    ["Look at the graphic. How much will the woman pay per day?", "$42 | $58 | $79 | $96", 2, "graphic", "mm-m", "Bảy chỗ là đủ: loại Family Van, 79 đô la.", 2],
    ["What is free this month?", "A full tank of fuel | A map of campsites | Additional insurance | Adding another driver", 3, "detail", "mnm-", "\"There's no charge for a second driver this month.\""],
  ], "Available This Weekend (per day)\nCity Car, 4 seats: $42\nStation Wagon, 5 seats: $58\nFamily Van, 7 seats: $79\nMinibus, 9 seats: $96"),
  talk("p3-115", `
Man: Hello, I'm Dr. Hale. I'm giving a talk here this afternoon, but I'm not sure which room I'm in.
Woman: Welcome, Dr. Hale. Here's the program. Your talk is on sleep and memory, isn't it?
Man: That's right. Half past two.
Woman: There's been one change. The room on the program is being used for a video conference, so you've been moved next door. It's the same size, and the equipment's identical.
Man: Next door on which side?
Woman: One number higher. I'll walk you there. Would you like some water for the stage?
Man: Yes, please. And do you have a cable for this laptop?`, [
    ["Who most likely is the man?", "A hotel clerk | A video technician | A guest speaker | A journalist", 2, "place_role", "nm-n", "\"I'm giving a talk here this afternoon.\""],
    ["Look at the graphic. In which room will the man speak?", "Room 201 | Room 202 | Room 203 | Room 204", 3, "graphic", "nmm-", "Bài về giấc ngủ ghi phòng 203, chuyển sang phòng số lớn hơn một: 204.", 3],
    ["What does the man ask for?", "Some equipment | A printed program | A larger room | A later start", 0, "next_action", "-mmn", "\"Do you have a cable for this laptop?\""],
  ], "Afternoon Program\n1:00 Healthy Eating at Work: Room 202\n2:30 Sleep and Memory: Room 203\n4:00 Exercise for Busy People: Room 202"),
  talk("p3-116", `
Woman: I've made a list of the places we could use for the company retreat. There are four on it.
Man: How many of us are going?
Woman: Thirty-five. And we need at least two meeting rooms, because we'll be working in groups.
Man: This one has three meeting rooms, but it only sleeps thirty.
Woman: I know. We'd have to put people in a second hotel, and I don't want that.
Man: Then there's really only one that fits. It isn't cheap.
Woman: No, but it's an hour from here by train, so we'd save on the buses. I'll ask them to hold it for us.`, [
    ["What are the speakers planning?", "A trip for employees | A new hotel | A train journey for tourists | A wedding party", 0, "main_idea", "-mmn", "\"The company retreat.\""],
    ["Look at the graphic. Which place will the speakers most likely choose?", "Lakeside Inn | Forest Lodge | Hill House | The Old Abbey", 1, "graphic", "m-mm", "Cần từ 35 chỗ ngủ và ít nhất hai phòng họp: Forest Lodge.", 3],
    ["According to the woman, how will they save money?", "By sharing rooms | By booking early | By not using buses | By bringing their own food", 2, "detail", "nn-n", "\"It's an hour from here by train, so we'd save on the buses.\""],
  ], "Possible Locations\nLakeside Inn: sleeps 30, 3 meeting rooms\nForest Lodge: sleeps 40, 2 meeting rooms\nHill House: sleeps 50, 1 meeting room\nThe Old Abbey: sleeps 24, 4 meeting rooms"),
  talk("p3-117", `
Man: Nadia, could you help me with this invoice from the electrician? The total doesn't look right.
Woman: Let me see. He was here for the lights in the hallway, wasn't he?
Man: Yes, and he replaced the switch in the kitchen. But he's also charged us for an alarm. We didn't ask for that.
Woman: You're right. That must be for another customer. Was everything else done?
Man: Everything else is fine. The hours are correct, and so are the materials.
Woman: Then just call him and ask him to take that line off. He's always been honest with us. I'm sure that it's only a mistake.`, [
    ["What did the electrician do?", "He installed an alarm. | He painted a hallway. | He repaired an oven. | He changed a switch.", 3, "detail", "mmn-", "\"He replaced the switch in the kitchen.\""],
    ["Look at the graphic. Which amount will most likely be removed?", "$60 | $180 | $145 | $35", 2, "graphic", "mm-m", "Dòng \"Alarm system\" 145 đô la bị tính nhầm.", 2],
    ["What does the woman say about the electrician?", "She trusts him. | She has never met him. | He works too slowly. | He is new to the area.", 0, "detail", "-nnn", "\"He's always been honest with us.\""],
  ], "Invoice\nLabor (3 hours): $180\nLights and cable: $60\nKitchen switch: $35\nAlarm system: $145"),

  // ---------- Part 4 ----------
  talk("p4-81", `
Woman: Good morning. You've reached the customer service line of Halvorsen Bank. Our offices are closed today because of the public holiday, and they'll open again tomorrow at eight thirty. If you've lost your card or think that somebody has used it, please press one, and you'll be connected to our emergency team. They're available day and night. For your account balance, press two. If you'd like to make an appointment with one of our advisers, you can now do that on our Web site, without having to wait on the telephone.`, [
    ["Why are the offices closed?", "It is a holiday. | It is too early. | They are being painted. | The staff are in training.", 0, "detail", "-nnn", "\"Closed today because of the public holiday.\""],
    ["Who should press one?", "People who want a loan | People who want to know their balance | People who have lost a card | People who need an appointment", 2, "detail", "nm-m", "\"If you've lost your card ... please press one.\""],
    ["What can customers do on the Web site?", "Order a new card | Schedule a meeting | Report a theft | Read about new services", 1, "detail", "m-mn", "Đặt lịch hẹn với chuyên viên tư vấn."],
  ]),
  talk("p4-82", `
Man: Good afternoon, everyone. I called this meeting because our electricity costs have gone up by a third since January. The board has asked every department to help. I've walked around the building in the evenings, and I've found three things. Screens are left on, the heating runs all night, and the kitchen lights are never switched off. None of this is difficult to change. From tomorrow, the last person to leave each floor will go through a short checklist. It's on the back of the door. If we can cut our use by fifteen percent, we'll be able to keep the free fruit.`, [
    ["What is the purpose of the meeting?", "To introduce a new board member | To discuss lower energy use | To announce a move | To plan an evening event", 1, "main_idea", "m-nm", "Tiền điện tăng một phần ba nên cần tiết kiệm."],
    ["What did the speaker do in the evenings?", "He cleaned the kitchen. | He repaired the heating. | He wrote a report. | He checked the building.", 3, "detail", "mmn-", "\"I've walked around the building in the evenings.\""],
    ["What will the last person on each floor have to do?", "Follow a list of steps | Call a security guard | Sign a form | Lock the elevator", 0, "next_action", "-nnn", "\"Will go through a short checklist.\""],
  ]),
  talk("p4-83", `
Woman: Welcome to the Brennan Furniture factory. My name is Colette, and I'll be showing you around this afternoon. We've been making tables and chairs on this site since 1924, and we still use wood from the forest behind the building. We'll start in the drying room, where the wood rests for up to two years. Then you'll see the cutting machines. They're very loud, so please put on the headphones that you were given at the entrance. The tour ends in our showroom. Visitors receive ten percent off anything they order today.`, [
    ["Where are the listeners?", "In a forest | In a museum | At a factory | At a music store", 2, "place_role", "mn-n", "\"Welcome to the Brennan Furniture factory.\""],
    ["What are the listeners asked to do?", "Wear something over their ears | Stay behind a line | Take off their coats and jackets | Speak quietly", 0, "detail", "-nnn", "Máy cắt rất ồn nên phải đeo tai nghe bảo vệ."],
    ["What can visitors get today?", "A free chair | A guidebook | A piece of wood | A discount", 3, "detail", "mnm-", "\"Visitors receive ten percent off.\""],
  ]),
  talk("p4-84", `
Man: Hi, Beatrice, it's Edmund from the travel desk. I've been looking at your trip to Singapore next month. The flight you asked for is now nine hundred dollars more expensive than last week. If you left one day earlier, on the Sunday, we'd save almost all of that, even with an extra night in the hotel. You'd also have time to rest before your presentation. I can hold the Sunday flight only until five o'clock today, so please let me know as soon as you can. If I don't hear from you, I'll book the original one.`, [
    ["What is the speaker calling about?", "A hotel complaint | A change to a presentation | An invitation to a dinner | A travel booking", 3, "main_idea", "mmn-", "Đặt vé cho chuyến đi Singapore."],
    ["What does the speaker recommend?", "Staying with a colleague | Traveling a day earlier | Taking the train | Canceling a meeting", 1, "detail", "n-nn", "Đi sớm một ngày, vào Chủ nhật, để tiết kiệm."],
    ["What will happen if Beatrice does not call back?", "The first flight will be booked. | The trip will be canceled. | The speaker will send an e-mail. | The hotel will charge a fee.", 0, "detail", "-mnm", "\"If I don't hear from you, I'll book the original one.\""],
  ]),
  talk("p4-85", `
Woman: And now for business news. The clothing company Lindqvist has announced that it will close twelve of its smaller shops by the end of the year. At the same time, it's going to open three large stores in shopping centers outside the city. A spokesperson said that customers want more choice and easier parking. About ninety people work in the shops that are closing. According to the company, all of them will be offered positions in the new stores. The mayor has invited the company's director to a meeting next week to talk about the empty buildings in the center.`, [
    ["What is the report mainly about?", "A fashion show | Changes at a company | A new parking area | An election for mayor", 1, "main_idea", "n-mm", "Công ty đóng mười hai cửa hàng nhỏ, mở ba cửa hàng lớn."],
    ["What will happen to the employees?", "They will lose their jobs. | They will be trained in the city. | They will be offered other work. | They will receive higher pay.", 2, "detail", "nm-n", "\"All of them will be offered positions in the new stores.\""],
    ["What will probably be discussed next week?", "Unused buildings | Clothing prices | Traffic problems | Opening hours", 0, "inference", "-mnn", "\"To talk about the empty buildings in the center.\""],
  ]),
  talk("p4-86", `
Man: Before you go to lunch, I have some information about this afternoon. The workshop on contracts was going to be led by Ms. Adler, but she's been called to a meeting with the ministry. Her colleague Mr. Boateng will take her place. He wrote the handout that you have in your folders, so you're in good hands. Because he has to come from the other side of the city, we'll begin at two fifteen instead of one thirty. Please use the extra time to read the example on page six. He's going to ask you what's wrong with it, and I'm told that he likes to choose people in the back row.`, [
    ["Why has the workshop leader been changed?", "Ms. Adler is ill. | Ms. Adler has another meeting. | Mr. Boateng asked for the job. | The topic has been changed.", 1, "detail", "n-nn", "\"She's been called to a meeting with the ministry.\""],
    ["What does the speaker say about Mr. Boateng?", "He works for the ministry. | He has taught for many years. | He will arrive just before lunch today. | He prepared some of the material.", 3, "detail", "mnm-", "\"He wrote the handout that you have in your folders.\""],
    ["What are listeners asked to do before two fifteen?", "Read a page | Change their seats | Write a contract | Return their folders", 0, "next_action", "-mmm", "\"Please use the extra time to read the example on page six.\""],
  ]),
  talk("p4-87", `
Woman: Are you spending too much time on paperwork? For most small companies, the answer is yes. On average, owners lose one full day a week to bills, receipts and tax forms. With Ledgerly, you take a photograph of a receipt, and the program does the rest. It reads the amount, puts it in the right place and reminds you when a payment is due. More than eight thousand businesses already use it, from bakeries to building companies. Try it free for thirty days. You don't have to give us a card number, and you can stop at any time.`, [
    ["What is being advertised?", "A camera | A bakery | An accounting program | A course in photography", 2, "main_idea", "mm-m", "Phần mềm xử lý hóa đơn, thuế và thanh toán."],
    ["Who is the product most likely for?", "Owners of small businesses | Tax lawyers | Professional photographers | University students", 0, "inference", "-nmn", "\"For most small companies, the answer is yes.\""],
    ["What does the speaker say about the trial?", "It lasts one week. | It requires no card details. | It is only for new companies. | It includes a printed guide.", 1, "detail", "n-nn", "\"You don't have to give us a card number.\""],
  ]),
  talk("p4-88", `
Man: Good evening, and welcome to the annual dinner of the Hotel Managers' Association. Tonight we're honoring somebody who has changed the way that many of us work. When Teresa Blum became manager of the Hotel Astor, guests waited an average of nine minutes to check in. She didn't hire more people. She simply walked through the front door every morning with a suitcase, and asked herself what was annoying. Today the wait is under two minutes, and forty other hotels have copied her ideas. Teresa, before you come up here, let me say that I've put a very small suitcase next to your chair. It's yours to keep.`, [
    ["What is the purpose of the talk?", "To open a new hotel | To train some hotel managers | To introduce an award winner | To explain a menu", 2, "main_idea", "mm-n", "\"Tonight we're honoring somebody ...\""],
    ["How did Ms. Blum improve her hotel?", "By looking at it as a guest would | By hiring more staff | By lowering the prices | By buying new furniture for the lobby", 0, "detail", "-mnn", "Sáng nào cô cũng xách vali đi qua cửa trước như một vị khách."],
    ["What does the speaker say about other hotels?", "They are more expensive. | They have longer waiting times. | They will close this year. | They have used Ms. Blum's ideas.", 3, "detail", "nmn-", "\"Forty other hotels have copied her ideas.\""],
  ]),
  talk("p4-89", `
Woman: Good morning, team. As you can see on the schedule, we have four deliveries today. I need to change one thing. The customer in Marston called last night. Their loading area is being used for a fire drill until noon, so we can't go there first. We'll swap that delivery with the last one. Everything else stays the same. Please check that the boxes for the hospital are next to the door of the truck, because they come off first now. And take the blue folder with you. The hospital won't accept anything without the signed forms.`, [
    ["Look at the graphic. Which delivery will be made first?", "Marston Office Park | Northgate School | Bell Street Library | St. Anne's Hospital", 3, "graphic", "mmm-", "Đổi chỗ chuyến đầu (Marston) với chuyến cuối (bệnh viện): bệnh viện giao đầu tiên.", 3],
    ["Why can the Marston delivery NOT be made early?", "The road is closed. | An area will be in use. | The boxes are not ready. | The customer is on vacation.", 1, "detail", "n-nn", "Khu bốc dỡ dùng để diễn tập chữa cháy đến trưa."],
    ["What must the listeners take to the hospital?", "Some signed documents | A map | A blue uniform | Some extra empty boxes", 0, "detail", "-nmm", "\"The hospital won't accept anything without the signed forms.\""],
  ], "Today's Deliveries\n8:30 Marston Office Park\n10:00 Northgate School\n11:30 Bell Street Library\n2:00 St. Anne's Hospital"),
  talk("p4-90", `
Man: Thank you all for coming. As shop managers, you've seen the sales for the first quarter, but let me show you this chart. Three of our regions are doing better than we'd planned. The fourth isn't, and I want to talk about why. It has nothing to do with the staff. In February, the road in front of our largest store there was closed for five weeks. Customers simply couldn't reach us. The road opened again on the second of April, and sales have already started to recover. So I'm not going to change the plan for that region. Instead, I'd like the other three to tell us what's worked for them.`, [
    ["Who are the listeners?", "Road workers | Bank employees | Store managers | New customers", 2, "place_role", "mn-m", "\"As shop managers, you've seen the sales for the first quarter.\""],
    ["Look at the graphic. Which region is the speaker concerned about?", "North | East | South | West", 1, "graphic", "m-mm", "Chỉ miền Đông bán thấp hơn kế hoạch.", 2],
    ["What does the speaker say about the plan for that region?", "It will stay the same. | It was too difficult. | It will be sent to the staff. | It has been lost.", 0, "detail", "-nmn", "\"I'm not going to change the plan for that region.\""],
  ], "First-Quarter Sales (compared with plan)\nNorth: +6%\nEast: -11%\nSouth: +4%\nWest: +9%"),
];
