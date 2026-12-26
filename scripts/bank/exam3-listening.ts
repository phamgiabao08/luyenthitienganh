import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { photo } from "./part1";

/** Đề thứ ba: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam3Part1 = [
  photo("17", "18", "John Legrand", "Restaurant_Workers_(Unsplash).jpg",
    ["A man is washing some windows.", "A man is preparing food.", "Some people are sitting at a table.", "Some pots are being put away in a cabinet."], 1, "one_person", 1,
    "Người đàn ông đang nấu ăn giữa làn hơi nước. Có nồi chảo nhưng không ai cất chúng vào tủ."),
  photo("18", "20", "Zeny Rosalina", "Interior_of_a_restaurant_(Unsplash).jpg",
    ["Drinks have been placed on a table.", "A waiter is pouring some juice.", "The table is being cleared.", "Flowers are being planted outdoors."], 0, "things", 2,
    "Vài ly nước đặt trên bàn, không có người. Dạng \"is being\" cần có người đang làm nên sai."),
  photo("19", "21", "Clark Street Mercantile", "Store_Organization_(Unsplash).jpg",
    ["Shirts are being packed into boxes.", "A shopkeeper is counting money.", "Lamps are hanging from the ceiling.", "All of the racks are empty."], 2, "things", 2,
    "Hai chiếc đèn treo từ trần xuống. Các giá đều có quần áo nên \"empty\" là sai."),
  photo("20", "22", "Igor Ovsyannykov", "Factory_Worker_Making_Clothes_(Unsplash).jpg",
    ["Someone is putting on a glove.", "Someone is ironing a shirt.", "Some thread is being cut with scissors.", "Someone is working at a loom."], 3, "one_person", 3,
    "Người trong ảnh đang dệt vải trên khung cửi (loom). Không có găng tay, bàn là hay kéo."),
];

export const exam3Part2 = [
  p2("p2-51", "Where should I put these folders?", ["On the shelf by the window.", "They're thirty cents each at the store.", "This is an older version of the form."], 0, ["wh_where"],
    "Hỏi chỗ đặt. (C) dùng \"older\" gần âm với \"folder\"."),
  p2("p2-52", "Who's giving the opening speech tomorrow?", ["At ten o'clock in the main hall.", "Ms. Alvarado, I believe.", "Yes, the door is already open."], 1, ["wh_who"],
    "Hỏi người. (A) trả lời thời gian, (C) lặp lại \"open\" với nghĩa khác."),
  p2("p2-53", "Why was the shipment delayed?", ["By truck, usually.", "On Wednesday.", "There was a storm on the coast."], 2, ["wh_why"],
    "Lý do: có bão. (A) trả lời cho \"how\"."),
  p2("p2-54", "Have you finished the sales figures?", ["I need another hour.", "It's on sale this week.", "He finished second."], 0, ["yes_no", "indirect_answer"],
    "\"Cần thêm một tiếng\" tức là chưa xong. (B) và (C) lặp lại từ với ý khác."),
  p2("p2-55", "Should we take the stairs or the elevator?", ["On the third floor, next to the lounge.", "Yes, I take it daily.", "It's only one floor up."], 2, ["choice_question", "indirect_answer"],
    "Chỉ có một tầng, ngụ ý đi thang bộ. Câu hỏi lựa chọn không trả lời bằng Yes."),
  p2("p2-56", "How far is the convention center from here?", ["About three hundred people.", "A ten-minute walk.", "Since last April."], 1, ["wh_how"],
    "Hỏi khoảng cách, có thể đáp bằng thời gian đi bộ."),
  p2("p2-57", "You ordered more paper, didn't you?", ["Yes, it'll arrive on Monday.", "In alphabetical order.", "I read it in the paper."], 0, ["tag_question"],
    "Xác nhận và cho biết ngày hàng đến. (B), (C) dùng \"order\", \"paper\" với nghĩa khác."),
  p2("p2-58", "When will the results be announced?", ["It was a great result.", "In the main lobby, near the entrance.", "As soon as they're checked."], 2, ["wh_when"],
    "Đáp bằng một mệnh đề thời gian thay cho giờ cụ thể."),
  p2("p2-59", "Can you show me how to use this scanner?", ["A new password.", "Sure, just give me a minute.", "Yes, it was a good show."], 1, ["request_offer"],
    "Nhận lời giúp. (C) dùng \"show\" với nghĩa buổi diễn."),
  p2("p2-60", "What's the fastest way to the station?", ["At this hour, the subway.", "There are twenty platforms in all.", "It usually leaves around noon."], 0, ["wh_what"],
    "Hỏi cách đi nhanh nhất: tàu điện ngầm vào giờ này."),
  p2("p2-61", "I can't find my security badge.", ["It's a secure Web site for employees.", "Have you looked in your car?", "Badly damaged."], 1, ["statement"],
    "Câu trần thuật nêu vấn đề, người đáp gợi ý chỗ tìm. (C) dùng \"badly\" gần âm với \"badge\"."),
  p2("p2-62", "Isn't Mr. Dawson on vacation this week?", ["The hotel was lovely.", "Ten days a year.", "No, that's next week."], 2, ["negative_question"],
    "Sửa lại thông tin: tuần sau mới nghỉ."),
  p2("p2-63", "Whose turn is it to clean the kitchen?", ["Turn right at the corner.", "I did it yesterday.", "The new kitchen cabinets."], 1, ["wh_who", "indirect_answer"],
    "\"Hôm qua tôi làm rồi\" ngụ ý hôm nay không phải lượt tôi. (A) dùng \"turn\" với nghĩa rẽ."),
  p2("p2-64", "Would you mind closing that window?", ["Not at all.", "It's quite close.", "The windows are double glazed."], 0, ["request_offer"],
    "\"Would you mind\" hỏi có phiền không, nên \"Not at all\" là đồng ý làm."),
  p2("p2-65", "Which candidate did you like best?", ["The date hasn't been set.", "Yes, I like it.", "The one from Toronto."], 2, ["wh_what"],
    "Chọn một người trong nhóm: the one. (A) dùng \"date\" gần âm với \"candidate\"."),
  p2("p2-66", "Did the client accept our offer?", ["They want a week to decide.", "He's an accountant.", "Officially, the building opens in June."], 0, ["yes_no", "indirect_answer"],
    "Chưa trả lời Yes hay No được vì khách cần thêm một tuần. (C) \"officially\" gần âm với \"offer\"."),
  p2("p2-67", "How did you hear about this position?", ["It's in a good position by the window.", "I'll be here until six.", "From a former colleague."], 2, ["wh_how"],
    "Hỏi nguồn tin. (B) dùng \"here\" đồng âm với \"hear\"."),
  p2("p2-68", "Let's invite the interns to lunch.", ["The menu is on the wall.", "That's a nice idea.", "He turned it down."], 1, ["statement"],
    "Đáp lại lời đề nghị bằng cách tán thành. (C) dùng \"turned\" gần âm với \"interns\"."),
  p2("p2-69", "Where was this photograph taken?", ["In front of our first store.", "It took two hours.", "My camera is broken."], 0, ["wh_where"],
    "Hỏi nơi chụp. (B) dùng \"took\" cùng gốc với \"taken\"."),
  p2("p2-70", "Do you want me to print the agenda?", ["A gender-neutral design.", "Everyone has it on their phones.", "The printer was expensive."], 1, ["request_offer", "indirect_answer"],
    "Mọi người đã có trên điện thoại, tức là không cần in. (A) gần âm với \"agenda\"."),
  p2("p2-71", "The train to Lyon leaves at six, doesn't it?", ["Six people are going.", "I trained last night.", "Actually, it was moved to seven."], 2, ["tag_question"],
    "Sửa thông tin: đã đổi sang bảy giờ. (A) lặp lại \"six\", (B) dùng \"trained\" gần âm với \"train\"."),
  p2("p2-72", "Why don't we meet at the café instead?", ["Fine, I'll see you there.", "Because it was closed.", "No, I don't eat very much meat."], 0, ["request_offer"],
    "\"Why don't we\" là lời rủ, không phải hỏi lý do. (C) \"meat\" đồng âm với \"meet\"."),
  p2("p2-73", "What did the technician say about the heater?", ["At the theater.", "She'll have to order a part.", "It's very hot today."], 1, ["wh_what"],
    "Kỹ thuật viên phải đặt linh kiện. (A) \"theater\" gần âm với \"heater\"."),
  p2("p2-74", "Are these seats taken?", ["Take as much time as you need.", "It seats about fifty people.", "No, please sit down."], 2, ["yes_no"],
    "Hỏi ghế có người chưa. (A) và (B) dùng \"take\", \"seats\" với nghĩa khác."),
  p2("p2-75", "I thought the budget meeting was today.", ["It's been postponed.", "I bought it yesterday.", "There are six chairs around the table."], 0, ["statement"],
    "Giải thích vì sao hôm nay không họp. (B) \"bought\" gần âm với \"thought\"."),
];

export const exam3ShortTraps = `
p1-17 a-aa
p1-18 -aaa
p1-19 aa-d
p1-20 aao-
p2-51 -ts
p2-52 t-r
p2-53 tt-
p2-54 -rr
p2-55 ty-
p2-56 t-t
p2-57 -rr
p2-58 rt-
p2-59 l-r
p2-60 -lt
p2-61 r-s
p2-62 lt-
p2-63 r-r
p2-64 -sr
p2-65 sy-
p2-66 -ls
p2-67 rs-
p2-68 l-s
p2-69 -tl
p2-70 s-r
p2-71 rs-
p2-72 -ts
p2-73 s-l
p2-74 rr-
p2-75 -sl
`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam3Listening = [
  // ---------- Part 3 ----------
  talk("p3-27", `
Woman: Hello, I'd like to return these library books. I'm afraid they're a week late.
Man: Let me scan them. You're right, they were due last Thursday. The fine comes to two dollars.
Woman: That's fair. Can I pay by card?
Man: I'm sorry, we only take cash at this desk. But there's a machine near the entrance that accepts cards.
Woman: Great. And do you have the new cookbook by Marta Leone? I couldn't find it on the shelf.
Man: It's very popular. All three copies are out right now, but I can put your name on the waiting list.`, [
    ["Where does the man most likely work?", "At a bank | At a library | At a bookstore | At a restaurant", 1, "place_role", "n-mm", "Người nữ trả sách mượn của thư viện, người nam quét sách và tính tiền phạt."],
    ["What does the man say about the payment desk?", "It does not accept cards. | It closes at noon. | It is near the entrance. | It has moved to another floor.", 0, "detail", "-nmn", "\"We only take cash at this desk.\" Chiếc máy nhận thẻ mới ở gần lối vào."],
    ["What does the man offer to do?", "Order more copies of a book | Cancel a fine | Show the woman a shelf | Add the woman to a list", 3, "next_action", "mmm-", "\"I can put your name on the waiting list.\""],
  ]),
  talk("p3-28", `
Man: Hi, Carmen. Do you have the keys to the storage room? I need some folding chairs for tonight's reception.
Woman: Raymond has them, but he's at lunch. How many chairs do you need?
Man: About forty. We had sixty people sign up, and there are only twenty seats in the lobby.
Woman: You know, the fourth-floor meeting room isn't being used today. It has plenty of chairs, and you wouldn't need a key.
Man: Oh, I hadn't thought of that. Could someone help me carry them?
Woman: I'll ask the interns. They should be free after two.`, [
    ["What is the man preparing for?", "A training class | A job interview | A reception | A lunch meeting", 2, "main_idea", "nn-m", "\"Some folding chairs for tonight's reception.\""],
    ["What does the woman suggest?", "Taking chairs from another room | Buying more chairs | Waiting for Raymond | Changing the location of an event", 0, "next_action", "-nmn", "Phòng họp tầng bốn đang trống và có nhiều ghế."],
    ["Who will probably help the man?", "Some hotel staff | Some guests | Raymond | Some interns", 3, "inference", "nnm-", "\"I'll ask the interns.\""],
  ]),
  talk("p3-29", `
Woman: Thanks for calling Bluebird Airlines. How can I help you?
Man: Hello. I have a ticket to Denver on the nineteenth, but my conference has been moved up a day. I need to fly on the eighteenth instead.
Woman: I can change that for you. On the eighteenth, we have flights at seven A.M. and at four P.M.
Man: The conference starts at two, so it'll have to be the morning one.
Woman: All right. There's normally a fifty-dollar fee, but since you're a member of our frequent flyer club, I can waive it.
Man: Wonderful. And could I have an aisle seat?
Woman: Let me see what's left. Yes, there's one in row twelve.`, [
    ["Why does the man need to change his flight?", "A conference date has changed. | A flight was canceled. | He missed a connection. | He wants a cheaper ticket.", 0, "main_idea", "-nnn", "\"My conference has been moved up a day.\""],
    ["When will the man most likely leave?", "On the eighteenth at 4 P.M. | On the eighteenth at 7 A.M. | On the nineteenth at 7 A.M. | On the nineteenth at 2 P.M.", 1, "detail", "m-mm", "Bay ngày mười tám, chọn chuyến sáng vì hội nghị bắt đầu lúc hai giờ chiều.", 2],
    ["Why will the man NOT pay a fee?", "He is changing the flight early. | He made a mistake in his booking. | He belongs to a club. | He complained to a manager.", 2, "detail", "nn-n", "\"Since you're a member of our frequent flyer club, I can waive it\": miễn phí đổi vé."],
  ]),
  talk("p3-30", `
Man: Nora, have you seen the comments on our new water bottle? Customers love the color, but they say the lid leaks.
Woman: I saw that. I tested ten of them this morning, and four leaked when I turned them upside down.
Man: Four out of ten? That's far too many. Is it the design or the material?
Woman: The design is fine. The factory started using a thinner rubber ring in May. That's when the complaints began.
Man: Then let's stop selling them until it's fixed. I'll call the factory.
Woman: And I'll write to everyone who bought one since May. We should offer them a free replacement.`, [
    ["What problem are the speakers discussing?", "A product is too expensive. | A bottle leaks. | A color is unpopular. | An order arrived late.", 1, "main_idea", "n-mn", "\"They say the lid leaks.\" Màu sắc thì khách lại thích."],
    ["What does the woman say happened in May?", "A factory changed a part. | A new color was added. | A price was reduced. | A design won an award.", 0, "detail", "-mnn", "Nhà máy bắt đầu dùng vòng cao su mỏng hơn."],
    ["What will the woman do next?", "Test more bottles | Visit a factory | Redesign a lid | Contact some customers", 3, "next_action", "mmm-", "\"I'll write to everyone who bought one since May.\" Người gọi cho nhà máy là người nam."],
  ]),
  talk("p3-31", `
Woman: Good morning. I'm Alice Fenn from Greenfield Gardens. I'm here about the plants for your lobby.
Man: Oh, good. As you can see, it's a large space, but it doesn't get much sun.
Woman: That's not a problem. I'd suggest these tall palms by the stairs. They do well in the shade, and they only need water once a week.
Man: They look nice. Would your company take care of them?
Woman: We can. For a monthly fee, someone will come by to water them and replace any that aren't healthy.
Man: That sounds ideal. None of us knows anything about plants. Could you send me a price for everything?`, [
    ["What does the man say about the lobby?", "It is being painted. | It is too small. | It is rather dark. | It is often crowded.", 2, "detail", "nm-n", "\"It doesn't get much sun\": ít nắng, khá tối.", 2],
    ["What does the woman say about the palms?", "They need little water. | They grow quickly. | They are inexpensive. | They must be kept in the sun.", 0, "detail", "-nnm", "\"They only need water once a week.\""],
    ["What does the man ask for?", "A photograph | A list of plants | A delivery date | A price estimate", 3, "next_action", "nmn-", "\"Could you send me a price for everything?\""],
  ]),
  talk("p3-32", `
Man: Excuse me. Could you tell me which bus goes to the science museum?
Woman: You can take the forty-two from this stop, but it only runs once an hour on Sundays. You've just missed it.
Man: Oh no. My daughter's group is meeting there at eleven.
Woman: Then I'd take the green line. The subway entrance is across the street. Get off at University, and the museum is a short walk away.
Man: How often does that run?
Woman: Every eight minutes, even today. You'll be there in plenty of time.`, [
    ["Where most likely are the speakers?", "At a bus stop | At a museum | At a university | At a subway station", 0, "place_role", "-mmm", "\"From this stop\"; lối vào tàu điện ngầm ở bên kia đường."],
    ["Why does the woman recommend the subway?", "It is cheaper. | It stops inside the museum. | It is less crowded. | It runs more frequently.", 3, "inference", "nmn-", "Xe buýt mỗi giờ một chuyến, tàu điện ngầm tám phút một chuyến."],
    ["What does the woman imply at the end of the conversation?", "The man should call his daughter. | The man will not be late. | The museum is closed. | The man needs a ticket.", 1, "inference", "m-mn", "\"In plenty of time\": đến sớm, dư thời gian."],
  ]),
  talk("p3-33", `
Woman: Okay, team, let's talk about the company picnic. Last year's was at the beach, and it rained all day.
Man: Right. This time, I looked for places with a roof. There's a farm outside town with a big barn we could rent.
Man 2: I've been there. My cousin had her wedding at that farm. It's beautiful, but the road is terrible.
Woman: Could a bus get through?
Man 2: A small one, probably. We'd have to ask.
Man: I'll call the owner this afternoon. If a bus can't get there, there's also the community hall.
Woman: Good. Let's decide by Friday, because I have to send out the invitations next week.`, [
    ["What was the problem with last year's picnic?", "The location | The food | The weather | The cost", 2, "detail", "mn-n", "\"It rained all day.\""],
    ["How does one of the men know about the farm?", "He attended a wedding there. | He grew up near it. | He read about it. | He knows the owner.", 0, "detail", "-nnm", "Chị họ anh ấy làm đám cưới ở đó.", 2],
    ["What will be discussed with the owner?", "The menu | Whether a bus can reach the farm | The size of the barn | The date of a wedding", 1, "next_action", "n-mm", "Anh ấy gọi cho chủ trang trại để hỏi xe buýt có vào được không."],
  ]),
  talk("p3-34", `
Man: Front desk, this is Oscar.
Woman: Hi, this is room five eighteen. The air conditioner is making a loud noise, and I have an early meeting tomorrow.
Man: I'm so sorry, Ms. Bright. I can send someone up right away, or I can move you to another room.
Woman: I've already unpacked everything. How long would a repair take?
Man: Our engineer is on the third floor now. He could be with you in ten minutes, and it's usually a quick job.
Woman: Let's try that, then. If it isn't fixed by ten, I'll think about moving.`, [
    ["What is the woman's complaint?", "Her room is noisy. | Her room is too cold. | Her bill is wrong. | Her key does not work.", 0, "main_idea", "-mnn", "Máy điều hòa kêu to."],
    ["What does the woman mean when she says, \"I've already unpacked everything\"?", "She is ready for a meeting. | She lost her suitcase. | She has plenty of time. | She would prefer to stay in her room.", 3, "speaker_intent", "mnn-", "Đồ đã lấy ra hết nên cô không muốn đổi phòng.", 3],
    ["What will probably happen next?", "The woman will check out. | An engineer will visit a room. | The man will call a taxi. | A meeting will be moved.", 1, "next_action", "n-nm", "\"Let's try that, then\": để kỹ thuật viên lên sửa."],
  ]),
  talk("p3-35", `
Woman: Hi, Nathan. I'm trying to print my slides for the board, but I can't log in to the system.
Man: Did you change your password? Everyone had to do that by last night.
Woman: Oh, I was on a plane until midnight. I never saw the message.
Man: That explains it. Your account is locked, but I can open it for you. I'll need to see your employee card.
Woman: It's right here. How long will it take? The board meets at half past nine.
Man: Two minutes. Next time, you can turn on notices for your phone, so you'll see these messages wherever you are.`, [
    ["What is the woman unable to do?", "Find her employee card | Attend a meeting | Enter a computer system | Change her flight", 2, "main_idea", "mm-m", "\"I can't log in to the system.\""],
    ["Why did the woman miss a message?", "She was traveling. | She was ill. | She lost her phone. | She was in a meeting.", 0, "detail", "-nmm", "\"I was on a plane until midnight.\""],
    ["What does the man recommend?", "Printing slides early | Using a simpler password | Buying a new phone | Receiving notices on a phone", 3, "next_action", "mmm-", "\"You can turn on notices for your phone.\""],
  ]),
  talk("p3-36", `
Man: Thanks for coming in, Ms. Osborne. Here are the three designs for your bakery's new sign.
Woman: They're all lovely. The first one is elegant, but people driving by might not be able to read it.
Man: That's a good point. The letters are quite thin. The other two are easier to see at night.
Woman: How much are they?
Man: The prices are on this sheet. They depend on the size and on whether there are lights inside.
Woman: I do want lights, but I can't spend more than nine hundred dollars.
Man: Then this one is the right choice. We could have it up by the end of the month.`, [
    ["What concern does the woman have about the first design?", "It is too expensive. | It would be hard to read. | It is too large. | It needs too much electricity.", 1, "detail", "n-nn", "Người lái xe đi ngang khó đọc được."],
    ["Look at the graphic. Which sign will the woman most likely buy?", "Classic | Metro | Sunrise | Grand", 2, "graphic", "nn-n", "Có đèn và không quá 900 đô la: Sunrise. Grand có đèn nhưng 1.250 đô la.", 3],
    ["When could the sign be ready?", "By the end of the month | In three months | Next weekend | Tomorrow", 0, "detail", "-nnn", "\"We could have it up by the end of the month.\""],
  ], `SIGN PRICES
Classic (no lights): $450
Metro (no lights): $700
Sunrise (lights): $880
Grand (lights): $1,250`),
  talk("p3-37", `
Woman: Did you read the article about our restaurant in the Evening Star?
Man: I did! They called the fish stew the best in the city. The phone hasn't stopped ringing.
Woman: I know. We're fully booked until the weekend. My only worry is the kitchen. We have two cooks, and one of them leaves on Friday.
Man: What about Teresa? She worked with us last summer, and she knows all of the recipes.
Woman: Isn't she still at cooking school?
Man: Her classes finished in May. I have her number. Should I give her a call?
Woman: Please do. Ask whether she could start tomorrow.`, [
    ["What has caused the restaurant to become busy?", "A new menu | A holiday | A lower price | A newspaper article", 3, "detail", "nnn-", "Bài báo khen món cá hầm nên khách gọi liên tục."],
    ["What is the woman worried about?", "The number of cooks | The quality of the fish | The size of the dining room | The cost of advertising", 0, "detail", "-mnn", "Chỉ có hai đầu bếp và một người sắp nghỉ."],
    ["Who is Teresa?", "A journalist | A former employee | A cooking teacher | A regular customer", 1, "place_role", "m-mn", "\"She worked with us last summer.\""],
  ]),
  talk("p3-38", `
Man: Hello, I'm calling from Apartment 7B. I understand the water will be turned off on Thursday.
Woman: That's right, from nine to noon. They're replacing the pipes on the second floor.
Man: The trouble is, I'm having some equipment installed that morning, and the workers need water.
Woman: I see. Could they come after lunch?
Man: I asked, but their afternoon is full. Is there any chance the pipe work could be moved?
Woman: I'm afraid not. We've told eighty families already. But there's a tap in the garden that will still work. They're welcome to use that.
Man: That might be enough. I'll let them know.`, [
    ["What will happen on Thursday morning?", "A new tenant will move in. | The garden will be watered. | Some pipes will be replaced. | An elevator will be repaired.", 2, "detail", "nm-n", "\"They're replacing the pipes on the second floor.\""],
    ["Why does the woman say, \"We've told eighty families already\"?", "To express surprise | To explain why a schedule cannot change | To ask for help | To correct a number", 1, "speaker_intent", "n-nm", "Đã báo cho mọi người nên không dời được.", 3],
    ["What does the woman offer?", "The use of an outdoor tap | A lower rent | A different apartment | A free installation", 0, "next_action", "-nnm", "\"There's a tap in the garden that will still work.\""],
  ]),
  talk("p3-39", `
Woman: Mr. Ishida, thanks for showing us around. The office is lovely. How many people could work here?
Man: Up to twenty-five. The last company had twenty-two.
Woman 2: We have eighteen now, so there's room to grow. What about noise? I noticed a gym downstairs.
Man: It moves out next month. A bookstore is taking the space.
Woman: That's good news. And is the furniture included?
Man: The desks are. The chairs belong to the last company, and they'll be picked up on Monday.
Woman 2: We have our own chairs, so that's fine. Dana, what do you think?
Woman: I like it. Let's talk about the price over coffee.`, [
    ["What are the speakers doing?", "Shopping for furniture | Viewing an office | Visiting a bookstore | Joining a gym", 1, "main_idea", "m-mm", "Họ được dẫn đi xem văn phòng cho thuê."],
    ["What does the man say about the gym?", "It is very popular. | It is owned by his company. | It will be leaving the building. | It offers a discount.", 2, "detail", "nm-n", "\"It moves out next month.\""],
    ["What is included with the space?", "Chairs | Coffee machines | Parking | Desks", 3, "detail", "mmn-", "\"The desks are.\" Ghế là của công ty cũ."],
  ]),
  // ---------- Part 4 ----------
  talk("p4-21", `
Woman: Good afternoon, and welcome to the Hollis Bridge. Before we walk across, let me tell you a few things. The bridge is four hundred meters long, and it was built by hand in just two years. You'll see names cut into the stone on the left side. Those are the workers who built it. Please hold on to your hats, because it can be very windy in the middle. On the far side, there's a small café. We'll stop there for half an hour, and then the bus will take us back to your hotel.`, [
    ["Who most likely is the speaker?", "An engineer | A tour guide | A bus driver | A café owner", 1, "place_role", "n-mm", "Cô ấy dẫn khách đi qua cầu và giới thiệu lịch sử."],
    ["What can be seen on the left side of the bridge?", "A map | A café | The names of workers | A row of shops", 2, "detail", "nm-n", "\"Names cut into the stone on the left side.\""],
    ["What are the listeners advised to do?", "Protect their hats | Walk quickly | Stay on the right | Take photographs", 0, "next_action", "-nmn", "\"Please hold on to your hats\" vì giữa cầu gió to."],
  ]),
  talk("p4-22", `
Man: Hi, Rosa. It's Daniel. I'm at the printer's, and there's a small problem with the invitations. The gold paper you chose has been discontinued. They showed me two others that are close. One is a little lighter, and the other has a rough surface. I took some pictures, and I'm sending them to you now. I have to give them an answer before they close at five thirty, or they can't finish the job by Friday. So please have a look and call me back.`, [
    ["What is the problem?", "Some paper is no longer available. | Some invitations have been lost. | A printer is out of order. | A name was spelled incorrectly.", 0, "main_idea", "-mmn", "\"The gold paper you chose has been discontinued\": loại giấy đó không còn sản xuất."],
    ["What is the speaker sending?", "Some paper samples | A receipt | A new address | Some photographs", 3, "detail", "mnn-", "\"I took some pictures, and I'm sending them to you now.\""],
    ["When does the speaker need an answer?", "On Friday | By this evening | Before 5:30 | Tomorrow morning", 2, "detail", "mn-n", "\"Before they close at five thirty.\" Thứ Sáu là ngày cần xong việc in."],
  ]),
  talk("p4-23", `
Woman: Welcome back to Garden Hour on Radio 9. If you're just joining us, I've been talking with Peter Lang about growing tomatoes. Peter's advice is simple. Choose a sunny spot, water in the morning, and don't plant too early. He lost forty plants one year because of a cold night in April. In the second half of the show, we'll open the phone lines, so you can ask him your own questions. The number is 5 5 5, 0 1 9 4. But first, here's Hannah with the local weather.`, [
    ["What is the program about?", "Cooking | Gardening | Travel | Local news", 1, "main_idea", "n-nm", "Chương trình nói về trồng cà chua."],
    ["What happened to Mr. Lang one year?", "He won a prize. | He moved to a sunny place. | He started a radio show. | He lost many plants.", 3, "detail", "nmm-", "\"He lost forty plants one year because of a cold night.\""],
    ["What can listeners do later in the show?", "Speak to a guest | Win some plants | Visit a garden | Hear some music", 0, "next_action", "-nnn", "\"You can ask him your own questions.\""],
  ]),
  talk("p4-24", `
Man: Good morning, everybody. As of today, we have a new way to record your working hours. Instead of the paper cards, you'll use this small screen by the door. Just touch it with your badge when you arrive and again when you leave. Yes, I heard some of you laughing. The old clock was here before I was born. But the new system will save our payroll team two full days a month. If you forget your badge, don't go home to get it. See Marian in the front office, and she'll enter your time by hand.`, [
    ["What is the announcement mainly about?", "A new way of recording hours | A change in working hours | A new payday | A repair to a door", 0, "main_idea", "-mnm", "Chấm công bằng màn hình và thẻ thay cho thẻ giấy."],
    ["What does the speaker imply when he says, \"The old clock was here before I was born\"?", "He is the oldest employee. | He likes old clocks. | The clock is very old. | The clock is valuable.", 2, "speaker_intent", "nm-n", "Ý là hệ thống cũ đã quá lâu đời, nên thay.", 2],
    ["What should employees do if they forget their badges?", "Use a paper card | Go home | Call the payroll team | Speak to Marian", 3, "next_action", "mmm-", "\"See Marian in the front office.\""],
  ]),
  talk("p4-25", `
Woman: Thank you for calling the Parkway Theater. Tonight's performance of The Last Letter is sold out. Tickets are still available for Thursday and for Saturday afternoon. You can buy them on our Web site or at the box office, which opens at noon. Please note that because of road work on Fifth Street, our parking area can only be entered from Mill Lane this week. We suggest leaving home a little earlier than usual. The doors close when the play begins, and latecomers will not be seated until the break.`, [
    ["What does the speaker say about tonight's performance?", "It has been canceled. | No tickets are left. | It will start late. | It is free of charge.", 1, "detail", "n-mn", "\"Sold out\": hết vé."],
    ["Why has access to the parking area changed?", "A road is being repaired. | A theater is being painted. | A bridge is closed. | A festival is taking place.", 0, "detail", "-nnn", "\"Because of road work on Fifth Street.\""],
    ["What will happen to people who arrive late?", "They will get a refund. | They will have to stand. | They will have to wait to enter. | They will be given other tickets.", 2, "detail", "nn-n", "Phải đợi đến giờ nghỉ giữa vở mới được vào chỗ."],
  ]),
  talk("p4-26", `
Man: Let me end with the numbers. As this chart shows, our sales went up in three of the four regions last year. The biggest surprise was the smallest region. Two years ago, we almost closed our office there, and now it's growing faster than anywhere else. A lot of that is because of Ines Romero and her team, who visited every single customer in person. The one region that fell is the one where we did the opposite. So next year, I'd like every office to try what Ines did. She's kindly agreed to tell us more after the break.`, [
    ["What is the speaker discussing?", "A new product | Office rents | Travel costs | Sales results", 3, "main_idea", "nmm-", "Ông trình bày doanh số theo từng khu vực."],
    ["Look at the graphic. Which region does the speaker say was a surprise?", "North | South | East | West", 2, "graphic", "mm-m", "Khu vực nhỏ nhất và tăng nhanh nhất: East tăng 31%.", 2],
    ["What does the speaker want other offices to do?", "Visit customers in person | Hire more staff | Lower their prices | Close earlier", 0, "next_action", "-nnm", "\"I'd like every office to try what Ines did\": đến gặp từng khách hàng."],
  ], `CHANGE IN SALES
North: +8%
South: +12%
East: +31%
West: -4%`),
  talk("p4-27", `
Woman: Do you dread cleaning your windows? With the ClearPro robot, you'll never climb a ladder again. Just place it on the glass and press the button. It cleans both large and small windows, and it stops by itself when the job is done. In a recent test, it finished ten windows in the time it takes most people to do three. Order before the end of June, and we'll include a second set of cleaning cloths at no extra cost. And if you're not happy, send it back within sixty days. Visit clearpro dot com today.`, [
    ["What is being advertised?", "A ladder | A cleaning service | A cleaning machine | New windows", 2, "main_idea", "mn-m", "ClearPro là rô-bốt lau cửa sổ."],
    ["According to the speaker, what did a test show?", "The product is quiet. | The product is fast. | The product is safe. | The product is light.", 1, "detail", "n-nn", "Lau được mười cửa sổ trong thời gian người thường lau ba cái."],
    ["What will customers receive if they order by the end of June?", "A discount | A longer guarantee | Free installation | Extra cloths", 3, "detail", "nmn-", "\"A second set of cleaning cloths at no extra cost.\""],
  ]),
  talk("p4-28", `
Man: Good evening, passengers. This is your captain speaking. We've been told that there's heavy rain over the airport in Lisbon, so we'll be circling for about twenty minutes until it passes. There's nothing to worry about. We have plenty of fuel. If you're catching another flight tonight, our crew has a list of the new gate numbers, and they'll be coming through the cabin shortly. For now, please go back to your seats and fasten your seat belts. It may get a little bumpy. I'll speak to you again when we begin our descent.`, [
    ["Why will the plane land late?", "The weather is bad. | The runway is being repaired. | It left late. | It needs more fuel.", 0, "detail", "-nnm", "\"Heavy rain over the airport.\" Nhiên liệu thì vẫn đủ."],
    ["What can some passengers get from the crew?", "Meals | Gate information | Blankets | Landing cards", 1, "detail", "n-nn", "Khách nối chuyến được cho biết số cổng mới."],
    ["What are the passengers told to do now?", "Fill out a form | Turn off their phones | Collect their bags | Return to their seats", 3, "next_action", "nnn-", "\"Please go back to your seats and fasten your seat belts.\""],
  ]),
  talk("p4-29", `
Woman: I'm delighted to announce this year's Young Designer Award. The judges looked at more than two hundred entries, from chairs to children's toys. The winner made something much simpler, a cup for people whose hands shake. It has two handles and a heavy base, so it's almost impossible to knock over. Hospitals in three countries are already asking for it. The designer is only twenty-two, and he made the first one for his grandfather. Please welcome to the stage, from Porto, Miguel Santos.`, [
    ["What is the purpose of the talk?", "To open an exhibition | To introduce an award winner | To thank some judges | To sell a product", 1, "main_idea", "n-mn", "Công bố người thắng giải nhà thiết kế trẻ."],
    ["What is special about the cup?", "It keeps drinks hot. | It is made of glass. | It does not fall over easily. | It is very light.", 2, "detail", "nn-n", "\"It's almost impossible to knock over.\""],
    ["Who did Mr. Santos make the first cup for?", "A family member | A hospital | A teacher | A customer", 0, "detail", "-mnn", "\"He made the first one for his grandfather.\""],
  ]),
  talk("p4-30", `
Man: Hi, this is a message for Kelly Marsh. This is Tom at the Wheel House. We've had a look at your bicycle, and it needs a new chain as well as the brakes we talked about. The chain is thirty-five dollars, and we have it here, so it wouldn't take any longer. I didn't want to go ahead without asking, though. If I don't hear from you, I'll just do the brakes, and you can still pick it up on Saturday. We're open until four that day. Thanks, and talk to you soon.`, [
    ["What did the speaker discover?", "A tire is flat. | A chain should be replaced. | The brakes are fine. | A part must be ordered.", 1, "main_idea", "n-mm", "\"It needs a new chain as well as the brakes.\""],
    ["What does the speaker want the listener to decide?", "Whether to buy a new bicycle | What color she prefers | When to pay | Whether to have extra work done", 3, "inference", "mnm-", "Ông hỏi ý khách trước khi thay thêm dây xích.", 2],
    ["What does the speaker say about Saturday?", "The shop closes at four. | The shop will be closed. | A sale will begin. | A bicycle will be delivered.", 0, "detail", "-mnn", "\"We're open until four that day.\""],
  ]),
];
