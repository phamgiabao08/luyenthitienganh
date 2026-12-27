import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ hai mươi ba: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam23Part1 = [
  creditedPhoto("133", "135", ["The performers are leaving the stage.", "The performers are wearing large hats.", "The performers are sitting in a circle.", "The performers are cleaning their instruments."], 1, "people_things", 1,
    "Các nhạc công mặc áo trắng, đội mũ rộng vành và đang chơi nhạc."),
  creditedPhoto("134", "136", ["Some airplanes are parked on the grass.", "An airplane is landing on a runway.", "A pilot is climbing into an airplane.", "Some trees are being cut down."], 0, "things", 1,
    "Chiếc máy bay vàng trắng và nhiều chiếc khác đậu trên bãi cỏ. Hàng cây ở phía xa."),
  creditedPhoto("135", "137", ["Some drinks are being poured.", "A sandwich is being wrapped in paper.", "A burger has been served with some potatoes.", "Some plates are being stacked."], 2, "things", 1,
    "Chiếc bánh kẹp thịt và khoai tây bày sẵn trên đĩa, cạnh ly nước."),
  creditedPhoto("136", "138", ["A musician is hitting a drum.", "A drum is being packed into a case.", "Some instruments are hanging on a wall.", "Two sticks are lying on top of a drum."], 3, "things", 1,
    "Hai chiếc dùi nằm trên mặt trống. Không ai đang đánh."),
  creditedPhoto("137", "139", ["She's speaking into a microphone.", "She's putting on a coat.", "She's taking off her gloves.", "She's looking into a mirror."], 0, "one_person", 1,
    "Người phụ nữ quấn khăn trên đầu, đeo găng, cầm micro nói."),
  creditedPhoto("138", "140", ["A car is being towed away.", "An old car is on display outdoors.", "A driver is getting out of a car.", "A wheel is being changed."], 1, "things", 1,
    "Chiếc ô tô cổ màu đỏ trưng bày trên bãi cỏ. Không ai ngồi trong xe hay thay bánh."),
];

export const exam23Part2 = [
  p2("p2-551", "Who wrote this press release?", ["Just press the green button twice.", "Someone in marketing, I think.", "It was released in May."], 1, ["wh_who"],
    "Hỏi người viết. (A) dùng \"press\" với nghĩa bấm."),
  p2("p2-552", "Where can I hang up my coat?", ["There's a closet by the door.", "She hung up without a word.", "The boat is near the coast."], 0, ["wh_where"],
    "Chỉ chỗ treo áo. (B) dùng \"hung up\" với nghĩa cúp máy, (C) dùng \"coast\" gần âm với \"coat\"."),
  p2("p2-553", "When does the pharmacy open on Sundays?", ["It's a very large farm.", "The door opens automatically.", "It doesn't, I'm afraid."], 2, ["wh_when", "indirect_answer"],
    "Chủ nhật không mở cửa. (A) dùng \"farm\" gần âm với \"pharmacy\"."),
  p2("p2-554", "Why did the shuttle bus stop running?", ["I usually run in the mornings.", "Not enough people used it.", "At the next stop, please."], 1, ["wh_why"],
    "Nêu lý do bỏ xe đưa đón. (A) dùng \"run\" với nghĩa chạy bộ, (C) dùng \"stop\" với nghĩa trạm."),
  p2("p2-555", "How would you describe the new manager?", ["Strict, but fair.", "She managed to catch the train.", "The prescription is ready."], 0, ["wh_how"],
    "Tả tính cách quản lý mới. (C) dùng \"prescription\" gần âm với \"describe\"."),
  p2("p2-556", "Could I borrow your stapler for a minute?", ["The minutes are on your desk.", "Tomorrow at the latest.", "Sure, it's next to the phone."], 2, ["request_offer"],
    "Cho mượn và chỉ chỗ để. (A) dùng \"minutes\" với nghĩa biên bản, (B) dùng \"tomorrow\" gần âm với \"borrow\"."),
  p2("p2-557", "Is this the right train for Hamburg?", ["Yes, get on quickly.", "A burger with fries, please.", "The training was very useful."], 0, ["yes_no"],
    "Đúng tàu, giục lên nhanh. (B) dùng \"burger\" gần âm với \"Hamburg\"."),
  p2("p2-558", "What's the quickest way to the convention center?", ["In the center of the table.", "Take the number six tram.", "They invented a new machine."], 1, ["wh_what"],
    "Chỉ cách đi nhanh nhất. (C) dùng \"invented\" gần âm với \"convention\"."),
  p2("p2-559", "The air in this room is terribly dry.", ["I'll try it a little later.", "He repaired it himself.", "Shall I open a window?"], 2, ["statement"],
    "Đề nghị mở cửa sổ. (A) dùng \"try\" gần âm với \"dry\"."),
  p2("p2-560", "Would you rather have a higher salary or more vacation?", ["That's a difficult decision.", "The celery isn't fresh.", "Yes, I'd like that."], 0, ["choice_question", "indirect_answer"],
    "Chưa chọn được. (B) dùng \"celery\" gần âm với \"salary\", (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-561", "Who should I contact about the broken window?", ["The contract has been signed.", "The janitor's office.", "It was very windy last night."], 1, ["wh_who"],
    "Nêu nơi cần liên hệ. (C) dùng \"windy\" gần âm với \"window\"."),
  p2("p2-562", "Do you need a ride to the airport?", ["I read it on the plane yesterday.", "The port is very busy.", "My sister's taking me, thanks."], 2, ["request_offer", "indirect_answer"],
    "Chị sẽ chở nên từ chối. (B) dùng \"port\" lặp âm với \"airport\"."),
  p2("p2-563", "Isn't the library closed by now?", ["It's open until nine tonight.", "It's quite close to the park.", "The book is on the shelf."], 0, ["negative_question"],
    "Tối nay mở đến chín giờ. (B) dùng \"close\" với nghĩa gần."),
  p2("p2-564", "How far is it to the harbor?", ["It's harder than I expected.", "Ten minutes on foot.", "The bar is open until late."], 1, ["wh_how"],
    "Hỏi quãng đường. (A) dùng \"harder\" gần âm với \"harbor\", (C) dùng \"bar\" gần âm với \"far\"."),
  p2("p2-565", "I can't find the file that you sent me.", ["It cost only fifty cents.", "Please line up in single file.", "I'll send it to you again."], 2, ["statement"],
    "Hứa gửi lại. (A) dùng \"cents\" gần âm với \"sent\"."),
  p2("p2-566", "Have you met the new neighbors yet?", ["Twice, and they're very nice.", "The meat needs a bit more salt.", "It's a quiet neighborhood."], 0, ["yes_no"],
    "Đã gặp hai lần. (B) dùng \"meat\" gần âm với \"met\", (C) dùng \"neighborhood\" lặp âm với \"neighbors\"."),
  p2("p2-567", "Where did the delivery driver park?", ["It's a lovely park for children.", "In front of the loading dock.", "He drives very carefully."], 1, ["wh_where"],
    "Hỏi chỗ đỗ xe. (A) dùng \"park\" với nghĩa công viên."),
  p2("p2-568", "When will you announce the winner?", ["In the winter, usually.", "He's pronounced the name wrong again.", "As soon as the votes are counted."], 2, ["wh_when"],
    "Đếm phiếu xong sẽ công bố. (A) dùng \"winter\" gần âm với \"winner\"."),
  p2("p2-569", "You don't have change for a twenty, do you?", ["I only have a ten.", "Nothing has really changed.", "About twenty people came."], 0, ["tag_question", "indirect_answer"],
    "Chỉ có tờ mười đô la nên không đổi được. (B) dùng \"changed\" với nghĩa thay đổi."),
  p2("p2-570", "What did you order for the office party?", ["The elevator is out of order.", "Three trays of sandwiches.", "The third part is missing."], 1, ["wh_what"],
    "Nêu món đã đặt. (A) dùng \"out of order\" với nghĩa bị hỏng."),
  p2("p2-571", "Could you translate this letter into Italian?", ["The train is always late.", "I'll see you a bit later.", "My Italian isn't good enough."], 2, ["request_offer", "indirect_answer"],
    "Không đủ giỏi tiếng Ý, tức là từ chối. (B) dùng \"later\" gần âm với \"letter\"."),
  p2("p2-572", "Which size box do we need for the lamp?", ["The medium one should do.", "The lamb was delicious.", "On both sides of the street."], 0, ["wh_what"],
    "Chọn cỡ vừa. (B) dùng \"lamb\" gần âm với \"lamp\", (C) dùng \"sides\" gần âm với \"size\"."),
  p2("p2-573", "Haven't you received a confirmation e-mail?", ["The conference lasted two days.", "It went to the wrong address.", "The mailbox is around the corner."], 1, ["negative_question", "indirect_answer"],
    "Thư gửi nhầm địa chỉ, tức là chưa nhận. (A) dùng \"conference\" gần âm với \"confirmation\"."),
  p2("p2-574", "This chair is really uncomfortable.", ["She chaired the last meeting.", "There are enough tables.", "Let me get you a cushion."], 2, ["statement"],
    "Đề nghị lấy đệm. (A) dùng \"chaired\" với nghĩa chủ trì."),
  p2("p2-575", "How long will the repair take?", ["An hour at most.", "I need a new pair of gloves.", "It takes up too much space."], 0, ["wh_how"],
    "Hỏi thời gian sửa. (B) dùng \"pair\" lặp âm với \"repair\"."),
];

export const exam23ShortTraps = `
p1-133 a-da
p1-134 -aoa
p1-135 ao-a
p1-136 aad-
p1-137 -aaa
p1-138 a-aa
p2-551 r-r
p2-552 -rs
p2-553 sr-
p2-554 r-r
p2-555 -rs
p2-556 rs-
p2-557 -ss
p2-558 r-s
p2-559 ss-
p2-560 -sy
p2-561 s-s
p2-562 ss-
p2-563 -sl
p2-564 s-s
p2-565 sr-
p2-566 -ss
p2-567 r-r
p2-568 ss-
p2-569 -rr
p2-570 r-s
p2-571 ss-
p2-572 -ss
p2-573 s-r
p2-574 rl-
p2-575 -sr`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam23Listening = [
  // ---------- Part 3 ----------
  talk("p3-287", `
Man: Good morning. Are you the owner of Pizza Roma? My name's Albert Ferris, and I have an accounting office on Bell Street.
Woman: Good morning. What can I do for you?
Man: For the past week, I've been getting about forty calls a day from people who want to order pizza. I think that there's a mistake on your new flyer.
Woman: Oh no. Let me see. You're right! The number should end in eight six, and it says six eight. That must be yours.
Man: It is. Yesterday, I actually took an order for two large pizzas, just to get some peace.
Woman: I'm so sorry. We handed out five thousand of these. I'll have new ones printed today.
Man: Until then, could you put a note on your Web site?
Woman: Of course. And please come and have dinner here with your family. You won't have to pay.`, [
    ["What is the man's problem?", "He has not received his order. | He is getting calls that are not for him. | He cannot reach the restaurant by phone. | He has been charged too much for a pizza.", 1, "main_idea", "m-mm", "Mỗi ngày bốn mươi người gọi nhầm để đặt pizza."],
    ["What caused the problem?", "Two digits were switched. | A telephone was broken. | An address was incorrect. | A Web site was not working.", 0, "detail", "-mnm", "In \"six eight\" thay vì \"eight six\"."],
    ["What does the woman offer the man?", "A refund | A new telephone number | A free meal | A job at the restaurant", 2, "next_action", "nm-m", "Mời cả nhà đến ăn tối không phải trả tiền."],
  ]),
  talk("p3-288", `
Woman: Morning, Stefan. Why's everybody standing outside in the cold?
Man: The doors won't open. The clocks were changed on Sunday, but nobody told the security system. It thinks that it's only seven.
Woman: So we'd have to wait for an hour? The first customers are coming at half past eight.
Man: I've called the company that takes care of the system. They can change the time from their office, but they need the code word, and Mr. Lambert's the only one who knows it.
Woman: He's on a plane to Madrid right now.
Man: I know. But maybe his secretary has it. She's parking her car over there.
Woman: I'll run and ask her. Could you get some hot coffee for everybody in the meantime?`, [
    ["Why are people waiting outside?", "They cannot enter the building. | They have just heard a fire alarm. | They are expecting a customer. | They are waiting for a bus.", 0, "main_idea", "-nmn", "Cửa không mở vì hệ thống tưởng mới bảy giờ."],
    ["What caused the problem?", "A key was lost. | A flight was delayed. | A code word was changed on Sunday. | A system shows the wrong time.", 3, "detail", "nmm-", "Chủ nhật đổi giờ mà hệ thống an ninh chưa đổi theo."],
    ["What will the woman do next?", "Call Mr. Lambert | Speak to a secretary | Buy some coffee for everybody | Park her car", 1, "next_action", "m-mm", "Hỏi thư ký của ông Lambert xem có mật khẩu không."],
  ]),
  talk("p3-289", `
Man: That was the fifth customer this morning who tried on shoes for half an hour, took a photograph of the box, and left.
Woman: And then they order them on the Internet for ten dollars less. I see it every day.
Man: What can we do about it? We can't forbid people to take pictures.
Woman: No, but we could offer something that they don't get online. For example, we could repair the heels for free in the first year.
Man: I like that. My father always did that for his regular customers.
Woman: And we should tell people about it while they're trying the shoes on, not when they're already at the door.
Man: Let's put up a sign, too. I'll ask my daughter. She's good at drawing.`, [
    ["Where most likely are the speakers?", "At a photo studio | At a shoe store | At a post office | At an art school", 1, "place_role", "m-nm", "Khách thử giày nửa tiếng rồi bỏ đi."],
    ["What problem are the speakers discussing?", "People leave without buying anything. | Some of the shoes are much too expensive. | A customer has broken a heel. | A sign has fallen off a door.", 0, "main_idea", "-mmm", "Khách chụp hình hộp rồi đặt mua trên mạng."],
    ["What does the woman suggest?", "Lowering the prices | Forbidding photographs | Selling shoes online | Providing a free service", 3, "next_action", "mmm-", "Sửa gót miễn phí trong năm đầu."],
  ]),
  talk("p3-290", `
Woman: Mr. Hayes, the night guard wrote in his report that the side door of the laboratory was open at two in the morning.
Man: Again? That's the third time this month. Was anything missing?
Woman: No, nothing. But there was a chair holding the door open, and an empty coffee cup next to it.
Man: Then I think I know what's going on. The people on the night shift go out for some fresh air, and the door locks itself behind them. So they put something in the way.
Woman: That's dangerous. Anybody could walk in.
Man: You're right. But I don't want to forbid them to go outside. What if we put a card reader next to the door? Then they could get back in without the chair.
Woman: That makes sense. I'll get a price from the security company.`, [
    ["What did the night guard notice?", "A broken window | A missing computer | An open door | A stranger in the building", 2, "main_idea", "nm-m", "Cửa bên phòng thí nghiệm mở lúc hai giờ sáng."],
    ["What does the man think is the reason?", "Some employees take breaks outside. | A lock has to be replaced. | The guard forgot to lock it last night. | A visitor was careless.", 0, "detail", "-mmn", "Ca đêm ra hít thở rồi chặn cửa bằng ghế."],
    ["What does the man suggest doing?", "Hiring another guard | Installing a new device | Removing some chairs | Closing the laboratory at night", 1, "next_action", "m-mm", "Gắn máy đọc thẻ cạnh cửa."],
  ]),
  talk("p3-291", `
Man: The wall facing the train station is gray and ugly, and thousands of people see it every day. I think that we should have it painted.
Woman: Do you want to have it painted white?
Man: No, with a picture. There's an artist who painted the wall of the swimming pool. Have you seen it?
Woman: The one with the whales? My children love it. But wouldn't people expect to see our products?
Man: That would just be a big advertisement. I'd rather let the artist decide. The newspaper would probably write about it.
Woman: You've convinced me. But we'd need permission from the city first.
Man: I've already asked. It takes about four weeks, and they only want to see a drawing.
Woman: Then invite the artist, and let's hear some ideas.`, [
    ["What are the speakers discussing?", "Repairing a swimming pool | Moving closer to the station | Decorating a wall | Placing an advertisement", 2, "main_idea", "mm-m", "Vẽ tranh lên bức tường đối diện nhà ga."],
    ["What is stated about the artist?", "The artist works for the city. | The artist has done similar work before. | The artist writes articles for a newspaper. | The artist would like to paint whales.", 1, "detail", "m-mm", "Đã vẽ bức tường ở hồ bơi."],
    ["What does the city want to see?", "A drawing | A list of materials | A newspaper article | A photograph of the artist", 0, "next_action", "-nmm", "\"They only want to see a drawing.\""],
  ]),
  talk("p3-292", `
Woman: Look at this review of our hotel. "The pool was dirty, and the waiter was rude." One star!
Man: But we don't have a pool.
Woman: Exactly. And we don't have waiters, either. We only serve breakfast, and it's a buffet.
Man: Then the person must have confused us with somebody else. There's a hotel with the same name in the next town.
Woman: Can we have it removed?
Man: We can report it to the Web site, but that takes weeks. I'd answer it right away. Be friendly, and say that we'd love to have a pool. Everybody who reads it will understand.
Woman: That's clever. I'll write something before lunch. Do you want to see it before I post it?
Man: No, I trust you.`, [
    ["What is wrong with the review?", "It is about a different hotel. | It was written by a waiter. | It is several years old. | It contains private information.", 0, "main_idea", "-mnn", "Khách sạn này không có hồ bơi lẫn phục vụ bàn."],
    ["What does the man recommend?", "Cleaning the pool | Hiring more waiters | Calling the customer | Writing a reply", 3, "detail", "mmn-", "Trả lời ngay một cách thân thiện."],
    ["What does the woman offer to do?", "Visit another hotel | Show the man a text | Prepare a buffet | Speak to a waiter", 1, "next_action", "m-mm", "\"Do you want to see it before I post it?\""],
  ]),
  talk("p3-293", `
Woman: We need to choose the music that customers hear while they're waiting on the phone. The supplier sent us three samples.
Man: I've listened to all of them. The first one's classical piano. It's nice, but after five minutes, you fall asleep.
Man 2: The second one has drums. My mother would hang up immediately.
Woman: And the third?
Man: A guitar, quite cheerful, not too loud. That's my favorite.
Man 2: Mine, too. But do we really need music all the time? I'd like to hear how many people are in front of me.
Woman: Good point. We could do both. A bit of guitar, and then a voice that gives you your place in line.
Man: I'll ask the supplier whether that's possible.`, [
    ["What are the speakers choosing?", "A musical instrument | A present for a retiring colleague | Music for people on the phone | A concert for customers", 2, "main_idea", "mn-m", "Nhạc cho khách nghe trong lúc chờ máy."],
    ["What do the men like about the third sample?", "It is cheerful. | It has loud drums. | It is played on a piano. | It is very short.", 0, "detail", "-mmn", "Tiếng ghi-ta vui tai, không quá ồn."],
    ["What information do the speakers want to give callers?", "The opening hours | The name of the company | The title of a song | Their position in line", 3, "next_action", "nnm-", "Giọng nói báo còn bao nhiêu người phía trước."],
  ]),
  talk("p3-294", `
Man: Good morning, Sofia. I'm sorry to bother you so early, but my coffee grinder broke down ten minutes ago, and I open at seven.
Woman: Oh, poor you. A café without coffee! Do you want to use mine?
Man: That's very kind, but you need it yourself. I was hoping to buy a few bags of ground coffee from you.
Woman: Take my old grinder. It's in the basement. It's slow, and it sounds like a motorcycle, but it works.
Man: You're saving my life! The technician can't come until Thursday.
Woman: You can keep it until then. You helped me out with milk at Christmas, remember?
Man: That's right, I'd forgotten. Which door leads to the basement?
Woman: The one behind the counter. Be careful, the light's out.`, [
    ["What is the man's problem?", "He has run out of milk. | A machine has stopped working. | A delivery did not arrive. | He cannot find the basement door.", 1, "main_idea", "m-nm", "Máy xay cà phê hỏng ngay trước giờ mở cửa."],
    ["What does the woman offer to do?", "Lend the man a machine | Sell the man some coffee | Call a technician | Serve the man's customers", 0, "detail", "-mmm", "Cho mượn chiếc máy xay cũ dưới tầng hầm."],
    ["What does the woman say about the man?", "He is always late. | He rides a motorcycle. | He has helped her before. | He should buy a new lamp.", 2, "detail", "nm-m", "Giáng sinh anh từng cho cô mượn sữa."],
  ]),
  talk("p3-295", `
Woman: I've just spoken to one of our customers, Dr. Harper. He thanked us for our holiday card. In fact, he thanked us three times, because he got three of them.
Man: How embarrassing. That's because he's in our database three times, once with his name, once with his title, and once as Northside Dental.
Woman: How many others are in there more than once?
Man: I checked last week. About nine hundred out of six thousand.
Woman: That's a lot of wasted paper and postage. Can the computer sort that out?
Man: Partly. But somebody has to decide which entry is correct.
Woman: We have two interns starting on Monday. That would be a good way for them to get to know our customers.
Man: Good idea. I'll show them how it works.`, [
    ["What did Dr. Harper receive?", "Several copies of a card | A bill with a mistake | An invitation to a party | A letter for someone else", 0, "detail", "-mmm", "Ba tấm thiệp giống nhau."],
    ["What is the problem with the database?", "It has been deleted by mistake. | It is difficult to open. | It lists some customers more than once. | It can be used by only one person at a time.", 2, "main_idea", "nn-m", "Khoảng chín trăm trong sáu nghìn khách bị ghi trùng."],
    ["Who will most likely work on the database?", "A dentist | Two new interns | The woman | A software company", 1, "next_action", "m-mn", "Hai thực tập sinh bắt đầu thứ Hai."],
  ]),
  talk("p3-296", `
Man: Did you understand the presentation about the new pension rules? I was lost after the second slide.
Woman: That makes two of us. And I work in the finance department!
Man: What a relief. I thought that I was the only one. Everybody else was nodding.
Woman: I looked around. Half of them were looking at their phones.
Man: But we have to decide by the thirtieth which plan we want. What are you going to do?
Woman: I'll ask the speaker to come back and explain it in a small group, with real examples. Would you like to join?
Man: Definitely. I'll tell Petra, too. She left before the end.
Woman: Good. I'll write to him this afternoon and suggest next Tuesday.`, [
    ["What did the speakers attend?", "A presentation | A job interview | A sales meeting | A retirement party", 0, "main_idea", "-nnm", "Buổi trình bày về quy định lương hưu mới."],
    ["What does the woman mean when she says, \"That makes two of us\"?", "She wants to work with the man. | She did not understand the topic, either. | She has counted the people in the room. | She thinks that two plans are more than enough.", 1, "speaker_intent", "m-mm", "Cô cũng không hiểu dù làm ở phòng tài chính.", 2],
    ["What will the woman do this afternoon?", "Choose a plan | Speak to Petra | Explain some examples | Contact the speaker", 3, "next_action", "mmm-", "\"I'll write to him this afternoon.\""],
  ]),
  talk("p3-297", `
Man: Hello, we have eleven delivery vans, and they look terrible. Could you wash them regularly for us?
Woman: Of course. We have contracts with several companies. What do you need? Just the outside, or the inside, too?
Man: Only the outside. But I'd like them to have wax, because the paint suffers in the winter.
Woman: Then I'd recommend this one. It includes the wheels as well.
Man: That's fine. How often should it be done?
Woman: Once every two weeks is enough. If you sign for a year, every tenth wash is free.
Man: That sounds fair. Could you start on Monday?
Woman: Monday's full, but we could take the first four vans on Tuesday morning.`, [
    ["What does the man want to have cleaned?", "Some offices | Some vehicles | Some windows | Some uniforms", 1, "main_idea", "n-nn", "Mười một chiếc xe van giao hàng."],
    ["Look at the graphic. How much will the man most likely pay for each wash?", "$9 | $14 | $15 | $26", 2, "graphic", "mm-m", "Bên ngoài, bánh xe và sáp: 15 đô la.", 2],
    ["What does the woman say about Monday?", "There is no time left. | There is a special discount. | The company is closed. | The wax will be delivered.", 0, "detail", "-mnm", "\"Monday's full.\""],
  ], "Car Wash Programs\nQuick: outside, $9\nInside: inside only, $14\nShine: outside, wheels and wax, $15\nComplete: outside, wheels, wax and inside, $26"),
  talk("p3-298", `
Woman: Excuse me, are you one of the organizers? We're exhibiting our office chairs, and our boxes haven't arrived. The fair opens in two hours!
Man: Let me look that up. Where's your stand?
Woman: We're in the hall for furniture, stand forty-two.
Man: Here it is. Six boxes. They were delivered yesterday evening. But the driver took them to the hall for machines. There's a stand forty-two over there, too.
Woman: Thank goodness they're here. How do we get them across? They weigh fifty kilos each.
Man: I'll ask two colleagues to help you carry them. Go straight over there, and show them which boxes are yours.
Woman: Thank you so much. Is there a shorter way than through the main entrance?
Man: Yes, take the glass bridge on the left.`, [
    ["What is the woman's problem?", "She has lost her ticket. | Some chairs are broken. | Some boxes are missing. | Her stand is too small.", 2, "main_idea", "nm-m", "Sáu thùng ghế chưa tới gian hàng."],
    ["Look at the graphic. Where are the woman's boxes?", "In Hall 1 | In Hall 2 | In Hall 3 | In Hall 4", 1, "graphic", "m-mm", "Tài xế giao nhầm sang khu máy móc: nhà số 2.", 2],
    ["What does the man offer to do?", "Open the fair later | Call the driver | Carry the boxes himself | Send some helpers", 3, "next_action", "mmm-", "Nhờ hai đồng nghiệp đến khiêng giúp."],
  ], "Trade Fair Halls\nHall 1: Food and drinks\nHall 2: Machines\nHall 3: Furniture\nHall 4: Travel"),
  talk("p3-299", `
Man: I'm looking for an electric heater for our waiting room. The patients are complaining that it's cold.
Woman: How big is the room?
Man: Twenty-two square meters. So this one should do, shouldn't it?
Woman: Normally, yes. But are the ceilings high? In an old building, the warm air goes straight up.
Man: They're almost four meters high.
Woman: Then you should take the next larger one. Otherwise, it'll run all day, and the room will never get warm.
Man: I see. Is it noisy? People like to read there.
Woman: You'll hardly hear it. And it switches itself off if somebody knocks it over.
Man: Good, there are always children around. I'll take it. Do you have one in white?`, [
    ["Where will the heater be used?", "In a library | In a bedroom | In a language classroom | In a medical office", 3, "place_role", "mnm-", "Phòng chờ của bệnh nhân."],
    ["Look at the graphic. Which heater will the man buy?", "Mini | Home | Max | Hall", 2, "graphic", "mm-m", "22 mét vuông thì vừa loại Home, nhưng trần cao nên lấy lớn hơn một bậc: Max.", 3],
    ["What does the woman say about the heater?", "It has a safety feature. | It uses little electricity. | It can be hung on a wall. | It is sold only in white.", 0, "detail", "-nnm", "Tự tắt nếu bị ai làm đổ."],
  ], "Electric Heaters\nMini, up to 15 square meters: $49\nHome, up to 25 square meters: $79\nMax, up to 40 square meters: $119\nHall, up to 70 square meters: $189"),

  // ---------- Part 4 ----------
  talk("p4-221", `
Woman: Hello, Mr. Barnes. This is Fiona Drake, the photographer. The pictures of your anniversary party are ready. There are three hundred and twelve of them, and I've put them on a private Web page for you. You'll get the link by e-mail today. In the price that we agreed on, twenty printed pictures are included. So please go through them with your team, and mark your favorites with a star. If you can do that by Sunday, I'll be able to send you the prints before the end of next week. By the way, the one with the director on the dance floor turned out wonderfully. I'd ask him before you put it in the newsletter, though.`, [
    ["What is the message mainly about?", "An invitation to a party | Some photographs | A new Web site | A company newsletter", 1, "main_idea", "m-mm", "Hơn ba trăm tấm ảnh tiệc kỷ niệm đã xong."],
    ["What is Mr. Barnes asked to do by Sunday?", "Pay a bill | Return some prints | Make a selection | Write an article", 2, "next_action", "mm-n", "Đánh dấu sao hai mươi tấm thích nhất."],
    ["What does the speaker say about one of the pictures?", "The director should be asked for permission. | It is not sharp enough to be printed in a large size. | It should be printed twice as large. | It was taken by one of the guests.", 0, "detail", "-nmn", "Tấm giám đốc nhảy nên hỏi ông trước khi đăng."],
  ]),
  talk("p4-222", `
Man: May I have your attention, please? I've got bad news and good news. The bad news is that there's no electricity in the kitchen, so our cooks can't prepare the lunch that was planned. The good news is that we've found three food trucks. They'll be standing in the parking lot from half past twelve. There's one with pizza, one with noodles, and one with vegetarian dishes. You don't have to pay. Just show your name tag. As it's rather windy outside, you're welcome to bring your food back into the hall. To give everybody enough time, the afternoon program will begin fifteen minutes later than planned. The workshop on social media is full, by the way. All of the others still have free places.`, [
    ["What problem does the speaker mention?", "The kitchen has no power. | The parking lot is full. | A cook is ill. | A speaker has been delayed.", 0, "main_idea", "-mmn", "Bếp mất điện nên không nấu được bữa trưa."],
    ["What do the listeners need in order to get lunch?", "Some cash | A meal ticket | A name tag | A list of dishes", 2, "detail", "mn-m", "\"Just show your name tag.\""],
    ["What will happen in the afternoon?", "The weather will get worse. | The program will start later. | A pizza truck will arrive. | Some workshops will be canceled.", 1, "next_action", "m-mm", "Chương trình chiều lùi mười lăm phút."],
  ]),
  talk("p4-223", `
Woman: Your business partner is turning sixty. Your best friend is getting married. Or you have to speak to two hundred shareholders. And you're staring at an empty page. Call Word for Word. We write speeches that sound like you, only a little better. First, we talk on the phone for half an hour. You tell us the stories, and we ask the questions. Three days later, you'll have your speech, and we'll change it until you're completely happy with it. If you like, you can also practice with one of our actors in a video call. We never tell anybody that we've worked for you. That's a promise. And if the audience falls asleep, you'll get your money back.`, [
    ["What service is being advertised?", "Planning parties | Repairing telephones | Writing speeches | Training actors", 2, "main_idea", "mm-m", "Viết bài phát biểu nghe như chính bạn nói."],
    ["What happens first?", "A telephone conversation takes place. | An actor makes a short video. | The customer writes the first page. | The audience is asked some questions.", 0, "detail", "-mmm", "Nói chuyện điện thoại nửa tiếng."],
    ["What does the speaker promise?", "To send an actor to the event | To reply within an hour | To invite the audience | To keep the work secret", 3, "detail", "mnm-", "\"We never tell anybody that we've worked for you.\""],
  ]),
  talk("p4-224", `
Man: I'd like to begin with a question. How many different products do we sell? Somebody told me two hundred. The right answer is three hundred and forty, and I had to count them myself. Eighty of them bring in almost all of our money. The rest fill up our shelves, our catalog and our heads. So over the next twelve months, we're going to cut our range to a hundred and twenty. I know that this will hurt. Some of you have worked on these products for years. That's why I don't want to decide alone. Each team will get a list, and by the end of March, I'd like to know which ones you'd keep. Please ask your customers as well. You might be surprised at what they'd miss.`, [
    ["What is the speaker planning to do?", "Raise the prices | Print a new catalog | Build a much larger warehouse nearby | Reduce the number of products", 3, "main_idea", "nmn-", "Từ 340 xuống còn 120 sản phẩm."],
    ["What did the speaker find out?", "Most of the income comes from a few items. | Many customers have stopped buying online. | Several products have been out of stock for months. | The teams do not work well together.", 0, "detail", "-nmm", "Tám mươi sản phẩm mang về gần hết doanh thu."],
    ["What should the listeners do by the end of March?", "Visit all of their customers | Make some suggestions | Count the products | Develop a new product", 1, "next_action", "m-mm", "Cho biết nên giữ lại những sản phẩm nào."],
  ]),
  talk("p4-225", `
Woman: Welcome to the Adler pencil factory. Please take one of the yellow pencils from the box. You'll need it later. Most people think that pencils contain lead, but they don't. It's a mixture of a soft stone and clay. More clay makes the pencil harder. Over there, you can see how the wood arrives. It comes from trees that we plant ourselves in the south of Brazil. For every tree that we cut down, we plant two. In the next room, it smells wonderful, but it's dusty, so please put on one of these masks. At the end of the tour, we'll hold a little competition. Whoever draws the best picture of me wins a box of seventy-two colors. And be kind, please.`, [
    ["What does the speaker correct?", "A mistake in the factory's brochure | A common belief about pencils | The price of a product | The time of a tour", 1, "detail", "n-mm", "Nhiều người tưởng bút chì có chì."],
    ["What does the speaker say about the wood?", "It is more expensive than the other materials. | It is cut by hand. | It comes from the company's own trees. | It is stored outdoors.", 2, "detail", "nm-n", "Cây do công ty tự trồng ở miền nam Brazil."],
    ["What can the listeners win?", "A trip to Brazil | A portrait of the speaker | A yellow pencil | A set of colored pencils", 3, "next_action", "mmm-", "Hộp bảy mươi hai màu cho người vẽ đẹp nhất."],
  ]),
  talk("p4-226", `
Man: And now for something unusual. In Greenville, a house is being built by a printer. The machine's as big as a garage, and it puts down one layer of concrete after another, like toothpaste. The walls took only four days. Of course, windows, doors and the roof still have to be put in by hand. The building company says that a house like this costs about a fifth less than a normal one. If everything goes well, twenty more will be built on the same street next year. The first family will move in at the end of August. This Sunday from eleven to three, everybody's welcome to come and watch the machine at work. Please don't touch the walls, though. They're still wet.`, [
    ["What is the report about?", "A new way of building | A printing company | A shortage of garages | A family business", 0, "main_idea", "-mmm", "Ngôi nhà được máy in xây lên từng lớp bê tông."],
    ["What is an advantage of the house?", "It is warmer than others. | It has more rooms. | It is easy to move. | It is cheaper to build.", 3, "detail", "nnm-", "Rẻ hơn nhà thường khoảng một phần năm."],
    ["What can listeners do on Sunday?", "Buy a house | See a machine | Meet a family | Paint a wall", 1, "next_action", "m-mm", "Đến xem máy làm việc từ mười một giờ đến ba giờ."],
  ]),
  talk("p4-227", `
Woman: Good morning, everyone. Last year, eleven people in this company fell off a ladder, and nobody was higher than two meters. So let's spend ten minutes on something that we all think we know. First, look at the ladder before you use it. If a step is loose, don't try to fix it with tape. Put a red label on it, and take it to the workshop. Second, always keep at least three points on the ladder, two feet and one hand, or two hands and one foot. And third, get down and move it. Most accidents happen because somebody tries to reach just a little bit further. Now I need a volunteer. Who'd like to show us how to do it wrong?`, [
    ["What is the talk about?", "Painting a wall | Using a ladder safely | Repairing some broken tools | Treating injuries", 1, "main_idea", "n-mm", "Năm ngoái mười một người ngã thang."],
    ["What should the listeners do with a damaged ladder?", "Fix it with tape | Throw it away | Mark it with a label | Leave it where it is", 2, "detail", "mn-n", "Dán nhãn đỏ rồi mang xuống xưởng."],
    ["According to the speaker, what is the most common cause of accidents?", "People try to reach too far. | People work too quickly. | People wear the wrong shoes. | People carry too many tools.", 0, "detail", "-nnm", "Cố với thêm một chút thay vì xuống dời thang."],
  ]),
  talk("p4-228", `
Man: Ladies and gentlemen, could I ask you all to stop shopping for just two minutes? When my mother opened this store thirty-one years ago, she had eleven customers on the first day, and four of them were my aunts. Since then, we've counted every person at the checkout. And I can tell you that the lady with the blue hat, who's just bought a bag of onions, is number one million! What's your name, please? Ms. Baker, congratulations! For the next twelve months, you won't have to pay for your groceries here. And so that nobody else goes home empty-handed, there's a piece of cake for everyone next to the flower stand. My mother baked it herself. She's eighty-four, and she'd love to meet you all.`, [
    ["Where is the speech being given?", "At a bakery | At a hat shop | At a birthday party | At a grocery store", 3, "place_role", "mmm-", "Khách vừa mua túi hành tây ở quầy tính tiền."],
    ["What has Ms. Baker won?", "A bunch of flowers | Free groceries for a year | A blue hat | A place in a cooking course", 1, "detail", "m-mn", "Khách thứ một triệu, mười hai tháng không phải trả tiền."],
    ["What are the other listeners invited to do?", "Have some cake | Count the customers | Buy some onions | Take a photograph", 0, "next_action", "-mmn", "Mỗi người một miếng bánh cạnh quầy hoa."],
  ]),
  talk("p4-229", `
Woman: Good morning. Let's take a look at who came to the museum last year. Nearly half of our visitors were adults who came alone or with a friend. We're doing well with them. School groups are in second place, and I'd like to thank Leo for the new workshops. Now look at the smallest number. There are eleven thousand families in this city, and hardly any of them come to see us. I asked some parents at the playground, and they all said the same thing. A ticket for two adults and two children costs forty-four dollars, which is more than a trip to the zoo. So from May, there'll be a family ticket for twenty. And on the first Sunday of every month, children can paint in the garden. Leo, could you take care of the colors?`, [
    ["Look at the graphic. Which number does the speaker want to increase?", "47% | 29% | 17% | 7%", 3, "graphic", "mmm-", "Gia đình chỉ chiếm 7%, con số nhỏ nhất.", 2],
    ["Why do few families visit the museum?", "It is closed on Sundays. | The tickets cost too much. | It is too far from the zoo. | It does not have a playground.", 1, "detail", "m-mm", "Vé cho bốn người bốn mươi bốn đô la, đắt hơn đi sở thú."],
    ["What is Leo asked to do?", "Provide some paint | Guide some school groups | Talk to some parents | Work in the garden", 0, "next_action", "-mmm", "Lo phần màu vẽ cho trẻ em."],
  ], "Museum Visitors Last Year\nAdults: 47%\nSchool groups: 29%\nSeniors: 17%\nFamilies: 7%"),
  talk("p4-230", `
Man: Good morning, and welcome to our city tour. My name's Martin, and your driver today is Carla. You all have a small map with our four stops. I have to tell you about one change. The castle opens two hours later than usual today, because somebody is making a film there. So we'll simply drive the route in the opposite direction, and we'll finish at the castle instead. You won't miss anything. At each stop, you'll have about forty minutes. Please remember the number of our bus. It's seventeen. Last week, two of my guests got on the wrong one and saw a completely different city. If you get hungry, I recommend the fish sandwiches at the harbor. There's a blue stand next to the lighthouse. And now, please fasten your seat belts.`, [
    ["Look at the graphic. Which place will the listeners visit first?", "The castle | The market square | The harbor | The botanical garden", 3, "graphic", "mmm-", "Đi ngược lộ trình nên bắt đầu từ trạm số 4.", 2],
    ["What does the speaker ask the listeners to remember?", "A name | A time | A number | A street", 2, "detail", "mm-n", "Xe buýt số mười bảy."],
    ["What does the speaker recommend?", "Buying something to eat | Watching a film | Climbing a lighthouse | Taking a different bus", 0, "detail", "-mmm", "Bánh mì kẹp cá ở bến cảng."],
  ], "City Tour\nStop 1: Castle\nStop 2: Market square\nStop 3: Harbor\nStop 4: Botanical garden"),
];
