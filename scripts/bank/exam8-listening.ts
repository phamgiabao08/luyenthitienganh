import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ tám: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam8Part1 = [
  creditedPhoto("43", "45", ["He is writing on a notepad.", "He is putting on a tie.", "He is talking on the telephone.", "He is standing beside a window."], 2, "one_person", 1,
    "Anh kẹp ống nghe bên tai trong khi gõ bàn phím. Anh đang ngồi và đã thắt cà vạt sẵn."),
  creditedPhoto("44", "46", ["He is playing the piano.", "He is tuning a guitar on a bench.", "He is closing the lid of a box.", "He is performing for a large crowd."], 0, "one_person", 1,
    "Người đàn ông đang chơi đàn piano. Trong ảnh không thấy khán giả hay đàn ghi-ta."),
  creditedPhoto("45", "47", ["A customer is paying at a counter.", "A person is standing between bookshelves.", "Some books are being loaded onto a cart.", "A ladder is being carried down the aisle."], 1, "people_things", 1,
    "Một người đứng giữa hai dãy kệ sách. Chiếc thang ở phía sau dựng yên, không ai mang đi."),
  creditedPhoto("46", "48", ["Suitcases are being unloaded from a truck.", "Passengers are waiting inside a terminal.", "An airplane is being towed into a building.", "Some people are using stairs beside an airplane."], 3, "people_things", 2,
    "Hành khách đang đi trên cầu thang cạnh máy bay. Họ ở ngoài đường băng chứ không ở trong nhà ga."),
  creditedPhoto("47", "49", ["The bookshelves are being assembled.", "Some books are stacked on the floor.", "Books have been arranged on shelves.", "A sign is hanging above an entrance."], 2, "things", 1,
    "Sách xếp ngay ngắn trên các kệ. Các biển nhỏ gắn trên kệ, không phải trên cửa ra vào."),
  creditedPhoto("48", "50", ["Some desserts are on a tray.", "A cake is being cut into slices.", "Fruit is being washed in a bowl.", "The plates have been stacked in a sink."], 0, "things", 1,
    "Những chiếc bánh nhỏ có trái cây bày trên khay. Không có ai cắt bánh hay rửa trái cây."),
];

export const exam8Part2 = [
  p2("p2-176", "Where did you park the van?", ["Behind the supermarket.", "The park opens at six.", "It holds seven people."], 0, ["wh_where"],
    "Hỏi chỗ đỗ xe. (B) dùng \"park\" với nghĩa công viên."),
  p2("p2-177", "Who designed your garden?", ["It's too dry for roses.", "Yes, I signed it yesterday.", "My daughter drew the plan."], 2, ["wh_who"],
    "Con gái vẽ bản thiết kế. (B) dùng \"signed\" gần âm với \"designed\"."),
  p2("p2-178", "When do you need the translation?", ["From French into English, please.", "By the end of the day.", "The train station is very close."], 1, ["wh_when"],
    "Hỏi hạn. (A) nói về ngôn ngữ, (C) dùng \"train station\" gần âm với \"translation\"."),
  p2("p2-179", "Why is Anita working from home today?", ["She's expecting a delivery.", "It's a lovely home, isn't it?", "Until about six o'clock."], 0, ["wh_why"],
    "Nêu lý do: chờ giao hàng. (B) lặp lại \"home\" với ý khác."),
  p2("p2-180", "Have you tried the new Thai restaurant?", ["I need to buy a new tie.", "They're still trying to fix it.", "We're going there on Friday."], 2, ["yes_no", "indirect_answer"],
    "Chưa thử, thứ Sáu mới đi. (A) dùng \"tie\" gần âm với \"Thai\"."),
  p2("p2-181", "How long will the road be closed?", ["It's about nine kilometers long.", "At least another month.", "The store closes at ten."], 1, ["wh_how"],
    "Hỏi khoảng thời gian. (A) hiểu \"how long\" là chiều dài."),
  p2("p2-182", "Could you turn the music down a little?", ["Sorry, I didn't realize it was so loud.", "Turn right after you cross the old bridge.", "She plays a little piano."], 0, ["request_offer"],
    "Xin lỗi và sẽ vặn nhỏ. (B) dùng \"turn\" với nghĩa rẽ."),
  p2("p2-183", "What do I need to bring to the interview?", ["He viewed three apartments.", "On the ninth of September.", "Only a copy of your diploma."], 2, ["wh_what"],
    "Hỏi cần mang gì. (A) dùng \"viewed\" gần âm với \"interview\"."),
  p2("p2-184", "Shall we order now or wait for Dmitri?", ["In alphabetical order.", "He said to start without him.", "It weighs almost two kilos."], 1, ["choice_question", "indirect_answer"],
    "Dmitri bảo cứ gọi trước. (A) dùng \"order\" với nghĩa thứ tự, (C) dùng \"weighs\" gần âm với \"wait\"."),
  p2("p2-185", "The report has some mistakes in it.", ["I'll go through it again.", "He's a sports reporter.", "Yes, you should take it."], 0, ["statement"],
    "Hứa xem lại. (B) dùng \"reporter\" cùng gốc với \"report\"."),
  p2("p2-186", "Isn't there a direct flight to Oslo?", ["Go up one flight of stairs.", "The directions were very clear.", "Only on Mondays and Fridays."], 2, ["negative_question"],
    "Có, nhưng chỉ hai ngày trong tuần. (A) dùng \"flight\" với nghĩa một đoạn cầu thang."),
  p2("p2-187", "Which desk will be mine?", ["I don't mind at all.", "Whichever one you like.", "The desk lamp is broken."], 1, ["wh_what"],
    "Muốn chọn bàn nào cũng được. (A) dùng \"mind\" gần âm với \"mine\"."),
  p2("p2-188", "Are you allergic to anything?", ["Just nuts, as far as I know.", "Anything is possible.", "No, I've never met Ellen before."], 0, ["yes_no"],
    "Dị ứng với các loại hạt. (B) lặp lại \"anything\" với ý khác."),
  p2("p2-189", "How was the traffic on your way here?", ["I don't weigh that much.", "It's about sixty kilometers in all.", "Worse than I've ever seen it."], 2, ["wh_how"],
    "Nhận xét về giao thông. (B) trả lời quãng đường."),
  p2("p2-190", "You remembered to lock the back door, right?", ["Turn left at the clock.", "Let me go and check.", "I'll be back in an hour."], 1, ["tag_question", "indirect_answer"],
    "Không chắc nên đi kiểm tra. (A) dùng \"left\" và \"clock\" để đánh lạc hướng."),
  p2("p2-191", "I can't find a hotel under two hundred dollars.", ["You could stay with us.", "It was found in the lobby.", "He's under the table."], 0, ["statement"],
    "Mời ở lại nhà. (B) và (C) lặp lại \"found\" và \"under\" với ý khác."),
  p2("p2-192", "Where do these boxes go?", ["Yes, they went by train.", "There are a dozen in each box.", "Ask the man in the blue jacket."], 2, ["wh_where", "indirect_answer"],
    "Không biết nên chỉ người để hỏi. (B) trả lời số lượng."),
  p2("p2-193", "What's taking the elevator so long?", ["I'll take the red one.", "Someone's moving in on the fifth floor.", "It's a lot longer than the other one, isn't it?"], 1, ["wh_what"],
    "Có người đang chuyển đồ vào. (C) dùng \"longer\" với nghĩa chiều dài."),
  p2("p2-194", "Do you want your receipt in the bag?", ["Please, if you don't mind.", "The recipe calls for butter.", "Those bags are on sale."], 0, ["yes_no"],
    "Đồng ý. (B) dùng \"recipe\" gần âm với \"receipt\"."),
  p2("p2-195", "Who's picking up the cake?", ["Chocolate, with cream on top.", "She's going to pick a color.", "I thought you were."], 2, ["wh_who", "indirect_answer"],
    "Tưởng người hỏi sẽ đi lấy. (B) dùng \"pick\" với nghĩa chọn."),
  p2("p2-196", "Why hasn't the committee decided yet?", ["It's on the other side.", "Two members were absent.", "By a vote of six to three."], 1, ["wh_why"],
    "Hai người vắng nên chưa quyết định được. (A) dùng \"side\" gần âm với \"decided\"."),
  p2("p2-197", "Would you like the window seat?", ["If you're sure you don't want it.", "The windows were cleaned today.", "I'd like to return it, please."], 0, ["request_offer"],
    "Nhận lời lịch sự. (B) lặp lại \"window\" với ý khác."),
  p2("p2-198", "This is the third time the printer has stopped.", ["He printed his name here.", "The bus stops on Third Street.", "Maybe we should replace it."], 2, ["statement"],
    "Đề nghị thay máy mới. (B) lặp lại \"third\" và \"stop\" với ý khác."),
  p2("p2-199", "When can I expect a reply?", ["The supplies are in the closet.", "Within three working days.", "I didn't expect to win."], 1, ["wh_when"],
    "Hỏi khi nào có trả lời. (A) dùng \"supplies\" gần âm với \"reply\"."),
  p2("p2-200", "Is the director joining our call, or is he still away?", ["He'll be there for the first half.", "Yes, it's a very long way from here.", "The caller didn't leave a name."], 0, ["choice_question"],
    "Giám đốc tham gia được nửa đầu. (B) dùng \"way\" gần âm với \"away\"."),
];

export const exam8ShortTraps = `
p1-43 aa-d
p1-44 -aao
p1-45 o-aa
p1-46 aoa-
p1-47 ad-o
p1-48 -aao
p2-176 -rl
p2-177 ls-
p2-178 l-s
p2-179 -rt
p2-180 sr-
p2-181 r-r
p2-182 -rr
p2-183 st-
p2-184 r-s
p2-185 -sr
p2-186 rs-
p2-187 s-r
p2-188 -rs
p2-189 st-
p2-190 s-r
p2-191 -rr
p2-192 yl-
p2-193 r-r
p2-194 -sr
p2-195 lr-
p2-196 s-l
p2-197 -rr
p2-198 rr-
p2-199 s-r
p2-200 -ss`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam8Listening = [
  // ---------- Part 3 ----------
  talk("p3-92", `
Man: Hello, I'd like to have this suit cleaned. There's a coffee stain on the sleeve.
Woman: Let me see. When did it happen?
Man: This morning, on the train. I tried to wash it out, but I think I made it worse.
Woman: Don't worry, we see this every day. It'll be ready on Thursday.
Man: Oh, I was hoping to wear it tomorrow evening. My boss is giving a dinner.
Woman: In that case, we have a same-day service. It costs six dollars more, and you can pick it up at five tomorrow.`, [
    ["What is wrong with the man's suit?", "It is too large. | It has a stain. | It has a torn sleeve. | It is missing a button.", 1, "main_idea", "n-mn", "Vết cà phê trên tay áo."],
    ["Why does the man need the suit tomorrow?", "He has a job interview. | He is going on a trip. | He will attend a dinner. | He has to return it to a friend.", 2, "detail", "nm-n", "\"My boss is giving a dinner.\""],
    ["What does the woman offer?", "A faster service | A lower price | A different suit | A free delivery", 0, "next_action", "-nmn", "\"We have a same-day service.\" Dịch vụ này đắt hơn chứ không rẻ hơn."],
  ]),
  talk("p3-93", `
Woman: Have you chosen a name for the new restaurant yet, Marcel?
Man: I've got it down to two. The Blue Door, or Marcel's.
Woman: Well, the door is blue. But so is the door of the dentist next to you.
Man: Really? I never noticed. Then maybe I should use my own name.
Woman: It's friendly, and people in this neighborhood already know you from the market.
Man: You're right. I'll order the sign this afternoon. Do you still have the number of that painter?
Woman: Somewhere in my phone. Give me a second.`, [
    ["What are the speakers discussing?", "What to call a business | What color to paint a door | Where to open a market | When to see a dentist", 0, "main_idea", "-mmm", "Chọn tên cho nhà hàng mới."],
    ["What does the woman imply about \"The Blue Door\"?", "It is easy to remember. | It is too long for a sign. | It could confuse people. | It is already being used.", 2, "inference", "nn-n", "Cửa phòng nha sĩ bên cạnh cũng màu xanh.", 2],
    ["What will the woman do next?", "Paint a sign | Go to the market | Call the dentist next door | Look for a telephone number", 3, "next_action", "mmm-", "\"Somewhere in my phone. Give me a second.\""],
  ]),
  talk("p3-94", `
Man: Excuse me, how do I borrow one of these bicycles?
Woman: You need the city's application on your phone. Then you hold it over the lock, and it opens.
Man: My phone's battery is dead, I'm afraid. Is there another way?
Woman: You can also use a card. The machine is on the other side of the fountain. The first half hour is free.
Man: Great. I only need to get to the harbor.
Woman: That's ten minutes from here. Just be sure to lock the bicycle at a station when you've finished. Otherwise, they keep charging you.`, [
    ["What does the man want to do?", "Buy a phone | Repair a lock | Rent a bicycle | Visit a fountain", 2, "main_idea", "mm-m", "\"How do I borrow one of these bicycles?\""],
    ["What problem does the man have?", "His phone is not working. | He has lost his card. | He does not know the city. | The machine is broken.", 0, "detail", "-mnm", "Điện thoại hết pin nên không dùng được ứng dụng."],
    ["What does the woman warn the man about?", "Riding near the harbor | Forgetting to lock the bicycle | Losing his way in the city center | Arriving after dark", 1, "detail", "m-nn", "Không khóa xe ở trạm thì vẫn bị tính tiền."],
  ]),
  talk("p3-95", `
Woman: Julian, the photographs for the catalog are beautiful, but we have a problem. The bags look brown.
Man: Aren't they brown?
Woman: They're dark red! It's the main color of our winter collection.
Man: Oh dear. It must've been the light in the studio. I can correct it on the computer. How soon do you need them?
Woman: The catalog goes to the printer tomorrow at noon.
Man: There are sixty pictures. If I start now, I'll have them all done by the morning.
Woman: You're a hero. I'll order you a pizza.`, [
    ["What is wrong with the photographs?", "They are not sharp enough. | The colors are not correct. | Some of them are missing. | They show the wrong bags.", 1, "main_idea", "n-nm", "Túi màu đỏ sẫm mà ảnh lên thành nâu."],
    ["What does the man think caused the problem?", "The camera | The printer | The computer | The lighting", 3, "detail", "nmm-", "\"It must've been the light in the studio.\""],
    ["What does the man imply about his plans for tonight?", "He will work late. | He will go out for dinner. | He will visit the printer. | He will take more pictures.", 0, "inference", "-mmm", "\"If I start now, I'll have them all done by the morning.\"", 2],
  ]),
  talk("p3-96", `
Man: Thanks for calling back, Professor Adler. We'd love to have you on our radio program next week.
Woman: I'm flattered. What's the subject?
Man: Sleep. Specifically, why so many people can't.
Woman: Well, that's what I've studied for twenty years. Would I need to come to the studio? I'm in Geneva until Thursday.
Man: Not at all. We can do it by telephone. It's live, though, at ten past seven in the morning.
Woman: Ten past seven? So you want me to talk about sleep when I'd rather be asleep.
Man: I promise that we'll keep it to eight minutes.`, [
    ["Why did the man contact the woman?", "To invite her onto a program | To ask her to teach a course | To arrange a trip to Geneva | To complain about a noise", 0, "main_idea", "-mmn", "\"We'd love to have you on our radio program next week.\""],
    ["What is the woman an expert on?", "Radio | Travel | Languages | Sleep", 3, "detail", "mnn-", "\"That's what I've studied for twenty years.\""],
    ["What does the woman joke about?", "The size of the studio | The length of the interview | The early hour | The cost of the call", 2, "inference", "nm-n", "Nói về giấc ngủ vào lúc bà chỉ muốn ngủ."],
  ]),
  talk("p3-97", `
Woman: Good afternoon. My company is having a table at the job fair next month, and I need something to put on it.
Man: What did you have in mind? Pens are always popular.
Woman: Everybody gives away pens. I'd like something that people will actually keep.
Man: How about these small notebooks? The cover's made from old maps, so every one is different.
Woman: Oh, I love those. We're a travel company, so they'd be perfect! Could you print our name on the back?
Man: Of course. How many would you like? They're cheaper if you order two hundred or more.
Woman: Two hundred, then.`, [
    ["What is the woman preparing for?", "A trip abroad | A job fair | A company party | An art class", 1, "main_idea", "n-nn", "Công ty có bàn ở hội chợ việc làm."],
    ["Why does the woman NOT want pens?", "They are too common. | They are too expensive. | They break easily. | They are hard to print on.", 0, "detail", "-nnn", "\"Everybody gives away pens.\""],
    ["What is special about the notebooks?", "They are waterproof. | They fit in a pocket. | They are made of recycled plastic. | Each one looks different.", 3, "detail", "nnn-", "Bìa làm từ bản đồ cũ nên không cuốn nào giống cuốn nào."],
  ]),
  talk("p3-98", `
Man: Let's talk about the school garden. The parents have given us six hundred dollars.
Woman: Fantastic. I think we should buy fruit trees.
Woman 2: But apples take years to grow. The children who plant them will have left by then.
Man: That's true. What about vegetables? They could eat what they grow the same summer.
Woman 2: Who'll water them in July? The school's empty.
Woman: My husband and I live across the road. We could do it, as long as somebody helps us at weekends.
Man: I'll put a list on the door of the teachers' room. I'm sure that people will sign up.`, [
    ["What is the conversation mainly about?", "How to use some money | Where to go on vacation | How to raise money | What to serve for lunch", 0, "main_idea", "-nmn", "Bàn cách dùng 600 đô la cho vườn trường."],
    ["What does the second woman say about fruit trees?", "They need too much water. | They cost more than vegetables. | They are too slow to grow. | They are dangerous for children.", 2, "detail", "mm-n", "\"Apples take years to grow.\""],
    ["What will the man do?", "Water some plants | Speak with the parents | Buy some apples | Ask for volunteers", 3, "next_action", "mmm-", "Dán danh sách để mọi người đăng ký giúp cuối tuần."],
  ]),
  talk("p3-99", `
Woman: Mr. Tanaka, I'm calling about the sofa you ordered. It's ready, and we can bring it on Saturday morning.
Man: Wonderful. What time, roughly?
Woman: Between eight and ten. Could I ask you something? Is there an elevator in your building?
Man: There is, but it's tiny. I live on the fourth floor.
Woman: The sofa's two meters twenty long. I don't think it'll fit.
Man: Can your men use the stairs?
Woman: They can, but we charge forty dollars for anything above the second floor. I'm sorry, I should have mentioned that when you placed the order.
Man: That's all right. It's better than sleeping on the floor.`, [
    ["What is the purpose of the call?", "To cancel an order | To describe a new sofa | To arrange a delivery | To rent an apartment", 2, "main_idea", "nm-n", "Báo sofa đã xong và hẹn giao sáng thứ Bảy."],
    ["Why does the woman ask about an elevator?", "Her knee hurts. | The item is large. | The stairs are being cleaned. | The building is very old.", 1, "inference", "n-mn", "Sofa dài hai mét hai, sợ không vừa thang máy."],
    ["What does the woman apologize for?", "Not mentioning an extra cost | Arriving late | Sending a sofa in the wrong color | Calling so early", 0, "detail", "-nnn", "\"I should have mentioned that when you placed the order.\""],
  ]),
  talk("p3-100", `
Man: How's the speech for the retirement party going?
Woman: Terribly. I've written three pages about Oskar, and they're all boring. He started in 1989, he moved to the second floor, and so on.
Man: Did you mention the goat?
Woman: What goat?
Man: You don't know about the goat? Ask anyone in the workshop. Better still, ask Oskar's wife. She has photographs.
Woman: Photographs! Do you have her number?
Man: I'll send it to you. And keep it short. The best speeches are over before the soup gets cold.`, [
    ["What is the woman trying to do?", "Plan a menu | Prepare a speech | Move to a new office | Buy a present", 1, "main_idea", "m-mn", "Cô viết bài phát biểu cho tiệc nghỉ hưu của Oskar."],
    ["Why does the man mention a goat?", "He is thinking of buying one. | It lives somewhere near the old workshop. | It would make the speech more interesting. | It is part of the menu.", 2, "inference", "nm-m", "Bài đang chán, chuyện con dê sẽ làm nó thú vị hơn.", 2],
    ["What will the man send to the woman?", "Some photographs | An old speech | A recipe for soup | Some contact information", 3, "next_action", "mmm-", "Anh gửi số điện thoại của vợ Oskar."],
  ]),
  talk("p3-101", `
Woman: Welcome to Harbor Kayaks. Have you been out on the water before?
Man: Once, on a lake. My son hasn't, though. He's eleven.
Woman: Then I'd keep out of the open sea today. The wind is getting stronger. Let me show you the map. There are four routes, and I'd take one that stays inside the bay.
Man: He'd love to see some seals. Is that possible inside the bay?
Woman: You're in luck. There's a small island on one of them, and they lie there all afternoon.
Man: Perfect. How long does it take?
Woman: About two hours. Please don't go too close. They look sweet, but they bite.`, [
    ["What does the woman say about the weather?", "It is becoming windier. | It will rain soon. | It is too hot to go out. | It is perfect for swimming.", 0, "detail", "-nnn", "\"The wind is getting stronger.\""],
    ["Look at the graphic. Which route will the man most likely take?", "The Red Route | The Blue Route | The Green Route | The Yellow Route", 2, "graphic", "mm-m", "Phải ở trong vịnh và có đảo hải cẩu: tuyến xanh lá.", 3],
    ["What does the woman warn the man about?", "Losing the map | Sharp rocks | Coming back after dark | Getting near some animals", 3, "detail", "mnn-", "\"Please don't go too close ... they bite.\""],
  ], "Kayak Routes\nRed: inside the bay, old bridge\nBlue: open sea, lighthouse\nGreen: inside the bay, Seal Island\nYellow: open sea, sea caves"),
  talk("p3-102", `
Man: Good morning. I've got an appointment with Ms. Osei at ten, but I'm a little early.
Woman: Good morning. She's still in a meeting. Can I get you a coffee while you wait?
Man: No, thanks. Actually, I also have to drop off a package for the design team. Where would I find them?
Woman: They've just changed floors. The board behind you hasn't been updated, I'm afraid. They've switched places with accounting.
Man: So I look for accounting on the board, and that's where design is?
Woman: Exactly. Take the elevator on the left. The other one's being cleaned.`, [
    ["Why is the man waiting?", "His appointment has not started. | The elevator is slow. | A package has not been delivered. | His coffee is not ready.", 0, "detail", "-mmm", "Anh đến sớm, cô Osei còn đang họp."],
    ["Look at the graphic. On which floor is the design team now?", "The first floor | The second floor | The fourth floor | The fifth floor", 1, "graphic", "m-mm", "Phòng thiết kế đổi chỗ với kế toán, mà bảng ghi kế toán ở tầng hai.", 3],
    ["What does the woman say about one of the elevators?", "It goes only to the third floor. | It is for staff only. | It is out of use at the moment. | It is on the right side of the lobby.", 2, "detail", "nn-m", "\"The other one's being cleaned.\""],
  ], "Building Directory\nFifth floor: Design\nFourth floor: Sales\nThird floor: Meeting rooms\nSecond floor: Accounting\nFirst floor: Reception"),
  talk("p3-103", `
Woman: I'd like to send my nephew some money for his graduation. He's in Canada.
Man: Congratulations to him. We have several ways of doing that. This table shows how long each one takes.
Woman: The ceremony's on Friday, and today's already Wednesday. So it has to be there by tomorrow night at the latest.
Man: Then you have two choices. The fastest one costs quite a bit more, though, and I don't think you need it.
Woman: No, one day is quick enough. Do I need his address?
Man: Just his full name and his account number. And I'll need to see your passport, please.`, [
    ["What is the woman's nephew celebrating?", "A wedding | A birthday | A new job | A graduation", 3, "detail", "nnn-", "\"I'd like to send my nephew some money for his graduation.\""],
    ["Look at the graphic. How much will the woman most likely pay?", "$5 | $12 | $25 | $40", 1, "graphic", "m-mm", "Cô chọn loại một ngày: 12 đô la, không cần loại nhanh nhất.", 2],
    ["What does the man ask the woman to show him?", "Her passport | Her address | A photograph | An account number", 0, "next_action", "-mnm", "\"I'll need to see your passport, please.\""],
  ], "Sending Money Abroad\nStandard (3–5 days): $5\nNext day: $12\nWithin one hour: $25\nCash pick-up (2 days): $9"),
  talk("p3-104", `
Man: Did you see that the museum is looking for people to help in the evenings?
Woman: I did, but I thought that you needed a degree in history.
Man: Not for all of the jobs. Look, here's the list. This one's just checking tickets.
Woman: I'd rather do something where I can talk to people. My English is good, and I speak some Korean.
Man: Then what about this? You'd be helping visitors to find things, and it's only two evenings a week.
Woman: That sounds perfect. Mondays and Wednesdays are free for me anyway. How do I apply?
Man: By e-mail, before the end of the month.`, [
    ["What had the woman believed about the jobs?", "They were only for students. | They were in the morning. | They required a degree. | They had already been filled.", 2, "detail", "nn-n", "\"I thought that you needed a degree in history.\""],
    ["Look at the graphic. Which job will the woman most likely apply for?", "Information desk | Ticket check | Museum shop | Night guard", 0, "graphic", "-mmm", "Giúp khách, hai buổi tối, thứ Hai và thứ Tư: quầy thông tin.", 2],
    ["How should the woman apply?", "In person | By telephone | On a Web site | By e-mail", 3, "detail", "nnn-", "\"By e-mail, before the end of the month.\""],
  ], "Evening Jobs\nInformation desk: Mon., Wed.\nTicket check: Tue., Thu., Fri.\nMuseum shop: Sat., Sun.\nNight guard: every night"),

  // ---------- Part 4 ----------
  talk("p4-71", `
Woman: Good evening, ladies and gentlemen. Before the film begins, I'd like to say a few words. This is the last night of our festival, and we've had more visitors than ever, over nine thousand. That wouldn't have been possible without our volunteers. Would you please stand up? Thank you. Now, the film you're about to see was made with a telephone, a borrowed car and four hundred dollars. The director is here tonight, and she'll answer your questions afterward. She has asked me to tell you that the dog is fine. You'll understand later.`, [
    ["What event is taking place?", "A film festival | A charity dinner | A car show | A telephone sale", 0, "place_role", "-nmm", "\"This is the last night of our festival\", ngay trước buổi chiếu phim."],
    ["What does the speaker say about the film?", "It won a prize. | It is very long. | It was made for little money. | It is about a film festival.", 2, "detail", "nn-m", "Bốn trăm đô la, một chiếc điện thoại và một chiếc xe mượn."],
    ["What will happen after the film?", "A dog will be shown. | Food will be served. | Prizes will be given to volunteers. | The audience can ask questions.", 3, "next_action", "mnm-", "\"The director ... will answer your questions afterward.\""],
  ]),
  talk("p4-72", `
Man: Hello, Ms. Farouk. This is Leonard from City Bank. Something strange happened with your card last night. At about four o'clock, somebody tried to buy eleven coffee machines in Portugal. We didn't think that it was you, so we've stopped the payment. Your money is safe. However, your card no longer works. We've already mailed you a new card, and you should have it by Thursday. If it was you, please call us back, and we'll be happy to put the order through. My number is on the back of your card.`, [
    ["Why was the payment stopped?", "The bank was closed. | It seemed suspicious. | There was not enough money. | The shop had made a mistake.", 1, "main_idea", "m-nn", "Khoảng bốn giờ sáng có người mua mười một máy pha cà phê ở Bồ Đào Nha."],
    ["What will Ms. Farouk receive by Thursday?", "A coffee machine | A bill | A new card | A letter of apology", 2, "detail", "mn-n", "\"We've already mailed you a new card.\""],
    ["When should Ms. Farouk call the speaker?", "If she made the order herself | If she loses her card | If she travels to Portugal | If the money does not arrive", 0, "detail", "-mmn", "\"If it was you, please call us back.\""],
  ]),
  talk("p4-73", `
Woman: Is there a room in your house where nobody wants to sit? For most people, it's the one with the wrong light. At Glow, we don't just sell lamps. We lend them to you. Tell us about your room, and we'll send you three lamps that we think will suit it. Live with them for two weeks. Keep the one you love, and send back the others in the same box. Delivery is free in both directions. We've been doing this for six years, and only one lamp has ever come back broken. It was a cat.`, [
    ["What is being advertised?", "A cleaning service | A furniture store | A pet shop | A lamp company", 3, "main_idea", "nmm-", "Cho mượn đèn dùng thử hai tuần."],
    ["What can customers do for two weeks?", "Try out some products | Visit a showroom | Take a free course | Change the size of a room", 0, "detail", "-nnm", "\"Live with them for two weeks.\""],
    ["Why does the speaker mention a cat?", "To describe a lamp's shape | To explain how an item was damaged | To advertise a new product for pets | To thank a customer", 1, "inference", "n-mm", "Chiếc đèn duy nhất bị vỡ là do một con mèo.", 2],
  ]),
  talk("p4-74", `
Man: Good morning, team. As you know, we've had the same lunch menu for five years. Last month, we asked our customers what they would change. The answer wasn't the food. It was the wait. People have forty-five minutes for lunch, and they spend twenty of them looking at an empty table. So from Monday, we'll have a short menu of four dishes that can be on the table in eight minutes. The long menu will still be there in the evening. Chef Ramona is cooking all four right now, so come and taste them, and please be honest. She can take it.`, [
    ["What did the customers complain about?", "The taste of the food | The time it takes to be served | The high prices at lunchtime | The number of tables", 1, "detail", "m-nm", "\"It was the wait.\""],
    ["What will change on Monday?", "The restaurant will open earlier. | A new chef will start. | The evening menu will be shorter. | A quicker lunch will be offered.", 3, "main_idea", "nmm-", "Bốn món có thể dọn ra trong tám phút."],
    ["What does the speaker ask the listeners to do?", "Give their opinion of some dishes | Cook a meal | Talk to more of the customers | Clean the tables", 0, "next_action", "-mmm", "\"Come and taste them, and please be honest.\""],
  ]),
  talk("p4-75", `
Woman: You're listening to Morning Mail. This week, we asked you about the best present you ever received. Hundreds of you wrote to us. Tomas got a boat, but he lives in the desert. Aisha was given a jar with three hundred and sixty-five small notes from her students, one for every day of the year. My favorite came from Edwin, who is eighty. For his seventh birthday, his brother gave him a stone and told him it was from the moon. He still has it. After the news, we'll call Edwin and ask him whether he ever found out the truth.`, [
    ["What is the topic of the program?", "Traveling in the desert | Learning about the moon | Memorable gifts | Letters from students", 2, "main_idea", "mm-m", "\"The best present you ever received.\""],
    ["What did Aisha receive?", "A collection of messages | A small boat | A stone | A large jar of candy", 0, "detail", "-mmn", "Lọ có 365 mẩu giấy của học trò."],
    ["What will happen after the news?", "A song will be played. | A listener will be interviewed. | A prize will be announced. | A new topic will be chosen.", 1, "next_action", "n-nn", "\"We'll call Edwin and ask him ...\""],
  ]),
  talk("p4-76", `
Man: I'd like to thank the council for hearing me tonight. My name is Bernard, and I've lived on Chapel Lane since I was born. You're planning to put a parking area where the old orchard is. I understand that people need to park. But I've counted the cars behind the town hall every evening this month. There are ninety spaces, and there are never more than thirty cars. The sign that points to it fell down two years ago. So before we cut down forty apple trees, perhaps we could spend twenty dollars on a new sign.`, [
    ["What is the speaker trying to do?", "Prevent a plan from going ahead | Sell some land | Win an election | Ask for a much larger parking area", 0, "main_idea", "-nnm", "Ông không muốn chặt vườn táo để làm bãi đỗ xe."],
    ["What did the speaker do this month?", "He repaired a sign. | He planted some trees. | He moved to Chapel Lane. | He counted some cars.", 3, "detail", "mmm-", "\"I've counted the cars behind the town hall every evening this month.\""],
    ["What does the speaker say about the parking area behind the town hall?", "It is too expensive. | It is often empty. | It is closed at night. | It is far from the center.", 1, "detail", "n-nn", "Chín mươi chỗ mà không bao giờ quá ba mươi xe."],
  ]),
  talk("p4-77", `
Woman: Welcome to your first painting class. I can see that some of you are nervous, so let me tell you a secret. There's no paint on the tables, because we won't be using any today. We're going to look. Each of you has an egg. For the next twenty minutes, I'd like you to draw it with a pencil. It's white, it's simple, and it's one of the hardest things in the world to draw. When you've finished, we'll put all the drawings on the wall and see how many different eggs we have. After that, you may eat it. They're boiled.`, [
    ["What will the listeners do first?", "Mix some paint | Draw an object | Cook a meal | Look at famous pictures", 1, "next_action", "m-nn", "Vẽ quả trứng bằng bút chì trong hai mươi phút."],
    ["What does the speaker say about the egg?", "It is difficult to draw. | It is very old. | It has been painted. | It must not be touched.", 0, "detail", "-nmn", "\"It's one of the hardest things in the world to draw.\""],
    ["What will be placed on the wall?", "A list of names | A photograph of an egg | The class schedule | The students' work", 3, "detail", "nmn-", "\"We'll put all the drawings on the wall.\""],
  ]),
  talk("p4-78", `
Man: This is a message for the parents of the Riverside swimming team. Tomorrow's race has been moved from the outdoor pool to the sports hall, because of the storm. The good news is that you'll stay dry. The bad news is that there are only two hundred seats. Each swimmer can bring two people. The doors open at nine, not eight as it says on your ticket, and the first race is at half past. Lunch will be sold in the lobby, but the line is usually long, so you may want to bring sandwiches. And please, nobody shout "faster." They know.`, [
    ["Why was the race moved?", "The pool is being repaired. | Too many tickets were sold. | The weather is expected to be bad. | The sports hall is cheaper to rent.", 2, "detail", "nm-n", "\"Because of the storm.\""],
    ["What information on the ticket is no longer correct?", "The opening time | The price | The date | The number of races", 0, "detail", "-nnm", "Vé ghi tám giờ, thật ra chín giờ mới mở cửa."],
    ["What does the speaker suggest that parents bring?", "Warm clothes | A camera | Folding chairs | Some food", 3, "next_action", "nnn-", "\"You may want to bring sandwiches.\""],
  ]),
  talk("p4-79", `
Woman: OK, everybody, here's how today will work. We have four boxes of old clothes, and we need to decide what to do with each one. Look at the list on the wall. Anything that's clean and in good condition goes to the charity shop. Things with small holes go to our repair table, where Olga and her machine are waiting. If something can't be repaired, put it with the material for cushions. The last box is for things that we find in the pockets. Last year, we found a wedding ring, nine train tickets and a tooth. Let's get started.`, [
    ["What are the listeners going to do?", "Sort some clothes | Sell some furniture | Clean a shop | Learn to sew", 0, "main_idea", "-nmm", "Phân loại bốn thùng quần áo cũ."],
    ["Look at the graphic. Where should a shirt with a small hole be put?", "In box A | In box B | In box C | In box D", 1, "graphic", "m-mm", "Đồ có lỗ nhỏ đưa sang bàn sửa: thùng B.", 2],
    ["What does the speaker say about last year?", "More people came to help. | The machine broke down. | Some unusual items were found. | A wedding was held in the hall.", 2, "detail", "nm-m", "Nhẫn cưới, vé tàu và một chiếc răng trong túi áo."],
  ], "Where Does It Go?\nBox A: charity shop\nBox B: repair table\nBox C: cushions\nBox D: things from pockets"),
  talk("p4-80", `
Man: Good afternoon. I've got the results of our little experiment. As you'll remember, we put the same chocolate bar in four different wrappers and sold them in four stores for a week. Now, I was sure that the gold one would win. My wife told me that I was wrong, and I'm sorry to say that she was right. The gold one came second. The winner was the plain brown paper with the handwritten label. People told us that it looked homemade. So that's the one we're going to use. The gold paper is very pretty, but we have nine thousand sheets of it, if anyone would like some.`, [
    ["What was the purpose of the experiment?", "To choose the best package | To compare four recipes | To find a good location | To test a new machine", 0, "main_idea", "-nmn", "Cùng một thanh sô-cô-la, bốn loại giấy gói."],
    ["Look at the graphic. How many bars in the winning wrapper were sold?", "140 | 215 | 260 | 390", 3, "graphic", "mmm-", "Loại thắng là giấy nâu có nhãn viết tay: 390 thanh.", 2],
    ["What does the speaker imply about the gold paper?", "It was made by his wife. | It is cheaper than the brown paper. | The company has too much of it. | It will be used next year.", 2, "inference", "mn-n", "\"We have nine thousand sheets of it, if anyone would like some.\"", 2],
  ], "Bars Sold in One Week\nBlue plastic: 140\nRed paper: 215\nGold paper: 260\nBrown paper, handwritten label: 390"),
];
