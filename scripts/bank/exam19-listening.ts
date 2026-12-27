import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười chín: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam19Part1 = [
  creditedPhoto("109", "111", ["A woman is speaking into a microphone.", "A man is setting up a projector.", "Some people are applauding.", "They're carrying a desk."], 0, "people_things", 1,
    "Người phụ nữ cầm micro nói, người đàn ông đứng sau bục cạnh máy tính. Không ai khiêng bàn hay vỗ tay."),
  creditedPhoto("110", "112", ["Some people are boarding a streetcar.", "A road is being repaired.", "A traffic light is being replaced.", "A streetcar is near an intersection."], 3, "things", 2,
    "Tàu điện ở gần giao lộ có đèn giao thông và vạch kẻ đường. Không thấy ai lên tàu hay sửa đường."),
  creditedPhoto("111", "113", ["Some vegetables are being washed.", "Some food is being stirred in a large pan.", "A pan has been covered with a lid.", "A table is being set for dinner."], 1, "things", 1,
    "Một bàn tay đang đảo rau và thịt trong chảo lớn. Chảo không đậy nắp."),
  creditedPhoto("112", "114", ["One of the backpacks is open.", "Some suitcases are being unloaded.", "Two backpacks are standing side by side.", "A backpack is hanging from a hook."], 2, "things", 1,
    "Hai chiếc ba lô đứng cạnh nhau, đều kéo khóa kín. Trong ảnh không có vali hay móc treo."),
  creditedPhoto("113", "115", ["He's riding a motorcycle.", "He's taking off his helmet.", "He's repairing an engine.", "He's pushing a bicycle up a hill."], 0, "one_person", 1,
    "Người đội mũ bảo hiểm đang lái xe mô tô trên đường. Phía sau có người đứng xem sau hàng rào."),
  creditedPhoto("114", "116", ["He's climbing a tree.", "He's standing in the woods.", "He's sweeping up some leaves.", "He's setting up a tent."], 1, "one_person", 1,
    "Người đàn ông đội mũ len đứng giữa rừng. Lá rụng đầy đất nhưng anh không quét."),
];

export const exam19Part2 = [
  p2("p2-451", "Who ordered the extra paper?", ["In alphabetical order, please.", "It was the design team.", "The newspaper is on the table."], 1, ["wh_who"],
    "Hỏi ai đặt giấy. (A) dùng \"order\" với nghĩa thứ tự, (C) lặp \"paper\" trong \"newspaper\"."),
  p2("p2-452", "Where can I charge my laptop?", ["There's an outlet behind the sofa.", "There's no extra charge for that.", "On top of everything else, it rained."], 0, ["wh_where"],
    "Chỉ chỗ có ổ điện. (B) dùng \"charge\" với nghĩa tính tiền."),
  p2("p2-453", "When did the elevator stop working?", ["At the next bus stop.", "He works on the top floor.", "Shortly after lunch."], 2, ["wh_when"],
    "Hỏi thời điểm thang máy hỏng. (A) dùng \"stop\" với nghĩa trạm xe."),
  p2("p2-454", "Why is Mr. Baptiste leaving the company?", ["He left his umbrella here.", "He's found a position closer to home.", "By the end of next month."], 1, ["wh_why"],
    "Nêu lý do nghỉ việc. (A) dùng \"left\" với nghĩa để quên, (C) trả lời thời gian."),
  p2("p2-455", "How was the seminar on tax law?", ["More interesting than I'd expected.", "We took a taxi to get there.", "In the lower left-hand corner of the page."], 0, ["wh_how"],
    "Nêu nhận xét về buổi hội thảo. (B) dùng \"taxi\" gần âm với \"tax\"."),
  p2("p2-456", "Could you have a look at this contract?", ["She looks rather tired today.", "I'll contact him tomorrow morning.", "Sure, just leave it on my desk."], 2, ["request_offer"],
    "Nhận lời xem giúp. (B) dùng \"contact\" gần âm với \"contract\"."),
  p2("p2-457", "Don't we need a permit to put up the tent?", ["Only if it stays up overnight.", "There were about ten people.", "Smoking isn't permitted here."], 0, ["negative_question"],
    "Chỉ cần giấy phép khi để lều qua đêm. (B) dùng \"ten\" gần âm với \"tent\"."),
  p2("p2-458", "What should I bring to the interview?", ["The view is wonderful from up here.", "A copy of your diploma.", "He brought his brother along."], 1, ["wh_what"],
    "Nêu thứ cần mang. (A) dùng \"view\" lặp âm với \"interview\"."),
  p2("p2-459", "The heating in my office isn't working.", ["She isn't eating anything.", "It's an official document.", "I'll let the janitor know."], 2, ["statement"],
    "Hứa báo người bảo trì. (A) dùng \"eating\" gần âm với \"heating\"."),
  p2("p2-460", "Would you rather meet on Tuesday or on Wednesday?", ["Either day is fine with me.", "The meat is still frozen.", "Yes, I'd like that very much."], 0, ["choice_question"],
    "Ngày nào cũng được. (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-461", "Who's going to train the new cashier?", ["The train was very crowded.", "Eduardo usually does that.", "I'd rather pay in cash."], 1, ["wh_who"],
    "Nêu người hướng dẫn. (A) dùng \"train\" với nghĩa tàu hỏa."),
  p2("p2-462", "Can you call me back in ten minutes?", ["My back still hurts a little.", "He was here just a minute ago.", "I have a meeting until three."], 2, ["request_offer", "indirect_answer"],
    "Bận họp đến ba giờ, tức là không gọi lại ngay được. (A) dùng \"back\" với nghĩa lưng."),
  p2("p2-463", "Is the parking garage open on weekends?", ["Only until six o'clock.", "We went for a walk in the park.", "The weekend was far too short."], 0, ["yes_no"],
    "Có mở nhưng chỉ đến sáu giờ. (B) dùng \"park\" gần âm với \"parking\"."),
  p2("p2-464", "How many copies of the report did you print?", ["At four in the afternoon.", "Twenty, just to be safe.", "The fingerprints were very clear."], 1, ["wh_how"],
    "Hỏi số bản. (C) dùng \"fingerprints\" lặp âm với \"print\"."),
  p2("p2-465", "Do you want some help with those boxes?", ["He's a very helpful person.", "I used to box when I was in college.", "Thanks, but they're not heavy."], 2, ["request_offer"],
    "Từ chối vì thùng nhẹ. (B) dùng \"box\" với nghĩa đấm bốc."),
  p2("p2-466", "The rent includes electricity, doesn't it?", ["Yes, but not the heating.", "She's a trained electrician.", "I'd like a car with four doors."], 0, ["tag_question"],
    "Gồm tiền điện nhưng không gồm tiền sưởi. (B) dùng \"electrician\" gần âm với \"electricity\"."),
  p2("p2-467", "Where did you buy that briefcase?", ["The speech was very brief.", "At a small shop in Florence.", "In case it starts to rain."], 1, ["wh_where"],
    "Hỏi nơi mua. (A) và (C) tách \"briefcase\" thành \"brief\" và \"case\"."),
  p2("p2-468", "When are the test results coming?", ["It's the best coffee in town.", "As a result, we had to wait.", "Any day now."], 2, ["wh_when"],
    "Sắp có trong nay mai. (B) dùng \"result\" với nghĩa vì vậy."),
  p2("p2-469", "Has the projector been repaired?", ["We had to buy a new one.", "The project was approved.", "I bought two pairs of shoes."], 0, ["yes_no", "indirect_answer"],
    "Phải mua máy mới, tức là không sửa được. (B) dùng \"project\" gần âm với \"projector\"."),
  p2("p2-470", "What's wrong with the front door?", ["You're going in the wrong direction.", "The handle is loose.", "Right in front of the bank."], 1, ["wh_what"],
    "Tay nắm cửa bị lỏng. (A) lặp \"wrong\", (C) lặp \"front\"."),
  p2("p2-471", "We're running low on printer ink.", ["I go running every morning.", "The ceiling is rather low.", "There's a new box in the closet."], 2, ["statement"],
    "Chỉ chỗ có hộp mực mới. (A) dùng \"running\" với nghĩa chạy bộ."),
  p2("p2-472", "Which train goes directly to Bergen?", ["The one on track nine.", "He's the new director.", "She was trained as a nurse."], 0, ["wh_what"],
    "Chỉ chuyến ở đường ray số chín. (B) dùng \"director\" gần âm với \"directly\"."),
  p2("p2-473", "Haven't you received my message?", ["She gives an excellent massage.", "My phone has been off all day.", "The reception starts at seven."], 1, ["negative_question", "indirect_answer"],
    "Điện thoại tắt cả ngày, tức là chưa nhận. (A) dùng \"massage\" gần âm với \"message\"."),
  p2("p2-474", "How long have you been with this company?", ["It's about two meters long.", "My sister accompanied me.", "Since I graduated."], 2, ["wh_how"],
    "Hỏi thời gian làm việc. (A) dùng \"long\" với nghĩa chiều dài, (B) dùng \"accompanied\" gần âm với \"company\"."),
  p2("p2-475", "You've met Ms. Thorpe, haven't you?", ["Yes, at last year's convention.", "The meeting lasted an hour.", "It's made of metal, I think."], 0, ["tag_question"],
    "Đã gặp ở hội nghị năm ngoái. (C) dùng \"metal\" gần âm với \"met\"."),
];

export const exam19ShortTraps = `
p1-109 -aaa
p1-110 aaa-
p1-111 a-da
p1-112 do-d
p1-113 -aao
p1-114 a-ao
p2-451 r-r
p2-452 -rs
p2-453 rr-
p2-454 r-t
p2-455 -ss
p2-456 rs-
p2-457 -ss
p2-458 s-r
p2-459 ss-
p2-460 -sy
p2-461 r-s
p2-462 rr-
p2-463 -sr
p2-464 t-s
p2-465 sr-
p2-466 -sl
p2-467 s-s
p2-468 sr-
p2-469 -ss
p2-470 r-r
p2-471 rr-
p2-472 -ss
p2-473 s-s
p2-474 rs-
p2-475 -ss`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam19Listening = [
  // ---------- Part 3 ----------
  talk("p3-235", `
Man: Irina, our old forklift broke down again this morning. That's the fourth time since January.
Woman: Then it's time for a new one. How much would that cost?
Man: About twenty-eight thousand dollars. But the dealer says that we could also rent one for four hundred and fifty a month. Repairs are included.
Woman: That sounds reasonable. How long would we have to keep it?
Man: At least two years. After that, we could buy it at a reduced price.
Woman: I like that idea. Who knows how much space we'll need in two years? Ask them to send us the contract. And what do we do until then?
Man: They've offered to lend us one from tomorrow on.`, [
    ["What is the problem?", "A machine is no longer reliable. | A warehouse is too small. | A contract has expired. | A dealer has raised his prices again.", 0, "main_idea", "-mmm", "Xe nâng hỏng lần thứ tư kể từ tháng Giêng."],
    ["What do the speakers decide to do?", "Have a machine repaired | Buy a new machine | Rent a machine | Move to a larger building", 2, "detail", "mm-m", "\"Ask them to send us the contract\" để thuê xe nâng."],
    ["What has the dealer offered to do?", "Pay for the last repair | Reduce the monthly price | Buy the old forklift | Provide a temporary replacement", 3, "next_action", "mmm-", "Cho mượn một chiếc từ ngày mai."],
  ]),
  talk("p3-236", `
Woman: Mr. Petrov, we've received a letter from the people who live behind our store. They say that our delivery trucks wake them up at five in the morning.
Man: I was afraid of that. But if the trucks come later, the bread won't be on the shelves when we open.
Woman: Couldn't they at least turn off their engines while they're unloading?
Man: That should be possible. And we could put rubber mats on the ramp. The metal carts make more noise than the trucks.
Woman: Good thinking. How soon can you get some?
Man: I saw some at the hardware store. I'll pick them up on my way home.
Woman: Then I'll write back to the neighbors and tell them what we're planning.`, [
    ["What is the letter about?", "A late delivery | Noise in the early morning | The quality of some bread | A lack of parking spaces", 1, "main_idea", "m-mn", "Xe giao hàng làm hàng xóm thức giấc lúc năm giờ sáng."],
    ["What will the man buy?", "Some mats | Some carts | Some shelves | Some engines", 0, "detail", "-mmm", "Thảm cao su trải lên dốc bốc hàng."],
    ["What will the woman do?", "Speak to the drivers | Open the store later | Answer a letter | Visit the neighbors", 2, "next_action", "mm-m", "\"I'll write back to the neighbors.\""],
  ]),
  talk("p3-237", `
Man: I've just spoken to Mrs. Lindgren. She's going to retire at the end of the year, and nobody's taking over her workshop.
Woman: Oh no. Where will we get our gift boxes then? Nobody makes them as beautifully as she does.
Man: I know. I've asked her whether she could make a large number before she stops. She's willing to do two thousand.
Woman: That would last us for about ten months. And after that?
Man: She mentioned a former student of hers, who has a small studio in Denmark. His boxes are said to be just as good.
Woman: Let's ask him for some samples right away. I'd rather know now than next fall.`, [
    ["What are the speakers concerned about?", "Losing a supplier | Paying higher prices | Finding a larger workshop | Training a student", 0, "main_idea", "-nmm", "Người làm hộp quà sắp nghỉ hưu."],
    ["What has Mrs. Lindgren agreed to do?", "Work for another year | Teach a course | Sell her workshop | Produce extra boxes", 3, "detail", "mmm-", "Làm thêm hai nghìn hộp trước khi nghỉ."],
    ["What does the woman suggest?", "Making the boxes themselves | Traveling to Denmark | Requesting some samples | Waiting until next fall", 2, "next_action", "nm-m", "\"Let's ask him for some samples right away.\""],
  ]),
  talk("p3-238", `
Woman: Good evening. My name's Caroline Stern. I have a reservation for three nights.
Man: Good evening, Ms. Stern. I'm terribly sorry, but because of the medical conference, we have more guests than rooms tonight.
Woman: But I made my reservation two months ago!
Man: I know, and it's our mistake. We've reserved a room for you at the Astoria, which is five minutes from here. It's a better hotel than ours, and of course, you won't pay anything for tonight.
Woman: And what about the other two nights?
Man: Tomorrow, there'll be a room for you here, with a view of the lake. A taxi's waiting outside. May I take your suitcase?`, [
    ["What problem does the man mention?", "A reservation was made too late. | A room has not been cleaned. | The hotel is full. | The conference has been canceled.", 2, "main_idea", "mn-m", "Có hội nghị y khoa nên khách nhiều hơn phòng."],
    ["What does the man offer the woman?", "A free night at another hotel | A free dinner at the hotel restaurant | A ticket for the conference | A discount on all three nights", 0, "detail", "-nmm", "Ở khách sạn Astoria tối nay, không phải trả tiền."],
    ["What will the woman most likely do next?", "Call her office | Go to the lake | Speak to the manager | Get into a taxi", 3, "next_action", "nmn-", "\"A taxi's waiting outside.\""],
  ]),
  talk("p3-239", `
Man: We've got a letter from a law firm. It says that our new logo looks too much like the one of a bakery chain in Canada.
Woman: A bakery? But we make garden tools. Nobody would confuse us.
Man: That's what I thought. But they've drawn exactly the same leaf, and they want to sell their products in Europe next year.
Woman: Let me see. You're right, they do look alike. When did they register theirs?
Man: Eight months before us. Our lawyer thinks that we'd probably win, but it could take years.
Woman: I don't want to spend years in court over a leaf. How much would it cost to change it?
Man: We've only printed the catalog so far. If we act now, it won't be expensive.`, [
    ["What type of products does the speakers' company make?", "Baked goods | Kitchen equipment | Garden tools | Sports shoes", 2, "place_role", "mn-n", "\"We make garden tools.\""],
    ["What is the letter about?", "A drawing that looks similar | An unpaid bill | A large order from Canada | A mistake in a catalog", 0, "main_idea", "-nmm", "Biểu tượng có chiếc lá giống của một chuỗi tiệm bánh."],
    ["What does the woman want to avoid?", "A trip to Canada | A long legal dispute | An advertisement in Europe | A higher price for tools", 1, "detail", "m-mn", "\"I don't want to spend years in court over a leaf.\""],
  ]),
  talk("p3-240", `
Woman: Hamid, have the jackets for Norway already left the warehouse?
Man: The truck's being loaded right now. Why?
Woman: Please stop it! The price tags are in euros, but they use a different currency there.
Man: On all eight hundred of them? How did that happen?
Woman: I copied the order for Finland and forgot to change that line. I've only just noticed it.
Man: All right, don't worry. The truck doesn't have to leave until five. If the printer can make new tags by noon, six of us could replace them in the afternoon.
Woman: I'll call the printer right away. And then I'll come down and help, of course.`, [
    ["What is wrong with the jackets?", "They have the wrong labels. | They are the wrong size. | They were sent to Finland. | They have not been paid for.", 0, "main_idea", "-nmn", "Nhãn giá ghi bằng euro trong khi Na Uy dùng tiền khác."],
    ["What caused the mistake?", "A driver was in a hurry. | A printer broke down. | A form was lost. | An old order was copied.", 3, "detail", "mmn-", "Chép đơn của Phần Lan mà quên sửa một dòng."],
    ["What will the woman do first?", "Unload the truck | Make a phone call | Go to the warehouse | Write to the customer", 1, "next_action", "m-mn", "\"I'll call the printer right away.\""],
  ]),
  talk("p3-241", `
Man: Have you seen the forecast for Friday? It's supposed to rain all day. We can't go boating in that.
Woman: What a shame. The whole team was looking forward to it. Could we postpone it?
Woman 2: The boat company would let us change the date for free. But we've told our customers that the office will be closed on Friday. We shouldn't close it a second time.
Man: Then we need something indoors. My sister's team went to a cooking school last month. They made pasta together, and ate it afterward.
Woman: I love that. Would they have space for twenty-two people at such short notice?
Man: I've got the number here. Would you like me to call them?
Woman 2: Please do, and I'll talk to the boat company in the meantime.`, [
    ["What are the speakers discussing?", "A company outing | A business lunch | A customer's visit | A vacation on a lake", 0, "main_idea", "-mmm", "Chuyến đi thuyền của cả nhóm vào thứ Sáu."],
    ["Why do the speakers not want to choose a different day?", "The boats are already reserved. | The office can be closed only once. | The weather will not improve. | The school is open only on Fridays.", 1, "detail", "m-mm", "\"We shouldn't close it a second time.\""],
    ["What will the man do next?", "Cook some pasta | Rent some boats | Check the forecast | Contact a cooking school", 3, "next_action", "mmm-", "Gọi hỏi trường dạy nấu ăn còn chỗ không."],
  ]),
  talk("p3-242", `
Man: Good morning. I own the café on Linden Street. Since the road was closed, hardly anybody comes in at lunchtime.
Woman: I'm sorry about that. The city's replacing the gas pipes, and it'll take another five weeks.
Man: Five weeks! I've already lost about half of my customers.
Woman: There's a fund for businesses in your situation. You'd have to show us your sales figures for the past three months.
Man: I can do that. But what would help me even more is a sign. Most people think that the whole street is blocked.
Woman: That's a good point. You can still get through on foot, can't you? I'll have signs put up at both ends of the street this week.`, [
    ["What problem does the man have?", "His gas has been turned off. | His business has fewer customers. | His café needs repairs. | His rent has been raised.", 1, "main_idea", "m-mn", "Đường bị chặn nên buổi trưa gần như không có khách."],
    ["What does the woman ask for?", "A photograph of the street | A list of customers | Information about sales | A copy of a contract", 2, "detail", "mm-n", "Số liệu bán hàng ba tháng qua để xét hỗ trợ."],
    ["What does the woman promise to do?", "Have some signs put up | Open the street to cars | Finish the work earlier | Visit the café for lunch", 0, "next_action", "-mmm", "Đặt biển ở hai đầu phố trong tuần này."],
  ]),
  talk("p3-243", `
Woman: Crystal Trophies, this is Joanna speaking.
Man: Hello, it's Ray Dunmore from the Chamber of Commerce. We picked up five glass trophies from you yesterday, and the name on one of them is wrong. It says Peter Olson, but it should be Petra Olson.
Woman: Oh dear. Let me look at the order. You're right, that's clearly our mistake.
Man: The ceremony's on Saturday evening. Can you fix it by then?
Woman: We can't change the text once it's been cut into the glass, so we'll have to make a new one. I'll start on it this afternoon.
Man: Thank goodness. Can I collect it on Friday?
Woman: I'll bring it to your office myself. It's the least I can do.`, [
    ["What is the problem?", "A trophy was broken. | A ceremony has been moved. | A name is incorrect. | An order is incomplete.", 2, "main_idea", "mm-n", "Khắc nhầm \"Peter\" thay vì \"Petra\"."],
    ["How will the woman solve the problem?", "By returning the money | By correcting the text | By lending the man a trophy | By making a new trophy", 3, "detail", "nmm-", "Chữ đã khắc vào thủy tinh thì không sửa được."],
    ["What does the woman offer to do on Friday?", "Attend a ceremony | Make a delivery | Open the shop early | Send an invoice", 1, "next_action", "m-nn", "\"I'll bring it to your office myself.\""],
  ]),
  talk("p3-244", `
Man: Have you tried the new program for travel expenses? It took me an hour to enter one train ticket.
Woman: Tell me about it. I was in Lyon for two days, and I've been fighting with it since Monday. It won't accept any receipt that isn't in English.
Man: Really? How did you solve that?
Woman: I haven't. But Gordon in accounting says that we'll go back to the old form until the problems are fixed. We should hear something this week.
Man: Then I'll wait with my hotel bill.
Woman: I would. Just don't lose the receipt. They still want to see the original.`, [
    ["What are the speakers talking about?", "A trip to Lyon | A computer program | A language course | A hotel reservation", 1, "main_idea", "m-mm", "Phần mềm mới để khai chi phí công tác."],
    ["What does the woman mean when she says, \"Tell me about it\"?", "She has had the same experience. | She would like to hear more details. | She does not believe what the man says. | She wants to know how the program works.", 0, "speaker_intent", "-mnm", "Cô cũng vật lộn với nó từ thứ Hai.", 2],
    ["What does the woman advise the man to do?", "Translate his receipts | Call the hotel | Try the program again | Keep the original receipt", 3, "next_action", "mmm-", "\"Just don't lose the receipt.\""],
  ]),
  talk("p3-245", `
Woman: Thank you for coming in, Mr. Abbott. So you'd like to buy a food truck?
Man: That's right. It costs eighteen thousand dollars. I've saved six, so I'd need a loan of twelve.
Woman: Your figures look good. The question is how much you can pay back each month.
Man: In the winter, business will be slow. I wouldn't want to go above three hundred dollars.
Woman: Then there's only one plan that fits. It runs the longest, but you can pay it back earlier at no extra cost.
Man: That's what I was hoping for. What else do you need from me?
Woman: Just a copy of your driver's license. Then we can prepare the papers.`, [
    ["What does the man want to do?", "Start a food business | Repair his truck | Open a savings account | Rent a restaurant", 0, "main_idea", "-mmn", "Mua xe tải bán đồ ăn bằng tiền vay."],
    ["Look at the graphic. Which plan will the man most likely choose?", "Plan A | Plan B | Plan C | Plan D", 3, "graphic", "mmm-", "Chỉ kế hoạch D dưới 300 đô la một tháng.", 2],
    ["What does the woman ask for?", "A photograph of the truck | A copy of a document | A deposit | A list of expenses", 1, "next_action", "m-nm", "Bản sao bằng lái xe."],
  ], "Business Loan: $12,000\nPlan A: 2 years, $545 a month\nPlan B: 3 years, $380 a month\nPlan C: 4 years, $305 a month\nPlan D: 5 years, $255 a month"),
  talk("p3-246", `
Man: Excuse me, Ms. Falk? It's my first day, and I'm supposed to put these boxes away. They're light bulbs.
Woman: Welcome to the team. Light bulbs belong in the third aisle, with the lamps.
Man: I've just been there. The floor's wet, and there's a sign that says that nobody's allowed in.
Woman: Oh, that's right, a pipe's been leaking. Then put them in the last aisle for now, with the garden furniture. There's a free shelf at the very end.
Man: All right. Should I write that down somewhere?
Woman: Yes, please. Put a note on the board next to the office, so that the evening shift can find them.`, [
    ["Who most likely is the man?", "A plumber | A customer | A new employee | A truck driver", 2, "place_role", "mn-n", "\"It's my first day.\""],
    ["Look at the graphic. Where will the man put the boxes?", "In Aisle A | In Aisle B | In Aisle C | In Aisle D", 3, "graphic", "mmm-", "Lối C bị ướt nên để tạm ở lối nội thất sân vườn: lối D.", 2],
    ["What does the woman ask the man to do?", "Leave a message | Clean the floor | Repair a pipe | Work in the evening", 0, "next_action", "-mmm", "Ghi lên bảng để ca tối tìm được."],
  ], "Warehouse\nAisle A: Tools\nAisle B: Paint\nAisle C: Lighting\nAisle D: Garden furniture"),
  talk("p3-247", `
Woman: Hello, I'd like to rent a bus for our choir. We're giving a concert in Bremen on the fourteenth.
Man: How many of you are there?
Woman: Thirty-four, and we've got to take some equipment with us.
Man: Then the midsize bus would be too small. I'd recommend the next larger one. There's plenty of room for luggage underneath.
Woman: Fine. We have to be there at four in the afternoon. When should we leave?
Man: It's about three hours, but there's always a lot of traffic on Fridays. I'd start at noon.
Woman: That's a good idea. Could the driver stay at our hotel? We're not coming back until Saturday.
Man: Yes, if you pay for the room.`, [
    ["What is the purpose of the trip?", "A sports event | A concert | A business meeting | A city tour", 1, "main_idea", "n-nm", "Dàn hợp xướng đi biểu diễn ở Bremen."],
    ["Look at the graphic. How much will the bus cost per day?", "$220 | $310 | $420 | $650", 2, "graphic", "mm-m", "Lớn hơn cỡ trung một bậc: loại 49 chỗ, 420 đô la.", 2],
    ["What does the man suggest?", "Leaving early because of the traffic | Traveling on a Saturday instead of a Friday | Taking less equipment | Booking a cheaper hotel", 0, "detail", "-mmn", "Đường ba tiếng nhưng nên đi từ trưa."],
  ], "Bus Rental, Price per Day\nMinibus, 16 seats: $220\nMidsize, 29 seats: $310\nStandard, 49 seats: $420\nDouble-decker, 78 seats: $650"),

  // ---------- Part 4 ----------
  talk("p4-181", `
Woman: Hello, Dr. Whitlock. This is Esther Lund from the Food Safety Conference. We're delighted that you'll be speaking on the ninth. I'm calling because I haven't received your slides yet. The deadline was last Friday, but we can still include them in the printed program if they arrive by tomorrow at noon. If you can't manage that, please bring them with you, and we'll put them on our Web site afterward. I've also sent you the details of your hotel. It's directly across from the conference center, so you won't need a car. Please call me back on my cell phone, as I'm out of the office today.`, [
    ["Why is the speaker calling?", "To invite a speaker | To ask for some materials | To change a hotel reservation | To correct a printed program", 1, "main_idea", "m-mm", "Chưa nhận được các trang chiếu của tiến sĩ Whitlock."],
    ["When must the slides arrive in order to be printed?", "By noon tomorrow | By next Friday | By the ninth | By the end of today", 0, "detail", "-mmn", "\"If they arrive by tomorrow at noon.\""],
    ["What does the speaker say about the hotel?", "It has a printing service. | It is fully booked. | It provides a car. | It is close to the conference.", 3, "detail", "mnm-", "Ngay đối diện trung tâm hội nghị."],
  ]),
  talk("p4-182", `
Man: Attention, shoppers. It's now twenty minutes to eight, and the store will be closing at eight o'clock. Please take your purchases to one of the registers on the ground floor. The registers on the upper floors are already closed. If you've parked in our garage, don't forget to have your ticket stamped, and you won't have to pay for the first two hours. We'd also like to remind you that our summer hours begin on Monday. Until the end of August, we'll be open until nine in the evening, except on Sundays. Thank you for shopping with us, and have a pleasant evening.`, [
    ["What are shoppers asked to do?", "Use the upper exits | Come back on Monday | Pay on the ground floor | Move their cars", 2, "main_idea", "mm-m", "Quầy tính tiền ở các tầng trên đã đóng."],
    ["How can shoppers save money on parking?", "By having a ticket stamped | By leaving before eight o'clock | By showing a customer card | By parking on the street", 0, "detail", "-mnn", "Đóng dấu vé thì hai giờ đầu không phải trả tiền."],
    ["What will change on Monday?", "The parking prices | The opening hours | The location of the registers | The size of the garage", 1, "next_action", "m-mm", "Giờ mùa hè: mở đến chín giờ tối."],
  ]),
  talk("p4-183", `
Woman: New desks for your office can cost a fortune. But when large companies move, they often leave behind furniture that's only two or three years old. At Second Desk, we buy it, clean it, repair it, and sell it at a third of the original price. Come to our showroom on Dock Road, and try out more than four hundred chairs. We deliver within a week, and on request, we'll take your old furniture away at the same time. Everything comes with a two-year guarantee. And this month only, if you buy ten desks, we'll give you ten lamps for free. Second Desk. It's new to you.`, [
    ["What kind of products does the company sell?", "Cleaning supplies | Repair tools | Moving boxes | Used furniture", 3, "main_idea", "mmm-", "Mua lại nội thất văn phòng cũ, sửa rồi bán."],
    ["What service does the company offer on request?", "It removes old furniture. | It designs offices. | It rents out chairs. | It delivers on weekends.", 0, "detail", "-nmm", "\"We'll take your old furniture away.\""],
    ["What can customers receive free of charge this month?", "A longer guarantee | A faster delivery | Some lamps | An extra desk", 2, "detail", "mm-m", "Mua mười bàn tặng mười chiếc đèn."],
  ]),
  talk("p4-184", `
Man: Let's move on to the new office layout. On an average day, a third of our desks are empty, because people are traveling or working at home. We're paying rent for furniture that nobody uses. So the idea is that nobody will have a desk of their own. You'd reserve one on your phone in the morning, and in the evening, you'd put your things in a locker. I know that some of you don't like that. You're worried about your family photos and coffee cups. That's why we'll try it out on the third floor first. Ms. Carter's team has volunteered. After eight weeks, they'll tell us what worked and what didn't, and then we'll decide.`, [
    ["What is the speaker mainly talking about?", "A plan to share desks | A rise in the rent | A new telephone system | A move to another building", 0, "main_idea", "-mmn", "Không ai có bàn riêng, mỗi sáng tự đặt chỗ."],
    ["Why is the change being considered?", "The furniture is too old. | Employees have asked for it. | Many desks are not used. | The third floor is too noisy.", 2, "detail", "mm-m", "Mỗi ngày một phần ba số bàn để trống."],
    ["What will Ms. Carter's team do?", "Order some lockers | Test a new system | Take some photographs | Work at home for eight weeks", 1, "next_action", "m-mm", "Tầng ba làm thử tám tuần."],
  ]),
  talk("p4-185", `
Woman: Good afternoon, and welcome to the Hartwell bell foundry. We've been making church bells here for more than two hundred years. In a moment, we'll go into the main hall. You're lucky, because today we're pouring metal, which happens only about twice a month. It's over a thousand degrees hot, so please stay behind the yellow line, even if you'd like to take a closer picture. After that, I'll show you the room where the bells are tuned. And if you'd like to ring a bell yourself, there's a small one in the gift shop. Please do it gently. My colleague has to listen to it all day.`, [
    ["What is produced at the company?", "Clocks | Bells | Cameras | Jewelry", 1, "place_role", "n-mn", "Xưởng đúc chuông Hartwell."],
    ["What does the speaker say is special about today?", "Admission is free. | The company is celebrating an anniversary. | The main hall is closed. | Visitors can watch a rare process.", 3, "detail", "nmm-", "Mỗi tháng chỉ rót kim loại khoảng hai lần."],
    ["What can visitors do in the gift shop?", "Have their picture taken | Meet the owner | Try out a product | Buy tickets for a concert", 2, "detail", "mn-n", "Có một chiếc chuông nhỏ để tự rung thử."],
  ]),
  talk("p4-186", `
Man: And now for business. Starting on March thirtieth, travelers will be able to fly directly from Aberdeen to Copenhagen. The airline announced yesterday that it'll offer four flights a week. So far, passengers have had to change planes in London, which takes at least seven hours. The new flight will take less than two. The news was welcomed by the local energy industry, as many engineers travel between the two cities. Hotels in Aberdeen are also hoping for more tourists. Tickets start at seventy-nine pounds, and the first thousand will be sold for half of that. Reservations can be made from tomorrow morning at six.`, [
    ["What is being reported?", "The closing of an airport | A delay at an airport in London | A new flight connection | A rise in ticket prices", 2, "main_idea", "nm-m", "Bay thẳng từ Aberdeen đến Copenhagen."],
    ["Why are local engineers most likely pleased?", "They will save time. | They will get free tickets. | They will find new jobs. | They will stay in better hotels.", 0, "inference", "-mnm", "Bay chưa đến hai tiếng thay vì ít nhất bảy tiếng.", 2],
    ["What will happen tomorrow morning?", "The first plane will take off. | Ticket sales will begin. | An interview will be broadcast. | A hotel will open.", 1, "next_action", "m-nm", "\"Reservations can be made from tomorrow morning.\""],
  ]),
  talk("p4-187", `
Woman: Before the store opens, I'd like to show you something. Last week, we took in three fake fifty-dollar bills. The bank doesn't replace them, so that's money that we've simply lost. There are two easy tests. First, feel the paper. Real bills are slightly rough. Second, hold the bill up to the light. You should be able to see a face in the empty space on the right. If you're not sure, stay friendly. The customer usually doesn't know that the bill's fake. Just say that you have to get some change, and come and find me. I've put two bills on the table, a real one and a fake one. Please pass them around and compare them.`, [
    ["What is the talk about?", "Recognizing false money | Giving correct change | Opening a bank account | Dealing with angry customers", 0, "main_idea", "-mmm", "Hai cách thử tờ năm mươi đô la giả."],
    ["What should the listeners do if they are not sure about a bill?", "Call the police | Refuse to take it | Return it to the customer | Get the speaker", 3, "detail", "nnm-", "\"Come and find me.\""],
    ["What will the listeners do next?", "Count some money | Examine two bills | Open the store | Clean the table", 1, "next_action", "m-mm", "Chuyền tay nhau so tờ thật với tờ giả."],
  ]),
  talk("p4-188", `
Man: Good evening, everyone. When I look back at this year, I can hardly believe it. In February, our largest customer left us, and I honestly didn't know whether we'd be standing here tonight. Then the team in Building Four had the idea of making bicycle trailers from the parts that we had left over. We've sold eleven thousand of them. I'd like to thank the night shift in particular. You worked through the whole summer so that we could deliver on time. That's why every one of you will receive an extra month's salary in December. But that's enough from me. The kitchen tells me that dinner's ready, so please find your seats.`, [
    ["What happened in February?", "The company lost a client. | The company moved to a new building. | A new product was introduced. | A factory was damaged.", 0, "detail", "-mmn", "\"Our largest customer left us.\""],
    ["What does the speaker announce?", "A longer vacation | A new night shift | A special payment | A bicycle race", 2, "main_idea", "nm-m", "Ca đêm được thêm một tháng lương."],
    ["What will the listeners most likely do next?", "Return to work | Listen to another speech | Watch a film | Have a meal", 3, "next_action", "mmn-", "\"Dinner's ready, so please find your seats.\""],
  ]),
  talk("p4-189", `
Woman: Thanks for coming in early. I've been looking at how many customers we have at different times of the day. As you can see, the hours after lunch are the quietest. That's when we'll do the cleaning and fill up the shelves from now on. The busiest time is no surprise. What did surprise me is the second-highest number. We've only got two people at the registers at that time, because half of you are on your lunch break. So starting next week, we'll divide the lunch break into two groups. One will go earlier, and the other later. Please write your name on the list by the door, and choose the group that suits you better.`, [
    ["Look at the graphic. When will the shelves be filled from now on?", "Between 9:00 and 11:30 | Between 11:30 and 1:30 | Between 1:30 and 4:00 | Between 4:00 and 7:00", 2, "graphic", "mm-m", "Sau bữa trưa vắng nhất: 38 khách mỗi giờ.", 2],
    ["What does the speaker want to change?", "The opening hours | The time of the breaks | The number of registers | The location of the shelves", 1, "main_idea", "m-mm", "Chia giờ nghỉ trưa thành hai nhóm."],
    ["What are the listeners asked to do?", "Sign up for a group | Count the customers | Arrive earlier next week | Clean the registers", 0, "next_action", "-mmm", "Ghi tên vào danh sách cạnh cửa."],
  ], "Customers per Hour\n9:00 to 11:30: 45\n11:30 to 1:30: 110\n1:30 to 4:00: 38\n4:00 to 7:00: 135"),
  talk("p4-190", `
Man: Hello, everybody. I'm Walter from building services, and I'll only need three minutes. Last month, the recycling company refused to take our paper, because there were too many coffee cups in it. People think that cups are made of paper, but they have a thin layer of plastic inside, and the two can't be separated. So from now on, cups go into the container for everything else, not into the one for paper. Pizza boxes are fine if they're clean. We've also put a picture above each container to make it easier. And the best solution, of course, is to bring your own cup. If you do that, you'll get ten cents off every coffee in the cafeteria, starting today.`, [
    ["Why did the recycling company refuse to take something?", "The containers were too heavy. | Different materials had been mixed. | A bill had not been paid. | The containers were locked.", 1, "detail", "n-nn", "Trong giấy có quá nhiều cốc cà phê."],
    ["Look at the graphic. Which container should be used for coffee cups?", "The blue one | The yellow one | The green one | The gray one", 3, "graphic", "mmm-", "Cốc bỏ vào thùng cho mọi thứ còn lại: màu xám.", 2],
    ["What can employees receive from today?", "Free pizza | A new cup | A discount on coffee | A set of pictures", 2, "detail", "mm-m", "Mang cốc riêng thì bớt mười xu mỗi ly."],
  ], "Containers\nBlue: Paper\nYellow: Plastic\nGreen: Glass\nGray: Everything else"),
];
