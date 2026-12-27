import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ hai mươi hai: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam22Part1 = [
  creditedPhoto("127", "129", ["A man is singing into a microphone.", "A man is hanging a picture on the wall.", "A drum is being carried off the stage.", "A man is putting his hat on a hook."], 0, "people_things", 1,
    "Người đàn ông đội mũ vừa đàn vừa hát vào micro. Tranh treo sẵn trên tường, không ai đang treo."),
  creditedPhoto("128", "130", ["A truck is being loaded with wood.", "A tent is being taken down.", "A mechanic is closing the hood of a truck.", "A truck has been parked on the grass."], 3, "things", 1,
    "Chiếc xe bán tải màu cam đậu trên bãi cỏ, phía sau có lều trắng. Không ai chất hàng hay tháo lều."),
  creditedPhoto("129", "131", ["Some coffee is being poured into a cup.", "A cup has been placed on a saucer.", "A spoon is lying on a napkin.", "A cup has fallen off a table."], 1, "things", 1,
    "Tách cà phê đầy đặt trên đĩa lót hoa văn. Trong ảnh không ai rót và không có thìa."),
  creditedPhoto("130", "132", ["A camera is being packed into a box.", "A photographer is changing a lens.", "Some video equipment has been set up.", "Some cables are being cut."], 2, "things", 1,
    "Máy quay phim đã gắn sẵn trên chân máy. Trong ảnh không có người."),
  creditedPhoto("131", "133", ["Some liquid is being poured into a container.", "A barrel is being rolled across a floor.", "A brick wall is being painted.", "A bucket is hanging from a rope."], 0, "things", 2,
    "Chất lỏng màu nâu được đổ vào chiếc chậu kim loại đặt trên thùng gỗ. Thùng nằm yên, không ai lăn."),
  creditedPhoto("132", "134", ["Laundry is hanging from the balconies.", "The balconies have railings.", "Some people are climbing down a ladder.", "A roof is being repaired."], 1, "things", 1,
    "Các ban công đều có lan can. Có chiếc thang sắt nhưng không ai leo."),
];

export const exam22Part2 = [
  p2("p2-526", "Who's handling the travel arrangements for the director?", ["The door handle is broken.", "Her assistant is.", "By train, I suppose."], 1, ["wh_who"],
    "Hỏi người lo việc đi lại. (A) dùng \"handle\" với nghĩa tay nắm cửa."),
  p2("p2-527", "Where's the closest place to get something to eat?", ["There's a deli on the second floor.", "It closes at eleven on weekdays.", "She placed her bag on the floor."], 0, ["wh_where"],
    "Chỉ chỗ ăn gần nhất. (B) dùng \"closes\" gần âm với \"closest\"."),
  p2("p2-528", "When did the package from Osaka arrive?", ["It was packed with books.", "From the main post office.", "While you were at lunch."], 2, ["wh_when"],
    "Hỏi lúc hàng đến. (A) dùng \"packed\" gần âm với \"package\", (B) trả lời nơi chốn."),
  p2("p2-529", "Why is there a line outside the store?", ["It's a perfectly straight line.", "A new phone goes on sale today.", "They're usually open until nine."], 1, ["wh_why"],
    "Nêu lý do người ta xếp hàng. (A) dùng \"line\" với nghĩa đường thẳng."),
  p2("p2-530", "How are we getting to the airport?", ["I've reserved a taxi.", "We're getting a new printer.", "The report is almost finished."], 0, ["wh_how"],
    "Hỏi phương tiện. (C) dùng \"report\" gần âm với \"airport\"."),
  p2("p2-531", "Could you turn off the projector when you leave?", ["The leaves are turning red.", "The project went very well.", "Of course. I won't forget."], 2, ["request_offer"],
    "Nhận lời tắt máy. (A) dùng \"leaves\" với nghĩa lá cây, (B) dùng \"project\" gần âm với \"projector\"."),
  p2("p2-532", "Did the electrician come this morning?", ["Yes, everything's working again.", "The election is in May.", "I'm not much of a morning person, I'm afraid."], 0, ["yes_no"],
    "Thợ điện đã đến sửa xong. (B) dùng \"election\" gần âm với \"electrician\"."),
  p2("p2-533", "What do you think of the new uniforms?", ["Please fill in this form.", "The color's a bit too bright.", "I'll think about it tonight."], 1, ["wh_what"],
    "Nêu ý kiến về đồng phục. (A) dùng \"form\" lặp âm với \"uniforms\"."),
  p2("p2-534", "The train strike has been called off.", ["The clock just struck twelve.", "I'll call you later.", "That's a relief."], 2, ["statement"],
    "Mừng vì không còn đình công. (B) dùng \"call\" với nghĩa gọi điện."),
  p2("p2-535", "Do you want the window seat or the aisle?", ["The aisle, if you don't mind.", "The window won't open.", "Yes, that would be fine."], 0, ["choice_question"],
    "Chọn ghế lối đi. (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-536", "Who's giving the opening speech?", ["The shop opens at ten.", "The mayor agreed to do it.", "It lasted fifteen minutes."], 1, ["wh_who"],
    "Nêu người phát biểu. (A) dùng \"opens\" với nghĩa mở cửa hàng."),
  p2("p2-537", "Shall I order some more business cards?", ["He's an extremely busy man.", "In order to save some time.", "Yes, we're almost out."], 2, ["request_offer"],
    "Đồng ý vì sắp hết danh thiếp. (B) dùng \"order\" trong \"in order to\"."),
  p2("p2-538", "Hasn't the new carpet been installed yet?", ["They're coming on Thursday.", "My car is in the garage.", "The stall is over there."], 0, ["negative_question", "indirect_answer"],
    "Thứ Năm thợ mới đến, tức là chưa lắp. (B) dùng \"car\" lặp âm với \"carpet\"."),
  p2("p2-539", "How many people can this room hold?", ["Hold on a second, please.", "About eighty.", "My roommate is very quiet."], 1, ["wh_how"],
    "Hỏi sức chứa. (A) dùng \"hold on\" với nghĩa chờ."),
  p2("p2-540", "I'm having trouble with this spreadsheet.", ["The news spread very quickly.", "The sheets need to be washed.", "Let me take a look."], 2, ["statement"],
    "Đề nghị xem giúp. (A) và (B) tách \"spreadsheet\" thành \"spread\" và \"sheets\"."),
  p2("p2-541", "Can I pay for this in installments?", ["Yes, over twelve months.", "I paid for lunch yesterday.", "He was tall for his age."], 0, ["yes_no"],
    "Được trả góp mười hai tháng. (C) dùng \"tall\" lặp âm với \"installments\"."),
  p2("p2-542", "Where are the meeting minutes saved?", ["In about five minutes.", "In the shared folder.", "It saved us a lot of money."], 1, ["wh_where"],
    "Hỏi nơi lưu biên bản. (A) dùng \"minutes\" với nghĩa phút."),
  p2("p2-543", "When's the best time to visit the factory?", ["The facts are quite clear in this case.", "It's the best in town.", "Weekday mornings are quietest."], 2, ["wh_when"],
    "Nêu lúc vắng nhất. (A) dùng \"facts\" lặp âm với \"factory\"."),
  p2("p2-544", "The contract hasn't been signed yet, has it?", ["No, there's one more question.", "The sign is rather hard to read from here.", "I'll contact them later."], 0, ["tag_question"],
    "Còn một điểm chưa rõ nên chưa ký. (B) dùng \"sign\" với nghĩa biển hiệu, (C) dùng \"contact\" gần âm với \"contract\"."),
  p2("p2-545", "What floor is the legal department on?", ["The apartment has two bedrooms.", "It just moved to the fifth.", "The floor was polished yesterday."], 1, ["wh_what"],
    "Hỏi số tầng. (A) dùng \"apartment\" gần âm với \"department\"."),
  p2("p2-546", "Would you mind working late on Friday?", ["The mine closed years ago.", "The clock is ten minutes slow.", "I have theater tickets, actually."], 2, ["request_offer", "indirect_answer"],
    "Đã có vé xem kịch, tức là không ở lại được. (A) dùng \"mine\" gần âm với \"mind\"."),
  p2("p2-547", "Which color did the client choose for the walls?", ["A light shade of green.", "I always wear these shoes.", "The ball rolled under the car."], 0, ["wh_what"],
    "Nêu màu được chọn. (B) dùng \"shoes\" gần âm với \"choose\", (C) dùng \"ball\" gần âm với \"walls\"."),
  p2("p2-548", "Don't you usually take the bus?", ["The boss is in a meeting.", "My bicycle is faster.", "It takes quite a lot of time."], 1, ["negative_question", "indirect_answer"],
    "Đi xe đạp nhanh hơn nên không đi xe buýt. (A) dùng \"boss\" gần âm với \"bus\"."),
  p2("p2-549", "This office is freezing.", ["The freezer is full of fish.", "It's an official letter.", "I can bring you a heater."], 2, ["statement"],
    "Đề nghị mang máy sưởi. (A) dùng \"freezer\" gần âm với \"freezing\"."),
  p2("p2-550", "How did you find our restaurant?", ["A colleague recommended it.", "I can't find my car keys anywhere.", "The rest of us will walk."], 0, ["wh_how"],
    "Biết quán nhờ đồng nghiệp giới thiệu. (B) dùng \"find\" với nghĩa tìm đồ."),
];

export const exam22ShortTraps = `
p1-127 -aaa
p1-128 aaa-
p1-129 a-od
p1-130 aa-a
p1-131 -aao
p1-132 o-aa
p2-526 r-t
p2-527 -sr
p2-528 st-
p2-529 r-l
p2-530 -rs
p2-531 rs-
p2-532 -sr
p2-533 s-r
p2-534 sr-
p2-535 -ry
p2-536 r-l
p2-537 sr-
p2-538 -ss
p2-539 r-s
p2-540 ss-
p2-541 -rs
p2-542 r-r
p2-543 sr-
p2-544 -ss
p2-545 s-r
p2-546 sl-
p2-547 -ss
p2-548 s-r
p2-549 ss-
p2-550 -rs`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam22Listening = [
  // ---------- Part 3 ----------
  talk("p3-274", `
Woman: Diego, you grew up in Mexico. What do you think of the name for our new hair spray?
Man: To be honest, I had to laugh when I saw it. In Spanish, it sounds like a word for a child with a runny nose.
Woman: Oh no! And we've already printed the labels for eight thousand bottles.
Man: You could sell those here, where nobody will notice. But you should choose a different name for Mexico.
Woman: Could you suggest a few?
Man: Sure. But don't rely on me alone. My cousin works for an advertising agency there. She could ask some people on the street what they think.
Woman: That would be very helpful. Please give me her number.`, [
    ["What problem are the speakers discussing?", "A product did not pass a test. | A name sounds funny in another language. | Some bottles were damaged on the way. | An advertisement was not successful.", 1, "main_idea", "n-mm", "Trong tiếng Tây Ban Nha tên này nghe như chỉ đứa trẻ sổ mũi."],
    ["What does the man suggest doing with the bottles that already have labels?", "Throwing all eight thousand of them away | Correcting them by hand | Sending them to Mexico | Selling them only in this country", 3, "detail", "nnm-", "\"You could sell those here, where nobody will notice.\""],
    ["What does the woman ask for?", "A telephone number | A list of agencies | A bottle of hair spray | A map of a city", 0, "next_action", "-mmn", "Số điện thoại của em họ anh ở công ty quảng cáo."],
  ]),
  talk("p3-275", `
Man: Ms. Ferrari, we have a problem. The ballroom's been booked twice for June twenty-first. There's the Holloway wedding, and there's also a medical congress.
Woman: How could that happen?
Man: The congress was entered in the new computer system, and the wedding's only in the old one.
Woman: Which of them booked first?
Man: The wedding, by two weeks. And I'd hate to call a bride and tell her that she has to look for another place.
Woman: So would I. The doctors are only eighty people. They'd fit into the garden room, and it has a nicer view anyway.
Man: That's true. Should we offer them something for the trouble?
Woman: Yes, free coffee for the whole day. I'll call the organizer myself.`, [
    ["What is the problem?", "A room is too small for a group. | Two events were planned for the same place. | A computer system has stopped working. | A wedding has been canceled at short notice.", 1, "main_idea", "m-mm", "Phòng tiệc bị đặt hai lần cho ngày 21 tháng 6."],
    ["What does the woman decide to do?", "Move a congress to another room | Change the date of a wedding party | Make the ballroom larger | Hire more waiters", 0, "detail", "-mmn", "Tám mươi bác sĩ vừa với phòng nhìn ra vườn."],
    ["What will the congress organizers be offered?", "A discount on the rooms | A garden party | Free drinks | A tour of the hotel", 2, "detail", "nm-n", "Cà phê miễn phí cả ngày."],
  ]),
  talk("p3-276", `
Woman: Have a look at this, Paul. I found it in a magazine at the dentist's.
Man: That's the family from our brochure! The same people, the same dog, even the same kitchen. But this is an ad for a soup company!
Woman: Exactly. I bought that picture from an online agency for thirty dollars. I didn't know that anybody could use it.
Man: On Friday, the brochure has to go to the printer. Is there enough time to change the cover?
Woman: If we're quick. I thought that we could photograph real employees instead. Nobody else would have those pictures.
Man: I like that. Sandra has two children and a dog.
Woman: I'll ask her right away. Could you call the photographer?`, [
    ["What is the woman showing the man?", "An old photograph of her own family | Another company's advertisement | A letter from an agency | A plan for a new kitchen", 1, "main_idea", "m-mm", "Quảng cáo của một công ty súp trong tạp chí."],
    ["What have the speakers noticed?", "Somebody else has used the same picture. | A brochure contains a spelling mistake. | A photographer has charged too much. | A printer has missed a deadline.", 0, "detail", "-mmm", "Vẫn gia đình ấy, con chó ấy, căn bếp ấy."],
    ["What do the speakers want to do?", "Buy a more expensive picture | Postpone the printing | Write to the agency | Take photographs of employees", 3, "next_action", "mmm-", "Chụp nhân viên thật để không ai khác có ảnh đó."],
  ]),
  talk("p3-277", `
Man: I'd like to sell our old delivery truck. It's twelve years old, and it uses far too much fuel.
Woman: Why don't you put it on the Internet? I sold my motorcycle that way in two days.
Man: I've never done that. What do I need?
Woman: Good photographs, first of all. Wash the truck, and take it somewhere nice, not the yard behind the garbage cans. And be honest about the scratches.
Man: What should I ask for? The dealer offered me three thousand.
Woman: Then ask for forty-five hundred. People always want to pay less than what you say.
Man: All right. Would you have time to help me with the text? You're better at writing than I am.
Woman: Sure. Come to my desk after lunch.`, [
    ["What does the man want to do?", "Buy a motorcycle | Repair a truck | Sell a vehicle | Open a garage", 2, "main_idea", "mm-n", "Bán chiếc xe tải mười hai năm tuổi."],
    ["What does the woman advise the man to do?", "Take good pictures | Accept the dealer's offer | Paint over the scratches | Lower his price", 0, "detail", "-mmm", "\"Good photographs, first of all.\""],
    ["What does the man ask the woman to help with?", "Washing a truck | Writing an advertisement | Speaking to a dealer | Finding a parking space", 1, "next_action", "m-mn", "Nhờ viết phần chữ vì cô viết giỏi hơn."],
  ]),
  talk("p3-278", `
Woman: Good morning, this is Nora Blake from Saint Anne's Hospital. We're interested in your pillows. We'd need about three hundred.
Man: That's wonderful. Which model were you thinking of?
Woman: The one with the blue cover. But I have two questions. Can it be washed at ninety degrees? And is there a certificate that shows that it doesn't burn easily?
Man: Yes to both. I can e-mail you the certificate this morning.
Woman: Good. We'd also like to try a few of them before we order such a large number.
Man: Of course. I'll send you five at no charge. Let your patients use them for a month, and then tell me what they think.
Woman: That's very kind. I'm sure that the night nurses will have an opinion, too.`, [
    ["Where does the woman work?", "At a hotel | At a laundry | At a furniture store | At a hospital", 3, "place_role", "nmn-", "\"Nora Blake from Saint Anne's Hospital.\""],
    ["What does the woman want to know about the product?", "Whether it is safe | Whether it is made locally | How soon it can be delivered | How long it has been sold", 0, "detail", "-nnn", "Hỏi có giấy chứng nhận khó cháy không."],
    ["What will the man send free of charge?", "A catalog | Some samples | A blue cover | A washing machine", 1, "next_action", "n-mm", "Năm chiếc gối dùng thử một tháng."],
  ]),
  talk("p3-279", `
Man: I've looked at the calendar for the shareholders' meeting. The twenty-eighth of June would be ideal. The hall's free, and the figures will be ready.
Woman: Isn't that the day of the football final?
Man: Is it? I don't follow football.
Woman: Believe me, if our team's still in it, nobody will come. Last time, even the president kept looking at his phone.
Man: What about the week before, then?
Woman: That's a bit early for the printer. They need ten days for the annual report.
Man: We could start the meeting in the morning instead. The match won't begin before the evening.
Woman: That's the best solution. Ten o'clock on the twenty-eighth. I'll reserve the hall.`, [
    ["What are the speakers trying to do?", "Find a time for a meeting | Buy tickets for a match | Print an annual report | Elect a new president", 0, "main_idea", "-mmm", "Chọn ngày họp cổ đông."],
    ["Why is the woman worried about June twenty-eighth?", "The hall is not available. | The financial figures will not be ready yet. | A sports event takes place on that day. | The president will be traveling.", 2, "detail", "mm-m", "Trùng ngày chung kết bóng đá."],
    ["What do the speakers decide to do?", "Wait until July | Begin earlier in the day | Hold the meeting in a different hall | Invite fewer people", 1, "next_action", "n-mn", "Họp lúc mười giờ sáng vì trận đấu diễn ra buổi tối."],
  ]),
  talk("p3-280", `
Woman: Our open house is in three weeks, and we've got nothing for the children yet. Last year, they were bored after ten minutes.
Man: My wife could do face painting. She does it at our daughter's school every summer.
Man 2: That's a start. What about letting them drive the small forklift?
Woman: No, that's too dangerous. But they could sit in it and have their picture taken.
Man: Good idea. And we could give each of them a helmet with our logo on it. They'd wear it at home for weeks.
Woman: I love that. Could you find out what a hundred small helmets would cost?
Man: I'll do it this afternoon.`, [
    ["What are the speakers discussing?", "Activities for children | Safety at work | A school trip | The price of a forklift", 0, "main_idea", "-mmm", "Trẻ em làm gì trong ngày mở cửa tham quan."],
    ["Why does the woman reject an idea?", "It is too expensive. | It is not safe. | It is not interesting enough. | It takes too much time.", 1, "detail", "n-mn", "Để trẻ lái xe nâng thì quá nguy hiểm."],
    ["What will one of the men do this afternoon?", "Paint some faces | Take some pictures | Design a logo | Ask about a price", 3, "next_action", "mmm-", "Hỏi giá một trăm chiếc mũ bảo hộ nhỏ."],
  ]),
  talk("p3-281", `
Man: Could I talk to you about our trainee, Lucas? He's doing well, but he's afraid of the telephone. When it rings, he suddenly has to go to the copy machine.
Woman: Poor boy. I was exactly like that when I started here. I used to write down every sentence before I called anybody.
Man: Did that help?
Woman: Not really. What helped was listening to a colleague for a week.
Man: Would you let him sit next to you? You're the best person on the phone that we have.
Woman: I'd be happy to. He can start tomorrow. And don't tell him that we talked about it. I'll just say that I need some help with my orders.`, [
    ["What does the man say about Lucas?", "He is often late. | He makes far too many paper copies. | He is afraid of phone calls. | He writes very well.", 2, "detail", "nm-m", "Chuông reo là cậu ấy đi photo."],
    ["What does the woman say about herself?", "She once had the same problem. | She prefers to write letters. | She has trained many young people. | She is looking for a new job.", 0, "detail", "-mnn", "\"I was exactly like that when I started here.\""],
    ["What does the man ask the woman to do?", "Help Lucas with some orders | Let Lucas listen to her calls | Teach Lucas to write reports | Introduce Lucas to a customer", 1, "next_action", "m-mm", "Cho Lucas ngồi cạnh nghe cô nói chuyện điện thoại."],
  ]),
  talk("p3-282", `
Woman: Mr. Rossi, the olive oil from Sicily has arrived. Twelve hundred bottles, and not one of them has a label.
Man: That's impossible. Let me see the delivery papers. Here it says that the labels were sent separately. Have you received any other packages from them?
Woman: Not yet. And we promised the supermarket that they'd have the oil on Thursday.
Man: Then we'd better call the producer. Perhaps they can send us the file, and we could have the labels printed here.
Woman: Even so, somebody would have to stick twelve hundred labels on the bottles.
Man: My sons are on vacation. If I promise them a pizza, they'll do it in an afternoon.
Woman: Make it two pizzas. I'll call Sicily.`, [
    ["What is wrong with the delivery?", "Some bottles are broken. | Some labels are missing. | The wrong oil was sent. | The papers have been lost.", 1, "main_idea", "n-mm", "Một nghìn hai trăm chai không chai nào có nhãn."],
    ["What does the man suggest?", "Having the labels printed locally | Returning the bottles to the producer | Calling the supermarket | Waiting for another package", 0, "detail", "-mmm", "Xin tệp rồi in nhãn ở đây cho kịp thứ Năm."],
    ["Who will probably help the speakers?", "The supermarket's staff | A truck driver | The man's sons | A pizza baker", 2, "next_action", "mn-m", "Hai cậu con trai đang nghỉ học, thưởng pizza."],
  ]),
  talk("p3-283", `
Man: What's that on the floor? It nearly ran over my foot.
Woman: That's our new cleaning robot. We've got it for two weeks so that we can try it out. It starts at seven, and by eight, the whole floor's clean.
Man: It's quiet, there are no cables, and nobody asks me to lift my feet. I could get used to this.
Woman: There's one problem. Yesterday, it tried to clean the conference room during a meeting. It kept bumping into the client's briefcase.
Man: Can't you tell it to stay out of there?
Woman: You can draw lines on a map, and it won't cross them. I just haven't found out how it works yet.
Man: Let me have a look. I've got a similar one at home.`, [
    ["What are the speakers discussing?", "A visit by a client | A machine that cleans floors | A contract with a cleaning company | A map of the building", 1, "main_idea", "m-mm", "Robot lau sàn đang dùng thử hai tuần."],
    ["What does the man mean when he says, \"I could get used to this\"?", "He likes what he sees. | He has hurt his foot. | He needs time to learn something new. | He would like to lift something heavy.", 0, "speaker_intent", "-mnm", "Không ồn, không dây, không ai bắt nhấc chân.", 2],
    ["What does the man offer to do?", "Clean a conference room | Lend the woman a robot | Speak to a client | Help with a setting", 3, "next_action", "mmm-", "Ở nhà anh có chiếc tương tự nên biết cách vẽ ranh giới."],
  ]),
  talk("p3-284", `
Woman: Hello, I'm calling from Baxter Advertising. Some of my colleagues would like to join your gym. Do you have special prices for companies?
Man: Yes, we do. It depends on how many people sign up. How many are interested?
Woman: Twenty-two so far.
Man: Then each of you would pay thirty-nine dollars a month. But if you could find three more, you'd be in the next group.
Woman: That shouldn't be difficult. The people in the design department haven't answered yet. Is the pool included?
Man: Yes, and the sauna, too. You only pay extra for the courses.
Woman: Great. Could I pick up some brochures this afternoon?
Man: Of course. We're open until ten.`, [
    ["What is the woman asking about?", "A swimming course | A discount for employees | A job at a gym | An advertising campaign", 1, "main_idea", "m-mm", "Giá đặc biệt cho công ty khi nhiều người đăng ký."],
    ["Look at the graphic. How much would each person pay if three more employees joined?", "$45 | $39 | $34 | $29", 2, "graphic", "mm-m", "22 + 3 = 25 người: 34 đô la.", 3],
    ["What will the woman do in the afternoon?", "Use the sauna | Sign a contract | Visit the design department | Get some brochures", 3, "next_action", "mnm-", "\"Could I pick up some brochures this afternoon?\""],
  ], "Company Rates per Person and Month\n1 to 9 employees: $45\n10 to 24 employees: $39\n25 to 49 employees: $34\n50 or more employees: $29"),
  talk("p3-285", `
Man: Excuse me, I'm looking for a desk that you can raise, so that you can work while you're standing.
Woman: You've come to the right place. Is it for yourself?
Man: No, for a colleague. He's almost two meters tall, so it has to go up to at least a hundred and twenty centimeters.
Woman: Then there are two that would be high enough. One of them remembers your favorite height, so you only have to press a button.
Man: He won't need that. He's the only person who'll be using it.
Woman: Then the less expensive one will be perfect. Would you like us to deliver it?
Man: Yes, please. And could you take the old desk with you?
Woman: Certainly, for twenty dollars.`, [
    ["Who is the desk for?", "The man | The man's son | A coworker | A customer", 2, "detail", "mn-n", "Đồng nghiệp của anh cao gần hai mét."],
    ["Look at the graphic. How much will the man pay for the desk?", "$150 | $280 | $390 | $520", 2, "graphic", "mm-m", "Lên được trên 120 phân mà không cần nhớ độ cao: 390 đô la.", 3],
    ["What does the man ask the woman to do?", "Remove some furniture | Raise a desk | Lower the price | Explain how a button works", 0, "next_action", "-mnm", "Nhờ chở luôn chiếc bàn cũ đi."],
  ], "Desks\nBasic, fixed at 110 cm: $150\nCompact, 70 to 110 cm: $280\nPro, 65 to 125 cm: $390\nPro Memory, 60 to 130 cm: $520"),
  talk("p3-286", `
Woman: Hi, Jonas. We have to decide on which day we'll photograph the new garden furniture. Have you looked at the forecast?
Man: Yes, I have. Monday's impossible, of course. Wednesday looks lovely, with sunshine all day.
Woman: Shouldn't we take that, then?
Man: People always think so. But when the sun's too strong, everybody closes their eyes, and the white chairs look like snow. A gray sky is much better for us.
Woman: I see. Then there's only one day that works. With the wind on Thursday, we'd be running after the cushions.
Man: Exactly. I'll book the models for nine o'clock. Could you have the furniture brought to the park by eight?
Woman: No problem. I'll order a truck.`, [
    ["What are the speakers planning?", "A garden party | A walk in the park | A photo session | A furniture sale", 2, "main_idea", "mm-m", "Chụp ảnh bộ bàn ghế sân vườn mới."],
    ["Look at the graphic. On which day will the work most likely be done?", "On Monday | On Tuesday | On Wednesday | On Thursday", 1, "graphic", "m-mm", "Trời xám là tốt nhất: thứ Ba nhiều mây.", 2],
    ["What will the woman do?", "Book some models | Buy some cushions | Check the forecast again | Arrange transportation", 3, "next_action", "mmm-", "Gọi xe tải chở đồ ra công viên."],
  ], "Weather Forecast\nMonday: Rain\nTuesday: Cloudy\nWednesday: Sunny\nThursday: Windy"),

  // ---------- Part 4 ----------
  talk("p4-211", `
Man: Hello, Ms. Whitaker. This is Barry from Swift Movers. I'm calling about your office move on Saturday. I've gone through your list, and there's one item that worries me. It's the aquarium. We can't carry it while there's water in it, and the fish would have to travel separately. There's a pet shop near your new office that could look after them for two days. I'll send you the number. Apart from that, everything's fine. Please ask the building manager to reserve one of the elevators for us between eight and noon. Otherwise, we'll need twice as long. We'll be there at half past seven, four men and two trucks. If you have any questions, just call me back.`, [
    ["Why is the speaker calling?", "To cancel an appointment | To discuss a problem with an item | To ask for a payment in advance | To recommend a new office", 1, "main_idea", "n-nm", "Bể cá không khiêng được khi còn nước."],
    ["What does the speaker suggest about the fish?", "Selling them | Leaving them in the old office | Taking them to a pet shop | Putting them into a truck", 2, "detail", "nm-m", "Tiệm thú cưng gần văn phòng mới giữ giúp hai ngày."],
    ["What should Ms. Whitaker ask the building manager for?", "The use of an elevator | A parking permit | A key to the office | Some additional boxes", 0, "next_action", "-nnn", "Giữ một thang máy từ tám giờ đến trưa."],
  ]),
  talk("p4-212", `
Woman: Hello, everybody! I hope you're enjoying the picnic. I've got three quick announcements. First, somebody's left a set of keys on the table next to the salads. There's a little blue elephant on the key ring. If they're yours, please come and see me. Second, the boat race begins in ten minutes on the lake. Accounting has won for three years in a row, so if you're from another department, now's your chance. And third, before anybody goes home, we'd like to take a photograph of all of us. Please meet in front of the big oak tree at five o'clock. The ice cream truck will be here at four, and don't worry, there's enough for two servings each.`, [
    ["Where most likely are the listeners?", "At a zoo | At a company event | At an accounting seminar | At a boat rental shop", 1, "place_role", "m-mm", "Buổi dã ngoại có các phòng ban thi với nhau."],
    ["What has been found?", "A toy | A salad bowl | A phone | Some keys", 3, "detail", "mmn-", "Chùm chìa khóa có con voi xanh nhỏ."],
    ["What will happen at five o'clock?", "A picture will be taken. | A competition will begin. | Some ice cream will be served. | A bus will leave.", 0, "next_action", "-mmn", "Chụp ảnh chung trước cây sồi lớn."],
  ]),
  talk("p4-213", `
Man: Are your business meetings always in the same gray room? Then take your team for a ride. Our historic tram, built in 1928, has been turned into a conference room on wheels. There's space for twenty people, with a long wooden table, a screen and a small bar. While you discuss the future, the past rolls by outside: the old town, the harbor and the botanical garden. The tour takes ninety minutes, and we can stop wherever you like. Lunch can be arranged with three restaurants along the route. You'd be surprised how many good ideas come to people between two stops. For prices and available dates, visit our Web site, or just wave when you see us.`, [
    ["What is being advertised?", "A trip to the harbor | An unusual meeting place | A museum for old vehicles | A restaurant in the old town", 1, "main_idea", "m-mm", "Chiếc tàu điện cổ thành phòng họp di động."],
    ["What does the speaker say about the tour?", "It can be interrupted at any point. | It leads to a historic factory. | It takes about three hours. | It is different every day.", 0, "detail", "-nmn", "\"We can stop wherever you like.\""],
    ["What can be found on the Web site?", "Photographs of the tram | A lunch menu | A history of the city | Information about costs", 3, "detail", "mmm-", "Giá và những ngày còn trống."],
  ]),
  talk("p4-214", `
Woman: The next point is an unpleasant one. At the moment, our customers owe us two hundred and ten thousand dollars. Some of these bills are more than three months old. We've sent friendly reminders, and we've sent less friendly ones. Neither has helped much. So I'd like to try something different. From the first of March, customers who pay within ten days will get a discount of two percent. I know that it sounds strange to give people money for doing what they should do anyway. But a printing company in Leeds did the same thing, and now seven out of ten bills are paid in the first week. Please add a line about the discount to every invoice. I'll send you the text after this meeting.`, [
    ["What problem is the speaker discussing?", "Rising costs | Unfriendly employees | Unpaid bills | Printing mistakes", 2, "main_idea", "nm-m", "Khách còn nợ hai trăm mười nghìn đô la."],
    ["What will customers who pay quickly receive?", "A small gift | A price reduction | A letter of thanks | A faster delivery", 1, "detail", "n-mn", "Trả trong mười ngày thì bớt hai phần trăm."],
    ["What will the speaker do after the meeting?", "Call some customers | Travel to Leeds | Write a reminder | Send out some text", 3, "next_action", "mmm-", "Gửi dòng chữ cần thêm vào hóa đơn."],
  ]),
  talk("p4-215", `
Man: Welcome to Radio Nine. You've probably heard my voice before, but now you know what I look like, and I'm sorry about that. On your left, you can see the news studio. When the red light's on, somebody's on the air, so please don't knock on the window. Last year, a visitor waved at the news reader, and she started laughing in the middle of the program. After that, we're going to visit the archive upstairs, where there are sixty thousand records. Nobody needs them anymore, because everything's on the computer, but we can't throw them away. At the end, you can record your own weather forecast, and we'll send it to you by e-mail. Are there any questions before we go up?`, [
    ["Who most likely is the speaker?", "A singer | A computer technician | A radio presenter | A weather expert", 2, "place_role", "mm-m", "\"You've probably heard my voice before.\""],
    ["What does the speaker ask the listeners not to do?", "Disturb a broadcast | Take photographs | Touch the old records | Use the stairs", 0, "detail", "-nmm", "Đèn đỏ sáng thì đừng gõ vào kính."],
    ["What can the listeners do at the end of the tour?", "Buy some old records | Make a recording | Meet the news reader | Listen to a concert", 1, "next_action", "m-mn", "Tự thu bản tin thời tiết của mình."],
  ]),
  talk("p4-216", `
Woman: Good evening. After eleven days, the bus strike in Easton is over. The transport company and the drivers reached an agreement this afternoon. The drivers will receive four percent more money, and, more importantly for many of them, longer breaks at the end of each line. The first buses will be back on the road tomorrow morning at five. However, passengers should expect some delays until the weekend, because many of the vehicles have to be checked first. To say sorry to its customers, the company has decided that everybody can travel for free on Sunday. Monthly tickets for this month will be valid for an extra two weeks. And now let's look at tonight's sports.`, [
    ["What is being reported?", "The end of a strike | A rise in ticket prices | The opening of a bus line | An accident on the road", 0, "main_idea", "-mmn", "Cuộc đình công xe buýt mười một ngày đã xong."],
    ["What did the bus drivers receive?", "New uniforms | Free tickets | More vacation days | Longer breaks", 3, "detail", "nmn-", "Thêm bốn phần trăm lương và giờ nghỉ dài hơn."],
    ["What will happen on Sunday?", "All of the buses will be checked. | Passengers will not have to pay. | The company will hold a meeting. | A sports event will take place.", 1, "next_action", "m-nm", "\"Everybody can travel for free on Sunday.\""],
  ]),
  talk("p4-217", `
Man: Good morning. My name's Howard, and in one hour, you won't have forgotten it. I've worked at the front desk of a hotel for thirty years, and people often ask me how I manage to remember so many guests. It's not a talent. It's a habit. First, listen. Most of us don't forget a name. We never heard it in the first place, because we were thinking about what to say next. Second, repeat the name immediately. "Good evening, Mrs. Appleton." And third, make a picture in your head. An apple on a piano would do. Now please stand up and introduce yourself to five people whom you don't know. After that, I'll collect your name tags, and we'll see what's left.`, [
    ["What is the topic of the talk?", "Learning a language | Remembering names | Decorating a hotel | Playing the piano", 1, "main_idea", "n-mm", "Bí quyết nhớ tên khách của một lễ tân."],
    ["According to the speaker, why do most people fail?", "They do not pay attention. | They speak too quietly. | They write too much down. | They ask personal questions.", 0, "detail", "-nnn", "Mải nghĩ sẽ nói gì tiếp nên không nghe tên."],
    ["What will the listeners do next?", "Put on their name tags | Draw a picture | Talk to some strangers | Eat some fruit", 2, "next_action", "mm-m", "Tự giới thiệu với năm người chưa quen."],
  ]),
  talk("p4-218", `
Woman: Good afternoon, everyone. As you know, Mr. Albrecht will be retiring in April, and I'm sure that many of you have wondered who'll take over the plant. We looked at candidates from three countries. And in the end, we found the best one right here, on the second floor. Twenty-six years ago, Marina Horvat came to us as a sixteen-year-old trainee. She's repaired machines, she's planned the night shifts, and for the past four years, she's been in charge of quality. There isn't a door in this building that she can't open, and I mean that literally. She's got all of the keys. From the first of April, she'll be your new plant manager. Marina, would you like to say a few words?`, [
    ["What is the purpose of the speech?", "To introduce a new manager | To open a new plant | To welcome some trainees | To explain a quality problem", 0, "main_idea", "-mmm", "Bà Horvat sẽ thay ông Albrecht từ tháng Tư."],
    ["What is indicated about Ms. Horvat?", "She comes from another country. | She is going to retire soon. | She prefers to work at night. | She has worked there for many years.", 3, "detail", "mmm-", "Vào học việc từ hai mươi sáu năm trước."],
    ["What will most likely happen next?", "The listeners will ask questions. | A door will be opened. | Ms. Horvat will speak. | Mr. Albrecht will receive a present.", 2, "next_action", "nm-n", "\"Marina, would you like to say a few words?\""],
  ]),
  talk("p4-219", `
Man: Good morning. I've got the results of our guest survey for you. Let me start with a big thank-you to the kitchen. Nobody else in the city gets nearly five points for breakfast. The service is excellent as well. What surprised me is that our guests are a little less happy with the rooms than last year. I think that's because of the construction site across the street, and there's nothing that we can do about that. But there's one number that we have to change, and we have to change it soon. Business travelers tell us that they can't even send an e-mail in the evening. So next week, technicians will install new equipment on every floor. Please tell our guests that they may hear some drilling between ten and four.`, [
    ["Look at the graphic. Which result does the speaker want to improve as soon as possible?", "4.8 | 4.6 | 4.1 | 2.7", 3, "graphic", "mmm-", "Khách không gửi nổi email: Internet chỉ 2,7 điểm.", 2],
    ["What does the speaker say about the rooms?", "They will be painted next week. | A construction site may be a problem. | They cost more than last year. | They were rated higher than the service.", 1, "detail", "n-nm", "Công trường đối diện làm khách bớt hài lòng."],
    ["What are the listeners asked to tell the guests?", "Breakfast will begin later. | A survey has ended. | There will be some noise. | The elevators are out of service.", 2, "next_action", "mm-n", "Tiếng khoan từ mười giờ đến bốn giờ."],
  ], "Guest Survey (out of 5 points)\nBreakfast: 4.8\nService: 4.6\nRooms: 4.1\nInternet: 2.7"),
  talk("p4-220", `
Woman: Good morning, ladies and gentlemen, and welcome aboard this train to Vienna. Unfortunately, the heating isn't working in the car between the restaurant and the quiet car. If you have a seat there, you're welcome to move to the family car at the end of the train, where there's plenty of room. The restaurant will open in about fifteen minutes. This morning, there's fresh apple cake, and passengers from the cold car will get a hot drink at no charge. Just show your ticket to my colleague at the counter. We expect to arrive in Vienna on time, at eleven forty-two. I wish you all a pleasant journey.`, [
    ["Look at the graphic. In which car is there a problem?", "Car 4 | Car 5 | Car 6 | Car 7", 1, "graphic", "m-mm", "Toa giữa nhà hàng (4) và toa yên tĩnh (6) là toa 5.", 2],
    ["What can passengers from this car receive?", "A refund | A piece of cake | A free drink | A warm blanket", 2, "detail", "nm-n", "Đồ uống nóng miễn phí ở toa nhà hàng."],
    ["What does the speaker say about the arrival?", "It will be on time. | It will be delayed by fifteen minutes. | It will be at a different station. | It will be announced later.", 0, "detail", "-mnn", "\"We expect to arrive in Vienna on time.\""],
  ], "Cars\nCar 4: Restaurant\nCar 5: Second class\nCar 6: Quiet car\nCar 7: Family car"),
];
