import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười lăm: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam15Part1 = [
  creditedPhoto("85", "87", ["A bus is parked outdoors.", "Passengers are waiting at a bus stop.", "A bus is being towed away.", "Mechanics are changing a tire."], 0, "things", 1,
    "Chiếc xe buýt hai tầng đỗ ngoài trời. Không có hành khách và không ai thay lốp."),
  creditedPhoto("86", "88", ["They're shaking hands across a counter.", "One of the women is closing a window.", "They're having a conversation.", "One of the women is putting on a badge."], 2, "people_things", 1,
    "Hai người phụ nữ đang trò chuyện bên máy tính. Thẻ tên đã đeo sẵn."),
  creditedPhoto("87", "89", ["He's climbing over a fence.", "He's walking through a forest.", "He's taking off his heavy backpack.", "He's cutting down a tree."], 1, "one_person", 1,
    "Người đàn ông đeo ba lô đi bộ trong rừng. Anh không cởi ba lô."),
  creditedPhoto("88", "90", ["Food is being cooked on a stove.", "The plates have been stacked.", "A waiter is taking an order.", "Some drinks have been placed on a table."], 3, "people_things", 1,
    "Trên bàn có hai ly đồ uống và hai đĩa bánh. Đĩa để riêng, không xếp chồng."),
  creditedPhoto("89", "91", ["He's standing beside a podium.", "He's looking out of a window.", "He's setting up some chairs.", "He's writing on a screen."], 0, "one_person", 1,
    "Người đàn ông đứng cạnh bục, gần màn chiếu. Anh không viết và không nhìn ra cửa sổ."),
  creditedPhoto("90", "92", ["They're tuning a piano.", "They're moving a music stand.", "They're playing string instruments.", "They're applauding a performer on stage."], 2, "people_things", 1,
    "Hai người đang chơi vĩ cầm trước giá nhạc. Không ai di chuyển giá nhạc."),
];

export const exam15Part2 = [
  p2("p2-351", "Who designed this brochure?", ["It was signed on Monday.", "An agency in Milan.", "About five hundred copies."], 1, ["wh_who"],
    "Hỏi người thiết kế. (A) dùng \"signed\" gần âm với \"designed\"."),
  p2("p2-352", "When's the next train to Oxford?", ["In about ten minutes.", "It's raining in Oxford today.", "From platform three, usually."], 0, ["wh_when"],
    "Hỏi giờ tàu. (B) dùng \"raining\" gần âm với \"train\", (C) trả lời nơi chốn."),
  p2("p2-353", "Where can I find the first-aid kit?", ["I was the first to arrive.", "He's a kitchen assistant.", "Next to the fire extinguisher."], 2, ["wh_where"],
    "Chỉ chỗ để hộp sơ cứu. (B) dùng \"kitchen\" gần âm với \"kit\"."),
  p2("p2-354", "Why did you take the stairs?", ["The elevator was crowded.", "She was staring at the clock.", "Yes, I'll take two of them."], 0, ["wh_why"],
    "Nêu lý do. (B) dùng \"staring\" gần âm với \"stairs\"."),
  p2("p2-355", "How was the food on the plane?", ["It's a very simple plan.", "Not bad at all, actually.", "We flew over the mountains."], 1, ["wh_how"],
    "Nhận xét đồ ăn. (A) dùng \"plan\" gần âm với \"plane\"."),
  p2("p2-356", "Are we supposed to wear a badge?", ["Where did you buy that bag?", "I suppose he's at lunch.", "Only in the laboratory."], 2, ["yes_no"],
    "Chỉ trong phòng thí nghiệm mới phải đeo. (B) dùng \"suppose\" cùng gốc với \"supposed\"."),
  p2("p2-357", "Could I get a glass of water, please?", ["Of course. Ice or no ice?", "These are my reading glasses.", "The water is quite deep here."], 0, ["request_offer"],
    "Nhận lời và hỏi thêm. (B) dùng \"glasses\" với nghĩa kính."),
  p2("p2-358", "Do you prefer the morning shift or the night shift?", ["Yes, I'd prefer that, too.", "I'm not much of a morning person.", "We had to shift the desk a little."], 1, ["choice_question", "indirect_answer"],
    "Không hợp buổi sáng, tức là chọn ca đêm. (C) dùng \"shift\" với nghĩa dịch chuyển."),
  p2("p2-359", "This contract has to be signed today.", ["We lost contact last year.", "There's a sign on the front door.", "Then I'd better call the director."], 2, ["statement"],
    "Phải gọi giám đốc để ký. (A) dùng \"contact\" gần âm với \"contract\"."),
  p2("p2-360", "Haven't you met Ms. Iwata before?", ["Yes, at the trade show in Berlin.", "The meter is behind the building.", "We met the deadline by an hour."], 0, ["negative_question"],
    "Đã gặp ở hội chợ. (C) dùng \"met\" với nghĩa kịp hạn."),
  p2("p2-361", "What kind of paint should we use outside?", ["He's painting a portrait of her.", "Something that can stand the rain.", "That's very kind of you to say."], 1, ["wh_what"],
    "Loại chịu được mưa. (C) dùng \"kind\" với nghĩa tử tế."),
  p2("p2-362", "You ordered the vegetarian dish, didn't you?", ["The dishes are in the sink.", "In alphabetical order, please.", "No, mine is the pasta."], 2, ["tag_question"],
    "Món của tôi là mì. (A) dùng \"dishes\" với nghĩa bát đĩa."),
  p2("p2-363", "Let me carry one of those bags for you.", ["Thank you, that's very kind.", "The car is in the garage.", "Paper or plastic, madam?"], 0, ["request_offer"],
    "Nhận lời giúp. (B) dùng \"car\" gần âm với \"carry\"."),
  p2("p2-364", "How many chairs will we need?", ["She's chairing the meeting.", "It depends on how many reply.", "Next to the long table."], 1, ["wh_how", "indirect_answer"],
    "Tùy số người trả lời. (A) dùng \"chairing\" với nghĩa chủ trì."),
  p2("p2-365", "Has the photographer sent the pictures?", ["I can picture it very clearly.", "He took the photographs outside.", "I'll check my in-box again."], 2, ["yes_no", "indirect_answer"],
    "Để xem lại hộp thư, tức là chưa rõ. (A) dùng \"picture\" với nghĩa hình dung."),
  p2("p2-366", "Where was the last conference held?", ["In a small town near Geneva.", "It lasted for three whole days.", "She held the door for me."], 0, ["wh_where"],
    "Hỏi nơi tổ chức. (B) dùng \"lasted\" lặp âm với \"last\"."),
  p2("p2-367", "I think we've taken the wrong exit.", ["The exam was too difficult.", "Let me look at the map.", "Everyone was very excited."], 1, ["statement"],
    "Đề nghị xem bản đồ. (C) dùng \"excited\" gần âm với \"exit\"."),
  p2("p2-368", "Why hasn't the store opened yet?", ["It's stored in a cool place.", "Yes, it was open yesterday.", "The owner overslept, I'm told."], 2, ["wh_why"],
    "Nêu lý do. (A) dùng \"stored\" gần âm với \"store\"."),
  p2("p2-369", "Will you be joining us on Friday?", ["If my flight is on time.", "She has joint pain in her knee.", "It was a very busy Friday."], 0, ["yes_no", "indirect_answer"],
    "Đến nếu chuyến bay đúng giờ. (B) dùng \"joint\" gần âm với \"joining\"."),
  p2("p2-370", "Who's responsible for ordering supplies?", ["What a nice surprise!", "Each department does its own.", "On the second shelf from the top."], 1, ["wh_who"],
    "Mỗi phòng tự lo. (A) dùng \"surprise\" gần âm với \"supplies\"."),
  p2("p2-371", "Which of the two apartments did you choose?", ["They live quite far apart.", "Two bedrooms and a balcony.", "The one above the bakery."], 2, ["wh_what"],
    "Chỉ căn đã chọn. (A) dùng \"apart\" gần âm với \"apartments\"."),
  p2("p2-372", "Shouldn't we call a taxi soon?", ["There's one waiting outside.", "I'll call it a day, then.", "The tax form is on your desk."], 0, ["negative_question", "indirect_answer"],
    "Đã có xe chờ sẵn. (C) dùng \"tax\" gần âm với \"taxi\"."),
  p2("p2-373", "How do you like living in the country?", ["Three different countries, so far.", "It took a while, but I love it.", "I used to leave at seven."], 1, ["wh_how"],
    "Nêu cảm nhận. (C) dùng \"leave\" gần âm với \"living\"."),
  p2("p2-374", "What did you decide about the logo?", ["On both sides of the street.", "He has decided to go alone.", "We're going with the green one."], 2, ["wh_what"],
    "Chọn mẫu màu xanh lá. (A) dùng \"sides\" gần âm với \"decide\"."),
  p2("p2-375", "Should we discuss this now or over lunch?", ["I'm free until eleven.", "The lunch special is soup today.", "Nobody disagreed with him."], 0, ["choice_question", "indirect_answer"],
    "Rảnh đến mười một giờ, tức là nói luôn bây giờ. (B) lặp từ \"lunch\", (C) dùng \"disagreed\" gần âm với \"discuss\"."),
];

export const exam15ShortTraps = `
p1-85 -oaa
p1-86 aa-a
p1-87 o-aa
p1-88 aaa-
p1-89 -aaa
p1-90 oa-a
p2-351 s-l
p2-352 -sl
p2-353 rs-
p2-354 -sr
p2-355 s-l
p2-356 sr-
p2-357 -rr
p2-358 y-r
p2-359 sr-
p2-360 -sr
p2-361 r-r
p2-362 rr-
p2-363 -sl
p2-364 r-l
p2-365 rl-
p2-366 -rr
p2-367 s-s
p2-368 sr-
p2-369 -sr
p2-370 s-l
p2-371 sl-
p2-372 -rs
p2-373 r-s
p2-374 sr-
p2-375 -rs`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam15Listening = [
  // ---------- Part 3 ----------
  talk("p3-183", `
Woman: Hello, I left my laptop here for repair last week. The name's Bianchi.
Man: Ah, yes. It's ready. We replaced the battery and cleaned the fan. It was full of cat hair.
Woman: That sounds like my house. Is everything still on it? I've got my whole thesis on that computer.
Man: We didn't touch your files. But may I give you some advice? Buy a small external drive and make a copy tonight. These machines don't live forever.
Woman: You're right. Do you sell them?
Man: We do. This one's thirty-five dollars, and it fits in your pocket.
Woman: I'll take it.`, [
    ["What is the purpose of the woman's visit?", "To buy a new computer | To return a battery | To collect a repaired item | To complain about a service", 2, "main_idea", "mn-n", "Đến lấy máy tính đã sửa."],
    ["What is the woman worried about?", "Losing her work | Paying too much | Finding her cat | Missing a class", 0, "detail", "-nmn", "Cả luận văn nằm trong máy."],
    ["What does the man recommend?", "Using a different repair shop | Saving her files on another device | Cleaning the fan once a week | Buying a larger battery", 1, "next_action", "n-mm", "Mua ổ cứng ngoài và sao chép ngay tối nay."],
  ]),
  talk("p3-184", `
Man: Good evening. We have a table for two at half past seven, under Osborne.
Woman: Welcome, Mr. Osborne. Your table's by the window. Oh, I see that there are four of you.
Man: Yes, I'm sorry. We ran into some old friends at the theater. Is that a problem?
Woman: Not by the window, I'm afraid. But there's a larger table in the garden, if you don't mind the fresh air.
Man: That sounds even better. My wife's brought a warm jacket.
Woman: Wonderful. We also have blankets. Just give me two minutes to light the candles.`, [
    ["What is the problem?", "The restaurant has lost a reservation. | The group is larger than expected. | The garden is closed this evening. | The guests have arrived too early.", 1, "main_idea", "n-mm", "Đặt bàn hai người nhưng có bốn người đến."],
    ["Where did the man meet his friends?", "At a theater | In a garden | At a clothing store | In another restaurant", 0, "detail", "-mnn", "\"We ran into some old friends at the theater.\""],
    ["What will the woman do next?", "Bring a menu | Take the guests' coats | Look for some blankets | Prepare a table", 3, "next_action", "nmm-", "\"Just give me two minutes to light the candles.\""],
  ]),
  talk("p3-185", `
Woman: Hi, Klaus. I'm at the printer's, and they've shown me the poster for the summer festival. It looks great, but I have a question.
Man: Is it the date? I checked it three times.
Woman: The date's fine. But it says that admission is free, and I thought we were charging five dollars this year.
Man: That was the plan in March. Then the bank agreed to pay for the stage, so we decided to let everybody in for free.
Woman: Oh, that's good news! So I can tell them to start printing?
Man: Go ahead. Four hundred copies, please, and ask them to add the bank's name at the bottom.`, [
    ["What does the woman ask about?", "The date of an event | The price of the posters | The color of a stage | The cost of admission", 3, "main_idea", "mnm-", "Áp phích ghi vào cửa miễn phí, cô tưởng thu 5 đô la."],
    ["Why was a plan changed?", "A company offered financial support. | A festival was not popular. | A poster contained several serious mistakes. | A stage was too small.", 0, "detail", "-nnm", "Ngân hàng trả tiền sân khấu."],
    ["What does the man want to have added?", "A new date | A telephone number | The name of a sponsor | A map of the festival", 2, "next_action", "mn-m", "\"Add the bank's name at the bottom.\""],
  ]),
  talk("p3-186", `
Man: Excuse me, are you the person who runs the dog school?
Woman: I am. And who's this handsome fellow?
Man: This is Biscuit. He's two years old, and he's very sweet, but he jumps on everyone who comes to our door. Last week, he knocked over the mailman.
Woman: Oh dear. That's quite common with young dogs. I'd suggest the beginners' course. It's eight Saturdays, and you'd both have to come.
Man: I work every other Saturday. Could my daughter take my place on those days? She's sixteen.
Woman: Certainly. In fact, it's good for him to learn to listen to more than one person.`, [
    ["What problem does the man describe?", "His dog is often ill. | His dog behaves badly with visitors. | His dog does not like the new mailman. | His dog has run away twice.", 1, "main_idea", "n-mn", "Chó nhảy lên mọi người đến nhà."],
    ["Why can't the man come to every lesson?", "He has to work. | He lives too far away. | His daughter needs him at home. | The course is too expensive.", 0, "detail", "-nmn", "\"I work every other Saturday.\""],
    ["What does the woman think of the man's idea?", "It will cost extra. | It is against the rules. | It should be discussed later. | It is useful for the dog.", 3, "inference", "nnn-", "Tốt cho chó khi nghe lời hơn một người."],
  ]),
  talk("p3-187", `
Woman: The bus company has just called. The coach for Friday's trip to the glass factory has broken down, and they don't have another one.
Man: Oh no. There are thirty-eight students, and the factory's expecting us at ten.
Woman: Could we go by train? There's a station about a kilometer from the factory.
Man: With a group that size, we'd have to reserve. Let me look. The 8:12 still has seats.
Woman: And who'll tell the parents? They think that the children are leaving from the school.
Man: I'll write to them this evening. Could you call the factory, and warn them that we may be a little late?`, [
    ["Where do the speakers most likely work?", "At a school | At a bus company | At a glass factory | At a train station", 0, "place_role", "-mmm", "Chuyến đi của ba mươi tám học sinh."],
    ["What do the speakers decide to do?", "Visit a different factory | Go on another day | Rent several cars | Travel by train", 3, "detail", "nnm-", "Chuyến 8:12 còn chỗ."],
    ["What is the woman asked to do?", "Write to the parents | Contact the factory | Repair a coach | Count the students", 1, "next_action", "m-mm", "\"Could you call the factory ...?\""],
  ]),
  talk("p3-188", `
Man: Have you two tried the new time sheets yet? I can't make sense of them.
Woman: I can't, either. I spent twenty minutes on it yesterday, and then it told me that I'd worked for minus three hours.
Woman 2: I had the same trouble, until Farid showed me a trick. You have to enter the break first, and then the times.
Man: The break first? Why doesn't it say so anywhere?
Woman 2: That's what I asked him. He's going to write a short guide, but he's on vacation until Monday.
Woman: Could you show us on your computer in the meantime?
Woman 2: Sure. Come over after lunch.`, [
    ["What are the speakers having difficulty with?", "A new form | A long lunch break | A broken clock | A vacation plan", 0, "main_idea", "-mnm", "Bảng chấm công mới."],
    ["What did Farid do?", "He made a mistake in a computer program. | He worked for three extra hours. | He explained how something works. | He bought a new computer.", 2, "detail", "nm-m", "\"Farid showed me a trick.\""],
    ["What will the speakers do after lunch?", "Write a guide | Call Farid at home | Go on vacation | Meet at a colleague's desk", 3, "next_action", "mnm-", "\"Come over after lunch.\""],
  ]),
  talk("p3-189", `
Woman: Mr. Tanaka? I'm Lucia Romano from the city archive. Thank you for bringing in your grandfather's photographs.
Man: I found them in a shoebox. I hope that they're of some use.
Woman: They're a treasure! This one shows the old fish market, which burned down in 1931. We didn't have a single picture of the inside.
Man: Really? I nearly threw them away. Would you like to keep them?
Woman: We'd love to. But we could also scan them and give you back the originals, if you'd prefer.
Man: Please keep them. They'll be safer here than under my bed. Could I have a copy of the one with the boat, though? That's my mother on it.`, [
    ["What has the man brought?", "Some old pictures | A painting of a boat | A box of shoes | Some city maps", 0, "main_idea", "-mmn", "Ảnh cũ của ông nội trong hộp giày."],
    ["Why is the woman excited about one of the items?", "It is worth a lot of money. | It was taken by a famous artist. | It shows a building that no longer exists. | It shows a member of her family.", 2, "detail", "nn-m", "Chợ cá cháy năm 1931, chưa từng có ảnh bên trong."],
    ["What does the man ask for?", "A new shoebox | A copy of a picture | A ticket for the archive | A letter for his mother", 1, "next_action", "m-nm", "\"Could I have a copy of the one with the boat, though?\""],
  ]),
  talk("p3-190", `
Man: Harriet, I've finished the plan for your new kitchen. As you can see, the sink's now under the window.
Woman: Oh, I love that. And there's so much more space for cooking. But where's the door to the garden?
Man: I had to move it about a meter to the left. Otherwise, it would have hit the refrigerator.
Woman: I see. My husband wanted a table for six, though. This one looks rather small.
Man: It can be pulled out. When it's open, there's room for eight.
Woman: You've thought of everything! What's the next step?
Man: If you're happy with it, I'll order the cabinets. They take five weeks to arrive.`, [
    ["What are the speakers looking at?", "A cookbook | A garden | A drawing of a room | A list of furniture prices", 2, "main_idea", "mm-n", "Bản vẽ căn bếp mới."],
    ["What does the man say about the table?", "It is too big for the kitchen. | It can be made larger. | It will stand in the garden. | It was chosen by the woman's husband.", 1, "detail", "m-mm", "\"It can be pulled out.\""],
    ["What will probably happen next?", "Some furniture will be ordered. | A door will be painted. | The refrigerator will be moved. | The plan will be sent to a client.", 0, "next_action", "-mmn", "\"I'll order the cabinets.\""],
  ]),
  talk("p3-191", `
Woman: Good morning, Theo. Did you manage to finish the report for the Singapore office?
Man: Almost. I was here until eleven last night, and my laptop decided to install an update.
Woman: Let me guess. It took an hour.
Man: An hour and twenty minutes. I watched the little circle go round and round.
Woman: I've been there. Well, it's three in the afternoon in Singapore now, so they'll go home in about two hours.
Man: I only need thirty minutes. The numbers are done. I just have to write the summary.
Woman: Then I'll make sure that nobody disturbs you. Coffee?
Man: You're an angel. Black, please.`, [
    ["What does the woman imply when she says, \"I've been there\"?", "She has visited Singapore. | She was also in the office last night. | She has already read the report. | She has had the same experience.", 3, "speaker_intent", "mmn-", "Cô cũng từng gặp cảnh máy tính cập nhật lâu.", 2],
    ["What does the man still have to do?", "Check some numbers | Write a short text | Install an update | Call an office abroad", 1, "detail", "m-mm", "\"I just have to write the summary.\""],
    ["What does the woman offer to do?", "Keep other people away | Finish the report herself | Repair a laptop | Send a message to Singapore", 0, "next_action", "-nmm", "\"I'll make sure that nobody disturbs you.\""],
  ]),
  talk("p3-192", `
Man: Hello. I've got a toothache, and I was hoping to see Dr. Ferro today.
Woman: Dr. Ferro's fully booked, I'm afraid. We have four dentists here, though. Let me check who's free.
Man: Anybody will do. But I have to pick up my son from school at three.
Woman: Then the late afternoon's no good. Here's the list of open appointments. It would have to be one of the first two.
Man: I'd rather not wait. The sooner, the better.
Woman: Of course. Then it's the earliest one. Please fill out this form, and sit down over there. Would you like some ice for your cheek?`, [
    ["Why does the man want an appointment?", "He is in pain. | He needs a new form. | He is a new dentist. | He wants his son to be examined.", 0, "detail", "-mmm", "\"I've got a toothache.\""],
    ["Look at the graphic. Which dentist will the man see?", "Dr. Ferro | Dr. Lindt | Dr. Park | Dr. Moreau", 2, "graphic", "nm-m", "Suất sớm nhất: 11:30, bác sĩ Park.", 2],
    ["What does the woman offer the man?", "A glass of water | Something cold | A lower price | A ride to the school", 1, "detail", "n-nm", "\"Would you like some ice for your cheek?\""],
  ], "Open Appointments Today\n11:30 Dr. Park\n1:00 Dr. Lindt\n4:15 Dr. Moreau\n5:00 Dr. Park"),
  talk("p3-193", `
Woman: I'd like to send flowers to a friend who's just had a baby. Can you deliver to the hospital?
Man: We can. We deliver there every afternoon at four. What did you have in mind?
Woman: Something with yellow in it, but no roses. She sneezes when there's a rose in the room.
Man: Then you'd better look at this list. These are the bouquets that we make every day.
Woman: Oh, this one sounds perfect. And it's within my budget. I didn't want to spend more than forty.
Man: Good choice. Would you like to write a card? It's free.
Woman: Yes, please. How do you spell "congratulations"?`, [
    ["What are the flowers for?", "A wedding | The birth of a child | A birthday | The opening of a hospital", 1, "detail", "n-nm", "Bạn cô vừa sinh em bé."],
    ["Look at the graphic. Which bouquet will the woman most likely choose?", "Morning Sun | Summer Garden | Golden Rose | Country Walk", 3, "graphic", "mmm-", "Có màu vàng, không có hoa hồng, dưới 40 đô la: Country Walk.", 3],
    ["What will the woman do next?", "Write a message | Go to the hospital | Order some roses | Pay for the delivery", 0, "next_action", "-mmn", "Viết thiệp chúc mừng."],
  ], "Bouquets\nMorning Sun: yellow tulips, $48\nSummer Garden: pink and white lilies, $36\nGolden Rose: yellow roses, $39\nCountry Walk: yellow and blue wildflowers, $34"),
  talk("p3-194", `
Man: Excuse me, is this the right place for the walking tour of the old town?
Woman: It is. Do you have a ticket?
Man: Not yet. Which tour would you recommend? I have to be back at my hotel by five, because my train leaves at six.
Woman: It's half past two now. The next one starts at three.
Man: And how long does it take?
Woman: That depends on the topic. They're all listed here. Oh, but the food tour is sold out today.
Man: That's a pity. Well, then there's really only one that I can take, isn't there?
Woman: I'm afraid so. But it's my favorite, and the guide is very funny.`, [
    ["What does the man have to do at six o'clock?", "Meet a guide | Take a train | Check into a hotel | Have dinner with friends", 1, "detail", "m-mn", "\"My train leaves at six.\""],
    ["Look at the graphic. Which tour will the man most likely take?", "The food tour | The river tour | The ghost tour | The history tour", 3, "graphic", "mmm-", "Bắt đầu 3 giờ và xong trước 5 giờ; tour ẩm thực hết chỗ nên còn tour lịch sử.", 3],
    ["What does the woman say about the guide?", "He is entertaining. | He is new. | He speaks several languages. | He lives in the old town.", 0, "detail", "-nnm", "\"The guide is very funny.\""],
  ], "Walking Tours\nFood: 3:00 to 4:30\nHistory: 3:00 to 4:45\nRiver: 3:00 to 6:00\nGhosts: 8:00 to 9:30"),
  talk("p3-195", `
Woman: Diego, the boxes for the new office have been delivered, but the movers put them all in the hallway.
Man: Every box has a number on it. The numbers tell you which room it belongs in. Didn't they get the list?
Woman: They left it in their truck. I've found a copy, though. Could you start with this one? It's got the coffee machine in it.
Man: Number four. That goes into the kitchen, then. Oh, wait. It's marked "meeting room" here.
Woman: That's a mistake. The four and the two should be the other way round.
Man: I see. So the screen goes there, and the coffee machine goes where the sink is.
Woman: Exactly. I'll take the light ones, if you don't mind.`, [
    ["What problem does the woman mention?", "Some boxes are in the wrong place. | A coffee machine is broken. | A truck has not arrived. | Some boxes have no numbers.", 0, "main_idea", "-mmm", "Người chuyển nhà để hết thùng ở hành lang."],
    ["Look at the graphic. According to the woman, what should be written next to number 2?", "Kitchen | Library | Meeting room | Reception", 2, "graphic", "mm-m", "Số 2 và số 4 bị ghi ngược: số 2 phải là phòng họp.", 3],
    ["What will the woman do next?", "Make some coffee | Carry some boxes | Call the movers | Print a new list", 1, "next_action", "m-mm", "\"I'll take the light ones, if you don't mind.\""],
  ], "Moving List\nBox 1: Reception\nBox 2: Kitchen\nBox 3: Library\nBox 4: Meeting room"),

  // ---------- Part 4 ----------
  talk("p4-141", `
Man: Good morning, this is Anselm from the Blue Door Hotel, with a message for Mrs. Lindgren. You stayed with us from Friday to Sunday, in room eleven. The cleaning team has found an earring behind the bed. It's made of gold, and it has a small green stone in it. If it's yours, please give us a call, so that we can send it to you. We'd do that by registered mail, and there's no charge, of course. If we don't hear from you within three months, we'll give it to a charity shop. Oh, and thank you for your kind words in our guest book. The cook has framed them.`, [
    ["Why is the man calling?", "To confirm a reservation | To ask about a missing key | To report something that was found | To apologize for noise in the room next door", 2, "main_idea", "nn-n", "Tìm thấy chiếc bông tai sau giường."],
    ["What does the man offer to do?", "Return an item for free | Give a discount on the next stay | Repair an earring | Send a guest book", 0, "detail", "-nmm", "Gửi thư bảo đảm, không tính tiền."],
    ["What did Mrs. Lindgren do at the hotel?", "She left a bill unpaid. | She bought some jewelry. | She cooked a meal. | She wrote a comment.", 3, "inference", "nmm-", "\"Thank you for your kind words in our guest book.\""],
  ]),
  talk("p4-142", `
Woman: Welcome to City Voices. Five years ago, Hamza Yilmaz couldn't read a clock, because his eyes were so weak. Today, he repairs them. After an operation gave him back his sight, he walked past a jeweler's window every day and couldn't stop looking at the tiny wheels. In the end, the owner opened the door and asked him whether he wanted a job. Hamza is now the youngest clockmaker in the country, and last month he was asked to look after the big clock on the town hall. We visited him up there, forty meters above the street. If you hear a loud noise in this report, it was exactly noon.`, [
    ["What is Mr. Yilmaz's profession?", "He is an eye doctor. | He is a clockmaker. | He is a radio reporter. | He sells jewelry.", 1, "place_role", "m-mm", "Thợ sửa đồng hồ trẻ nhất nước."],
    ["How did Mr. Yilmaz find his job?", "Through an advertisement | Through his doctor | Through a store owner who noticed him | Through his work at the town hall", 2, "detail", "nm-m", "Chủ tiệm thấy anh đứng nhìn mỗi ngày nên mở cửa hỏi."],
    ["Why might listeners hear a loud noise?", "A clock was striking. | A street was being repaired. | A window was being opened. | A crowd was shouting.", 0, "inference", "-mmn", "Phóng viên ở tháp đồng hồ đúng giữa trưa.", 2],
  ]),
  talk("p4-143", `
Man: Good afternoon, shoppers. If you're the owner of a gray station wagon with a canoe on the roof, please return to the parking lot. Your lights are on. Everybody else, please stay, because in five minutes our cheese tasting begins at the back of the store, next to the wine. We have eleven kinds from the mountains, and the farmer who makes them will answer your questions. If you find one that you like, you'll get a quarter off the price until we close at eight. And don't forget: tomorrow is a public holiday, so our doors will stay shut. The bakery opens from seven to ten, for fresh rolls only.`, [
    ["What should the owner of a car do?", "Move a canoe | Turn off some lights | Pay for parking | Leave before eight", 1, "next_action", "m-nm", "\"Your lights are on.\""],
    ["What will take place at the back of the store?", "A cooking class | A wine sale | A meeting of farmers | A food tasting", 3, "detail", "nmm-", "\"Our cheese tasting begins at the back of the store.\""],
    ["What does the speaker say about tomorrow?", "Most of the store will be closed. | All the cheese will be cheaper. | The bakery will be closed. | The store will open two hours later.", 0, "detail", "-mmm", "Ngày lễ nên cửa hàng đóng, chỉ quầy bánh mở 7 đến 10 giờ."],
  ]),
  talk("p4-144", `
Woman: Before we begin, a word about the interpreters. They're sitting in the glass box at the back, and today they'll be working in Spanish, Arabic and Korean. You'll find a small receiver on your seat. Channel one is always the original. Please speak slowly when it's your turn, and don't read from a paper, because nobody can follow that, not even in English. If you'd like to tell a joke, that's fine, but warn the interpreters in the break. Last year, a joke about a camel caused some confusion. The receivers must stay in the room. We lost thirty of them in Vienna, and each one costs two hundred dollars.`, [
    ["Where is the talk most likely being given?", "At a language school | At an international conference | At the opening of an electronics store | At a theater", 1, "place_role", "m-mn", "Có phiên dịch tiếng Tây Ban Nha, Ả Rập, Hàn."],
    ["What are speakers asked to do?", "Speak without reading | Use three languages | Sit at the back | Avoid telling jokes", 0, "detail", "-mmm", "\"Don't read from a paper.\""],
    ["What does the speaker say about the receivers?", "They cost thirty dollars. | They have only one channel. | They should be taken to Vienna. | They must not be taken away.", 3, "detail", "mmm-", "\"The receivers must stay in the room.\""],
  ]),
  talk("p4-145", `
Man: Do you remember the last time you wrote a letter by hand? Your customers do. They remember every single one, because they get so few. At Ink and Paper, twelve people with beautiful handwriting write your thank-you notes for you. You send us the text and the addresses, and we do the rest, with a real pen and a real stamp. A hotel in Brighton sent out five hundred of our letters in January. By April, one in four of those guests had booked again. An e-mail costs nothing, and that's exactly what it's worth. Order fifty letters this month, and we'll write the first ten for free.`, [
    ["What does the company do?", "It sells pens and paper. | It teaches handwriting. | It writes letters for businesses. | It designs Web sites for small hotels.", 2, "main_idea", "mm-m", "Viết tay thư cảm ơn giúp doanh nghiệp."],
    ["Why does the speaker mention a hotel in Brighton?", "To give an example of success | To recommend a quiet place to stay | To explain a mistake | To compare two companies", 0, "inference", "-mnn", "Cứ bốn khách nhận thư thì một người đặt phòng lại.", 2],
    ["What is offered this month?", "Free stamps | A discount for hotels | A visit to the company | Some free letters", 3, "detail", "mmn-", "\"We'll write the first ten for free.\""],
  ]),
  talk("p4-146", `
Woman: Good evening, neighbors. Thank you for coming out in this rain. As you know, the city wants to cut down the six old trees on Linden Square, because their roots are breaking the pavement. I've spoken to a tree expert, and he says that there's another way. The pavement could be raised by twenty centimeters, on small steel legs, and the roots could stay where they are. It costs more, but he's done it in two other towns, and he's brought pictures. The council will vote on the ninth. Between now and then, we need a thousand signatures. There are lists on the table by the door. Please take one with you.`, [
    ["What does the city plan to do?", "Remove some trees | Build a new square | Repair some houses | Plant six trees", 0, "main_idea", "-mnm", "\"The city wants to cut down the six old trees.\""],
    ["What does the expert suggest?", "Cutting the roots | Planting smaller trees | Moving the square to another town | Making the pavement higher", 3, "detail", "mnm-", "Nâng vỉa hè lên hai mươi phân trên chân thép."],
    ["What are the listeners asked to do?", "Vote on the ninth | Collect signatures | Pay for the work | Show some pictures", 1, "next_action", "m-nm", "Cần một nghìn chữ ký, mang danh sách về."],
  ]),
  talk("p4-147", `
Man: Hello, team. The first month of our new store in Porto is behind us, and I'd like to share some figures. We expected eight thousand visitors, and more than twelve thousand came. That's the good part. But only one in ten of them bought something, and in our other stores, it's one in four. I spent last Saturday there, and I think I know why. People come in, they look around, they take photos of the beautiful staircase, and they leave. Nobody can find the cash desk. It's behind a pillar. We'll move it to the front next week. And if people like the staircase so much, let's put some shoes on it.`, [
    ["What is the speaker satisfied with?", "The number of sales | The work of the architects | The number of visitors | The size of the store", 2, "detail", "mn-n", "Dự kiến 8.000 khách mà hơn 12.000 người đến."],
    ["What problem has the speaker discovered?", "The staircase is dangerous. | The place to pay is hard to see. | The store closes too early on Saturdays. | The photographs are of poor quality.", 1, "detail", "m-nm", "\"Nobody can find the cash desk.\""],
    ["What will happen next week?", "The cash desk will be moved. | The store will be closed. | The staircase will be rebuilt. | The speaker will travel to Porto.", 0, "next_action", "-nmm", "\"We'll move it to the front next week.\""],
  ]),
  talk("p4-148", `
Woman: Thank you, Mr. President, and good evening. When my team and I started to look for water under the desert, people told us that we were wasting our time, and other people's money. For six years, they were right. We drilled forty-one holes, and we found sand. The forty-second was meant to be the last one, and our cook had already packed the kitchen. I'd like to accept this medal in his name, because he unpacked it again without a word. Today, nine villages drink from that well. The prize money will be used to train young people from those villages, so that they can look after it without us.`, [
    ["What is the speaker doing?", "Accepting an award | Asking for money | Opening a school | Introducing a cook", 0, "main_idea", "-nmm", "\"I'd like to accept this medal.\""],
    ["What did the speaker's team do?", "It built nine villages. | It opened a restaurant in the desert. | It found water after many attempts. | It trained young engineers.", 2, "detail", "mm-m", "Bốn mươi mốt lỗ khoan không có nước, lỗ thứ bốn mươi hai thì có."],
    ["How will the money be used?", "To drill more wells | To pay the team | To repair the kitchen at the well | To teach local people", 3, "detail", "mnm-", "Đào tạo người trẻ ở các làng tự chăm sóc giếng."],
  ]),
  talk("p4-149", `
Man: Good morning, everyone, and welcome to your first day at the post office. My name's Barnaby, and I've been carrying letters for twenty-eight years. Today, each of you will go out with an experienced colleague. You'll find your partner's name on this list. There's one change. Winifred called in sick this morning, so whoever was going with her will come with me instead. I walk fast, so I hope you've got good shoes. Three rules. Never open a gate if there's a dog behind it. Never read the postcards, or at least don't talk about them. And always say good morning. We'll meet here again at one.`, [
    ["Who most likely are the listeners?", "New mail carriers | Dog trainers | Shoe salespeople | Customers of a post office", 0, "place_role", "-mmm", "Ngày đầu đi làm ở bưu điện, đi phát thư."],
    ["Look at the graphic. Who will go with the speaker today?", "Amir | Celeste | Jonas | Oona", 1, "graphic", "m-mm", "Winifred ốm nên người đi với bà là Celeste sẽ đi với Barnaby.", 2],
    ["What does the speaker tell the listeners to do?", "Read the postcards | Bring food for the dogs | Return before noon | Greet people politely", 3, "detail", "mmm-", "\"Always say good morning.\""],
  ], "Partners for Today\nAmir: Mr. Dunne\nCeleste: Winifred\nJonas: Mrs. Petrova\nOona: Santiago"),
  talk("p4-150", `
Woman: Let's look at the chart with last week's calls. On most days, we get about four hundred, and that's fine with the team that we have. But there's one day when we get almost twice as many, and it's the same every week. People buy something on the weekend, they try it out, and then they call us. On that day, callers wait for eleven minutes on average, and I wouldn't wait that long myself. So here's my proposal. The training sessions, which used to be on that day, will move to the quietest day of the week. That gives us six more people on the telephone. We'll start with this in May.`, [
    ["What is the speaker's main concern?", "The number of new products | The cost of training | The time that callers have to wait | The size of the office in which the team works", 2, "main_idea", "nm-n", "Người gọi chờ trung bình mười một phút."],
    ["Look at the graphic. To which day will the training sessions be moved?", "Monday | Tuesday | Wednesday | Thursday", 3, "graphic", "mmm-", "Ngày ít cuộc gọi nhất: thứ Năm, 340.", 2],
    ["What will be different in May?", "More employees will answer calls on busy days. | The team will work on weekends. | The products will be tested first. | Six new people will be hired.", 0, "detail", "-nnm", "\"That gives us six more people on the telephone.\""],
  ], "Calls Last Week\nMonday: 780\nTuesday: 430\nWednesday: 410\nThursday: 340\nFriday: 390"),
];
