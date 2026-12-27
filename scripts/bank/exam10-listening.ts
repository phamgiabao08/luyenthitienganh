import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam10Part1 = [
  creditedPhoto("55", "57", ["The participants are leaving the room.", "A man is speaking to a group of people.", "Laptops are being placed in a cabinet.", "A plant is being watered by a man."], 1, "people_things", 1,
    "Người đàn ông đứng nói trước nhóm người đang ngồi. Chậu cây ở phía sau, không ai tưới."),
  creditedPhoto("56", "58", ["He is moving a sofa across the room.", "He is tying his shoelaces.", "He is hanging a picture on the wall.", "He is looking at his phone."], 3, "one_person", 1,
    "Anh ngồi trên sofa, mắt nhìn điện thoại. Bức tường phía sau trống, không ai treo tranh."),
  creditedPhoto("57", "59", ["He is taking a photograph.", "He is cleaning a pair of glasses.", "He is zipping up his jacket.", "He is packing a camera into a bag."], 0, "one_person", 1,
    "Anh đưa máy ảnh lên mắt để chụp. Không thấy túi hay cặp kính nào."),
  creditedPhoto("58", "60", ["Some dishes are piled up in the sink.", "A refrigerator door has been left open.", "There are cabinets above the stove.", "A floor is being swept with a broom."], 2, "things", 2,
    "Tủ gỗ gắn phía trên bếp. Bồn rửa trống, tủ lạnh đóng và không có người quét nhà."),
  creditedPhoto("59", "61", ["Some people are riding horses on a beach.", "A horse is standing in front of a carriage.", "A wheel is being removed from a cart.", "A farmer is feeding some animals."], 1, "people_things", 2,
    "Con ngựa đứng trước một chiếc xe ngựa trên phố. Không ai cưỡi ngựa, tháo bánh xe hay cho ăn."),
  creditedPhoto("60", "62", ["A cup is next to a teapot.", "Tea is being poured into a glass.", "The teapot is hanging on a hook.", "A tray is covered with sandwiches."], 0, "things", 1,
    "Tách trà đặt cạnh ấm trà màu đen. Không ai đang rót và ấm đặt trên bàn, không treo."),
];

export const exam10Part2 = [
  p2("p2-226", "When does the warranty on this machine expire?", ["At the end of next year.", "The empire lasted for centuries.", "By the machine in the corner."], 0, ["wh_when"],
    "Hỏi thời điểm hết bảo hành. (B) dùng \"empire\" gần âm với \"expire\"."),
  p2("p2-227", "Who's replacing the filters in the ventilation system?", ["It's a very quiet place.", "An outside contractor.", "Twice a year, at least."], 1, ["wh_who"],
    "Hỏi người làm. (A) dùng \"place\" gần âm với \"replacing\", (C) trả lời mức độ thường xuyên."),
  p2("p2-228", "Where should I send the signed contract?", ["The sign is above the door.", "Before the end of the week.", "To our office in Lisbon."], 2, ["wh_where"],
    "Hỏi nơi gửi. (A) dùng \"sign\" với nghĩa biển hiệu, (B) trả lời thời hạn."),
  p2("p2-229", "Why is the lobby so crowded today?", ["There's a job fair upstairs.", "It's a hobby of mine.", "Through the main entrance."], 0, ["wh_why"],
    "Nêu lý do đông người. (B) dùng \"hobby\" gần âm với \"lobby\"."),
  p2("p2-230", "How much time do we have left?", ["Turn left at the corner.", "It costs about ninety dollars.", "Fifteen minutes, maybe less."], 2, ["wh_how"],
    "Hỏi thời gian còn lại. (A) dùng \"left\" với nghĩa bên trái, (B) trả lời giá tiền."),
  p2("p2-231", "Has anyone contacted the insurance company?", ["We have plenty of company.", "Ms. Ferro is on the phone with them.", "I'm sure that it's perfectly safe to use."], 1, ["yes_no", "indirect_answer"],
    "Đang gọi cho họ. (A) dùng \"company\" với nghĩa người bầu bạn, (C) dùng \"sure\" gần âm với \"insurance\"."),
  p2("p2-232", "Would you rather present first or last?", ["First, if nobody minds.", "Yes, it's a lovely present.", "It lasts for an hour."], 0, ["choice_question"],
    "Chọn trình bày đầu tiên. (B) dùng \"present\" với nghĩa món quà, (C) dùng \"lasts\" với nghĩa kéo dài."),
  p2("p2-233", "Could you give me a hand with these boxes?", ["The handle came off this morning.", "Both of my hands are clean.", "Of course. Where do they go?"], 2, ["request_offer"],
    "Nhận lời giúp. (A) và (B) dùng \"handle\", \"hands\" với nghĩa khác."),
  p2("p2-234", "The elevator inspection is this afternoon, isn't it?", ["He expects us at noon on Friday.", "No, they moved it to Thursday.", "On the third floor, I think."], 1, ["tag_question"],
    "Đã dời sang thứ Năm. (A) dùng \"expects\" gần âm với \"inspection\"."),
  p2("p2-235", "I can't open the file you sent me.", ["I'll send it in another format.", "The office opens at nine.", "File them by date and by name, please."], 0, ["statement"],
    "Hứa gửi lại dạng khác. (B) và (C) dùng \"open\", \"file\" với nghĩa khác."),
  p2("p2-236", "Don't we need the manager's approval first?", ["He proved it last week.", "She's a very good manager, in my opinion.", "Not for amounts under fifty dollars."], 2, ["negative_question"],
    "Khoản nhỏ thì không cần. (A) dùng \"proved\" gần âm với \"approval\"."),
  p2("p2-237", "What's the new receptionist like?", ["She'd like a cup of tea with some milk.", "Very friendly and well organized.", "At the reception desk."], 1, ["wh_what"],
    "Hỏi tính cách. (A) dùng \"like\" với nghĩa muốn."),
  p2("p2-238", "How did you get to the airport?", ["A colleague dropped me off.", "I got it for my birthday.", "About two hours before the flight."], 0, ["wh_how"],
    "Hỏi phương tiện. (B) dùng \"got\" với nghĩa nhận, (C) trả lời thời gian."),
  p2("p2-239", "Do you have any experience with this software?", ["It was quite an expensive trip.", "The fabric is very soft.", "I used it in my last job."], 2, ["yes_no", "indirect_answer"],
    "Đã dùng ở chỗ làm trước. (A) dùng \"expensive\" gần âm với \"experience\", (B) dùng \"soft\" gần âm với \"software\"."),
  p2("p2-240", "Let's go over the agenda one more time.", ["The game is already over.", "I've made a few changes to it.", "He's a travel agent."], 1, ["statement"],
    "Báo đã sửa vài chỗ trong chương trình họp. (A) dùng \"over\" với nghĩa kết thúc, (C) dùng \"agent\" gần âm với \"agenda\"."),
  p2("p2-241", "Which supplier did we use last time?", ["The one in Rotterdam.", "It was the last time.", "Use the side door, please."], 0, ["wh_what"],
    "Chỉ ra nhà cung cấp. (B) và (C) lặp lại \"last time\", \"use\"."),
  p2("p2-242", "Why don't you take the rest of the day off?", ["She rested for a while.", "Take the second exit.", "I might do that, thanks."], 2, ["request_offer"],
    "Nhận lời đề nghị nghỉ. (A) và (B) dùng \"rested\", \"take\" với nghĩa khác."),
  p2("p2-243", "When will the repairs be finished?", ["It's a pair of gloves.", "The contractor hasn't said.", "With a new coat of white paint."], 1, ["wh_when", "indirect_answer"],
    "Chưa biết khi nào xong. (A) dùng \"pair\" gần âm với \"repairs\"."),
  p2("p2-244", "Is the training session mandatory?", ["Only for new employees.", "The train leaves at six.", "It was a long session."], 0, ["yes_no"],
    "Chỉ bắt buộc với nhân viên mới. (B) dùng \"train\" gần âm với \"training\"."),
  p2("p2-245", "Where's the nearest place to make copies?", ["Two copies of each page.", "A cup of black coffee with sugar, please.", "There's a machine by the stairs."], 2, ["wh_where"],
    "Chỉ máy photocopy cạnh cầu thang. (B) dùng \"coffee\" gần âm với \"copies\"."),
  p2("p2-246", "Who should I give this package to?", ["It was a very kind gift from her.", "Leave it with the front desk.", "It's wrapped in brown paper."], 1, ["wh_who"],
    "Gửi cho quầy lễ tân. (C) nói về gói hàng nhưng không trả lời \"ai\"."),
  p2("p2-247", "Wouldn't it be faster to go by train?", ["Probably, but it costs twice as much.", "He trains three times a week.", "I had a very fast breakfast before the meeting."], 0, ["negative_question"],
    "Nhanh hơn nhưng đắt gấp đôi. (B) dùng \"trains\" với nghĩa tập luyện."),
  p2("p2-248", "What happened to the sign in the parking area?", ["Sign here and here, please.", "In the park across the street.", "The wind blew it down last night."], 2, ["wh_what"],
    "Tối qua gió thổi đổ. (A) dùng \"sign\" với nghĩa ký tên, (B) dùng \"park\" gần âm với \"parking\"."),
  p2("p2-249", "Are you free to talk now, or shall I call later?", ["It's free of charge.", "Give me ten minutes.", "He's called Frederick."], 1, ["choice_question", "indirect_answer"],
    "Mười phút nữa mới rảnh. (A) dùng \"free\" với nghĩa miễn phí, (C) dùng \"called\" với nghĩa tên là."),
  p2("p2-250", "The conference hotel doesn't have a gym.", ["There's one just down the road.", "Jim couldn't come this year.", "I'll confer with my team in the morning."], 0, ["statement"],
    "Chỉ phòng tập gần đó. (B) dùng \"Jim\" đồng âm với \"gym\", (C) dùng \"confer\" gần âm với \"conference\"."),
];

export const exam10ShortTraps = `
p1-55 a-aa
p1-56 aaa-
p1-57 -aaa
p1-58 dd-a
p1-59 a-aa
p1-60 -ado
p2-226 -sr
p2-227 s-t
p2-228 rt-
p2-229 -st
p2-230 rt-
p2-231 r-s
p2-232 -rr
p2-233 sr-
p2-234 s-t
p2-235 -rr
p2-236 sr-
p2-237 r-l
p2-238 -rt
p2-239 ss-
p2-240 r-s
p2-241 -rr
p2-242 rr-
p2-243 s-l
p2-244 -sr
p2-245 rs-
p2-246 r-l
p2-247 -rr
p2-248 rs-
p2-249 r-r
p2-250 -ss`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam10Listening = [
  // ---------- Part 3 ----------
  talk("p3-118", `
Woman: Good morning, Harlow Printing. How can I help you?
Man: Hi, this is Dennis Cole from Cole and Partners. We ordered five hundred business cards last week, and I've just noticed that our telephone number has changed.
Woman: Let me check. Your cards are going to be printed this afternoon, so you've called just in time.
Man: That's a relief. Could I e-mail you the new number?
Woman: Yes, please, and send it before noon. I'll show you a sample before we print anything.
Man: Perfect. Can I still collect them on Friday?
Woman: Yes, that won't change.`, [
    ["Why is the man calling?", "To complain about a late delivery | To correct some information | To ask for more cards | To pay an invoice", 1, "main_idea", "n-mn", "Số điện thoại trên danh thiếp đã đổi."],
    ["What does the woman say about the order?", "It has not been printed yet. | It was sent this morning. | It will cost more than expected. | It has to be picked up on Friday.", 0, "detail", "-nnm", "\"Your cards are going to be printed this afternoon.\""],
    ["What will the woman show the man?", "A price list | A new design for a logo | A map of the building | An example of the product", 3, "next_action", "nnn-", "\"I'll show you a sample before we print anything.\""],
  ]),
  talk("p3-119", `
Man: Olga, I've been reading the exit interviews from last year. Eleven people left the company, and seven of them gave the same reason.
Woman: Was it the salary?
Man: No, the travel time. Most of them live on the north side, and it takes over an hour to get here.
Woman: We could let people work from home two days a week.
Man: That would help. I was also thinking about a company bus from the north station.
Woman: Buses are expensive. Let's try the first idea for three months, and then look at the numbers.
Man: Fine. I'll write a proposal for the board.`, [
    ["What are the speakers mainly discussing?", "Why employees have left | How to hire more drivers | Where to build a new office | When to raise salaries", 0, "main_idea", "-mnm", "Bàn về lý do mười một người nghỉ việc."],
    ["What does the woman suggest?", "Renting a bus for the staff | Moving to the north side | Allowing people to work at home | Paying for train tickets", 2, "detail", "mm-n", "\"We could let people work from home two days a week.\""],
    ["What will the man do?", "Interview some employees | Compare bus prices | Speak at a station | Prepare a document", 3, "next_action", "mmn-", "\"I'll write a proposal for the board.\""],
  ]),
  talk("p3-120", `
Woman: Excuse me, I bought this coat here on Monday, and the zipper's already broken.
Man: I'm very sorry. Do you have your receipt with you?
Woman: Yes, here it is.
Man: Thank you. I can exchange it for a new one, but we've sold out of this color. We have it in gray and in dark green.
Woman: Hmm, I really wanted the blue. Could it be repaired?
Man: Of course. Our tailor can put in a new zipper at no cost. It'll take two days.
Woman: Let's do that, then. I'll come back on Saturday.`, [
    ["What is the problem?", "A coat is the wrong size. | A receipt for a coat is missing. | A part of a coat is damaged. | A store is closing early.", 2, "main_idea", "nm-n", "\"The zipper's already broken.\""],
    ["Why does the woman NOT want an exchange?", "Her favorite color is not available. | The new coats are more expensive. | She does not have enough time. | She prefers to look in a different store.", 0, "detail", "-nnn", "Cô muốn màu xanh dương mà cửa hàng hết."],
    ["What does the man offer?", "A gift card for another item | A free repair | A discount on a gray coat | A delivery to her home", 1, "next_action", "n-mn", "\"Our tailor can put in a new zipper at no cost.\""],
  ]),
  talk("p3-121", `
Man: Thanks for meeting me, Dr. Suzuki. Your research on batteries is exactly what our company needs.
Woman: That's kind of you. What did you have in mind?
Man: We'd like to pay for two more years of your work. In return, we'd be the first to use the results.
Woman: It's an interesting offer. But I'd still want to publish what we find.
Man: Of course. We'd only ask you to wait six months before you do.
Woman: I'd have to discuss that with the university. Could you put the main points in writing?
Man: You'll have them by Wednesday.`, [
    ["What does the man want to do?", "Buy some batteries | Study at a university | Support some research | Publish a book", 2, "main_idea", "mm-m", "\"We'd like to pay for two more years of your work.\""],
    ["What does the woman want to be able to do?", "Work from another country | Hire two more assistants | Use the company's laboratory | Make her results public", 3, "detail", "nnn-", "\"I'd still want to publish what we find.\""],
    ["What will the man do by Wednesday?", "Send a written summary | Visit the university | Pay for some equipment | Read a research paper", 0, "next_action", "-mnn", "\"Could you put the main points in writing?\""],
  ]),
  talk("p3-122", `
Woman: Hi, Oliver. Are you still using meeting room two?
Man: We're nearly finished. We need another ten minutes. Why?
Woman: I have a video call with the Seoul office at three, and the camera in the other room isn't working.
Man: Oh, then please take this one. We can finish in the cafeteria.
Woman: Are you sure? I don't want to throw you out.
Man: It's no problem at all. We've already looked at the slides, so we don't need the screen anymore.
Woman: Thank you so much. I owe you a coffee.`, [
    ["What does the woman need to do at three o'clock?", "Repair a camera | Take part in a call | Meet a visitor from Seoul | Give the man some slides", 1, "detail", "m-mm", "\"I have a video call with the Seoul office at three.\""],
    ["Why does the woman need this room?", "The other room has a technical problem. | It is the largest room in the building. | It is close to the cafeteria. | She left something in it.", 0, "detail", "-nmn", "\"The camera in the other room isn't working.\""],
    ["What does the man say he will do?", "Cancel his meeting | Ask for a technician | Buy the woman a coffee | Continue in another place", 3, "next_action", "nnm-", "\"We can finish in the cafeteria.\""],
  ]),
  talk("p3-123", `
Man: Hello, I'd like some information about your evening courses. I work for a shipping company, and I need to improve my Spanish.
Woman: We have a business Spanish course that starts on the twelfth. It's on Mondays and Wednesdays, from seven to nine.
Man: Wednesdays are difficult. I often have to stay late.
Woman: In that case, we record every lesson. You could watch the ones you miss at home.
Man: That's useful. Is there a test at the end?
Woman: There is, and you'll get a certificate if you pass. Many companies pay for the course if you show it to them.
Man: I'll ask my boss tomorrow.`, [
    ["Why does the man want to take a course?", "He is moving to Spain. | He needs a language for work. | He wants to change careers. | He has to pass a test in May.", 1, "main_idea", "n-nm", "Anh làm công ty vận tải và cần giỏi tiếng Tây Ban Nha hơn."],
    ["What does the woman say about the lessons?", "They are for beginners only. | They take place at the man's office. | They can be watched later. | They end at eight o'clock.", 2, "detail", "nn-n", "\"We record every lesson.\""],
    ["What will the man ask his boss about?", "Leaving early on Mondays | Taking a longer vacation | Traveling to a branch office | Paying for the course", 3, "inference", "mnn-", "Nhiều công ty chi trả học phí, nên anh sẽ hỏi sếp.", 2],
  ]),
  talk("p3-124", `
Woman: How did the visit to the new supplier go, Martin?
Man: Better than I expected. The factory's clean, the machines are modern, and they can produce forty thousand bottles a week.
Woman: That's twice what we need.
Man: Which means that they won't have a problem in the summer, when our orders go up.
Woman: And the price?
Man: Three percent higher than our present supplier. But they'd deliver every day, so we wouldn't have to rent the second warehouse.
Woman: That would save us much more than three percent. Let's order a small amount first and test the quality.`, [
    ["What did the man recently do?", "He toured a factory. | He rented a warehouse. | He repaired some machines. | He lowered some prices.", 0, "detail", "-mmm", "Anh vừa đi thăm nhà cung cấp mới."],
    ["What does the woman think is an advantage of the new supplier?", "Its bottles are lighter. | Its prices are lower. | A building would no longer be needed. | It is located closer to the company's office.", 2, "inference", "nm-n", "Giao hằng ngày nên không phải thuê kho thứ hai.", 2],
    ["What does the woman suggest?", "Signing a contract immediately | Visiting the factory again | Asking for a lower price | Beginning with a small order", 3, "next_action", "nnm-", "\"Let's order a small amount first and test the quality.\""],
  ]),
  talk("p3-125", `
Man: Good news. The city has approved our plans for the rooftop garden.
Woman: At last! When can the builders start?
Man: In the first week of May. But there's one condition. We have to put up a higher fence, because of the school next door.
Woman 2: That will change the budget. I'd planned for one meter twenty.
Man: How much more would it be?
Woman 2: Around two thousand dollars, I'd guess. I can have an exact figure tomorrow.
Woman: We could leave out the fountain. Nobody was very excited about it anyway.
Man: Good idea. That would more than cover it.`, [
    ["What does the man announce?", "A school is moving. | A builder has been chosen. | A project has been approved. | A garden is open to the public.", 2, "main_idea", "mm-m", "\"The city has approved our plans.\""],
    ["What must be changed?", "The height of a fence | The date of an opening | The color of a roof | The size of a school", 0, "detail", "-mnm", "\"We have to put up a higher fence.\""],
    ["How will the speakers probably save money?", "By using fewer plants | By not building a fountain | By starting work in the summer | By hiring a cheaper company", 1, "inference", "n-nn", "\"We could leave out the fountain.\""],
  ]),
  talk("p3-126", `
Woman: Leon, did you see the message from the airline? They've canceled our flight on Thursday because of the strike.
Man: I did. I've been on the phone with them for an hour. They can put us on a flight on Friday evening.
Woman: Our presentation is on Friday morning.
Man: I know. So I looked at the trains. There's one at six on Thursday that gets us there by eleven at night.
Woman: Five hours. We could at least practice on the way.
Man: That's what I thought. Shall I book it? There are only four seats left in our class.
Woman: Yes, right now, please.`, [
    ["What is the speakers' problem?", "They missed a flight. | They lost their tickets. | They cannot fly as planned. | They forgot about a presentation.", 2, "main_idea", "mn-m", "Chuyến bay thứ Năm bị hủy do đình công."],
    ["What does the woman mean when she says, \"Our presentation is on Friday morning\"?", "The offer of a later flight does not help. | The presentation should be shorter. | She has already finished her slides. | She will travel to the presentation without the man.", 0, "speaker_intent", "-nnn", "Chuyến tối thứ Sáu thì quá muộn, vì sáng đã phải thuyết trình.", 2],
    ["What will the man do next?", "Call the airline again | Practice a speech | Change the date of a meeting | Reserve some train seats", 3, "next_action", "mmn-", "\"Shall I book it?\" - \"Yes, right now, please.\""],
  ]),
  talk("p3-127", `
Man: Good afternoon. I have an appointment with Ms. Lindgren in the legal department. My name is Farid Azimi.
Woman: Welcome, Mr. Azimi. She's expecting you, but her department moved last week. I'll give you a copy of the new plan.
Man: Thank you. So she's not on the second floor anymore?
Woman: No, legal is now next to the library, at the end of the corridor. You'll need this visitor's badge to open the door.
Man: Should I give it back when I leave?
Woman: Yes, please, just drop it in the box by the exit. And you can leave your suitcase here with me.`, [
    ["Who most likely is the man?", "A new employee | A visitor | A librarian | A security guard", 1, "place_role", "n-mn", "Anh có hẹn và nhận thẻ khách."],
    ["Look at the graphic. In which room is the legal department now?", "Room 310 | Room 320 | Room 330 | Room 340", 3, "graphic", "mmm-", "Cạnh thư viện (330) và ở cuối hành lang: phòng 340.", 3],
    ["What does the woman offer to do?", "Look after some luggage | Call Ms. Lindgren | Walk with the man to the library | Print a new badge", 0, "next_action", "-mmm", "\"You can leave your suitcase here with me.\""],
  ], "Third Floor (from the elevator)\nRoom 310: Finance\nRoom 320: Printing\nRoom 330: Library\nRoom 340: (new)"),
  talk("p3-128", `
Woman: I'd like to order lunch for a meeting tomorrow. There'll be ten of us.
Man: Great. We have four lunch boxes. Here's the list with the prices.
Woman: Two people are vegetarians, so I'll need two of the ones with cheese. The others can have the same thing. Not fish, please. It smells up the room.
Man: How about chicken, then? It's our most popular one.
Woman: Perfect. We'll take eight of those. Could you bring them at a quarter to twelve?
Man: No problem. Delivery's free for orders over eighty dollars, so you won't have to pay for that.
Woman: Wonderful. Please send the bill to the office.`, [
    ["What is the woman planning?", "A birthday party | A cooking class | A trip to a restaurant | A business meeting", 3, "main_idea", "nnm-", "\"I'd like to order lunch for a meeting tomorrow.\""],
    ["Look at the graphic. How much does each of the eight boxes cost?", "$11 | $12 | $14 | $9", 1, "graphic", "m-mm", "Tám hộp gà, mỗi hộp 12 đô la.", 2],
    ["What does the man say about the delivery?", "There will be no charge for it. | It will arrive after noon. | It is only for large offices. | It must be paid in cash.", 0, "detail", "-nnn", "Đơn trên tám mươi đô la được miễn phí giao."],
  ], "Lunch Boxes\nCheese and tomato: $9\nEgg salad: $11\nChicken and rice: $12\nGrilled fish: $14"),
  talk("p3-129", `
Man: Have you seen the timetable for the software training? Everybody has to take one of the four sessions.
Woman: I have. I'd like to go to the first one, but I'm meeting a customer that morning.
Man: And I'm away on Thursday and Friday.
Woman: So if we want to go together, there's only one possibility.
Man: It's in the evening, though. Does that suit you?
Woman: It's fine. My husband can pick up the children that day. They serve sandwiches, don't they?
Man: I believe so. I'll sign us both up. There are only a few places left.`, [
    ["What are the speakers trying to do?", "Choose a training session | Plan a customer's visit | Order sandwiches for a group | Learn a language", 0, "main_idea", "-mmn", "Tìm buổi tập huấn cả hai cùng đi được."],
    ["Look at the graphic. When will the speakers attend the training?", "On Tuesday morning | On Wednesday evening | On Thursday afternoon | On Friday morning", 1, "graphic", "m-mm", "Cô bận sáng thứ Ba, anh vắng thứ Năm và thứ Sáu: chỉ còn tối thứ Tư.", 2],
    ["What does the woman say about her husband?", "He will attend, too. | He works in the evenings. | He will collect their children. | He knows the software well.", 2, "detail", "nn-n", "\"My husband can pick up the children that day.\""],
  ], "Software Training\nTuesday 9:00–11:00\nWednesday 5:30–7:30\nThursday 1:00–3:00\nFriday 9:00–11:00"),
  talk("p3-130", `
Woman: The hotel has sent us the bill for the conference, and it's higher than the price that they quoted.
Man: Really? What's different?
Woman: The rooms and the hall are right. But look at the line for coffee breaks. We asked for two a day, and they've charged us for three.
Man: That must be a mistake. I was there on both days, and there were definitely only two.
Woman: I still have the original offer. I'll send it to them and ask for a new bill.
Man: And check the parking, too. They told me that it was included.
Woman: You're right. That line shouldn't be there at all.`, [
    ["What are the speakers discussing?", "A hotel reservation | An error in a bill | A list of participants | A plan for a break room", 1, "main_idea", "m-nm", "Hóa đơn khách sạn cao hơn báo giá."],
    ["Look at the graphic. Which amount should be completely removed?", "$2,400 | $1,500 | $540 | $160", 3, "graphic", "mmm-", "Tiền đỗ xe 160 đô la vốn đã gồm trong giá.", 3],
    ["What will the woman send to the hotel?", "An earlier document | A payment | A list of complaints | A photograph of a room", 0, "next_action", "-mnn", "\"I still have the original offer. I'll send it to them.\""],
  ], "Hotel Bill\nRooms: $2,400\nConference hall: $1,500\nCoffee breaks: $540\nParking: $160"),

  // ---------- Part 4 ----------
  talk("p4-91", `
Man: Good morning, passengers. This is your conductor speaking. We're sorry to tell you that this train will end at Milton today and not at Port Hayes. A tree has fallen on the line after last night's storm. Buses will be waiting in front of Milton station to take you the rest of the way. The trip by bus takes about thirty-five minutes. If you have to catch the ferry at Port Hayes, please speak to me as I come through the train. The ferry company knows about the delay, but I need to tell them how many of you there are.`, [
    ["What is the announcement mainly about?", "A change to a route | A new ferry service | A lost ticket | A station that is being rebuilt", 0, "main_idea", "-mnm", "Tàu dừng ở Milton thay vì Port Hayes."],
    ["What will be provided at Milton?", "Hotel rooms for the night | Free meals | Taxis to the ferry | Transportation by bus", 3, "detail", "nnm-", "\"Buses will be waiting in front of Milton station.\""],
    ["Who should talk to the speaker?", "Passengers with heavy luggage | Passengers who are taking a ferry | Passengers without a ticket | Passengers who do not feel very well", 1, "next_action", "n-nn", "\"If you have to catch the ferry ... please speak to me.\""],
  ]),
  talk("p4-92", `
Woman: Hello, Mr. Brandt. It's Felicity from Oakwood Realty. I have some news about the office on Bridge Street. The owner has accepted your offer, but she'd like you to sign the lease by Friday instead of the end of the month. Somebody else is interested, and he's ready to pay for a whole year in advance. I've sent the papers to your e-mail address. If you have any questions about them, our lawyer can call you tomorrow. Please let me know today whether Friday is possible. My number is on the first page of the document.`, [
    ["What is the message about?", "A repair to an office | A job at a law firm | A rental agreement | A bridge that is closed", 2, "main_idea", "mm-m", "Chủ nhà đồng ý cho thuê văn phòng phố Bridge."],
    ["Why does the owner want to act quickly?", "Another person wants the property. | She is moving to another city. | The price of offices will go up soon. | The building will be sold.", 0, "detail", "-nnn", "\"Somebody else is interested.\""],
    ["What is Mr. Brandt asked to do today?", "Pay for a year | Visit the office again | Call a lawyer | Reply to the speaker", 3, "next_action", "mmm-", "\"Please let me know today whether Friday is possible.\""],
  ]),
  talk("p4-93", `
Man: Thank you for joining this webinar on safe lifting. Every year, back injuries cost companies in this country millions of dollars, and most of them could be avoided. In the next forty minutes, I'll show you three simple techniques. You don't need any equipment, but you should have enough space to stand up. I'm a physiotherapist, and I've worked with warehouse teams for fifteen years. If you have a question, please type it in the box on the right. I'll answer all of them at the end. Now, would everybody please push their chairs back?`, [
    ["What is the topic of the webinar?", "Buying warehouse equipment | Saving energy | Designing office chairs | Preventing injuries", 3, "main_idea", "mnm-", "\"Safe lifting\", tránh chấn thương lưng."],
    ["What is the speaker's profession?", "He is a health specialist. | He is a warehouse manager. | He is an insurance agent. | He is a furniture designer.", 0, "place_role", "-mnn", "\"I'm a physiotherapist.\""],
    ["How should listeners ask questions?", "By raising a hand | By sending an e-mail | By writing in a box | By calling after the webinar", 2, "detail", "nn-n", "\"Please type it in the box on the right.\""],
  ]),
  talk("p4-94", `
Woman: Before we open the doors, let me go over today's plan. We expect about four hundred visitors at our stand, which is twice as many as yesterday. Hugo and Mei, please stay near the entrance and hand out the bags. Everybody else, talk to people, but don't talk too long. Five minutes each. If somebody wants to place a large order, bring them to me. We ran out of brochures yesterday afternoon, so I had another thousand printed overnight. They're under the table. And please drink some water. It gets very warm in here after eleven.`, [
    ["Where most likely are the listeners?", "At a trade fair | At a bookstore | At a restaurant | At a printing company", 0, "place_role", "-nnm", "\"Visitors at our stand\", phát túi và tờ giới thiệu."],
    ["What should listeners do with customers who want to order a lot?", "Give them a discount | Take them to the speaker | Offer them some water | Ask them to come back later", 1, "detail", "n-mn", "\"Bring them to me.\""],
    ["What problem did the group have yesterday?", "There were too few visitors. | The doors opened late. | Some material was used up. | A table was broken.", 2, "detail", "nm-m", "\"We ran out of brochures yesterday afternoon.\""],
  ]),
  talk("p4-95", `
Man: And in local news, the Eastbrook public library will stay open until midnight from next Monday. The change was suggested by students at the nearby technical college, who said that they had nowhere quiet to study in the evenings. The city will pay two security guards, and the college will provide free coffee. The longer hours are a test that will run until the end of June. "If the seats are full, we'll continue," said library director Joan Whitaker. If they aren't, the library will go back to closing at eight. The children's section will still close at six.`, [
    ["What is the news report about?", "A new college building | Longer opening hours | A lack of security guards | A coffee shop for students", 1, "main_idea", "m-mm", "Thư viện mở cửa đến nửa đêm."],
    ["Who first asked for the change?", "The city council | Some librarians | Parents of young children | Local students", 3, "detail", "mmn-", "\"Suggested by students at the nearby technical college.\""],
    ["What will happen if few people come?", "The library will return to its old schedule. | The coffee will no longer be free. | The children's section will be moved. | The library will hire a new director.", 0, "detail", "-mmn", "\"The library will go back to closing at eight.\""],
  ]),
  talk("p4-96", `
Woman: Hi, everyone. I know that you were hoping to hear about the new office today. I'm afraid that I still can't tell you the address, because the contract hasn't been signed. What I can tell you is this. It's within ten minutes of a subway station, every team will have its own room, and there will be a proper kitchen. I've seen the kitchen. You'll be happy. We'll have a meeting as soon as everything is official, which should be by the end of next week. Until then, please don't believe everything that you hear by the coffee machine.`, [
    ["Why can the speaker NOT give the address?", "She has forgotten it. | An agreement is not final yet. | The building has no number. | The staff did not ask for it.", 1, "detail", "n-nn", "\"The contract hasn't been signed.\""],
    ["What does the speaker say about the new office?", "It is above a restaurant. | It is smaller than the present one. | It is near public transportation. | It has only one meeting room.", 2, "detail", "nn-n", "\"Within ten minutes of a subway station.\""],
    ["What does the speaker imply when she mentions the coffee machine?", "Employees are spreading rumors. | The machine will be replaced. | Breaks should be shorter. | The kitchen is too small.", 0, "speaker_intent", "-mnm", "Đừng tin mọi lời đồn bên máy pha cà phê.", 2],
  ]),
  talk("p4-97", `
Man: Does your company still send paper invoices? Then you're paying more than you think. Paper, printing, envelopes and stamps add up to almost four dollars for every invoice. With Billwise, you send it with one click, and it costs you eleven cents. Your customers can pay directly from the e-mail, and most of them pay eight days faster. Our program works with all common accounting systems, and our support team will help you to move your data. This month, we're also offering a free one-hour consultation. Visit billwise dot example to choose a time.`, [
    ["What does the speaker say about paper invoices?", "They are easily lost. | They are more secure. | They are expensive. | They are required by law.", 2, "detail", "nn-n", "Gần bốn đô la mỗi hóa đơn."],
    ["What is an advantage of the program?", "Customers usually pay sooner. | It works without a computer. | It prints in color. | It is free for small companies.", 0, "detail", "-nmn", "\"Most of them pay eight days faster.\""],
    ["What can listeners do on the Web site?", "Read customer reviews | Download a printed form | Order envelopes | Schedule a conversation", 3, "next_action", "nmm-", "Chọn giờ cho buổi tư vấn miễn phí một tiếng."],
  ]),
  talk("p4-98", `
Woman: Good evening, and thank you for being here. For those of you who don't know me, I'm Patricia Oyelowo, and I've been the chair of this foundation since it was started nine years ago. In our first year, we gave scholarships to four students. This year, it's sixty-two. One of our first four is with us tonight. Daniel studied engineering, and he has just been made head of a team that builds bridges. He asked whether he could say a few words, and then he told me that he'd prefer to give something back. From next year, he'll be paying for a scholarship himself. Daniel, please come up.`, [
    ["What does the foundation do?", "It builds bridges. | It trains teachers for schools. | It helps people to study. | It repairs old schools.", 2, "main_idea", "mn-n", "Quỹ trao học bổng cho sinh viên."],
    ["What does the speaker say about Daniel?", "He once received a scholarship. | He started the foundation. | He is still a student. | He is looking for a job.", 0, "detail", "-mmn", "\"One of our first four is with us tonight.\""],
    ["What will Daniel do next year?", "Lead the foundation | Move to another country to build bridges | Teach engineering | Give financial support to a student", 3, "detail", "mnm-", "\"He'll be paying for a scholarship himself.\""],
  ]),
  talk("p4-99", `
Man: Good morning, team. We have a busy day at the hotel, so let me go through the rooms. The conference group in the Pine Room needs to be out by eleven, because we have a wedding there in the evening. The kitchen is preparing a lunch for thirty in the Cedar Room. There's one change on the board. The chess club was supposed to be in the Maple Room, but the heating isn't working there. I've put them in the room that's free all day. Please tell them when they arrive, and move the sign. The technician's coming at two to look at the heating.`, [
    ["What will take place in the Pine Room in the evening?", "A wedding | A conference | A chess game | A lunch for thirty people", 0, "detail", "-mmm", "\"We have a wedding there in the evening.\""],
    ["Look at the graphic. Where will the chess club meet?", "In the Maple Room | In the Birch Room | In the Cedar Room | In the Pine Room", 1, "graphic", "m-mm", "Phòng trống cả ngày là Birch.", 2],
    ["What is wrong with the Maple Room?", "It is too small. | Its lights are broken. | It has not been cleaned. | It is too cold.", 3, "inference", "nnn-", "\"The heating isn't working there.\""],
  ], "Rooms Today\nPine Room: Conference (until 11:00), wedding (evening)\nCedar Room: Lunch, 30 guests\nMaple Room: Chess club, 3:00\nBirch Room: (free)"),
  talk("p4-100", `
Woman: Thank you for coming to this meeting. I've looked at how people find our Web site, and I'd like to show you the chart. As you can see, most visitors still come through search engines, and that's not going to change. What worries me is the last line. We send a newsletter every week, and it takes Pavel almost a full day to write. Yet it brings us fewer visitors than anything else. I don't think that the newsletter is bad. I think that we send it to the wrong people. Over the next month, Pavel is going to divide the list into three groups and write something different for each of them.`, [
    ["What is the speaker discussing?", "The cost of a new Web site | The hiring of a writer | The design of a chart for a meeting | The ways people reach a Web site", 3, "main_idea", "mmm-", "\"I've looked at how people find our Web site.\""],
    ["Look at the graphic. Which percentage is the speaker worried about?", "4% | 12% | 23% | 61%", 0, "graphic", "-mmm", "Bản tin mang lại ít khách nhất: 4%.", 2],
    ["What will Pavel do during the next month?", "Stop sending newsletters | Learn more about how search engines work | Write for different groups of readers | Look for new customers", 2, "next_action", "mm-n", "Chia danh sách thành ba nhóm và viết riêng cho từng nhóm."],
  ], "How Visitors Find Us\nSearch engines: 61%\nSocial media: 23%\nOther Web sites: 12%\nNewsletter: 4%"),
];
