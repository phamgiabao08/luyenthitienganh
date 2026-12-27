import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười hai: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam12Part1 = [
  creditedPhoto("67", "69", ["She's closing her umbrella.", "She's getting into a taxi.", "She's holding an umbrella.", "She's buying a raincoat."], 2, "one_person", 1,
    "Người phụ nữ đứng ngoài phố, tay cầm ô đang mở. Cô không gập ô và không lên xe."),
  creditedPhoto("68", "70", ["A woman is standing at a podium.", "Some men are shaking hands.", "A screen is being taken down.", "The chairs are stacked against a wall."], 0, "people_things", 1,
    "Một người phụ nữ đứng ở bục phát biểu, vài người ngồi ở bàn bên cạnh. Màn chiếu vẫn đang dùng."),
  creditedPhoto("69", "71", ["He's moving a sofa.", "He's turning off a lamp.", "He's walking through a door.", "He's working on a laptop computer."], 3, "one_person", 1,
    "Người đàn ông ngồi trong phòng chờ, làm việc với máy tính xách tay đặt trên bàn thấp."),
  creditedPhoto("70", "72", ["Some barrels are being loaded onto a truck.", "Containers have been arranged in rows.", "A customer is pouring some coffee.", "The shelves are being painted."], 1, "things", 2,
    "Các thùng gỗ được xếp thành hàng trong cửa hàng. Không có xe tải và không ai rót cà phê."),
  creditedPhoto("71", "73", ["Passengers are boarding a ferry.", "The tracks are covered with snow.", "A train has stopped at a platform.", "Some luggage is being unloaded."], 2, "people_things", 1,
    "Đoàn tàu đỗ cạnh sân ga, có người đứng gần đó. Đường ray không có tuyết."),
  creditedPhoto("72", "74", ["She's playing a musical instrument.", "She's repairing a microphone.", "She's putting on a scarf.", "She's reading a sheet of music aloud."], 0, "one_person", 1,
    "Người phụ nữ đang chơi vĩ cầm trước micro. Cô không sửa micro."),
];

export const exam12Part2 = [
  p2("p2-276", "Who approved this invoice?", ["Ms. Tanaka in accounting.", "There's some noise outside.", "By the end of the month."], 0, ["wh_who"],
    "Hỏi người duyệt. (B) dùng \"noise\" gần âm với \"invoice\"."),
  p2("p2-277", "Where can I charge my phone?", ["It's free of charge on weekdays.", "There's an outlet under the desk.", "I'll phone you tomorrow."], 1, ["wh_where"],
    "Chỉ chỗ có ổ cắm. (A) dùng \"charge\" với nghĩa tiền phí."),
  p2("p2-278", "When do we have to pay the rent?", ["Two bedrooms and a kitchen.", "He went home early.", "On the first of every month."], 2, ["wh_when"],
    "Hỏi hạn trả tiền thuê. (B) dùng \"went\" gần âm với \"rent\"."),
  p2("p2-279", "Why was the picnic canceled?", ["Because of the storm warning.", "In the park next to the river.", "I'll pick one up for you."], 0, ["wh_why"],
    "Nêu lý do hủy. (C) dùng \"pick\" gần âm với \"picnic\"."),
  p2("p2-280", "How did the job interview go?", ["By subway, usually.", "The view is lovely.", "Better than I expected."], 2, ["wh_how"],
    "Hỏi kết quả. (A) hiểu \"how ... go\" là đi bằng gì, (B) dùng \"view\" gần âm với \"interview\"."),
  p2("p2-281", "Do you accept credit cards here?", ["Everyone except Paul.", "Yes, over ten dollars.", "He deserves the credit."], 1, ["yes_no"],
    "Nhận thẻ khi hóa đơn trên mười đô la. (A) dùng \"except\" gần âm với \"accept\"."),
  p2("p2-282", "Should I sit in the front row or at the back?", ["He'll be back at noon.", "Rowing is very good exercise.", "The front, so you can hear."], 2, ["choice_question"],
    "Khuyên ngồi phía trước. (A) dùng \"back\" với nghĩa quay lại."),
  p2("p2-283", "Isn't the bakery open on Mondays?", ["Not since last winter.", "Two loaves of bread, please.", "It was baked this morning."], 0, ["negative_question", "indirect_answer"],
    "Từ mùa đông trước đã nghỉ thứ Hai. (C) dùng \"baked\" cùng gốc với \"bakery\"."),
  p2("p2-284", "I can't find the folder for the Hansen account.", ["Please fold it in half.", "Lucas was using it earlier.", "About ten thousand dollars."], 1, ["statement"],
    "Gợi ý ai đang giữ hồ sơ. (A) dùng \"fold\" gần âm với \"folder\"."),
  p2("p2-285", "What's the dress code for the dinner?", ["At a quarter past seven.", "The code is four, two, nine.", "Jackets, but no ties."], 2, ["wh_what"],
    "Hỏi trang phục. (B) dùng \"code\" với nghĩa mật mã."),
  p2("p2-286", "Do you mind if I sit by the window?", ["Not at all.", "He won the first prize.", "I've changed my mind."], 0, ["request_offer"],
    "\"Not at all\" là nhận lời. (B) dùng \"won\" gần âm với \"window\"."),
  p2("p2-287", "The contractors start next week, don't they?", ["He signed the contract on Monday, I think.", "They've asked for a few more days.", "At the start of the line."], 1, ["tag_question", "indirect_answer"],
    "Họ xin thêm vài ngày, tức là chưa bắt đầu. (A) dùng \"contract\" cùng gốc với \"contractors\"."),
  p2("p2-288", "How many people signed up for the tour?", ["Around the old town.", "The sign is upside down.", "Thirty-one so far."], 2, ["wh_how"],
    "Hỏi số người. (B) dùng \"sign\" với nghĩa tấm biển."),
  p2("p2-289", "Have you tried the new cafeteria?", ["I'm going there today.", "No, I'm not very tired.", "Two coffees with milk."], 0, ["yes_no", "indirect_answer"],
    "Hôm nay mới đến, tức là chưa thử. (B) dùng \"tired\" gần âm với \"tried\"."),
  p2("p2-290", "Who's taking the notes today?", ["She didn't notice it.", "It was my turn last time.", "In the blue notebook on my desk."], 1, ["wh_who", "indirect_answer"],
    "Lần trước là tôi, nên hôm nay người khác. (A) dùng \"notice\" gần âm với \"notes\"."),
  p2("p2-291", "Let's order the flowers before noon.", ["They're on the third floor.", "In alphabetical order.", "I'll call the shop now."], 2, ["statement"],
    "Đồng ý và làm ngay. (A) dùng \"floor\" gần âm với \"flowers\"."),
  p2("p2-292", "Where can I get my watch repaired?", ["At the shop beside the bank.", "A new pair of shoes.", "It took most of the day."], 0, ["wh_where"],
    "Hỏi nơi sửa đồng hồ. (B) dùng \"pair\" gần âm với \"repaired\"."),
  p2("p2-293", "Can't we take the elevator?", ["It leaves from gate nine.", "Only to the fifth floor.", "He'll take a photograph."], 1, ["negative_question"],
    "Thang chỉ lên đến tầng năm. (A) trả lời như hỏi chuyến bay."),
  p2("p2-294", "Is the training in English or in French?", ["The train leaves at six.", "She's from Montreal.", "You can choose either one."], 2, ["choice_question"],
    "Được chọn một trong hai. (A) dùng \"train\" gần âm với \"training\"."),
  p2("p2-295", "Why is the parking lot empty?", ["It's a national holiday.", "There's a lot to do.", "Yes, it's a lovely park."], 0, ["wh_why"],
    "Nêu lý do. (B) dùng \"a lot\", (C) dùng \"park\" lặp âm."),
  p2("p2-296", "Could you send me the slides from this morning?", ["Until late in the evening.", "They're on the shared drive.", "Be careful, the floor is slippery."], 1, ["request_offer", "indirect_answer"],
    "Chỉ chỗ lấy trang chiếu. (C) liên tưởng \"slides\" là trượt."),
  p2("p2-297", "We're nearly out of printer paper.", ["The printer is on the left.", "It was in the newspaper.", "I ordered some yesterday."], 2, ["statement", "indirect_answer"],
    "Đã đặt mua. (B) dùng \"newspaper\" lặp âm."),
  p2("p2-298", "When will the test results be ready?", ["The lab said Thursday.", "He's already here.", "It was an easy test."], 0, ["wh_when"],
    "Hỏi khi nào có kết quả. (B) dùng \"already\" gần âm với \"ready\"."),
  p2("p2-299", "Did anyone water the plants?", ["A glass of water, please.", "It rained all night.", "The plant opens at eight."], 1, ["yes_no", "indirect_answer"],
    "Mưa cả đêm nên không cần tưới. (C) dùng \"plant\" với nghĩa nhà máy."),
  p2("p2-300", "What did you think of the speaker?", ["Turn the speaker down, please.", "I'll think about it.", "She was very funny."], 2, ["wh_what"],
    "Nêu nhận xét. (A) dùng \"speaker\" với nghĩa loa."),
];

export const exam12ShortTraps = `
p1-67 aa-a
p1-68 -aao
p1-69 aaa-
p1-70 o-ao
p1-71 oa-a
p1-72 -aaa
p2-276 -st
p2-277 r-r
p2-278 ls-
p2-279 -ls
p2-280 ts-
p2-281 s-r
p2-282 rs-
p2-283 -ls
p2-284 s-l
p2-285 tr-
p2-286 -sr
p2-287 s-r
p2-288 lr-
p2-289 -sl
p2-290 s-l
p2-291 sr-
p2-292 -st
p2-293 l-r
p2-294 sl-
p2-295 -rs
p2-296 t-l
p2-297 rs-
p2-298 -sr
p2-299 r-r
p2-300 rr-`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam12Listening = [
  // ---------- Part 3 ----------
  talk("p3-144", `
Woman: Good morning. I start work here today, and I'm not sure where I can leave my car.
Man: Welcome! What's your name?
Woman: Renata Kowalski. I'm joining the design department.
Man: Let me see. Yes, you're on my list. New employees park behind the building for the first month.
Woman: Do I need a permit?
Man: You do. Here's a temporary one. Put it behind your front window, so that the guard can read the date.
Woman: Thanks. And how do I get in from there?
Man: Use the back door. Somebody from your team will meet you at the coffee bar at nine.`, [
    ["What does the woman ask about?", "A job opening | A place to park | A lost key | A meeting time", 1, "main_idea", "n-nm", "Cô không biết để xe ở đâu."],
    ["What does the man give the woman?", "A permit | A map | A name badge | A list of names", 0, "detail", "-nnm", "\"Here's a temporary one.\""],
    ["Where will the woman meet a colleague?", "At the back door | In the design department | At the guard's desk | At the coffee bar", 3, "detail", "mmm-", "\"Somebody from your team will meet you at the coffee bar at nine.\""],
  ]),
  talk("p3-145", `
Man: Sofia, the translation of our manual has come back from the agency.
Woman: Already? We weren't expecting it until Friday.
Man: I know. But our colleagues in Madrid have looked at it, and they say that some of the technical words are wrong.
Woman: Did we send the agency our word list?
Man: I thought that you had sent it.
Woman: And I thought that you had. Well, let's send it to them now and ask for a corrected version.
Man: They may charge us for the extra work.
Woman: That's fair. It was our mistake, not theirs.`, [
    ["What are the speakers discussing?", "A trip to Madrid | A new agency | A translated document | A technical problem with a machine", 2, "main_idea", "mm-m", "Bản dịch sách hướng dẫn vừa được gửi lại."],
    ["What did the speakers forget to do?", "Pay a bill | Provide a list of words | Read a manual | Call their colleagues in Madrid", 1, "detail", "n-mm", "Hai người đều tưởng người kia đã gửi danh sách từ."],
    ["What does the woman say about the extra cost?", "It is reasonable. | It is too high. | It has already been paid. | It should be shared.", 0, "inference", "-nnn", "\"That's fair. It was our mistake, not theirs.\"", 2],
  ]),
  talk("p3-146", `
Woman: Hi, this is Joanna from Bright Bean. We put a coffee machine in your office two weeks ago, and the free trial ends on Friday.
Man: Oh, yes. Everybody loves it. We're drinking twice as much coffee as before.
Woman: I'm glad to hear that. Would you like to keep the machine?
Man: I would, but I have to ask my manager about the monthly fee. She's away until Monday.
Woman: That's no problem. I'll extend the trial by a week.
Man: That's very kind. And could you also send us some coffee without caffeine? A few people have asked for it.
Woman: Sure. I'll put a box in the mail today.`, [
    ["Why is the woman calling?", "To repair a machine | To report a delay | To ask about a missing payment | To talk about the end of a trial", 3, "main_idea", "nnm-", "\"The free trial ends on Friday.\""],
    ["Why can't the man make a decision now?", "The price has changed. | His manager is not there. | The machine is too small. | He has not tried the coffee.", 1, "detail", "m-nn", "\"She's away until Monday.\""],
    ["What will the woman send?", "A different kind of coffee | A new contract | A larger machine | A list of prices", 0, "next_action", "-nmm", "Gửi một hộp cà phê không có caffeine."],
  ]),
  talk("p3-147", `
Man: Excuse me, I'm in apartment sixteen. I got a message that a package was delivered for me, but there's nothing at my door.
Woman: The driver sometimes leaves things with the neighbors. Have you asked at number fifteen?
Man: Nobody's home. And it's a birthday cake, so I'm a little worried.
Woman: A cake! Then I know where it is. The driver asked me to put it in the refrigerator in the staff kitchen.
Man: That was good thinking.
Woman: Wait here for a moment, and I'll get it. You'll need to sign for it.`, [
    ["What is the man's problem?", "He has locked himself out. | He cannot find a delivery. | His refrigerator is broken. | His neighbor is too loud.", 1, "main_idea", "n-mm", "Có tin nhắn báo đã giao mà không thấy hàng."],
    ["Why is the man worried?", "The item could go bad. | The item was expensive. | The address was wrong. | The driver was unfriendly.", 0, "inference", "-nnm", "Món hàng là bánh sinh nhật nên dễ hỏng.", 2],
    ["What does the woman offer to do?", "Call the driver | Bake a cake | Bring the package | Speak to a neighbor", 2, "next_action", "mm-m", "\"Wait here for a moment, and I'll get it.\""],
  ]),
  talk("p3-148", `
Woman: The photographer's just called. She can't get the studio on Tuesday, so she suggests taking the pictures for the catalog outside.
Man: Outside? What if it's windy? We're selling lamps and vases.
Woman: She knows an old greenhouse in Dalton. It's covered, and the light is beautiful.
Man: That actually sounds nice. How much would it cost?
Woman: Less than the studio. But it's an hour away, so we'd have to rent a van for the products.
Man: I can borrow one from my brother. Tell her that we'll be there at nine.`, [
    ["What are the speakers planning?", "A photo session | A garden party | A move to a new office | A trip to a museum", 0, "main_idea", "-mnn", "Chụp ảnh cho cuốn danh mục sản phẩm."],
    ["What was the man concerned about at first?", "The price | The distance | The weather | The number of products", 2, "detail", "mm-m", "\"What if it's windy?\""],
    ["What does the man offer to do?", "Buy some lamps | Call the studio | Clean a greenhouse | Get a vehicle", 3, "next_action", "mmm-", "\"I can borrow one from my brother\": mượn xe tải nhỏ."],
  ]),
  talk("p3-149", `
Man: Good afternoon. I'd like to send this box to Canada.
Woman: Then you'll need to fill in a customs form. What's inside?
Man: Handmade soap. It's a sample for a customer.
Woman: All right. Write that here, and put the value next to it.
Man: It isn't for sale, so should I write zero?
Woman: No, please write what it would cost in a shop. If you write zero, the box may be stopped.
Man: I see. And how long will it take?
Woman: About eight days by air, or a month by sea.
Man: By air, please. The customer's in a hurry.`, [
    ["Where most likely are the speakers?", "In a soap shop | At a post office | At a factory | On a ship", 1, "place_role", "m-nm", "Gửi thùng hàng đi Canada, điền tờ khai hải quan."],
    ["What does the woman tell the man to do?", "Pack the box again | Lower the price | Open the box | Give a realistic value", 3, "detail", "nmn-", "Ghi giá như bán ở cửa hàng, đừng ghi số không."],
    ["Why does the man choose air mail?", "It is cheaper. | It is safer. | It is faster. | It is closer.", 2, "detail", "nn-n", "\"The customer's in a hurry.\""],
  ]),
  talk("p3-150", `
Woman: So, these are the three designs for our new logo. Which one do you two prefer?
Man: I like the blue one with the bird. It's friendly.
Woman 2: I like it, too, but have you looked at it in a small size? On my phone, the bird looks like a fish.
Man: You're right. That won't work on a business card.
Woman: The designer could make the bird simpler.
Woman 2: Then I'd vote for it. Could she also try it in green? Our competitor uses blue.
Woman: Good point. I'll ask her for both versions by Thursday.`, [
    ["What are the speakers choosing?", "A business partner | A telephone | A company symbol | A color for an office", 2, "main_idea", "mm-m", "Ba mẫu biểu tượng công ty."],
    ["What problem does the second woman mention?", "A picture is unclear when it is small. | A design costs too much. | A designer is not available. | A card has the wrong address.", 0, "detail", "-nmn", "\"On my phone, the bird looks like a fish.\""],
    ["What will be ready by Thursday?", "New business cards | Two versions of a design | A list of their main competitors | A Web site", 1, "next_action", "m-mn", "\"I'll ask her for both versions by Thursday.\""],
  ]),
  talk("p3-151", `
Man: Priscilla, I've been looking at our electricity bill. It's gone up by a quarter since the spring.
Woman: Prices have risen everywhere.
Man: Yes, but only by five percent. We're simply using more. I walked around at ten last night, and half of the computers were still on.
Woman: People forget. Could we switch them off automatically?
Man: IT says that it's possible, but some programs need to run at night.
Woman: Then let's make a list of those, and switch off all the others at eight.
Man: I'll write to the heads of department and ask what they need.`, [
    ["What is the conversation mainly about?", "Saving energy | Buying computers | Working at night | Raising prices", 0, "main_idea", "-mmm", "Hóa đơn điện tăng một phần tư."],
    ["What did the man notice last night?", "A door was open. | The heating was on. | Some people were working late. | Many computers were running.", 3, "detail", "nnm-", "\"Half of the computers were still on.\""],
    ["What will the man do next?", "Call the power company | Contact some managers | Turn off the lights | Install a program", 1, "next_action", "m-mm", "Viết cho các trưởng phòng hỏi họ cần gì."],
  ]),
  talk("p3-152", `
Woman: Have you seen the message from the builders? They say that the new kitchen will definitely be finished in September.
Man: That's what they said about June.
Woman: I know. But this time, they've sent a plan with a date for every step.
Man: Hmm. That's new. Who's checking that they keep to it?
Woman: I am. They have to send me photographs every Friday. If they're more than a week late, they pay for our catering.
Man: Now that's an idea. Did you come up with it?
Woman: My sister did. She's a lawyer.`, [
    ["What does the man mean when he says, \"That's what they said about June\"?", "He would prefer an earlier date. | He does not trust the promise. | He has forgotten the plan. | He was away in June.", 1, "speaker_intent", "n-mn", "Trước đây họ cũng hứa xong vào tháng Sáu mà không kịp.", 2],
    ["What do the builders have to do every week?", "Pay a fine | Clean the kitchen | Send some pictures | Meet with a lawyer", 2, "detail", "mm-m", "\"They have to send me photographs every Friday.\""],
    ["What will happen if the work is very late?", "The builders will pay for meals. | The contract will end. | The price will be reduced. | Another company will take over.", 0, "detail", "-nnn", "\"They pay for our catering.\""],
  ]),
  talk("p3-153", `
Man: Hello, I need to be in Brighton by noon. Which train should I take?
Woman: Here's the timetable. Do you have a meeting there?
Man: Yes, at a quarter past twelve, close to the station.
Woman: The eight-forty has just left, so you have two choices. But the earlier one is full, I'm afraid. There's a football match today.
Man: So I'll have to take the other one. Do I have to get off and take another train?
Woman: No, it goes straight there. That's twenty-two dollars, please.
Man: Could I have a receipt as well?`, [
    ["Why is the man traveling to Brighton?", "To watch a football match | To visit a friend | To look for a job | To attend a meeting", 3, "detail", "mnn-", "\"Do you have a meeting there?\" - \"Yes.\""],
    ["Look at the graphic. What time will the man's train leave?", "At 8:40 | At 9:25 | At 10:10 | At 11:30", 2, "graphic", "mm-m", "Phải tới trước 12 giờ: chuyến 8:40 vừa chạy, còn 9:25 và 10:10; chuyến sớm hơn hết chỗ nên đi 10:10.", 3],
    ["What does the man ask for?", "A receipt | A seat by the window | A map of the city | A return ticket", 0, "next_action", "-nnn", "\"Could I have a receipt as well?\""],
  ], "To Brighton\nDeparts 8:40, arrives 10:55, change at Lewes\nDeparts 9:25, arrives 11:05, direct\nDeparts 10:10, arrives 11:50, direct\nDeparts 11:30, arrives 1:10, direct"),
  talk("p3-154", `
Woman: Thomas, we have to choose a size for the advertisement in the trade magazine. Here are the prices.
Man: What did we take last year?
Woman: Half a page, inside. But hardly anybody mentioned it.
Man: What about the back cover? Everybody sees that.
Woman: It's over our limit. We can't spend more than two thousand.
Man: Then I'd take the best one that we can pay for.
Woman: I agree. The magazine wants the picture by the tenth.
Man: I'll ask our designer to start today.`, [
    ["What does the woman say about last year's advertisement?", "It was too expensive. | It had little effect. | It was printed late. | It contained a mistake.", 1, "detail", "n-nn", "\"Hardly anybody mentioned it.\""],
    ["Look at the graphic. Which advertisement will the speakers most likely choose?", "Quarter page | Half page | Full page | Back cover", 2, "graphic", "nm-m", "Không quá 2.000 và tốt nhất trong mức đó: cả trang, 1.800 đô la.", 2],
    ["What must be done by the tenth?", "A bill must be paid. | A magazine must be ordered. | A designer must be hired. | A picture must be sent.", 3, "detail", "nmm-", "\"The magazine wants the picture by the tenth.\""],
  ], "Advertising Prices\nQuarter page: $600\nHalf page: $1,000\nFull page: $1,800\nBack cover: $2,700"),
  talk("p3-155", `
Man: Good morning. I'm here to repair the copy machine at Nordic Travel.
Woman: They're on the list by the elevator, but the list isn't quite right anymore. Nordic Travel and the dentist have changed places.
Man: So I have to go to the dentist's old floor?
Woman: Exactly. The elevator's on your left. Are those tools heavy? I could call somebody to help you.
Man: I'm fine, thanks. But could you tell them that I'm on my way up?
Woman: Of course. Who should I say is coming?
Man: Miguel, from Copytech.`, [
    ["What is the purpose of the man's visit?", "To see a dentist on the second floor | To book a trip | To fix some equipment | To change a sign", 2, "main_idea", "mm-m", "\"I'm here to repair the copy machine.\""],
    ["Look at the graphic. Which floor will the man go to?", "The first floor | The second floor | The third floor | The fourth floor", 3, "graphic", "nmn-", "Nordic Travel đổi chỗ với nha sĩ, nên giờ ở tầng bốn.", 3],
    ["What does the man ask the woman to do?", "Announce his arrival | Carry his tools | Call the elevator | Write down his number", 0, "next_action", "-mmn", "\"Could you tell them that I'm on my way up?\""],
  ], "Building Directory\n4th floor: Dr. Weiss, Dentist\n3rd floor: Lang Insurance\n2nd floor: Nordic Travel\n1st floor: Copy shop"),
  talk("p3-156", `
Woman: Hi, Dev. I'm checking the delivery from the office supply store. Something's missing.
Man: Is it the envelopes? They told me that those would come later.
Woman: No, the envelopes are here. We ordered twelve boxes of pens, and there are only two.
Man: Let me look at the order. Oh dear. That was me. I must have written two instead of twelve.
Woman: Never mind. Two boxes will last until the end of the month.
Man: I'll order the rest today. Do we need anything else?
Woman: Some more folders, please. The red ones are the most popular.`, [
    ["What does the woman tell the man?", "A delivery is late. | Some of the envelopes are damaged. | A store has closed. | There are fewer pens than expected.", 3, "main_idea", "nmn-", "Đặt mười hai hộp bút mà chỉ có hai."],
    ["Look at the graphic. Which line contains a mistake?", "Line 1 | Line 2 | Line 3 | Line 4", 1, "graphic", "m-mm", "Dòng 2: bút, số lượng ghi 2 thay vì 12.", 2],
    ["What does the woman ask the man to order?", "Folders | Paper | Red pens | Envelopes", 0, "next_action", "-nmm", "\"Some more folders, please.\""],
  ], "Order 7712\nLine 1: Envelopes, 5 boxes\nLine 2: Pens, 2 boxes\nLine 3: Paper, 10 boxes\nLine 4: Folders, 4 boxes"),

  // ---------- Part 4 ----------
  talk("p4-111", `
Man: Good evening, and welcome on board the Silver Star. My name is Anders, and I'm the head waiter. Dinner will be served in the main restaurant from half past six. Your table number is printed on the back of your cabin card, and you'll keep the same table for the whole trip. If you'd like to sit with friends, please talk to me before six. Tomorrow we'll reach the island of Hvar at about ten. Because the harbor is shallow, small boats will take you to the shore. Please wear flat shoes, as the steps can be wet.`, [
    ["Where is the announcement being made?", "At a hotel | On a ship | In a shoe store | At a harbor office", 1, "place_role", "n-mm", "\"Welcome on board the Silver Star\", thẻ phòng trên tàu."],
    ["What should passengers do if they want a different table?", "Speak to the man | Change their cabin | Write on a card | Arrive after six", 0, "detail", "-nmm", "\"If you'd like to sit with friends, please talk to me before six.\""],
    ["What are passengers advised to do tomorrow?", "Bring their cabin cards | Get up early | Wear suitable shoes | Stay on board", 2, "next_action", "mn-m", "\"Please wear flat shoes.\""],
  ]),
  talk("p4-112", `
Woman: Hi, Marcus, it's Yolanda from the events team. I've just been to the hall for Saturday's awards dinner. It's beautiful, but there's one thing that we didn't think of. The stage has four steps, and Professor Lindholm uses a cane. He's receiving the main prize, so he'll have to go up there in front of everybody. I've asked the hall for a handrail, but they don't have one. Could we present the prizes on the floor, next to the stage, instead? The people at the back wouldn't see so well, but we could show it on the big screen. Call me when you get this.`, [
    ["What is the speaker preparing?", "A lecture | A building project | A film evening | An awards ceremony", 3, "main_idea", "mnm-", "\"Saturday's awards dinner.\""],
    ["What is the speaker concerned about?", "The size of the hall | The steps to a stage | The cost of the prizes | The number of guests", 1, "detail", "m-mn", "Giáo sư chống gậy mà sân khấu có bốn bậc."],
    ["What does the speaker suggest?", "Using a different location | Buying a new screen | Changing the day | Choosing another winner", 0, "next_action", "-mnm", "Trao giải dưới sàn, cạnh sân khấu."],
  ]),
  talk("p4-113", `
Man: Thank you all for coming to the second day of our sales training. Yesterday, we talked about how to start a conversation with a customer. Today, it's about the hardest part, which is listening. I'd like you to work in pairs. One of you is the customer, and has a problem with a washing machine. The other one may only ask questions. You're not allowed to offer a solution for three whole minutes. Believe me, it's difficult. After that, you'll change roles. You'll find a sheet with the details under your chair. Please don't show it to your partner.`, [
    ["What is today's topic?", "Repairing machines | Starting a conversation | Listening to customers | Writing reports", 2, "main_idea", "mm-n", "\"It's about the hardest part, which is listening.\""],
    ["What must some of the listeners avoid doing?", "Asking questions | Suggesting a solution | Changing roles | Looking at the clock on the wall", 1, "detail", "m-mn", "\"You're not allowed to offer a solution for three whole minutes.\""],
    ["Where can the listeners find some information?", "On the wall | In an e-mail | On the last page of a book | Under their seats", 3, "detail", "nnn-", "\"You'll find a sheet with the details under your chair.\""],
  ]),
  talk("p4-114", `
Woman: And now for the weather. After a dry week, rain will move in from the west this evening, and it'll be heavy at times during the night. If you're driving to work tomorrow morning, please allow extra time, because some of the smaller roads near the river may be under water. The rain should stop by noon, and the afternoon will be cloudy but mild. The weekend looks much better, with sunshine on both days. So if you were planning to go to the flower show in Ashby, choose Saturday or Sunday, and leave your umbrella at home. In a moment, sports with Ken Abara.`, [
    ["When will it rain the most?", "This evening | During the night | Tomorrow afternoon | On the weekend", 1, "detail", "m-mm", "\"It'll be heavy at times during the night.\""],
    ["Why should drivers allow extra time?", "Some roads may be flooded. | A bridge is closed. | There is a flower show. | A match will take place.", 0, "detail", "-nmn", "\"Some of the smaller roads near the river may be under water.\""],
    ["What does the speaker recommend for the weekend?", "Buying an umbrella | Watching sports | Staying at home | Visiting an event", 3, "next_action", "mmn-", "Đến hội hoa ở Ashby vào thứ Bảy hoặc Chủ nhật."],
  ]),
  talk("p4-115", `
Man: Hello, everyone. I'll keep this short, because I know that you have a train to catch. The test version of our new app went out to five hundred customers last month. Four hundred and ten of them are still using it every day, and that's far more than we'd hoped for. There's one complaint that we've heard again and again. People can't make the letters bigger. Many of our customers are over sixty, so that has to be our first job. Sunita and her team will finish it by the fifteenth. Then we'll send the new version to the same people, and ask them what they think.`, [
    ["What is the speaker pleased about?", "The low cost of an app | The number of users | The age of the customers | The speed of a team", 1, "detail", "n-mm", "410 trên 500 người vẫn dùng mỗi ngày."],
    ["What do customers complain about?", "The size of the text | The price | The colors | The number of messages", 0, "detail", "-nnn", "\"People can't make the letters bigger.\""],
    ["What will happen after the fifteenth?", "The app will be sold in shops. | Sunita will join another team. | Customers will be asked for their opinion. | The speaker will take a train.", 2, "next_action", "nm-m", "Gửi bản mới cho chính những người đó và hỏi ý kiến."],
  ]),
  talk("p4-116", `
Woman: Is your team spread over three cities, or even three countries? Then you know the problem. Everybody talks at once, someone's microphone is always off, and nobody remembers what was decided. Clearroom is a small speaker that you put in the middle of the table. It recognizes each voice, and it writes down who said what. Ten minutes after your meeting, everyone gets a short summary with a list of tasks. More than two thousand companies are already using it. Try our speaker for sixty days. If your meetings don't get shorter, send it back, and we'll even pay for the postage.`, [
    ["What is being advertised?", "A meeting room | A language course for teams | A travel service | An electronic device", 3, "main_idea", "mnm-", "Chiếc loa nhỏ ghi lại ai nói gì trong cuộc họp."],
    ["What do people receive after a meeting?", "A recording | A photograph | A written summary | A bill", 2, "detail", "mn-n", "\"Everyone gets a short summary with a list of tasks.\""],
    ["What does the speaker promise?", "Free return of the product | A discount for large companies | A shorter delivery time | A visit from a technician", 0, "detail", "-nmn", "\"Send it back, and we'll even pay for the postage.\""],
  ]),
  talk("p4-117", `
Man: Welcome to the Garrity chocolate factory. Before we go in, please put on these white coats and cover your hair. You may take photographs everywhere, except in the last room, where we're testing a new product. The tour takes about an hour. Halfway through, we'll stop, and you'll fill a chocolate yourself. Please write your name on the paper cup, because they all look the same, and last week we had an argument. I should also tell you that everything here may contain nuts. If that's a problem for you, please tell me now, and I'll give you a pair of gloves.`, [
    ["What must visitors do before the tour?", "Wash their hands | Wear special clothing | Pay for a ticket | Leave their cameras outside", 1, "detail", "n-nm", "\"Please put on these white coats and cover your hair.\""],
    ["What is said about the last room?", "Photography is not allowed there. | It is closed because of repairs today. | Chocolate is sold there. | Visitors can eat there.", 0, "detail", "-nmn", "\"You may take photographs everywhere, except in the last room.\""],
    ["Who should speak to the man?", "People who are late | People who have lost their cups | People who want to buy something | People who cannot eat nuts", 3, "detail", "nmn-", "\"Everything here may contain nuts. If that's a problem for you, please tell me now.\""],
  ]),
  talk("p4-118", `
Woman: Good afternoon, colleagues. You've probably heard that we're merging with Halberd Logistics. I'm sure that you have a lot of questions, so let me answer the most important one first. Nobody will lose their job. In fact, we'll need about thirty more people, because Halberd has customers in the south, and we don't have a warehouse there. What will change is our name. From April, we'll be called Halberd Marsh. New uniforms and new signs are on their way. I'll be in the canteen every day this week from noon to one. Please come and talk to me.`, [
    ["What is the speech mainly about?", "The joining of two companies | The closing of a warehouse | A change of uniforms | A problem with a customer", 0, "main_idea", "-nmn", "\"We're merging with Halberd Logistics.\""],
    ["What does the speaker say about jobs?", "They will move to the south. | They will be better paid. | New ones will be created. | They will be advertised in April.", 2, "detail", "mn-m", "\"We'll need about thirty more people.\""],
    ["What does the speaker invite the listeners to do?", "Try on a uniform | Suggest a name | Visit Halberd Logistics | Speak with her at lunchtime", 3, "next_action", "mmm-", "Bà có mặt ở căng tin từ mười hai giờ đến một giờ."],
  ]),
  talk("p4-119", `
Man: Good morning, volunteers, and thank you for helping us clean up the coast. There are four sections, and each group will take one of them. You can see them on your map. I have to make one change. There was a small landslide last night near the lighthouse, so that section is closed. The group that was going there will join the group at the harbor, because that's where we always find the most plastic. Please wear gloves, and don't pick up anything made of metal. Leave it where it is, and call me. We'll meet here again at noon for soup.`, [
    ["What are the listeners going to do?", "Collect garbage | Repair a lighthouse | Go fishing | Draw a map", 0, "main_idea", "-mnm", "Tình nguyện viên dọn sạch bờ biển."],
    ["Look at the graphic. Where will Group 3 work today?", "Section A | Section B | Section C | Section D", 1, "graphic", "n-mn", "Nhóm 3 được giao khu ngọn hải đăng, nay chuyển sang bến cảng: khu B.", 3],
    ["What should listeners do if they find metal?", "Put it in a bag | Bring it to the harbor | Contact the speaker | Cover it with sand", 2, "next_action", "mm-n", "\"Leave it where it is, and call me.\""],
  ], "Coast Cleanup\nSection A, Dunes: Group 1\nSection B, Harbor: Group 2\nSection C, Lighthouse: Group 3\nSection D, Campsite: Group 4"),
  talk("p4-120", `
Woman: Thanks for calling back, Mr. Osei. This is Helena at Grant Park Theater. You asked about tickets for a group of twenty on the evening of the sixth of May. I have good news and bad news. The bad news is that the balcony, which you wanted, is already sold out. The good news is that there are still twenty seats together at the side. They cost a little less, too. With the group discount, that would be ten percent off the price on our Web site. I can hold them for you until Thursday at five. After that, they'll go back on sale.`, [
    ["What is the speaker calling about?", "A job at a theater | Seats for a performance | A lost ticket | A change in a program", 1, "main_idea", "m-nn", "Vé cho nhóm hai mươi người tối ngày sáu."],
    ["Look at the graphic. What is the price of each seat before the discount?", "$60 | $45 | $40 | $25", 2, "graphic", "nm-n", "Ghế bên hông: 40 đô la.", 2],
    ["What must Mr. Osei do by Thursday?", "Return some tickets | Choose a play | Send a list of names | Confirm his booking", 3, "next_action", "nnn-", "Vé được giữ đến năm giờ thứ Năm rồi bán lại."],
  ], "Grant Park Theater\nFront: $60\nBalcony: $45\nSide: $40\nStanding: $25"),
];
