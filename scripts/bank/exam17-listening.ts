import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười bảy: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam17Part1 = [
  creditedPhoto("97", "99", ["He's playing table tennis.", "He's serving food at a table.", "He's picking up a ball from the floor.", "He's folding a net."], 0, "one_person", 1,
    "Người đàn ông đang đánh bóng bàn. (B) dùng \"serving\" và \"table\" với nghĩa phục vụ bàn ăn."),
  creditedPhoto("98", "100", ["Passengers are boarding a ferry.", "A bicycle is being repaired.", "Potted plants have been arranged in a row.", "A streetcar is being painted."], 2, "things", 2,
    "Các chậu cây lớn xếp thành hàng dọc lối đi, phía sau là tàu điện. Không ai sửa xe đạp hay sơn tàu."),
  creditedPhoto("99", "101", ["He's cleaning his eyeglasses.", "He's holding a video camera.", "He's looking through a telescope.", "He's hanging up a picture."], 1, "one_person", 1,
    "Người đàn ông vác máy quay trên vai. Anh đeo kính chứ không lau kính."),
  creditedPhoto("100", "102", ["An airplane is taking off from a runway.", "Some luggage is being loaded onto a truck.", "A pilot is waving to a crowd.", "A man is leaning into a small airplane."], 3, "people_things", 1,
    "Người đàn ông khom người vào cửa chiếc máy bay nhỏ đang đỗ. Máy bay không cất cánh."),
  creditedPhoto("101", "103", ["Some jars are being filled by a machine.", "Goods are on display at a market.", "The lights have been switched off.", "The shelves are completely empty."], 1, "things", 1,
    "Hàng hóa, lọ và quả bày kín quầy ở chợ. Đèn đang bật và kệ đầy hàng."),
  creditedPhoto("102", "104", ["A worker is standing beside a truck.", "A truck is being washed.", "Leaves are being raked into a pile.", "A driver is changing a tire."], 0, "people_things", 1,
    "Một công nhân đội mũ bảo hộ đứng cạnh xe tải. Lá rụng dưới đất nhưng không ai cào."),
];

export const exam17Part2 = [
  p2("p2-401", "Who approved the overtime hours for this week?", ["It took well over an hour.", "Ms. Pereira did, on Monday.", "That doesn't prove anything."], 1, ["wh_who"],
    "Hỏi người duyệt. (C) dùng \"prove\" gần âm với \"approved\"."),
  p2("p2-402", "Where should I send the signed lease?", ["To our office in Leeds.", "For at least two years.", "The sign is upside down."], 0, ["wh_where"],
    "Hỏi nơi gửi hợp đồng thuê. (B) dùng \"least\" gần âm với \"lease\"."),
  p2("p2-403", "When does the trade show end?", ["I'll show you the way.", "At the convention center.", "On Sunday afternoon."], 2, ["wh_when"],
    "Hỏi khi nào kết thúc. (A) dùng \"show\" với nghĩa chỉ, (B) trả lời nơi chốn."),
  p2("p2-404", "Why is the conference room locked?", ["It's right across from the elevator.", "A video is being recorded in there.", "I left my keys at home."], 1, ["wh_why"],
    "Nêu lý do khóa cửa. (C) liên tưởng \"locked\" với chìa khóa."),
  p2("p2-405", "How many applicants do we have so far?", ["Forty-three, as of today.", "It isn't very far from here.", "The application form is online."], 0, ["wh_how"],
    "Hỏi số người. (B) dùng \"far\" với nghĩa xa."),
  p2("p2-406", "Do you need a receipt?", ["I received it last week.", "It's my grandmother's recipe.", "No, that won't be necessary."], 2, ["yes_no"],
    "Không cần hóa đơn. (B) dùng \"recipe\" gần âm với \"receipt\"."),
  p2("p2-407", "Wouldn't it be cheaper to rent the equipment?", ["Only for a short period.", "He's well equipped for the job.", "The rent is due every Friday."], 0, ["negative_question"],
    "Chỉ rẻ hơn khi thuê ngắn. (B) dùng \"equipped\" cùng gốc với \"equipment\"."),
  p2("p2-408", "What did the safety inspector recommend?", ["I expect him around noon.", "Moving the boxes away from the exit.", "She's always been a very careful and safe driver."], 1, ["wh_what"],
    "Nêu điều được khuyên. (A) dùng \"expect\" gần âm với \"inspector\"."),
  p2("p2-409", "The wireless connection keeps dropping.", ["He dropped a cup this morning.", "She has excellent business connections.", "Have you tried restarting the router?"], 2, ["statement"],
    "Gợi ý cách xử lý. (B) dùng \"connections\" với nghĩa quan hệ."),
  p2("p2-410", "Are these seats reserved for the speakers?", ["Only the first two rows.", "The loudspeakers are too quiet.", "He's a rather reserved person."], 0, ["yes_no"],
    "Chỉ hai hàng đầu. (C) dùng \"reserved\" với nghĩa kín đáo."),
  p2("p2-411", "Should I print the report or just e-mail it?", ["He's a well-known reporter.", "E-mail is more convenient.", "Yes, please do so."], 1, ["choice_question"],
    "Chọn email. (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-412", "Who's filling in for Carmen while she's away?", ["The glass is already full.", "It's a long way to the station.", "Her assistant, as far as I know."], 2, ["wh_who"],
    "Nêu người làm thay. (B) dùng \"way\" gần âm với \"away\"."),
  p2("p2-413", "When would you like your coffee served?", ["After the main course, please.", "With milk, but without any sugar.", "The server is down again."], 0, ["wh_when"],
    "Hỏi thời điểm. (B) nói cách uống, (C) dùng \"server\" với nghĩa máy chủ."),
  p2("p2-414", "You're presenting at the Monday meeting, aren't you?", ["It was such a lovely present.", "I was hoping Karim would do it.", "On the tenth of every month."], 1, ["tag_question", "indirect_answer"],
    "Mong Karim làm, tức là không muốn. (A) dùng \"present\" với nghĩa món quà."),
  p2("p2-415", "Can we get these brochures translated by Friday?", ["On both sides of the page.", "He arrived rather late, as usual.", "Not unless we pay extra."], 2, ["yes_no", "indirect_answer"],
    "Phải trả thêm mới kịp. (B) dùng \"late\" gần âm với \"translated\"."),
  p2("p2-416", "How do I reset my password?", ["There's a link on the login page.", "I passed her in the hallway.", "The table has already been set."], 0, ["wh_how"],
    "Chỉ cách làm. (B) dùng \"passed\" lặp âm với \"password\"."),
  p2("p2-417", "Why haven't the invitations gone out yet?", ["She's gone out for lunch.", "We're still waiting for the guest list.", "Thank you for inviting all of us tonight."], 1, ["wh_why"],
    "Nêu lý do chưa gửi. (A) lặp \"gone out\" với nghĩa đi ra ngoài."),
  p2("p2-418", "What's the deadline for submitting proposals?", ["He proposed a toast to the team.", "The line is very long today.", "Noon on the thirtieth."], 2, ["wh_what"],
    "Hỏi hạn chót. (A) dùng \"proposed\" cùng gốc với \"proposals\"."),
  p2("p2-419", "Let's take a short break before the next item.", ["Good idea. I need some fresh air.", "Nothing was broken, luckily.", "That item is out of stock, I'm afraid."], 0, ["request_offer"],
    "Đồng ý nghỉ. (C) dùng \"item\" với nghĩa món hàng."),
  p2("p2-420", "Has Mr. Lindqvist returned from his business trip?", ["He's busy on the telephone.", "His plane lands this evening.", "You can return it within a month."], 1, ["yes_no", "indirect_answer"],
    "Tối nay mới hạ cánh, tức là chưa về. (C) dùng \"return\" với nghĩa trả hàng."),
  p2("p2-421", "Which supplier sent us these samples?", ["I was surprised as well.", "For example, the red one.", "The company in Antwerp."], 2, ["wh_who"],
    "Nêu nhà cung cấp. (A) dùng \"surprised\" gần âm với \"supplier\", (B) dùng \"example\" gần âm với \"samples\"."),
  p2("p2-422", "Could you help me carry these files downstairs?", ["I'd be glad to, after this call.", "She filed a complaint yesterday.", "The stairs are still wet, I think."], 0, ["request_offer"],
    "Nhận lời giúp. (B) dùng \"filed\" với nghĩa nộp đơn."),
  p2("p2-423", "How was the turnout at the open house?", ["Turn left at the traffic light.", "Twice as high as last year.", "The house has four bedrooms."], 1, ["wh_how"],
    "Hỏi số người đến. (A) dùng \"turn\" lặp âm với \"turnout\"."),
  p2("p2-424", "I don't think that the air conditioner is working.", ["He works at the airport.", "It's still in excellent condition.", "I'll call the maintenance team."], 2, ["statement"],
    "Gọi đội bảo trì. (B) dùng \"condition\" gần âm với \"conditioner\"."),
  p2("p2-425", "Isn't the museum closed on Mondays?", ["Not during the summer.", "Please close the door quietly.", "His stories always amuse us."], 0, ["negative_question"],
    "Mùa hè thì thứ Hai vẫn mở. (C) dùng \"amuse\" gần âm với \"museum\"."),
];

export const exam17ShortTraps = `
p1-97 -rao
p1-98 oa-a
p1-99 a-oa
p1-100 aoo-
p1-101 a-aa
p1-102 -aaa
p2-401 r-s
p2-402 -sr
p2-403 rt-
p2-404 t-l
p2-405 -rr
p2-406 rs-
p2-407 -rr
p2-408 s-r
p2-409 rr-
p2-410 -rr
p2-411 r-y
p2-412 rs-
p2-413 -lr
p2-414 r-t
p2-415 ls-
p2-416 -rr
p2-417 r-r
p2-418 rr-
p2-419 -rr
p2-420 s-r
p2-421 ss-
p2-422 -rr
p2-423 r-r
p2-424 rs-
p2-425 -rs`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam17Listening = [
  // ---------- Part 3 ----------
  talk("p3-209", `
Man: Hi, Leticia. The deadline for the employee award is tomorrow, and we've only received four suggestions.
Woman: Only four? Last year, there were more than thirty. Did everybody get the announcement?
Man: It went out with the monthly newsletter, but I'm not sure that people read all the way to the end.
Woman: That's possible. Why don't we extend the deadline by a week, and send a separate message with a clear title?
Man: Good idea. I'll do that this afternoon. Should we mention the prize again?
Woman: Definitely. An extra day of vacation always gets attention.`, [
    ["What are the speakers discussing?", "A vacation schedule | An employee award | A monthly meeting | A new member of the team", 1, "main_idea", "m-mn", "Giải thưởng nhân viên, hạn đề cử là ngày mai."],
    ["What problem does the man mention?", "Few people have responded. | The prize is not attractive. | A newsletter was not sent out. | An employee has missed a deadline.", 0, "detail", "-mmm", "Mới nhận bốn đề cử, năm ngoái hơn ba mươi."],
    ["What will the man do this afternoon?", "Choose a winner | Take some time off | Design a newsletter | Send a message", 3, "next_action", "mmm-", "Gửi thông báo riêng với tiêu đề rõ ràng."],
  ]),
  talk("p3-210", `
Woman: Good morning, this is Renée Fontaine from the accounts department at Harcourt Printing. I'm calling about invoice number twenty-two fifteen.
Man: One moment, please. Is there a problem with the amount?
Woman: The amount's correct, but we've received it twice. Once on the third of May, and again on the tenth.
Man: Oh, I see. We changed our banking software that week. It seems that some payments went out a second time.
Woman: We can send the money back to you, or we can deduct it from your next bill. Which would you prefer?
Man: The second option would be easier for us. We'll be placing another order next month, anyway.
Woman: Fine. I'll confirm that in writing.`, [
    ["Why is the woman calling?", "To complain about a late payment | To cancel a printing order | To report a double payment | To explain a new price", 2, "main_idea", "mm-n", "Tiền hóa đơn được chuyển hai lần."],
    ["According to the man, what caused the problem?", "A change of software | An incorrect address | A missing signature | A public holiday", 0, "detail", "-nnn", "\"We changed our banking software that week.\""],
    ["What does the man decide to do?", "Pay the bill next month | Speak to his bank about a mistake | Order less than usual | Use the money for a future order", 3, "next_action", "mmn-", "Trừ vào hóa đơn sau, vì tháng tới sẽ đặt hàng nữa."],
  ]),
  talk("p3-211", `
Man: Ms. Whitfield, I've brought two versions of the lobby design. In the first one, the reception desk stays where it is now.
Woman: And in the second?
Man: It moves to the left, so that visitors see it as soon as they come through the door. We'd also gain space for a waiting area with six chairs.
Woman: I like that much better. But wouldn't it be more expensive?
Man: Somewhat. We'd have to move the electrical outlets, which adds about two thousand dollars.
Woman: That's acceptable. Could you send me a detailed estimate? I'll need it for the board meeting on Thursday.
Man: You'll have it by tomorrow evening.`, [
    ["What are the speakers looking at?", "Designs for an entrance area | Pictures of some chairs | Plans for an electrical system | Photographs of visitors", 0, "main_idea", "-mmm", "Hai bản thiết kế sảnh."],
    ["What does the man say about the second version?", "It can be completed sooner than the first one. | It has fewer chairs. | It keeps the desk in the same place. | It costs more than the first one.", 3, "detail", "nmm-", "Phải dời ổ điện, thêm khoảng hai nghìn đô la."],
    ["What does the woman ask for?", "A list of board members | A precise calculation of the cost | A shorter waiting area | A meeting on Thursday", 1, "next_action", "m-mm", "\"Could you send me a detailed estimate?\""],
  ]),
  talk("p3-212", `
Woman: Sanjay, how many participants do we have for tomorrow's focus group?
Man: We had twelve, but three of them have just canceled. They've all got a cold.
Woman: Nine's a bit low. The client expects at least ten people around the table.
Man: I could call the people on the reserve list. There are seven names on it.
Woman: Please do. And offer them seventy dollars instead of fifty, since it's such short notice.
Man: All right. What about the yogurt samples? They're still in the van.
Woman: I'll put them in the refrigerator right now. If they get warm, the test won't be worth much.`, [
    ["What will take place tomorrow?", "A job interview | A product test | A company dinner | A doctor's examination", 1, "main_idea", "n-mm", "Nhóm người dùng thử sữa chua cho khách hàng."],
    ["What will the man do?", "Buy more samples | Clean a refrigerator | Contact some people | Cancel an event", 2, "next_action", "mm-m", "Gọi những người trong danh sách dự bị."],
    ["Why does the woman mention seventy dollars?", "It is the price of a product. | It is the amount that the client paid. | It is the cost of renting a van. | It is a payment for participants.", 3, "inference", "mmm-", "Trả cao hơn vì báo gấp."],
  ]),
  talk("p3-213", `
Man: Hello, I'm calling from Northgate Pharmaceuticals. We'd like to reward our best salespeople with a trip in October. There'll be about twenty-five of them.
Woman: How nice. Have you decided where you'd like to go?
Man: Somewhere warm, with a short flight. Last year, people spent nearly two days traveling, and they weren't happy about it.
Woman: Then I'd recommend Malta. It's about three hours away, and October is still mild. I can get you a group rate at a hotel by the harbor.
Man: That sounds promising. Would there be a room for a small ceremony?
Woman: Yes, there's a hall for up to sixty people. Shall I put together an offer for four nights?
Man: Please do. I need to show it to my director by Friday.`, [
    ["What is the purpose of the trip?", "To open a new office | To train some doctors | To attend a sales conference in a warm place | To thank successful employees", 3, "main_idea", "nmm-", "\"To reward our best salespeople with a trip.\""],
    ["What was the problem with last year's trip?", "The journey took too long. | The weather was bad. | The hotel was too small. | The group was not large enough.", 0, "detail", "-mmm", "Mất gần hai ngày đi lại."],
    ["What will the woman do next?", "Reserve a hall for sixty people | Call the man's director | Prepare an offer | Visit a hotel in Malta", 2, "next_action", "mm-m", "\"Shall I put together an offer for four nights?\""],
  ]),
  talk("p3-214", `
Woman: Hi, is this the IT help desk? I can't open the drawing program. There's a message that says that my license has expired.
Man: You're the fourth person this morning. The licenses for the design team had to be renewed yesterday, and something went wrong with the payment.
Woman: How long will it take to fix? I have to send a floor plan to a client by three.
Man: Probably until this evening. But there's one computer in the training room that has a separate license. You could use that one in the meantime.
Woman: Is it free?
Man: Until two o'clock, yes. I'll write down the password for you.`, [
    ["What is the woman's problem?", "She has forgotten her password. | She cannot use a program. | Her driver's license has expired. | Her client has not replied.", 1, "main_idea", "m-mm", "Không mở được phần mềm vẽ vì hết bản quyền."],
    ["What caused the problem?", "A payment was not completed. | A file was deleted by mistake. | A cable was damaged. | A new employee entered the wrong password.", 0, "detail", "-nnm", "\"Something went wrong with the payment.\""],
    ["What does the man suggest?", "Calling the client | Waiting until tomorrow | Using another computer | Drawing the plan by hand", 2, "next_action", "mm-m", "Dùng máy ở phòng đào tạo có bản quyền riêng."],
  ]),
  talk("p3-215", `
Man: The new cash registers will be installed on Thursday, and by then, everybody has to know how to use them. How should we organize the training?
Woman: The manufacturer can send someone, but only on Wednesday, and that's our busiest day.
Woman 2: Couldn't we do it ourselves? We had the same machines in the store where I used to work. It took me about an hour to learn.
Man: Would you be willing to show the others?
Woman 2: Sure. I'd need three groups of six people, and a register that isn't connected to the real system.
Woman: There's one in the storeroom. We could set it up in the break room.
Man: Excellent. Could you two put the groups together? I'd like to see the names by noon.`, [
    ["What are the speakers planning?", "The opening of a second store | A training session | The sale of some old machines | A change in the break times", 1, "main_idea", "m-mm", "Chỉ mọi người dùng máy tính tiền mới."],
    ["Why is one of the women able to help?", "She works for the manufacturer. | She has no customers on Wednesday. | She has used the machines before. | She installed the old system.", 2, "detail", "mm-m", "Cửa hàng cũ của cô dùng loại máy này."],
    ["What does the man ask for?", "A new cash register | A key to the storeroom | A report on sales | A list of names", 3, "next_action", "mmn-", "\"I'd like to see the names by noon.\""],
  ]),
  talk("p3-216", `
Woman: Oliver, the press release about the merger is ready. Can I send it to the newspapers this afternoon?
Man: Not yet. The legal department has to read it first. Anything that mentions figures needs their approval.
Woman: How long does that usually take? We'd like to announce it tomorrow at nine.
Man: Normally two days. But I know one of the lawyers quite well. I'll ask her to look at it before she goes home.
Woman: That would save my day. Is there anything else that I should change?
Man: The text is fine. But I'd use a more recent photo of the president. In this one, he still has a beard.`, [
    ["What does the woman want to do?", "Buy a newspaper | Meet the president | Send out an announcement | Apply for a job in the legal department", 2, "main_idea", "mm-m", "Gửi thông cáo báo chí về vụ sáp nhập."],
    ["What does the man say is necessary?", "The approval of another department | The signature of the president | A meeting with some journalists | A translation of the text", 0, "detail", "-mmn", "Phòng pháp chế phải đọc trước."],
    ["What does the man recommend changing?", "The date of the merger | A picture | Some figures | The title of the text", 1, "next_action", "m-mm", "Dùng ảnh mới hơn của chủ tịch."],
  ]),
  talk("p3-217", `
Man: Professor Okada, thank you for coming. We'd like to offer six of your engineering students a place at our company next summer.
Woman: That's excellent news. What would they be doing?
Man: Each of them would join one of our project teams for ten weeks. And they'd be paid, of course.
Woman: Many of our students would need a place to stay. Rents here are very high in the summer.
Man: We've thought about that. We own some apartments near the plant, and they could live there free of charge.
Woman: Then you'll have more than six applications, I'm sure. How will you choose?
Man: We were hoping that you'd suggest some names. You know them better than we do.`, [
    ["What are the speakers discussing?", "A summer program for students | The construction of some apartments | A course in engineering | A new university building", 0, "main_idea", "-mmm", "Sáu sinh viên kỹ thuật thực tập mùa hè."],
    ["What concern does the woman mention?", "The length of the program | The cost of housing | The number of project teams | The distance to the plant", 1, "detail", "m-mm", "\"Rents here are very high in the summer.\""],
    ["What does the man ask the woman to do?", "Pay the students | Rent an apartment | Join a project team | Recommend some people", 3, "next_action", "mmm-", "\"We were hoping that you'd suggest some names.\""],
  ]),
  talk("p3-218", `
Woman: Luca, do you think that we could still get a stand at the Frankfurt book fair?
Man: I'm afraid that ship has sailed. The last ones were given away in January.
Woman: That's a pity. Our new travel series would have been perfect for it.
Man: We could still go as visitors, and arrange meetings with some of the bigger bookstores. They'll all be there.
Woman: That's true, and it would be a lot cheaper. Do you have the contact details?
Man: I have last year's list. Some of the names may have changed, though.
Woman: I'll ask the intern to check them. Could you look for a hotel? They fill up quickly.`, [
    ["What does the man mean when he says, \"that ship has sailed\"?", "A delivery is on its way. | It is too late to do something. | He prefers to travel by plane. | Some books were sent by sea.", 1, "speaker_intent", "n-mm", "Các gian hàng cuối cùng đã hết từ tháng Giêng.", 2],
    ["What does the man suggest?", "Talking to booksellers | Printing more travel guides | Renting a larger stand | Postponing the trip until January", 0, "detail", "-mmm", "Đi với tư cách khách và hẹn gặp các nhà sách lớn."],
    ["What does the woman ask the man to do?", "Check a list of names | Speak to an intern | Find accommodations | Write a book about Frankfurt", 2, "next_action", "mm-m", "\"Could you look for a hotel?\""],
  ]),
  talk("p3-219", `
Woman: Good afternoon, Delmar Logistics. How may I help you?
Man: Hello, I received a letter from you about a claim for a damaged package. It says to call extension four one two, but the person there can't help me.
Woman: I'm sorry. Two of our departments have changed offices, and they took their desks but not their phones. Claims and billing have exchanged their numbers.
Man: I see. So which one do I need now?
Woman: I can put you through. But in case the line's busy, please write down the new number.
Man: All right, I've got a pen. And is there an e-mail address as well? I'd like to send some photographs of the package.
Woman: Yes, it's at the bottom of the letter.`, [
    ["Why is the man calling?", "To ask about a job | To discuss a damaged item | To pay a bill | To report a change of address", 1, "main_idea", "n-mm", "Khiếu nại về gói hàng bị hỏng."],
    ["Look at the graphic. What number should the man call?", "405 | 412 | 418 | 430", 2, "graphic", "mm-m", "Bộ phận khiếu nại đổi số với bộ phận hóa đơn: 418.", 2],
    ["What does the man want to send?", "Some pictures | A letter | A new package | An invoice", 0, "next_action", "-mmm", "\"I'd like to send some photographs of the package.\""],
  ], "Delmar Logistics: Extensions\nSales: 405\nClaims: 412\nBilling: 418\nPersonnel: 430"),
  talk("p3-220", `
Man: Hi, this is Curtis from the Lakeview Inn. I've got your invoice for the new bed linen here, and something isn't right.
Woman: I'm sorry to hear that. What seems to be the problem?
Man: The sheets and the towels are fine. But we haven't received any pillowcases yet. The driver said that they'd come next week.
Woman: You're right. They should have been billed separately. I'll send you a new invoice without that item, and we'll charge you once they've arrived.
Man: Thank you. By the way, do you also sell bathrobes? Our guests keep asking.
Woman: We do. I'll put a catalog in the next delivery.`, [
    ["Where does the man work?", "At a hotel | At a laundry | At a clothing store | At a delivery company", 0, "place_role", "-mmm", "Lakeview Inn, khách hay hỏi áo choàng tắm."],
    ["Look at the graphic. Which amount will be removed from the invoice?", "$45 | $310 | $640 | $180", 3, "graphic", "mmm-", "Vỏ gối chưa giao: 180 đô la.", 2],
    ["What will the woman include in the next delivery?", "Some free samples | A catalog | A discount card | A bathrobe", 1, "next_action", "n-nm", "\"I'll put a catalog in the next delivery.\""],
  ], "Invoice 881, Lakeview Inn\nBed sheets: $640\nPillowcases: $180\nTowels: $310\nDelivery: $45"),
  talk("p3-221", `
Woman: Hello, I have a delivery for Novak Instruments. The address just says "Elm Business Park," and there are four buildings.
Man: Let me show you on the plan. We're here at the gate. The first building on your left is the canteen.
Woman: And Novak?
Man: They're right behind it. But you can't stop there today, because the pavement's being repaired. You'd better park on the other side of the road, directly across from them.
Woman: Will that be all right? It's a big truck.
Man: I'll call them and let them know. They have a cart that you can use for the boxes.
Woman: Great. I'll need somebody to sign for them, too.`, [
    ["Who most likely is the woman?", "A security guard | A delivery driver | An engineer | A construction worker", 1, "place_role", "m-mm", "Lái xe tải giao hàng cho Novak Instruments."],
    ["Look at the graphic. Where will the woman most likely park?", "At Building 1 | At Building 2 | At Building 3 | At Building 4", 3, "graphic", "mmm-", "Đối diện tòa nhà của Novak (số 2) là tòa số 4.", 3],
    ["What does the man offer to do?", "Carry some boxes | Sign for a delivery | Make a phone call | Move his car", 2, "next_action", "mm-m", "\"I'll call them and let them know.\""],
  ], "Elm Business Park (from the gate)\nLeft side: Building 1, Canteen; Building 2, Novak Instruments\nRight side: Building 3, Bank (across from 1); Building 4, Print shop (across from 2)"),

  // ---------- Part 4 ----------
  talk("p4-161", `
Man: Hello, Ms. Arden. This is Philippe from Maison Furniture. I'm calling about the sofa that you ordered last week for your waiting room. Unfortunately, the gray fabric that you chose is no longer being made. We have two other grays that are very similar, and I've put samples of both in the mail for you. You should get them tomorrow. If you like one of them, just call me, and we can start right away. The sofa would then be ready on the date that we agreed on. If you'd rather choose a completely different color, please come to our showroom. It'll take a little longer in that case.`, [
    ["What problem does the speaker mention?", "A delivery has been lost. | A material is not available. | A showroom has closed. | A sofa is too large for a room.", 1, "main_idea", "n-mm", "Loại vải xám khách chọn không còn sản xuất."],
    ["What has the speaker sent to Ms. Arden?", "A bill | A catalog | A new sofa | Some samples", 3, "detail", "nnm-", "\"I've put samples of both in the mail for you.\""],
    ["What does the speaker say about choosing a different color?", "It will cost extra. | It is no longer possible. | It will cause a delay. | It must be done by telephone.", 2, "detail", "nm-m", "\"It'll take a little longer in that case.\""],
  ]),
  talk("p4-162", `
Woman: And now the business news. The software company Tellum has confirmed that it will move its headquarters from Boston to Raleigh next summer. About four hundred employees are affected. The company says that rents in Boston have doubled over the past ten years, and that it has found a larger building in Raleigh for half the price. Employees who are willing to move will receive financial help. Those who prefer to stay can apply to work from home permanently. Tellum's shares rose by three percent this morning. After the break, we'll speak with a travel expert about the airline industry.`, [
    ["What is the report mainly about?", "The relocation of a company | The launch of a computer program | The rising price of homes | The closing of an airline", 0, "main_idea", "-mmm", "Tellum chuyển trụ sở từ Boston về Raleigh."],
    ["What reason does the company give?", "A lack of qualified staff | High rents | Damage to a building | Falling share prices", 1, "detail", "n-nm", "Tiền thuê ở Boston tăng gấp đôi trong mười năm."],
    ["What will listeners hear after the break?", "A weather report | A piece of music | A report about Boston | An interview", 3, "next_action", "nnm-", "\"We'll speak with a travel expert.\""],
  ]),
  talk("p4-163", `
Man: Ladies and gentlemen, this is your driver speaking. In about five minutes, we'll be stopping at the Green Valley service area. We'll stay for thirty minutes. There's a restaurant on the left, and the restrooms are behind the gas station. Please take your valuables with you, because the bus will be locked. We'll leave at exactly a quarter past two. Last week, I had to wait for two passengers, and the whole group missed a ferry, so please be on time. If you'd like to stretch your legs, there's a nice path behind the parking area. From here, it's about another two hours to Quebec City.`, [
    ["Who is the speaker?", "A restaurant owner | A tour organizer | A ferry captain | A bus driver", 3, "place_role", "mnm-", "\"This is your driver speaking.\""],
    ["What are the listeners advised to do?", "Keep their valuables with them | Pay for the parking | Reserve a table | Stay on the bus", 0, "detail", "-mmm", "Xe sẽ khóa nhưng nên mang theo đồ quý."],
    ["Why does the speaker mention last week's trip?", "To explain a change of route | To recommend a restaurant | To stress that people should be on time | To apologize for a delay", 2, "inference", "nm-m", "Chờ hai người mà cả đoàn lỡ phà.", 2],
  ]),
  talk("p4-164", `
Woman: Good morning, and welcome to the customer service center. I'm Philippa, and I'll be your trainer for the next two weeks. This week, you won't be taking any calls yourselves. You'll sit next to an experienced colleague and listen. Next week, you'll start answering simple questions. You'll find a folder on your desk. Inside, there are the fifty questions that we hear most often. Please read them tonight, but don't learn the answers by heart. Our callers notice immediately when somebody is reading from a script. We'll have lunch together at twelve, and this afternoon, I'll show you how the telephone system works.`, [
    ["What will the listeners do this week?", "Answer simple questions | Listen to calls | Write a script | Repair some telephones", 1, "detail", "m-mm", "Tuần này ngồi nghe cạnh đồng nghiệp; tuần sau mới trả lời."],
    ["What are the listeners told not to do?", "Memorize some answers | Talk to their colleagues | Take the folder home | Have lunch before twelve", 0, "detail", "-mmm", "\"Don't learn the answers by heart.\""],
    ["What will happen this afternoon?", "The listeners will take a test. | A customer will visit the center. | A system will be explained. | The training will end early.", 2, "next_action", "nm-n", "\"I'll show you how the telephone system works.\""],
  ]),
  talk("p4-165", `
Man: Does your team do business in Spanish, German or Japanese? Then your team should speak Spanish, German or Japanese. At Office Languages, we bring the teacher to your company. Each lesson takes three quarters of an hour, and we plan them around your working day, even at seven in the morning. What makes us different is the content. Your salespeople learn how to make an offer, and your engineers learn how to explain a machine. Before we start, we check everybody's level, and that test is free. There are never more than six people in a group. Call us this week, and you'll get the first month for the price of two weeks.`, [
    ["What type of service is being advertised?", "Business travel | Language training | Staff recruitment | Machine repair", 1, "main_idea", "n-nm", "Dạy tiếng Tây Ban Nha, Đức, Nhật tại công ty."],
    ["What is special about the lessons?", "They are adapted to the participants' jobs. | They take place on weekends. | They are given over the Internet. | They are taught by salespeople and engineers.", 0, "detail", "-nnm", "Nhân viên bán hàng học cách chào giá, kỹ sư học cách giải thích máy."],
    ["What does the company offer free of charge?", "A textbook | A month of lessons | A visit to a school | A test", 3, "detail", "nmn-", "\"That test is free.\""],
  ]),
  talk("p4-166", `
Woman: I have one more item, and I think that you'll like it. From the first of next month, you'll be able to decide for yourselves when your working day begins. You may start at any time between seven and ten in the morning, as long as you're here between ten and three. Those are the hours when we'll hold all our meetings. The idea came from the employee survey. More than half of you said that the traffic in the morning was your biggest problem. We'll try this for six months. If you talk to customers on the telephone, please speak to your manager first, because somebody always has to be there at eight.`, [
    ["What is the speaker announcing?", "Longer working days | Flexible working hours | A new office location | A change in the survey", 1, "main_idea", "m-nm", "Tự chọn giờ bắt đầu từ bảy đến mười giờ."],
    ["Why was the change made?", "Many employees had trouble getting to work. | The meetings took too much time. | Customers had complained about the service. | The building had to close earlier.", 0, "detail", "-mmn", "Hơn một nửa nói giao thông buổi sáng là vấn đề lớn nhất."],
    ["Who is asked to speak to a manager?", "Employees who live far away | Employees who work part-time | Employees who want to start at seven | Employees who take calls from customers", 3, "detail", "mnm-", "Luôn phải có người trực điện thoại lúc tám giờ."],
  ]),
  talk("p4-167", `
Man: Good afternoon, and welcome to the new Ferrant Research Center. Three years ago, this was an empty parking lot. Today, a hundred and forty scientists from twenty-two countries will work under one roof. In the past, our laboratories were spread over four cities, and people who worked on the same problem met once a year. That cost us time, and in medicine, time matters. I'd like to thank the city of Grenoble, which built the new bus line that stops right in front of the door. In a moment, Dr. Samira Haddad, who will be in charge of the center, will cut the ribbon. After that, you're all invited to a tour of the building.`, [
    ["What is the occasion of the speech?", "The opening of a building | The retirement of a scientist | The start of a bus service | The end of a conference", 0, "main_idea", "-nmn", "Khánh thành trung tâm nghiên cứu."],
    ["What was the problem in the past?", "There was not enough parking. | The laboratories were too old. | Scientists worked far away from each other. | The city refused to help.", 2, "detail", "mm-m", "Phòng thí nghiệm nằm rải rác ở bốn thành phố."],
    ["What will the listeners do after the ribbon has been cut?", "Hear a lecture by Dr. Haddad | Take a bus to the city | Return to their laboratories | See the inside of the center", 3, "next_action", "mmm-", "\"You're all invited to a tour of the building.\""],
  ]),
  talk("p4-168", `
Woman: Welcome to the Northwind energy park. My name's Ingunn, and I've worked here since the first turbine went up. Before we get out of the van, please put on your helmets. You'll find them under your seats. Each of these turbines is a hundred and thirty meters high, and it produces enough electricity for about three thousand homes. People often ask me whether they're noisy. Listen for yourselves when we stand underneath. Today, we'll be able to go inside number twelve, because it's been switched off for maintenance. There's an elevator, but it only takes two people at a time, so please be patient. Photographs are welcome everywhere.`, [
    ["Where is the talk taking place?", "At a helmet factory | At an airfield | At a wind farm | At an apartment building", 2, "place_role", "mn-m", "Khu tua-bin gió Northwind."],
    ["What does the speaker say about the noise?", "It is louder than an airplane. | Visitors can judge it themselves. | It can be heard only at night. | It has led to complaints from homes nearby.", 1, "detail", "n-nm", "\"Listen for yourselves when we stand underneath.\""],
    ["Why can visitors go inside one of the turbines?", "It is not in operation. | It is the smallest one. | It has a large elevator. | It was built for tourists.", 0, "detail", "-nmn", "Tua-bin số mười hai đang tắt để bảo trì."],
  ]),
  talk("p4-169", `
Man: Good morning, everyone, and welcome to our training day. You'll find the program on the back of your name tag. We have to make one change. The projector in the Blue Room isn't working, so the session that was planned there will take place in the cafeteria instead. Everything else stays as it is. Between the sessions, there'll be a break of fifteen minutes, and coffee will be served in front of the Green Room. Please fill in the feedback form at the end of the day, and leave it on your chair. We read every single one. Last year, forty of you asked for more comfortable seats, and as you can see, we've listened.`, [
    ["Look at the graphic. Which session has been moved?", "Negotiating with suppliers | Writing clear reports | Managing your time | Presenting figures", 2, "graphic", "mm-m", "Buổi ở phòng Xanh dương: quản lý thời gian.", 2],
    ["What should participants do with the form?", "Hand it to the speaker | Leave it on their seats | Put it in a box in the cafeteria | Keep it until next year", 1, "next_action", "m-mm", "\"Leave it on your chair.\""],
    ["What has been improved since last year's event?", "The coffee | The length of the breaks | The program | The seating", 3, "detail", "mmm-", "Bốn mươi người xin ghế thoải mái hơn và nay đã đổi."],
  ], "Training Day\nGreen Room: Negotiating with suppliers\nRed Room: Writing clear reports\nBlue Room: Managing your time\nWhite Room: Presenting figures"),
  talk("p4-170", `
Woman: Thanks for coming, everybody. I'd like to talk about our delivery companies. We work with four of them, and their contracts all end in December. On the slide, you can see how many of our packages arrived on time last quarter. One company has been clearly better than the others, and we'd like to extend that contract for three years. With the two in the middle, we'll negotiate. But I don't see how we can continue with the one at the bottom. Nearly one in three packages was late, and our customers don't blame the driver. They blame us. Yusuf, please find out what other companies charge, and let us have a comparison by the end of the month.`, [
    ["What is the topic of the talk?", "The price of some packages | The hiring of new drivers | The performance of some partners | The opening hours in December", 2, "main_idea", "mm-m", "Tỷ lệ giao đúng hẹn của bốn hãng vận chuyển."],
    ["Look at the graphic. With which company will the speaker most likely end the contract?", "Rapida | Transpost | Northline | City Couriers", 2, "graphic", "mm-m", "Gần một phần ba bị trễ: Northline, 69% đúng hẹn.", 2],
    ["What is Yusuf asked to do?", "Compare some prices | Talk to the drivers | Apologize to the customers | Extend a contract", 0, "next_action", "-mmm", "\"Find out what other companies charge.\""],
  ], "Packages Delivered on Time\nRapida: 88%\nTranspost: 97%\nNorthline: 69%\nCity Couriers: 91%"),
];
