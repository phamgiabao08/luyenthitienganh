import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ hai mươi: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam20Part1 = [
  creditedPhoto("115", "117", ["The tracks are covered with snow.", "Passengers are lying on a bench.", "A train has stopped beside a platform.", "A train is being painted."], 2, "things", 1,
    "Đoàn tàu trắng đỗ cạnh sân ga dưới mái nhà ga. Đường ray không có tuyết và không ai sơn tàu."),
  creditedPhoto("116", "118", ["He's gesturing toward a screen.", "He's adjusting a loudspeaker.", "He's writing on a whiteboard.", "He's closing some curtains."], 0, "one_person", 1,
    "Người đàn ông giơ tay về phía màn chiếu. Trong ảnh có loa nhưng anh không chạm vào."),
  creditedPhoto("117", "119", ["Some flowers are being watered.", "Some dishes are being cleared away.", "A tablecloth is being folded.", "Food and flowers have been placed on a table."], 3, "things", 1,
    "Trên bàn phủ khăn đỏ có hoa và nhiều món ăn đã bày sẵn. Không ai dọn đĩa hay gấp khăn."),
  creditedPhoto("118", "120", ["He's feeding a horse.", "He's riding a horse.", "He's jumping over a fence.", "He's leading a horse into a barn."], 1, "one_person", 1,
    "Người đội mũ đang cưỡi ngựa trên đường đua. Hàng rào ở phía sau, anh không nhảy qua."),
  creditedPhoto("119", "121", ["Someone is holding a camera.", "A camera is being put into a bag.", "A photograph is being framed.", "Some batteries are being replaced."], 0, "people_things", 1,
    "Một bàn tay đang cầm chiếc máy ảnh. Máy không được cất vào túi."),
  creditedPhoto("120", "122", ["A barrel is being rolled up a ramp.", "Barrels have been stacked in rows.", "Some boxes are being loaded onto a cart.", "A floor is being swept."], 1, "things", 1,
    "Các thùng gỗ được xếp chồng thành nhiều hàng. Trong ảnh không có người."),
];

export const exam20Part2 = [
  p2("p2-476", "Who's in charge of the exhibition booth?", ["There's no extra charge.", "Stefan, I believe.", "In the main exhibition hall."], 1, ["wh_who"],
    "Hỏi người phụ trách. (A) dùng \"charge\" với nghĩa phí, (C) trả lời nơi chốn."),
  p2("p2-477", "Where do we keep the old invoices?", ["In the basement archive.", "She has a very lovely voice.", "He's almost twelve years old."], 0, ["wh_where"],
    "Hỏi nơi lưu hóa đơn. (B) dùng \"voice\" gần âm với \"invoices\"."),
  p2("p2-478", "When is the painter supposed to come?", ["It was a very painful story.", "White, with a little gray.", "Between eight and nine."], 2, ["wh_when"],
    "Hỏi giờ đến. (A) dùng \"painful\" gần âm với \"painter\", (B) liên tưởng đến màu sơn."),
  p2("p2-479", "Why did you choose this hotel?", ["For three nights, in total.", "It's close to the trade fair.", "The choice is yours, of course."], 1, ["wh_why"],
    "Nêu lý do chọn. (C) dùng \"choice\" cùng gốc với \"choose\"."),
  p2("p2-480", "How did the negotiations go?", ["Better than we'd feared.", "They went by bus, I think.", "At the end of the corridor."], 0, ["wh_how"],
    "Nêu kết quả cuộc thương lượng. (B) trả lời phương tiện đi lại."),
  p2("p2-481", "Would you mind moving your car?", ["I've changed my mind.", "It was a very moving story, I thought.", "Not at all. I'll get my keys."], 2, ["request_offer"],
    "Vui lòng dời xe. (A) dùng \"mind\" với nghĩa ý định, (B) dùng \"moving\" với nghĩa cảm động."),
  p2("p2-482", "Do these prices include tax?", ["No, that comes on top.", "The fax machine is broken.", "The price tag fell off."], 0, ["yes_no"],
    "Giá chưa gồm thuế. (B) dùng \"fax\" gần âm với \"tax\"."),
  p2("p2-483", "What was the customer so upset about?", ["He's one of our best customers.", "The slow service.", "There's a café upstairs."], 1, ["wh_what"],
    "Nêu điều làm khách bực mình. (C) dùng \"upstairs\" lặp âm với \"upset\"."),
  p2("p2-484", "I've misplaced my security badge.", ["Security is our top priority.", "What a nice place this is!", "The front desk can give you a temporary one."], 2, ["statement"],
    "Chỉ cách xin thẻ tạm. (B) dùng \"place\" lặp âm với \"misplaced\"."),
  p2("p2-485", "Should I send the package by courier or by regular mail?", ["It has to be there tomorrow.", "He's one of our regular guests.", "Yes, please send it soon."], 0, ["choice_question", "indirect_answer"],
    "Mai phải tới, tức là nên gửi chuyển phát nhanh. (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-486", "Whose umbrella is this?", ["It's supposed to rain later.", "Ask the receptionist.", "Under the coat rack."], 1, ["wh_who", "indirect_answer"],
    "Không biết của ai nên bảo hỏi lễ tân. (A) liên tưởng ô với mưa."),
  p2("p2-487", "Why don't you take the afternoon off?", ["The light is already off.", "Right after the meeting, I guess.", "I wish I could."], 2, ["request_offer", "indirect_answer"],
    "Ước gì nghỉ được, tức là không nghỉ được. (A) dùng \"off\" với nghĩa tắt."),
  p2("p2-488", "Aren't you coming to the training session?", ["I did it last month.", "The train is on time.", "It's the rainy season."], 0, ["negative_question", "indirect_answer"],
    "Tháng trước học rồi nên không đến. (B) dùng \"train\" lặp âm với \"training\"."),
  p2("p2-489", "How far is the warehouse from here?", ["I can't hear you very well.", "Ten minutes by car.", "It used to be a farmhouse."], 1, ["wh_how"],
    "Hỏi khoảng cách. (A) dùng \"hear\" đồng âm với \"here\"."),
  p2("p2-490", "The copier is out of paper again.", ["I'll have another cup of coffee.", "He's out of town this week.", "There's some in the cabinet."], 2, ["statement"],
    "Chỉ chỗ có giấy. (A) dùng \"coffee\" gần âm với \"copier\"."),
  p2("p2-491", "Did you get my note about the deadline?", ["Yes, I read it this morning.", "The line was extremely long.", "Unfortunately, I can't read music."], 0, ["yes_no"],
    "Đã đọc lời nhắn. (C) liên tưởng \"note\" với nốt nhạc."),
  p2("p2-492", "Where's the nearest cash machine?", ["The washing machine is broken.", "Across from the pharmacy.", "I'd rather pay by card."], 1, ["wh_where"],
    "Chỉ vị trí máy rút tiền. (C) liên tưởng \"cash\" với cách trả tiền."),
  p2("p2-493", "When will the new brochure be ready?", ["I've already read that book.", "It's an old picture of my younger brother.", "The printer promised it for Friday."], 2, ["wh_when"],
    "Nhà in hẹn thứ Sáu. (B) dùng \"brother\" gần âm với \"brochure\"."),
  p2("p2-494", "This elevator doesn't go to the tenth floor, does it?", ["No, you'll have to change on eight.", "The flowers need some water.", "It opens at ten on Saturdays."], 0, ["tag_question"],
    "Phải đổi thang ở tầng tám. (B) dùng \"flowers\" gần âm với \"floor\"."),
  p2("p2-495", "What time does the bank close?", ["My clothes are still wet.", "At half past four.", "On the bank of the river."], 1, ["wh_what"],
    "Hỏi giờ đóng cửa. (C) dùng \"bank\" với nghĩa bờ sông."),
  p2("p2-496", "Could you show me how to use this scanner?", ["It was a used car.", "I enjoyed the show very much.", "I've never tried it myself."], 2, ["request_offer", "indirect_answer"],
    "Chưa từng dùng nên không chỉ được. (B) dùng \"show\" với nghĩa buổi diễn."),
  p2("p2-497", "Who left these files on the counter?", ["I did. I'm sorry about that.", "He can't count past twenty.", "Turn left at the corner."], 0, ["wh_who"],
    "Nhận là mình để. (C) dùng \"left\" với nghĩa bên trái."),
  p2("p2-498", "Shouldn't we wait for Ms. Arias?", ["It weighs almost two kilos.", "She told us to start without her.", "The whole area is closed today."], 1, ["negative_question"],
    "Cô ấy dặn cứ bắt đầu. (A) dùng \"weighs\" gần âm với \"wait\", (C) dùng \"area\" gần âm với \"Arias\"."),
  p2("p2-499", "We need a bigger room for the meeting.", ["He needs a new suit.", "I'm meeting her at noon in the lobby.", "Why don't we use the cafeteria?"], 2, ["statement"],
    "Gợi ý dùng căng tin. (B) dùng \"meeting\" với nghĩa gặp."),
  p2("p2-500", "How often does the shuttle bus run?", ["Every twenty minutes.", "I run about twice a week.", "It's a very busy street."], 0, ["wh_how"],
    "Hỏi bao lâu một chuyến. (B) dùng \"run\" với nghĩa chạy bộ."),
];

export const exam20ShortTraps = `
p1-115 oa-a
p1-116 -aaa
p1-117 aaa-
p1-118 a-aa
p1-119 -aoo
p1-120 a-oa
p2-476 r-r
p2-477 -sr
p2-478 sl-
p2-479 t-s
p2-480 -tt
p2-481 rr-
p2-482 -sr
p2-483 r-s
p2-484 rs-
p2-485 -ry
p2-486 l-s
p2-487 rs-
p2-488 -ss
p2-489 s-s
p2-490 sr-
p2-491 -sl
p2-492 r-l
p2-493 ss-
p2-494 -sr
p2-495 s-r
p2-496 rr-
p2-497 -sr
p2-498 s-s
p2-499 rr-
p2-500 -rs`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam20Listening = [
  // ---------- Part 3 ----------
  talk("p3-248", `
Woman: Omar, I've had a call from the organizers of the city marathon. They're asking whether we'd like to be a sponsor again.
Man: Last year, our logo was only on the back of the program, and hardly anyone saw it.
Woman: That's what I told them. This time, they're offering us a place on the shirts. Four thousand people will be wearing them.
Man: That sounds a lot better. What would it cost?
Woman: Six thousand dollars, which is twice what we paid last year. But they'd also give us free places for ten employees.
Man: I'd run myself! Let's discuss it with the marketing team. When do they need an answer?
Woman: By the end of next week. The shirts have to be printed in time.`, [
    ["What are the speakers discussing?", "Buying some shirts | Supporting an event | Designing a new logo | Hiring ten employees", 1, "main_idea", "m-mm", "Có nên tài trợ giải chạy marathon của thành phố nữa không."],
    ["What did the man dislike last year?", "The logo was hard to notice. | The price was too high. | The shirts were not attractive. | The program was printed late.", 0, "detail", "-mmm", "Biểu tượng chỉ in ở mặt sau tờ chương trình."],
    ["What does the man suggest doing?", "Running every morning | Printing more programs | Calling the organizers | Speaking to some colleagues", 3, "next_action", "mmm-", "\"Let's discuss it with the marketing team.\""],
  ]),
  talk("p3-249", `
Man: The annual report's ready to go to the printer. Would you like to have a last look at it?
Woman: Sure. Oh, wait. There's a photo of Mr. Lang on page three. He left us in October.
Man: That's strange. I replaced that picture weeks ago. I must have sent you the wrong file.
Woman: Then please check the figures as well. The old version didn't include December.
Man: You're right, the table on page twelve isn't correct, either. Give me a few minutes, and I'll send you the new one.
Woman: It's a good thing that we noticed. We've ordered three thousand copies!
Man: From now on, I'll put the date in the file name.`, [
    ["What is wrong with the document?", "It is an older version. | It has too many pages. | It has already been printed. | It is missing a signature.", 0, "main_idea", "-mmn", "Anh gửi nhầm bản cũ còn ảnh ông Lang và thiếu số liệu tháng Mười hai."],
    ["What is suggested about Mr. Lang?", "He is a photographer. | He is now working for a printing company. | He no longer works for the company. | He wrote part of the report.", 2, "inference", "mm-m", "\"He left us in October.\"", 2],
    ["What will the man do in the future?", "Order fewer copies | Add dates to file names | Take better photographs | Check the figures twice", 1, "next_action", "m-mm", "\"I'll put the date in the file name.\""],
  ]),
  talk("p3-250", `
Woman: Gareth, do you know anything about this phone bill? It's eleven hundred dollars. Normally, it's about two hundred.
Man: Let me see. Nearly all of it comes from one number. That's Rosa's phone. She was in Switzerland for a week.
Woman: But I thought that calls from abroad were included in our contract.
Man: They are in most countries, but Switzerland isn't on the list. I only learned that myself last month.
Woman: Then we should tell everybody before the trade fair in Geneva. Is there anything that we can do about the bill?
Man: I'll call the phone company. Sometimes they reduce the amount the first time that it happens.`, [
    ["What is the woman surprised about?", "The length of a trip | The price of a telephone | The amount of a bill | The result of a trade fair", 2, "main_idea", "mm-m", "Hóa đơn điện thoại 1.100 đô la thay vì khoảng 200."],
    ["What caused the problem?", "A country is not covered by a contract. | An employee lost her phone during a trip. | A bill was sent to the wrong person. | A list contained some old numbers.", 0, "detail", "-mnm", "Thụy Sĩ không nằm trong danh sách."],
    ["What will the man do?", "Write to all employees | Travel to Geneva | Buy a new telephone | Speak to a company", 3, "next_action", "mmm-", "\"I'll call the phone company.\""],
  ]),
  talk("p3-251", `
Man: We've got thirty old computers in the storeroom, and the new ones arrive on Friday. Should I have the old ones thrown away?
Woman: Please don't. They still work, don't they? My daughter's school would be delighted to have them.
Man: That's a nice idea. But there's still customer data on them. We'd have to erase everything first.
Woman: How long does that take?
Man: About an hour for each computer, but I can do ten at the same time. I could start tomorrow afternoon.
Woman: Perfect. I'll call the principal and ask when they could pick them up. They've got a small bus.`, [
    ["What does the woman suggest doing with the computers?", "Selling them to employees | Giving them to a school | Repairing them | Keeping them as spares", 1, "main_idea", "n-nn", "Trường của con gái cô sẽ rất vui nếu nhận được."],
    ["Why can't the computers be handed over immediately?", "Some of them are broken. | The storeroom is locked. | The new ones have been delayed. | Information has to be removed.", 3, "detail", "nnm-", "Trong máy còn dữ liệu khách hàng."],
    ["What will the woman do next?", "Make a phone call | Rent a small bus | Go to the storeroom | Pick up her daughter", 0, "next_action", "-mmm", "\"I'll call the principal.\""],
  ]),
  talk("p3-252", `
Man: Good morning. My name's Anton Weiss. I have an appointment with Ms. Carvalho at ten.
Woman: Good morning, Mr. Weiss. I'm sorry, but I can't find your name on today's list. And Ms. Carvalho's in a meeting until noon.
Man: That's odd. Her assistant sent me an e-mail. Here it is. Oh no, it says Thursday.
Woman: And today's Wednesday.
Man: How embarrassing. I've come all the way from Hamburg.
Woman: Let me see what I can do. Ms. Carvalho usually has lunch at her desk. If you don't mind waiting, she might be able to see you at twelve.
Man: I'd be very grateful. Is there somewhere that I could work until then?
Woman: Of course. There's a quiet room at the end of the hall.`, [
    ["What mistake did the man make?", "He went to the wrong building. | He forgot to bring a document. | He came on the wrong day. | He called the wrong person.", 2, "main_idea", "nn-n", "Hẹn thứ Năm mà ông đến thứ Tư."],
    ["What does the woman suggest?", "Waiting until noon | Coming back on Thursday | Writing an e-mail | Having lunch in the hall", 0, "detail", "-mmm", "Cô Carvalho có thể gặp ông lúc mười hai giờ."],
    ["What does the man ask about?", "A good restaurant | The way to the station | The name of an assistant | A place to work", 3, "next_action", "nnm-", "\"Is there somewhere that I could work until then?\""],
  ]),
  talk("p3-253", `
Woman: Luis, I've been going through the costs of our delivery service. We paid nine hundred dollars in parking fines last month!
Man: I'm not surprised. There's nowhere to stop in the center. The drivers park in the second row and hope for the best.
Woman: What if they used bicycles for the last part? I've read about cargo bikes that can carry up to a hundred kilos.
Man: For small packages, that might work. But we'd need a place outside the center where the vans can be unloaded.
Woman: My uncle owns a garage near the old market. It's been empty since the spring.
Man: That would be ideal. Could we go and see it this week?
Woman: I'll ask him tonight.`, [
    ["What problem are the speakers discussing?", "Late deliveries | Penalties for illegal parking | A shortage of drivers | The rising price of vans", 1, "main_idea", "m-nm", "Tháng trước trả chín trăm đô la tiền phạt đỗ xe."],
    ["What does the woman suggest?", "Making some deliveries by bicycle | Buying smaller vans | Delivering packages at night | Raising the delivery fee", 0, "detail", "-mnn", "Dùng xe đạp chở hàng cho đoạn cuối."],
    ["What would the man like to see?", "A cargo bike | An old market | A list of costs | A garage", 3, "next_action", "mmm-", "Nhà để xe của chú cô ở gần chợ cũ."],
  ]),
  talk("p3-254", `
Man: So we're down to two candidates for the sales position. What do you both think?
Woman: Mr. Fiore has much more experience. He's been selling medical equipment for twelve years.
Woman 2: True, but he talked for forty minutes, and he didn't ask us a single question. Ms. Brandt asked about our customers, our problems, everything.
Woman: I noticed that, too. But she's never visited customers on her own.
Man: She could learn that.
Woman 2: Why don't we invite both of them for a day? They could go out with one of our salespeople, and then we'd see how they deal with real customers.
Man: I like that. Could you arrange it for next week?`, [
    ["What are the speakers trying to decide?", "Whom to hire | Which customer to visit | What equipment to buy | When to hold a meeting", 0, "main_idea", "-mmm", "Còn hai ứng viên cho vị trí bán hàng."],
    ["What is said about Ms. Brandt?", "She talked too much. | She showed interest in the company. | She has twelve years of experience. | She has worked for a hospital.", 1, "detail", "m-mn", "Cô hỏi về khách hàng và khó khăn của công ty."],
    ["What will the candidates be asked to do?", "Take a written test | Send a list of customers | Spend a day with an employee | Give a talk about themselves", 2, "next_action", "nm-m", "Đi gặp khách cùng một nhân viên bán hàng."],
  ]),
  talk("p3-255", `
Man: Francesca, a customer just laughed out loud when he read our English menu. It says "fried grandmother" where it should say "grandmother's fried fish."
Woman: Oh no! I translated it with a program on my phone. I thought that it would be good enough.
Man: Well, everybody at that table took a photograph. We might become famous.
Woman: I'd rather be famous for the food. Do you know anybody who speaks English well?
Man: My neighbor teaches it at the high school. She might do it in return for a nice dinner.
Woman: That would be wonderful. I'll take the English menus off the tables for now. The waiters can explain the dishes.`, [
    ["What is the problem?", "Some food was not fresh. | A customer refused to pay. | A text contains a mistake. | A photograph has disappeared.", 2, "main_idea", "mn-m", "Thực đơn tiếng Anh ghi \"bà chiên\" thay vì \"cá chiên của bà\"."],
    ["What does the man say about his neighbor?", "She is a language teacher. | She is a famous cook. | She often eats at the restaurant. | She took some photographs.", 0, "detail", "-mnm", "Dạy tiếng Anh ở trường trung học."],
    ["What will the woman do next?", "Cook a fish | Print a new menu | Call a translator | Remove the menus", 3, "next_action", "mmn-", "\"I'll take the English menus off the tables.\""],
  ]),
  talk("p3-256", `
Woman: The power's gone! How long can the ice cream stay in the freezers?
Man: About three hours, if nobody opens the doors. I've just called the electric company. A cable was damaged at the construction site next door, and they don't know how long it'll take.
Woman: We've got four hundred liters in there. We can't just stand here and watch it melt.
Man: The supermarket across the street still has power. Maybe they'd let us use their cold room.
Woman: I know the manager. I'll run over and ask her. And if that doesn't work?
Man: Then we'll put a sign outside and give it away. At least the children will be happy.`, [
    ["What caused the problem?", "A storm | A broken freezer | Damage to a cable | An unpaid bill", 2, "detail", "nm-n", "Dây điện bị hỏng ở công trường bên cạnh."],
    ["What are the speakers worried about?", "Some products could be ruined. | Some children could be injured. | The store could be robbed. | The bill could be very high.", 0, "main_idea", "-mnn", "Bốn trăm lít kem có thể chảy hết."],
    ["What will the woman do next?", "Put up a sign | Go to another store | Open the freezers | Call the electric company", 1, "next_action", "m-mm", "Chạy sang siêu thị hỏi mượn phòng lạnh."],
  ]),
  talk("p3-257", `
Man: Good news! Mr. Harding says that he'll send us the last chapter of his book on Monday.
Woman: I'll believe it when I see it. He's told us that three times since Christmas.
Man: I know, but this time he sounded serious.
Woman: We can't wait any longer. The printer's reserved the machines for the week of the tenth. If we miss that, the book won't be out before the summer.
Man: What if we started with the first nine chapters? Our editor could work on those right away.
Woman: Good idea. That would save us at least a week. I'll send them to her this afternoon.`, [
    ["Where do the speakers most likely work?", "At a bookstore | At a publishing company | At a library | At a computer repair store", 1, "place_role", "m-nn", "Có tác giả, biên tập viên và nhà in."],
    ["What does the woman mean when she says, \"I'll believe it when I see it\"?", "She doubts that a promise will be kept. | She would like to look at a picture. | She thinks that the book is excellent. | She does not want to read the last chapter.", 0, "speaker_intent", "-nnm", "Từ Giáng sinh ông đã hứa ba lần rồi.", 2],
    ["What does the man suggest?", "Shortening the last chapter | Calling the printer | Finding another author | Beginning with part of the text", 3, "next_action", "mmn-", "Biên tập trước chín chương đầu."],
  ]),
  talk("p3-258", `
Woman: Hotel Riverside, events office. How can I help you?
Man: Good morning. We're planning a training day for twenty-five people on May sixth, and I'd like to ask about your prices.
Woman: We have several packages. They all include the room and coffee breaks. Would you like lunch as well?
Man: Yes, please, but we won't need dinner. And we have our own projector.
Woman: Then I know exactly which one would suit you. Would you like a room with a view of the river?
Man: That would be nice. But is it quiet? Last year, we could hear trucks all day.
Woman: Very quiet. I'll send you an offer, and you're welcome to come by and have a look.`, [
    ["What is the man planning?", "A wedding | A boat trip | A training day | A business dinner", 2, "main_idea", "nm-m", "Buổi tập huấn cho hai mươi lăm người ngày 6 tháng 5."],
    ["Look at the graphic. How much will the man's company most likely pay per person?", "$29 | $48 | $56 | $84", 1, "graphic", "m-mm", "Cần bữa trưa, không cần máy chiếu hay bữa tối: 48 đô la.", 2],
    ["What was the problem at last year's event?", "The food was cold. | The projector did not work. | The room was too small. | There was too much noise.", 3, "detail", "nmm-", "Nghe tiếng xe tải cả ngày."],
  ], "Training Packages, Price per Person\nBasic (room, coffee): $29\nLunch (room, coffee, lunch): $48\nTechnology (room, coffee, lunch, projector): $56\nFull Day (all of this and dinner): $84"),
  talk("p3-259", `
Man: Hello, this is Julian Frost from Business Monthly. We'd like to interview Ms. Okafor for our June issue. Would she have an hour for us next week?
Woman: I'm sure that she'd be interested. Let me look at her calendar. She's quite busy, but there's one morning that's completely free.
Man: That would be great. Could we also take a few photographs in the factory?
Woman: Yes, but then you'd need safety shoes. What size do you wear?
Man: Forty-three, and my colleague wears thirty-nine.
Woman: I'll have them ready. And would you mind sending me your questions in advance? Ms. Okafor likes to prepare.
Man: Not at all. You'll have them by tomorrow.`, [
    ["Who most likely is the man?", "A factory worker | A shoe salesperson | A journalist | A customer", 2, "place_role", "mm-n", "Muốn phỏng vấn cho số tháng Sáu của tạp chí."],
    ["Look at the graphic. When will the interview most likely take place?", "On Monday | On Tuesday | On Wednesday | On Thursday", 2, "graphic", "mm-m", "Chỉ sáng thứ Tư không có lịch.", 2],
    ["What does the woman ask the man to do?", "Send some questions | Bring some shoes | Call back tomorrow | Take fewer photographs", 0, "next_action", "-mmm", "Cô Okafor muốn chuẩn bị trước."],
  ], "Ms. Okafor: Mornings\nMonday: Flight from Oslo\nTuesday: Board meeting\nWednesday: No appointments\nThursday: Visit to a customer"),
  talk("p3-260", `
Woman: Hi, Viktor. The students from the technical college are coming at two. Is everything ready?
Man: Almost. They'll start with the exhibition, where they don't need anything special. After that, I'd like to show them how we paint the boats.
Woman: The paint shop's closed this afternoon. They're changing the filters. Show them the engine tests instead.
Man: All right. But it's very loud in there. I'll get twenty pairs of ear protectors from the storeroom.
Woman: Good. And please don't take them to the hall where the crane is, even if they ask.
Man: Of course not. How long should the tour be?
Woman: An hour and a half. Their bus leaves at a quarter to four.`, [
    ["Who is coming at two o'clock?", "Some engineers | Some students | Some painters | Some bus drivers", 1, "place_role", "m-mm", "Sinh viên trường cao đẳng kỹ thuật."],
    ["Look at the graphic. Which areas will the group most likely visit?", "Areas 1 and 2 | Areas 1 and 3 | Areas 2 and 3 | Areas 3 and 4", 1, "graphic", "m-mm", "Khu triển lãm (1) rồi khu thử động cơ (3), vì xưởng sơn đóng cửa.", 3],
    ["What will the man do before the tour?", "Change some filters | Order a bus | Paint a boat | Get some equipment", 3, "next_action", "mmm-", "Lấy hai mươi bộ bảo vệ tai trong kho."],
  ], "Visitor Areas\nArea 1, Exhibition: no equipment needed\nArea 2, Paint shop: safety glasses\nArea 3, Engine tests: ear protection\nArea 4, Crane hall: no visitors"),

  // ---------- Part 4 ----------
  talk("p4-191", `
Woman: Hi, Mr. Nakata. This is Elise Girard, the translator. I've nearly finished your contract, and you'll have it by tomorrow evening, as agreed. There are just two sentences that I can't translate without your help. In paragraph six, it isn't clear whether the two companies share the costs of the repairs or the costs of the machines. And in paragraph nine, there's a date that can't be right. It says February thirtieth. Could you please ask your lawyer about these two points? I've marked them in yellow in the document that I've just sent you. You can reach me on my cell phone until ten tonight. In the morning, I'll be on a train, and the connection's usually bad.`, [
    ["What is the speaker working on?", "A translation | A repair | A lawsuit | A train schedule", 0, "main_idea", "-mnm", "Dịch hợp đồng cho ông Nakata."],
    ["What does the speaker need?", "More time | A yellow pen | Some explanations | A new cell phone", 2, "detail", "nm-m", "Hai câu chưa rõ ở đoạn sáu và đoạn chín."],
    ["What does the speaker say about tomorrow morning?", "She will meet a lawyer. | She will be difficult to reach. | She will finish the work. | She will visit Mr. Nakata at his office.", 1, "next_action", "m-mn", "Trên tàu sóng thường rất yếu."],
  ]),
  talk("p4-192", `
Man: Ladies and gentlemen, may I have your attention? I'm the hotel manager, and I can tell you that there's no fire. The alarm was set off by a piece of toast in the breakfast room. The fire department has checked the building, and you can go back to your rooms in about five minutes. Please use the stairs, as the elevators won't be switched on again until a technician has been here. If you need help, please speak to one of my colleagues in the red jackets. Thank you for leaving the building so quickly and calmly. To make up for the cold feet, you won't have to pay for your breakfast this morning. We'll keep the buffet open until eleven.`, [
    ["What caused the alarm?", "A technical fault | A fire in a guest room | Burnt food | A broken elevator", 2, "detail", "nn-m", "Một lát bánh mì nướng trong phòng ăn sáng."],
    ["What are the guests asked to do?", "Take the stairs | Wait for the fire department | Put on warm clothes | Pack their suitcases", 0, "next_action", "-mnn", "Thang máy chưa bật lại cho đến khi kỹ thuật viên tới."],
    ["What does the speaker offer?", "A later departure time | A free breakfast | A red jacket | A discount on the room", 1, "detail", "n-mn", "\"You won't have to pay for your breakfast.\""],
  ]),
  talk("p4-193", `
Woman: You're on a ladder, you're painting a ceiling, and your phone rings. Is it a new customer? By the time you've climbed down, it's too late. With Hello Desk, that won't happen again. Our friendly team answers your calls in the name of your company, takes messages, and even makes appointments for you. You'll find everything on your phone, whenever you have a quiet minute. We're here from seven in the morning until nine at night, six days a week. You don't need any new equipment, and you pay only for the calls that we answer. Would you like to hear how we sound? Call us now, and then decide. The first twenty calls are free.`, [
    ["Who is the advertisement mainly for?", "People who are looking for a job | Owners of small businesses | Telephone technicians | Customers of a paint store", 1, "main_idea", "n-nm", "Thợ làm một mình, đang bận tay không nghe máy được."],
    ["What service is being advertised?", "Painting | Telephone repair | Cleaning | Answering calls", 3, "detail", "mmn-", "Nghe máy thay, ghi lời nhắn, đặt lịch hẹn."],
    ["What does the speaker say about the cost?", "It depends on the number of calls. | It must be paid six months in advance. | It is higher in the evening. | It includes a new telephone.", 0, "detail", "-nmm", "\"You pay only for the calls that we answer.\""],
  ]),
  talk("p4-194", `
Man: Good morning. I've got some figures for you. Last year, this company spent three hundred and forty thousand dollars on flights. I looked at fifty trips, and in more than half of them, somebody flew across the country for a meeting of less than two hours. So here's the new rule. The first meeting with a customer should still take place in person. For everything after that, please use a video call, unless there's a good reason not to. The money that we save won't disappear. Half of it will go into better cameras and microphones for every office. And the other half? I'd like to hear your ideas. There's a box next to the coffee machine.`, [
    ["What did the speaker find out?", "Many trips were made for short meetings. | Many flights were delayed for several hours. | Many customers have left the company. | Many offices have old cameras.", 0, "main_idea", "-mnm", "Hơn một nửa số chuyến là để họp chưa đến hai tiếng."],
    ["When should employees travel to see a customer?", "When a contract has to be signed | When the customer asks them to come | When they meet the customer for the first time | When the meeting is going to last all day", 2, "detail", "nn-m", "Lần gặp đầu vẫn nên gặp trực tiếp."],
    ["What are the listeners asked to do?", "Test a camera | Count their trips | Clean the coffee machine | Make suggestions", 3, "next_action", "mmm-", "Bỏ ý kiến vào hộp cạnh máy pha cà phê."],
  ]),
  talk("p4-195", `
Woman: Welcome to the Santoro family's olive mill. You've come at the best time of the year, because the harvest started last week, and the machines are running day and night. The olives have to be pressed within twelve hours after they've been picked. Otherwise, the oil turns bitter. The big stone wheels over there are two hundred years old. We don't use them anymore, but my grandfather refuses to sell them. Please watch your step, because the floor can be slippery. At the end, you'll taste three different oils. One of them is from a supermarket. I won't tell you which one, but most people can guess it right away. After that, the shop will be open, and we ship to any country.`, [
    ["Why is it a good time to visit the mill?", "The harvest is in progress. | The machines have been repaired. | There are few visitors. | The oil is on sale.", 0, "detail", "-mnn", "Vụ thu hoạch bắt đầu tuần trước, máy chạy ngày đêm."],
    ["What does the speaker say about the stone wheels?", "They are extremely expensive. | They were sold last year. | They are no longer in use. | They turn day and night.", 2, "detail", "nm-m", "\"We don't use them anymore.\""],
    ["What will the visitors do at the end of the tour?", "Pick some olives | Taste some products | Meet the grandfather | Clean the floor", 1, "next_action", "m-mm", "Nếm ba loại dầu, trong đó một loại của siêu thị."],
  ]),
  talk("p4-196", `
Man: It's five past eight, and here's the news from the region. From the first of October, trucks will no longer be allowed to drive into the city center between eleven in the morning and seven in the evening. The mayor says that the new rule will make the streets safer and the air cleaner. Store owners are divided. Some are pleased, because their customers will have more room to walk. Others say that they'll have to hire staff to accept deliveries early in the morning. Small electric vans aren't affected by the rule. The city will invite business owners to an information evening on the fifteenth of this month. It takes place at the town hall, and no registration is required.`, [
    ["What is the report mainly about?", "A new traffic rule | The election of a mayor | The opening of a store | A shortage of drivers", 0, "main_idea", "-mmn", "Xe tải không được vào trung tâm ban ngày."],
    ["What are some store owners worried about?", "Losing customers | Having to buy electric vans | Paying higher rents | Needing more employees", 3, "detail", "mmn-", "Phải thuê người nhận hàng lúc sáng sớm."],
    ["What will take place on the fifteenth?", "A walk through the city | A meeting for business owners | A sale of electric vans | A training course for drivers", 1, "next_action", "m-mn", "Buổi tối thông tin ở tòa thị chính."],
  ]),
  talk("p4-197", `
Woman: All right, let's begin with the second part of the workshop. This morning, we talked about preparing for a meeting with a new customer. Now we're going to practice it. Please work in groups of three. One of you is the customer, one is the salesperson, and the third one watches and takes notes. The customer will find a description of his or her company on the blue card. Don't show it to the others! The salesperson has ten minutes to find out what the customer really needs. And here's the most important rule. Don't mention your product during the first five minutes. Just ask questions and listen. After ten minutes, change roles. I'll walk around and help.`, [
    ["What are the listeners learning?", "How to write a report | How to design a card | How to talk to new customers | How to lead a small team", 2, "main_idea", "nm-n", "Thực hành buổi gặp khách hàng mới."],
    ["What is printed on the blue cards?", "A list of questions | Information about a company | The rules of the exercise | The names of the participants", 1, "detail", "m-mn", "Mô tả công ty của người đóng vai khách."],
    ["What should the salespeople NOT do at first?", "Take notes | Listen to the customer | Ask questions | Talk about their product", 3, "detail", "mmm-", "Năm phút đầu không nhắc đến sản phẩm."],
  ]),
  talk("p4-198", `
Man: Good evening, dear parents, colleagues, and above all, dear graduates. Three years ago, eighteen of you came through that door for the first time. Some of you could hardly hold a hammer. Today, all of you are carpenters, electricians or metalworkers, and I'm proud to say that every single one of you has passed the final test. That's never happened before in the forty years that we've been training young people here. Twelve of you will stay with us, and six will go out into the world. To those six, I'd like to say that our door will always be open. In a moment, Ms. Haas will hand you your certificates. Afterward, please stay for the photograph on the stairs.`, [
    ["What is being celebrated?", "The opening of a workshop | The retirement of a colleague | The birthday of the company | The end of a training program", 3, "main_idea", "nnm-", "Lễ tốt nghiệp của mười tám học viên nghề."],
    ["What does the speaker say is special about this group?", "Nobody failed the test. | It is larger than usual. | All of its members will stay. | It has won a competition.", 0, "detail", "-nmn", "Bốn mươi năm nay lần đầu tất cả đều đậu."],
    ["What will happen next?", "A photograph will be taken. | Some tools will be given away. | Certificates will be presented. | Dinner will be served.", 2, "next_action", "mm-n", "Cô Haas trao chứng chỉ, sau đó mới chụp ảnh."],
  ]),
  talk("p4-199", `
Woman: Let's look at last year's backpacks. On the slide, you can see how many we sold in each color. Black is at the top, of course. It always is. We nearly stopped making the green one two years ago, and now it's only just behind blue. I think that has a lot to do with the photo of that mountain climber. But there's one color that we can't keep. We made twelve thousand of those bags, and eight thousand are still in the warehouse. We'll sell them at half price in January. The question is what should take its place. The design team has brought four samples, and they're on the table by the window. Please take a look during the break, and put a sticker on your favorite.`, [
    ["Look at the graphic. Which color will no longer be produced?", "Black | Blue | Green | Yellow", 3, "graphic", "mmm-", "Còn tồn tám nghìn chiếc, bán chậm nhất: màu vàng, 9%.", 2],
    ["What will happen in January?", "Some bags will be sold at a reduced price. | Some photographs of bags will be taken. | The warehouse will be moved to another city. | The designers will present new samples.", 0, "detail", "-mmm", "\"We'll sell them at half price in January.\""],
    ["What are the listeners asked to do during the break?", "Count the samples | Open the window | Choose a color | Write a report", 2, "next_action", "mm-n", "Dán nhãn lên màu mình thích nhất."],
  ], "Backpack Sales by Color\nBlack: 41%\nBlue: 26%\nGreen: 24%\nYellow: 9%"),
  talk("p4-200", `
Man: Good afternoon, everybody. I'm Enrique from the safety department. Next Tuesday, between nine and noon, we'll practice what to do in case of a fire. When you hear the alarm, leave your things where they are, and go to your meeting point. You'll find the list on the back of your badge. There's one change. The parking lot behind the building will be closed for repairs, so nobody can stand there next week. The people who'd normally meet there should go to the front gate and join their colleagues from the offices. When you arrive, give your name to the person in the yellow vest. Last year, it took us eleven minutes until everybody was outside. This time, let's try to do it in six.`, [
    ["What will take place next Tuesday?", "A sports event | A safety exercise | A meeting about parking | The repair of an alarm", 1, "main_idea", "m-mm", "Diễn tập chữa cháy từ chín giờ đến trưa."],
    ["Look at the graphic. Who has to go to a different meeting point than usual?", "The office staff | The production staff | The warehouse staff | The laboratory staff", 2, "graphic", "mm-m", "Bãi xe phía sau là điểm tập trung của nhân viên kho.", 2],
    ["What does the speaker hope to achieve?", "A faster evacuation | A larger parking lot | Fewer accidents at work | Better protection against theft", 0, "inference", "-mnn", "Từ mười một phút xuống còn sáu phút.", 2],
  ], "Meeting Points\nOffices: Front gate\nProduction: Sports field\nWarehouse: Rear parking lot\nLaboratory: Bus stop"),
];
