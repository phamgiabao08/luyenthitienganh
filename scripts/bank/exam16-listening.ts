import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười sáu: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam16Part1 = [
  creditedPhoto("91", "93", ["He's climbing up a metal ladder.", "He's wearing an identification badge.", "He's repairing some pipes.", "He's pouring a drink into a glass."], 1, "one_person", 1,
    "Người đàn ông đeo thẻ tên trước ngực, đứng trong nhà máy. Chiếc thang ở phía sau, anh không trèo."),
  creditedPhoto("92", "94", ["He's erasing a whiteboard.", "He's plugging in a projector.", "He's gesturing with his hands.", "He's handing out some documents."], 2, "one_person", 1,
    "Người đàn ông giơ hai tay trước màn chiếu. Bảng còn nguyên chữ, anh không xóa bảng."),
  creditedPhoto("93", "95", ["Some people are riding escalators.", "Shoppers are waiting at a cash register.", "A staircase is being swept.", "A window display is being changed."], 0, "people_things", 1,
    "Nhìn từ trên xuống, có người đứng trên hai thang cuốn. Không thấy quầy tính tiền."),
  creditedPhoto("94", "96", ["Bread is being sliced with a knife.", "Some dough is being mixed in a bowl.", "A baker is removing a tray from an oven.", "Loaves of bread have been stacked in a basket."], 3, "things", 1,
    "Những ổ bánh mì xếp chồng trong giỏ mây. Không có người làm bánh hay lò nướng."),
  creditedPhoto("95", "97", ["Some musicians are playing instruments.", "Some musicians are packing up their equipment.", "An audience is applauding a performer.", "One of the men is adjusting a microphone."], 0, "people_things", 1,
    "Ba nhạc công đang chơi đàn bass, ghi-ta và kèn trombone. Không thấy khán giả."),
  creditedPhoto("96", "98", ["A railing is being painted.", "A door has been left open.", "The steps are covered with leaves.", "Some flowerpots have fallen over."], 1, "things", 2,
    "Cửa ra vào của ngôi nhà đang mở. Các chậu hoa vẫn treo và đặt ngay ngắn, bậc thang sạch lá."),
];

export const exam16Part2 = [
  p2("p2-376", "When will the quarterly report be released?", ["It's a quarter of a mile away.", "On the fifteenth of April.", "She reports to Mr. Gallo."], 1, ["wh_when"],
    "Hỏi ngày công bố. (A) dùng \"quarter\" với nghĩa một phần tư, (C) dùng \"reports\" với nghĩa báo cáo cho cấp trên."),
  p2("p2-377", "Who's organizing the company retreat this year?", ["It's a very old organization.", "At a lodge by the lake.", "Someone from human resources."], 2, ["wh_who"],
    "Hỏi người tổ chức. (A) dùng \"organization\" cùng gốc với \"organizing\", (B) trả lời nơi chốn."),
  p2("p2-378", "Where are the visitor badges kept?", ["In the top drawer at reception.", "She visited us again in the spring.", "He has always kept his promises."], 0, ["wh_where"],
    "Chỉ chỗ để thẻ khách. (C) dùng \"kept\" với nghĩa giữ lời."),
  p2("p2-379", "Why was the shipment sent back?", ["On the back of the form.", "The boxes were damaged.", "By ship, if I remember correctly."], 1, ["wh_why"],
    "Nêu lý do trả hàng. (A) dùng \"back\" với nghĩa mặt sau, (C) dùng \"ship\" gần âm với \"shipment\"."),
  p2("p2-380", "How long is the probation period?", ["Six months, according to the contract.", "That report was far too long.", "Every other Friday, normally."], 0, ["wh_how"],
    "Hỏi thời gian thử việc. (B) lặp từ \"long\", (C) trả lời mức độ thường xuyên."),
  p2("p2-381", "Would you rather meet in the morning or after lunch?", ["Yes, that would be great.", "I've met her twice already.", "Mornings are better for me."], 2, ["choice_question"],
    "Chọn buổi sáng. (A) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-382", "Didn't the caterer confirm the menu?", ["She promised to call before noon.", "The menu is four pages long.", "He's more of a cat person."], 0, ["negative_question", "indirect_answer"],
    "Hứa sẽ gọi, tức là chưa xác nhận. (C) dùng \"cat\" gần âm với \"caterer\"."),
  p2("p2-383", "I can't open the door to the supply closet.", ["Please close the window as well.", "You need a code for that one.", "We're fully supplied, thank you."], 1, ["statement"],
    "Giải thích phải có mã. (C) dùng \"supplied\" cùng gốc với \"supply\"."),
  p2("p2-384", "What's on the agenda for tomorrow's meeting?", ["He's our travel agent.", "In conference room two, I think.", "Mostly the new price list."], 2, ["wh_what"],
    "Hỏi nội dung họp. (A) dùng \"agent\" gần âm với \"agenda\"."),
  p2("p2-385", "Could you forward me the client's message?", ["I'll do it right after this call.", "He took one step forward.", "The massage was very relaxing."], 0, ["request_offer"],
    "Nhận lời, làm sau cuộc gọi. (C) dùng \"massage\" gần âm với \"message\"."),
  p2("p2-386", "Has the new accountant started yet?", ["I'd like to open an account.", "She begins on the first.", "There's no need to count them."], 1, ["yes_no", "indirect_answer"],
    "Mùng một mới bắt đầu, tức là chưa. (A) dùng \"account\" gần âm với \"accountant\"."),
  p2("p2-387", "Which printer is out of toner?", ["In a calm and friendly tone.", "It's printed on both sides.", "The one beside the window."], 2, ["wh_what"],
    "Chỉ máy hết mực. (A) dùng \"tone\" gần âm với \"toner\"."),
  p2("p2-388", "How much did the renovation cost?", ["More than we'd budgeted.", "All the way along the coast.", "For nearly six weeks."], 0, ["wh_how"],
    "Hỏi chi phí. (B) dùng \"coast\" gần âm với \"cost\", (C) trả lời thời gian."),
  p2("p2-389", "Should we hire a consultant for this project?", ["It's higher than I expected.", "The board has to decide that.", "He projected his voice well."], 1, ["yes_no", "indirect_answer"],
    "Việc này do hội đồng quyết định. (A) dùng \"higher\" đồng âm với \"hire\"."),
  p2("p2-390", "The elevator's being inspected this morning.", ["He's a building inspector.", "I expected more from him.", "Then I'll take the stairs."], 2, ["statement"],
    "Đi thang bộ vì thang máy đang được kiểm tra. (B) dùng \"expected\" gần âm với \"inspected\"."),
  p2("p2-391", "Who's picking up the award for our team?", ["Ms. Duval, if she's back in time.", "You can pick any color you like.", "It was a very rewarding job."], 0, ["wh_who"],
    "Nêu người nhận giải. (C) dùng \"rewarding\" gần âm với \"award\"."),
  p2("p2-392", "Why don't we postpone the product launch?", ["I had soup and a salad for lunch.", "It's too late for that now.", "At the post office on Elm Street."], 1, ["request_offer"],
    "Từ chối vì đã muộn. (A) dùng \"lunch\" gần âm với \"launch\"."),
  p2("p2-393", "Are the safety goggles in this cabinet or in the other one?", ["Safety always comes first here.", "I'd like another cup, please.", "Try the one next to the sink."], 2, ["choice_question"],
    "Chỉ tủ cạnh bồn rửa. (B) dùng \"another\" lặp âm với \"other\"."),
  p2("p2-394", "Where would be a good place to hold the seminar?", ["The Linden Hotel has a quiet hall.", "Please hold on to the railing.", "It was held in October last year."], 0, ["wh_where"],
    "Gợi ý địa điểm. (B) dùng \"hold on\" với nghĩa bám chắc, (C) trả lời thời gian."),
  p2("p2-395", "You've submitted your expense report, haven't you?", ["The hotel was rather expensive.", "I'm waiting for one more receipt.", "He reports for the evening news."], 1, ["tag_question", "indirect_answer"],
    "Còn chờ một hóa đơn, tức là chưa nộp. (A) dùng \"expensive\" gần âm với \"expense\"."),
  p2("p2-396", "What should I wear for the factory tour?", ["It starts at the main gate at nine.", "I'm not sure where it is.", "Closed shoes and long sleeves."], 2, ["wh_what"],
    "Hỏi trang phục. (B) dùng \"where\" đồng âm với \"wear\"."),
  p2("p2-397", "When can the technician take a look at my computer?", ["He has some time at three.", "It looks much better now.", "With a small screwdriver, usually."], 0, ["wh_when"],
    "Hỏi khi nào kỹ thuật viên rảnh. (B) dùng \"looks\" với nghĩa trông có vẻ."),
  p2("p2-398", "Do you know whether Ms. Albright is in her office?", ["The weather is bright and sunny.", "I just saw her in the parking lot.", "It's an official letter from the bank."], 1, ["yes_no", "indirect_answer"],
    "Vừa thấy ở bãi đỗ xe, tức là không ở văn phòng. (A) dùng \"weather\" đồng âm với \"whether\"."),
  p2("p2-399", "How about ordering the chairs online?", ["She chairs the finance committee.", "In the correct order, please.", "I'd like to try them out first."], 2, ["request_offer", "indirect_answer"],
    "Muốn ngồi thử trước, tức là chưa muốn đặt qua mạng. (A) dùng \"chairs\" với nghĩa chủ trì."),
  p2("p2-400", "This invoice doesn't match our order.", ["Let me compare the two.", "Her voice was hard to understand.", "The match ended in a tie."], 0, ["statement"],
    "Đề nghị đối chiếu. (B) dùng \"voice\" gần âm với \"invoice\", (C) dùng \"match\" với nghĩa trận đấu."),
];

export const exam16ShortTraps = `
p1-91 a-aa
p1-92 ao-a
p1-93 -oao
p1-94 aao-
p1-95 -aoa
p1-96 a-oa
p2-376 r-r
p2-377 rl-
p2-378 -rr
p2-379 r-s
p2-380 -rt
p2-381 yr-
p2-382 -rs
p2-383 l-r
p2-384 st-
p2-385 -rs
p2-386 s-s
p2-387 sr-
p2-388 -st
p2-389 s-r
p2-390 rs-
p2-391 -rs
p2-392 s-s
p2-393 rr-
p2-394 -rt
p2-395 s-r
p2-396 ls-
p2-397 -rl
p2-398 s-s
p2-399 rr-
p2-400 -sr`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam16Listening = [
  // ---------- Part 3 ----------
  talk("p3-196", `
Woman: Arturo, the contract with our cleaning company ends next month. Do you think that we should renew it?
Man: I'm not sure. The offices are fine, but I've had three complaints about the kitchen in the last two weeks.
Woman: Have you spoken to the company about it?
Man: I have. They said that they were short of staff, and they promised to send an extra person on Fridays.
Woman: Then let's not decide yet. Could you get offers from two other companies, just in case?
Man: Sure. I'll have them on your desk by the end of next week.`, [
    ["What are the speakers mainly discussing?", "A move to a new office | A service contract | A job application | A kitchen renovation", 1, "main_idea", "n-nm", "Hợp đồng với công ty vệ sinh sắp hết hạn."],
    ["What have people complained about?", "The cost of a service | The noise on Fridays | The attitude of an employee | The condition of a kitchen", 3, "detail", "nmn-", "Ba lời phàn nàn về căn bếp trong hai tuần."],
    ["What does the woman ask the man to do?", "Request some offers | Hire an extra person | Sign a contract today | Inspect the offices on Friday", 0, "next_action", "-mmm", "\"Could you get offers from two other companies?\""],
  ]),
  talk("p3-197", `
Man: Hello, this is Leonard Voss at Meridian Displays. I'm calling about the panels that we shipped to Geneva for the trade show.
Woman: Let me look that up. I see. They arrived on Monday, but they're being held at customs.
Man: The show opens on Thursday! What's the problem?
Woman: The value is missing on one of the documents. If you send me a corrected form today, the panels should be released by tomorrow noon.
Man: I'll do that right away. And what if they aren't?
Woman: In that case, I'd arrange a courier at our expense. We should have checked the papers before the shipment left.`, [
    ["Who most likely is the woman?", "A customs officer in Geneva | A trade show organizer | A shipping company employee | A designer of display panels", 2, "place_role", "mm-m", "Cô tra cứu lô hàng và nhận lỗi không kiểm tra giấy tờ trước khi gửi."],
    ["What has caused the delay?", "Incomplete paperwork | Heavy traffic | A strike at the airport | Damaged goods", 0, "detail", "-nnn", "\"The value is missing on one of the documents.\""],
    ["What does the man say he will do?", "Travel to Geneva himself | Pay for a courier | Postpone the show | Send a document", 3, "next_action", "mmm-", "Gửi tờ khai đã sửa trong hôm nay."],
  ]),
  talk("p3-198", `
Woman: Hi, Ismail. I'm calling from human resources. We haven't received your form for the health insurance yet.
Man: Oh, I thought that I had until the end of the month.
Woman: New employees have thirty days, and you started on the third. That means that Friday's the deadline.
Man: I'm glad that you called. I've filled in most of it, but I wasn't sure which plan to choose. We're expecting a baby in the spring.
Woman: Congratulations! In that case, you may want to look at the family plan. Would you like to come by this afternoon? I can go through the differences with you.
Man: That would be great. Is two o'clock all right?`, [
    ["Why is the woman calling?", "To offer the man a job | To remind the man about a form | To change a starting date | To ask about a doctor's appointment", 1, "main_idea", "m-mn", "Chưa nhận được mẫu đăng ký bảo hiểm sức khỏe."],
    ["What is the man unsure about?", "Which option to select | Where to send a document | Who will pay for a service | Whether he can take time off", 0, "detail", "-mnn", "\"I wasn't sure which plan to choose.\""],
    ["What will the man probably do this afternoon?", "See a doctor | Call an insurance company | Pick up his child | Meet with the woman", 3, "next_action", "nnm-", "Hai giờ chiều đến phòng nhân sự."],
  ]),
  talk("p3-199", `
Man: Do you have a moment, Beatriz? The sales figures for March don't match. Your table says four hundred and ten units, and mine says three hundred and eighty.
Woman: That's strange. We both used the same source. Did you include the online orders?
Man: I thought that those were counted separately.
Woman: They were, until last year. Since January, everything's been in one system.
Man: That explains it. I'm glad that I asked before sending this to the board.
Woman: When's the meeting?
Man: At four. I'll correct my table, and then I'd like you to check it, if you have time.`, [
    ["What problem does the man mention?", "Some products are out of stock. | A meeting has been moved. | Two numbers are not the same. | A computer system has failed.", 2, "main_idea", "nm-m", "Bảng của cô ghi 410, bảng của anh ghi 380."],
    ["What had the man not realized?", "A procedure has changed. | The board has a new member. | The online store was closed in January. | Sales have fallen since last year.", 0, "detail", "-nmm", "Từ tháng Giêng, đơn hàng trực tuyến được tính chung một hệ thống."],
    ["What does the man ask the woman to do?", "Attend a meeting at four | Review his work | Contact the online store | Send a table to the board", 1, "next_action", "m-mm", "\"I'd like you to check it, if you have time.\""],
  ]),
  talk("p3-200", `
Woman: Good morning, Prime Car Rental.
Man: Hi, this is Douglas Ferreira. I picked up a car from you in Denver on Monday, and I'm supposed to return it this evening. But my client wants me to stay for two more days.
Woman: That's no problem. I can extend your rental until Friday. The daily rate is forty-nine dollars.
Man: Forty-nine? I've been paying thirty-nine.
Woman: That was a special offer for bookings made in advance. But let me see. You're a member, aren't you? Then I can give you the same rate.
Man: Thank you. Could I also drop it off at the airport, instead of downtown?`, [
    ["Why does the man want to keep the car?", "His flight has been canceled. | He is going on vacation. | His own car is being repaired. | He has to stay longer for work.", 3, "detail", "mnn-", "\"My client wants me to stay for two more days.\""],
    ["Why does the woman offer a lower price?", "The car is rather old. | The man is a member. | The booking was made online. | The man has found a mistake.", 1, "detail", "n-mn", "\"You're a member, aren't you? Then I can give you the same rate.\""],
    ["What does the man ask about at the end of the call?", "A different return location | A larger vehicle | A longer rental period | A map of the airport", 0, "next_action", "-nmm", "Muốn trả xe ở sân bay thay vì trung tâm."],
  ]),
  talk("p3-201", `
Woman: I've just spoken to Professor Adler about her talk at our conference. She's accepted, but she has two requests.
Man: Let me guess. A better hotel and a driver.
Woman: No, nothing like that. She'd like to speak in the morning, because she has to catch a flight at three. And she wants to show a short film, so we need good loudspeakers.
Man: The sound in the main hall is excellent. But Mr. Quan's already scheduled for the morning.
Woman: He lives here, so he may be flexible. I'll ask him whether he'd mind switching.
Man: Good. Then I can send the program to the printer tomorrow.`, [
    ["What are the speakers arranging?", "A film festival | A flight to another city | A conference schedule | A course for professors", 2, "main_idea", "mm-m", "Xếp giờ cho các diễn giả ở hội nghị."],
    ["What does Professor Adler need for her talk?", "Sound equipment | A driver from the airport | A room in a better hotel | An interpreter", 0, "detail", "-mmn", "Bà chiếu phim ngắn nên cần loa tốt."],
    ["What will the woman do next?", "Print a program | Test some loudspeakers | Reserve the main hall | Contact another speaker", 3, "next_action", "mmm-", "Hỏi ông Quan có đổi giờ được không."],
  ]),
  talk("p3-202", `
Man: Thanks for joining me, both of you. We've narrowed it down to two programs for the payroll. What did you think of the demonstrations?
Woman: I preferred the second one. It's easier to use, and it works with our tax software.
Woman 2: I agree, but it's nearly twice as expensive.
Man: That worries me, too. Would we really save time with it?
Woman 2: I calculated about ten hours a month. At that rate, it would pay for itself in a year and a half.
Woman: And they offer a free trial for sixty days. We could find out without spending anything.
Man: That settles it. Could one of you call them and set that up?`, [
    ["What are the speakers trying to choose?", "A tax adviser | A computer program | A date for a demonstration | A new member of the payroll team", 1, "main_idea", "m-mm", "Hai phần mềm tính lương, chọn một."],
    ["What concerns the man about the second product?", "Its price | Its design | Its speed | Its age", 0, "detail", "-nnn", "Đắt gần gấp đôi: \"That worries me, too.\""],
    ["What do the speakers decide to do?", "Ask for a larger budget | Keep the old system for another year | Watch a second demonstration | Test something before buying it", 3, "next_action", "nmm-", "Dùng thử miễn phí sáu mươi ngày."],
  ]),
  talk("p3-203", `
Woman: Mr. Lindner, how's the work on the Park Avenue store coming along? We've already announced that it'll reopen on the first of June.
Man: Inside, everything's on schedule. The floors are finished, and the shelves come next week. The difficulty is the new sign.
Woman: What's wrong with it?
Man: Nothing, but the city has to approve it, and the office is behind with its applications. It could take until the middle of June.
Woman: We can't open a store without a sign.
Man: We could hang a banner in the meantime. That doesn't need a permit if it's up for less than thirty days.
Woman: Good thinking. I'll ask our designer to prepare one.`, [
    ["What is planned for June 1?", "A city inspection | The reopening of a store | The delivery of some shelves | The start of a design course", 1, "detail", "m-mm", "\"We've already announced that it'll reopen on the first of June.\""],
    ["What is causing a problem?", "A slow approval process | A shortage of materials | An error in an announcement | A disagreement about a color", 0, "main_idea", "-nmn", "Thành phố chậm duyệt biển hiệu mới."],
    ["What does the man suggest?", "Opening two weeks later | Moving to another building | Using a temporary sign | Paying a fee to the city", 2, "next_action", "mn-m", "Treo băng rôn trong lúc chờ."],
  ]),
  talk("p3-204", `
Man: Good afternoon. I own a small chain of bakeries, and I'm looking for insurance for our delivery vans.
Woman: You've come to the right place. How many vehicles do you have?
Man: Five at the moment, and two more from September.
Woman: Then our fleet policy would be the best choice. You pay one bill for all of them, and you can add vehicles at any time. Have any of your drivers had an accident in the last three years?
Man: Just one, in a parking lot. Nobody was hurt.
Woman: That won't make much difference. If you leave me copies of the drivers' licenses, I'll send you a quote by Wednesday.`, [
    ["What does the man want to do?", "Insure some vehicles | Open two more bakeries | Rent a parking lot | Report an accident", 0, "main_idea", "-mmm", "\"I'm looking for insurance for our delivery vans.\""],
    ["What does the woman recommend?", "Hiring more drivers | Buying smaller vans | Waiting until September | Choosing a group policy", 3, "detail", "mnm-", "Hợp đồng cho cả đội xe: một hóa đơn cho tất cả."],
    ["What does the woman ask for?", "A list of customers | Some copies of documents | Photographs of the vans | A payment in advance", 1, "next_action", "n-nm", "\"If you leave me copies of the drivers' licenses ...\""],
  ]),
  talk("p3-205", `
Woman: Owen, I just got off the phone with Castello Foods. They'd like to change the delivery terms.
Man: Already? We signed that contract on Tuesday. The ink isn't even dry.
Woman: I know. They want us to deliver twice a week instead of once, and they'd like to keep the same price.
Man: That would cost us about eight hundred dollars a month. What did you tell them?
Woman: That I'd have to speak to you first. I suppose we could offer them a second delivery if they order larger quantities.
Man: That's reasonable. Write it down for me, and I'll call their director myself.`, [
    ["What does Castello Foods want?", "A lower price for each item | More frequent deliveries | A new contact person | Smaller quantities", 1, "detail", "m-nm", "Giao hai lần một tuần thay vì một."],
    ["What does the man mean when he says, \"The ink isn't even dry\"?", "A document has been damaged. | He has not read the contract yet. | A signature is missing. | The agreement was made only recently.", 3, "speaker_intent", "mnm-", "Mới ký hôm thứ Ba mà đã muốn đổi.", 2],
    ["What will the man do?", "Speak to a business partner | Order larger quantities | Cancel a delivery | Rewrite a contract", 0, "next_action", "-mmm", "\"I'll call their director myself.\""],
  ]),
  talk("p3-206", `
Man: Good morning. I saw on your Web site that you're looking for people with warehouse experience.
Woman: We are. Our clients have four openings at the moment. Here's the list. Do you have any preferences?
Man: I'd rather not work at night. I have two small children.
Woman: I understand. That leaves us with the day shifts. Do you have a car?
Man: I don't, so it would have to be somewhere near a bus line.
Woman: Then there's one that would be perfect for you. They'd like somebody to start on Monday.
Man: That's fine with me. Should I send them my résumé?
Woman: No, we'll do that for you. Just sign this form, please.`, [
    ["Where most likely are the speakers?", "At an employment agency | At a bus station | At a driving school | At a warehouse", 0, "place_role", "-mmm", "Nơi giới thiệu việc làm cho các khách hàng doanh nghiệp."],
    ["Look at the graphic. Which opening does the woman recommend?", "Harbor Road | Airport Park | Mill Street | Lakeside", 2, "graphic", "mm-m", "Ca ngày và gần xe buýt: Mill Street.", 2],
    ["What does the woman ask the man to do?", "Send his résumé to a client | Buy a car | Come back on Monday | Sign a document", 3, "next_action", "mmm-", "\"Just sign this form, please.\""],
  ], "Warehouse Openings\nHarbor Road: night shift, car required\nAirport Park: day shift, car required\nMill Street: day shift, near bus line\nLakeside: night shift, near bus line"),
  talk("p3-207", `
Woman: Rafael, I need to change the maintenance plan for this week. The big order for Kessler has to be finished by Wednesday evening, so we can't stop line three that day.
Man: That's going to be tricky. The technicians from Ansbach are only here until Thursday.
Woman: Could they do line three on Thursday instead, and move the one that's planned for Thursday to Wednesday?
Man: That should work. Both of them take about four hours. Somebody will have to tell the night shift, though.
Woman: I'll send them a message. Could you talk to the technicians?
Man: They're having breakfast in the canteen. I'll go down there now.`, [
    ["Why does the plan have to be changed?", "A technician is ill. | An order must be completed. | A machine has broken down. | A delivery has been canceled.", 1, "main_idea", "m-mn", "Đơn hàng lớn cho Kessler phải xong tối thứ Tư."],
    ["Look at the graphic. Which line will be serviced on Wednesday?", "Line 1 | Line 2 | Line 3 | Line 4", 1, "graphic", "m-mm", "Dây chuyền 3 và 2 đổi ngày: thứ Tư làm dây chuyền 2.", 2],
    ["What will the man do next?", "Send a message to the night shift | Repair a production line | Speak with some technicians | Order breakfast for the team", 2, "next_action", "mm-m", "Xuống căng tin gặp các kỹ thuật viên."],
  ], "Maintenance Plan\nMonday: Line 1\nTuesday: Line 4\nWednesday: Line 3\nThursday: Line 2"),
  talk("p3-208", `
Man: Hi, I ordered some furniture from your online store, and I'm wondering when it'll arrive. The order number's seven three two.
Woman: One moment, please. The desk and the lamp have already been sent. You should get them tomorrow.
Man: And the rest?
Woman: One item is being made for you, since you chose a special color. That takes three weeks. And I'm sorry to say that we can't deliver the last one. It's no longer produced.
Man: Oh, that's a shame. That one was for my son's room.
Woman: I can offer you a similar model for the same price. Would you like me to send you a picture?
Man: Yes, please. By e-mail, if possible.`, [
    ["Why is the man calling?", "To ask about a delivery | To return a lamp | To correct an address | To choose a color", 0, "main_idea", "-mnm", "\"I'm wondering when it'll arrive.\""],
    ["Look at the graphic. Which item was meant for the man's son?", "The desk | The lamp | The armchair | The bookcase", 3, "graphic", "mmm-", "Món không còn sản xuất là tủ sách.", 2],
    ["What will the woman send the man?", "A refund for the order | A new catalog | A photograph | A corrected bill", 2, "next_action", "nn-n", "\"Would you like me to send you a picture?\""],
  ], "Order 732\nDesk: shipped\nLamp: shipped\nArmchair: in production\nBookcase: discontinued"),

  // ---------- Part 4 ----------
  talk("p4-151", `
Woman: Hello, Mr. Adeyinka. This is Corinne Blanc from Halden Engineering. Thank you for coming to the interview last Thursday. The team was very impressed, and we'd like to invite you to a second interview. This time, you'd meet our technical director, and you'd be asked to give a short presentation about a project that you've worked on. We could do this next Tuesday or Wednesday, at ten in the morning. Please let me know which day suits you better. I'll then send you some material about our company, so that you can prepare. My direct number is five five five, oh one seven three.`, [
    ["What is the purpose of the message?", "To offer a contract | To arrange another interview | To request a reference | To cancel a presentation", 1, "main_idea", "n-nm", "\"We'd like to invite you to a second interview.\""],
    ["What will Mr. Adeyinka be asked to do?", "Talk about his work | Take a written test | Visit a construction site | Choose a new director", 0, "detail", "-nnm", "Trình bày ngắn về một dự án đã làm."],
    ["What will the speaker send?", "A train ticket | A list of candidates | Some information | A signed contract", 2, "detail", "nn-n", "\"I'll then send you some material about our company.\""],
  ]),
  talk("p4-152", `
Man: Good evening, passengers. We'll begin boarding flight two eighteen to Montreal in about ten minutes. The flight is completely full tonight, so there won't be enough space in the cabin for everyone's hand luggage. If you have a small suitcase with wheels, please bring it to the desk now, and we'll check it for you at no cost. You can pick it up at the baggage claim in Montreal. We're also looking for one volunteer who'd be willing to take a later flight, in exchange for a travel voucher worth three hundred dollars. If you're interested, please speak to my colleague. Thank you for your patience.`, [
    ["What problem does the speaker mention?", "The flight is delayed. | The gate has been changed. | There is not enough room for bags. | Some passengers have not arrived.", 2, "main_idea", "nn-n", "Chuyến bay kín chỗ nên khoang không đủ chỗ cho hành lý xách tay."],
    ["What are some passengers asked to do at the desk?", "Show their passports | Pay an extra fee | Change their seats | Hand over a suitcase", 3, "detail", "nmn-", "\"Please bring it to the desk now, and we'll check it for you.\""],
    ["What can a volunteer receive?", "A travel voucher | A seat in another cabin | A free meal | A ride to the city center", 0, "detail", "-mnn", "Phiếu đi lại trị giá 300 đô la nếu chịu bay chuyến sau."],
  ]),
  talk("p4-153", `
Woman: Thank you all for coming. I'm Renate Falkner, the president of Ostrava Motors. I'm pleased to announce that we'll be building our second plant here in Dunmore. Construction starts in the spring, and the first electric engines should leave the factory two years later. We looked at eleven locations in four countries. What convinced us was the technical college here, which trains exactly the kind of people that we need. Altogether, the plant will create about nine hundred jobs. My colleague Mr. Sobel will now show you the plans, and after that, we'll be happy to take your questions.`, [
    ["What is being announced?", "The opening of a college | The merger of two companies | The construction of a factory | The launch of an electric car", 2, "main_idea", "mn-m", "Xây nhà máy thứ hai ở Dunmore."],
    ["Why was Dunmore chosen?", "It has a suitable school. | It is close to a port. | Land is inexpensive there. | The president grew up there.", 0, "detail", "-nnn", "Trường cao đẳng kỹ thuật đào tạo đúng người công ty cần."],
    ["What will happen next?", "Journalists will ask questions. | Some plans will be presented. | Visitors will tour a plant. | Workers will be hired.", 1, "next_action", "m-mm", "Ông Sobel trình bày bản vẽ trước, hỏi đáp sau."],
  ]),
  talk("p4-154", `
Man: Good morning, and welcome to the training on customer data. This will take about forty minutes. All of you work with names, addresses and bank details, and our customers trust us to look after them. Let me start with a true story. Last year, an employee at another company left a laptop on a train. It wasn't protected by a password, and eleven thousand customers had to be informed. That mistake cost the company more than two million dollars. So today, we'll go through five simple rules. At the end, there's a short quiz on the screen in front of you. You'll need eight correct answers out of ten.`, [
    ["What is the topic of the training?", "Setting up new laptops | Protecting information | Selling to bank customers | Traveling for business", 1, "main_idea", "m-mm", "Bảo vệ dữ liệu khách hàng."],
    ["Why does the speaker mention a laptop?", "To recommend a product | To find out who has lost one | To explain a travel policy | To describe an expensive mistake", 3, "inference", "nmm-", "Chuyện để quên máy khiến công ty mất hơn hai triệu đô la."],
    ["What will the listeners do at the end of the session?", "Take a test | Choose a password | Sign a form | Tell a story", 0, "next_action", "-mnm", "\"At the end, there's a short quiz.\""],
  ]),
  talk("p4-155", `
Woman: Is there a shoebox full of receipts under your desk? You're not alone. Every spring, thousands of business owners spend their weekends looking for last year's bills. At Clearbook Accounting, we do it differently. You take a photo of each receipt with your phone, and our program puts it in the right place. One of our accountants checks everything once a month, so there are no surprises at the end of the year. It costs less than you think, and you can cancel at any time. Sign up before the thirty-first of January, and we'll prepare last year's tax return for half the usual price.`, [
    ["Who is the advertisement for?", "Business owners | Accountants | Photographers | Shoe store managers", 0, "place_role", "-mmm", "Dành cho chủ doanh nghiệp ngập trong hóa đơn."],
    ["What happens once a month?", "Customers receive a bill. | A program is updated. | An expert reviews the records. | Old receipts are thrown away.", 2, "detail", "mm-m", "\"One of our accountants checks everything once a month.\""],
    ["What is offered to people who sign up in January?", "A free telephone | A reduced price | A longer contract | A visit to the office", 1, "detail", "m-nn", "Làm tờ khai thuế năm ngoái với nửa giá."],
  ]),
  talk("p4-156", `
Man: Thanks for coming at such short notice. As some of you have heard, we've received fourteen reports about the new kettle. When the water boils, the handle becomes loose. Nobody's been injured so far, but we can't take any risks. We've stopped selling it as of this morning, and we'll ask everybody who's bought one to send it back. They can choose between a replacement and their money. The press office is preparing a statement for noon. Until then, please don't answer any questions from journalists. What I need from each of you is a list of the stores in your region that still have kettles on their shelves.`, [
    ["What is the speaker mainly discussing?", "A new advertising campaign | An injured employee | A drop in kettle sales | A faulty product", 3, "main_idea", "nmm-", "Ấm mới bị lỏng tay cầm khi nước sôi."],
    ["What are the listeners told not to do?", "Speak to reporters | Contact any stores | Accept returned kettles | Leave before noon", 0, "detail", "-mmm", "\"Please don't answer any questions from journalists.\""],
    ["What should the listeners prepare?", "A public statement | A list of stores | A refund form | A repair guide", 1, "next_action", "m-mn", "Danh sách cửa hàng còn ấm trên kệ."],
  ]),
  talk("p4-157", `
Woman: So, this is the fifth floor. As you can see, it gets light from three sides. The last tenant was a law firm, and they needed a lot of small offices. But these walls can be taken out within a week, if you prefer one large space. The kitchen over there was put in two years ago, and it stays. What most people don't notice is the floor. There's space for cables under every tile, so you can put your desks wherever you like. The rent includes heating, but not electricity. If you have any questions about the contract, the owner's downstairs, and he'll be happy to meet you.`, [
    ["Who most likely are the listeners?", "Lawyers from a firm | Construction workers | Possible tenants | Owners of the building", 2, "place_role", "mm-m", "Đang được dẫn xem một tầng văn phòng cho thuê."],
    ["What does the speaker say about the walls?", "They can be removed. | They were painted recently. | They contain cables. | They must not be changed.", 0, "detail", "-nmn", "\"These walls can be taken out within a week.\""],
    ["What is included in the rent?", "Electricity | Office furniture | Parking spaces | Heating", 3, "detail", "mmn-", "\"The rent includes heating, but not electricity.\""],
  ]),
  talk("p4-158", `
Man: Good afternoon, and welcome back after lunch. Our next speaker started out as a salesperson in a shoe shop. There, Yasmin Castellano noticed something interesting. Customers who were allowed to look around without being asked any questions bought twice as much. She wrote that down, and over the years, she wrote down a lot of other things. Those notes became the book that many of you have in front of you. Today, she advises some of the largest stores in Europe. She'll speak for forty minutes, and then she'd like to do a short exercise with ten people from the audience. Please give her a warm welcome.`, [
    ["What is the purpose of the talk?", "To introduce a guest | To advertise a shoe shop | To explain an exercise | To thank the audience", 0, "main_idea", "-mmm", "Giới thiệu diễn giả Yasmin Castellano."],
    ["What did Ms. Castellano notice in the shop?", "Customers wanted lower prices. | Customers bought more when they were left alone. | Customers seldom came back. | Customers asked too many questions about the shoes.", 1, "detail", "n-nm", "Không bị hỏi han thì khách mua gấp đôi."],
    ["What will happen after forty minutes?", "Lunch will be served. | Some books will be signed. | The seminar will end. | Some people will join an activity.", 3, "next_action", "mmn-", "Làm bài thực hành ngắn với mười người trong khán phòng."],
  ]),
  talk("p4-159", `
Woman: Good morning, everyone. Before we start, I have two announcements about today's program. Mr. Okonjo's train has been delayed, so he won't be here before noon. Ms. Reuter has kindly agreed to speak in his place this morning, and he'll take over her time in the afternoon. The second announcement concerns the lunch. Because of the rain, it won't be served on the terrace, but in the lobby. If you haven't picked up your name tag yet, please do so in the first break. You'll need it to get your meal. Thank you, and enjoy the day.`, [
    ["Look at the graphic. What will the first talk be about?", "Selling to schools | Packaging | Setting prices | Customer complaints", 2, "graphic", "mm-m", "Bà Reuter nói lúc 9:30 thay ông Okonjo: cách đặt giá.", 2],
    ["Why has the location of the lunch been changed?", "The weather is bad. | The terrace is being repaired. | Too many people have come. | The kitchen is closed.", 0, "detail", "-mnn", "\"Because of the rain ...\""],
    ["What do the participants need in order to get lunch?", "A meal ticket | A copy of the program | Some change | A name tag", 3, "detail", "nmn-", "\"You'll need it to get your meal.\""],
  ], "Today's Talks\n9:30 D. Okonjo: Selling to schools\n11:00 P. Lindahl: Packaging\n2:00 S. Reuter: Setting prices\n3:30 M. Torres: Customer complaints"),
  talk("p4-160", `
Man: Let's turn to the returns. Last year, customers sent back about twelve thousand of our jackets, and each one costs us nine dollars in postage and handling. We've now analyzed the reasons, and you can see them on this slide. We can't do much about people who simply change their minds. But look at the largest group. I've compared our sizes with those of three competitors, and ours are smaller. So from the autumn collection on, we'll use the same table as everybody else. I'd also like to add a short video to the Web site that shows people how to measure themselves. Dana, could you look after that?`, [
    ["Look at the graphic. Which number does the speaker mainly want to reduce?", "46% | 27% | 15% | 12%", 0, "graphic", "-mmm", "Nhóm lớn nhất: trả vì sai cỡ, 46%.", 2],
    ["What has the speaker found out?", "The jackets are too expensive. | The company's sizes are not like those of others. | The postage has gone up. | The competitors receive more returns than the company does.", 1, "detail", "n-mm", "Cỡ áo của công ty nhỏ hơn của ba đối thủ."],
    ["What is Dana asked to do?", "Measure some jackets | Call three competitors | Organize a video | Design an autumn collection", 2, "next_action", "mm-m", "Lo đoạn phim chỉ cách tự đo cỡ."],
  ], "Why Jackets Were Returned\nWrong size: 46%\nChanged mind: 27%\nLate delivery: 15%\nDamaged: 12%"),
];
