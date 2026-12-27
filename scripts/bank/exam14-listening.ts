import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười bốn: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam14Part1 = [
  creditedPhoto("79", "81", ["They're folding up some chairs.", "They're writing on a whiteboard.", "One of the women is opening the door.", "Some people are sitting around a table."], 3, "people_things", 1,
    "Mọi người ngồi quanh bàn trắng. Bảng đã có chữ nhưng không ai đang viết, cửa đang đóng."),
  creditedPhoto("80", "82", ["He's wearing headphones.", "He's packing up a drum set.", "He's adjusting a light.", "He's signing a document."], 0, "one_person", 1,
    "Người đàn ông đeo tai nghe trước micro. Trống ở phía sau, anh không cất trống."),
  creditedPhoto("81", "83", ["Passengers are getting into a bus.", "A driver is washing a car.", "Some taxis are on a street.", "The road is blocked by a fallen tree."], 2, "things", 1,
    "Vài chiếc taxi màu vàng trên phố. Không thấy ai rửa xe hay lên xe buýt."),
  creditedPhoto("82", "84", ["They're setting a dining table.", "They're standing by a stove.", "One of the men is putting on an apron.", "Some plates are being washed."], 1, "people_things", 1,
    "Hai người đàn ông đứng cạnh bếp đang nấu ăn. Một người vắt khăn trên vai, không phải mặc tạp dề."),
  creditedPhoto("83", "85", ["A sofa has been placed near a window.", "A curtain is hanging in front of a window.", "Some cushions are piled on the floor.", "A lamp is standing beside a sofa."], 0, "things", 2,
    "Ghế sofa đặt gần cửa sổ. Phòng không có rèm, gối hay đèn."),
  creditedPhoto("84", "86", ["Workers are repairing a staircase.", "Some people are leaning on a railing.", "The steps are covered with a carpet.", "A metal railing runs along the stairs."], 3, "things", 2,
    "Cầu thang nhìn từ trên xuống, có lan can sắt chạy dọc theo. Không có người và không trải thảm."),
];

export const exam14Part2 = [
  p2("p2-326", "When will the new uniforms be delivered?", ["Navy blue with white buttons.", "Some time next week.", "To the main warehouse."], 1, ["wh_when"],
    "Hỏi khi nào giao. (A) nói màu sắc, (C) trả lời nơi giao."),
  p2("p2-327", "Where did you hear about our company?", ["It isn't very far from here.", "For almost three years.", "From a former colleague."], 2, ["wh_where"],
    "Nghe từ đồng nghiệp cũ. (A) dùng \"here\" đồng âm với \"hear\"."),
  p2("p2-328", "Who's in charge of the front desk today?", ["Julian, until four.", "It's charging at the moment.", "In front of the building."], 0, ["wh_who"],
    "Nêu tên người trực. (B) dùng \"charging\" với nghĩa sạc pin."),
  p2("p2-329", "Why is the cafeteria closed?", ["A cup of tea, please.", "The kitchen is being renovated.", "It's very close to the elevator."], 1, ["wh_why"],
    "Nêu lý do. (C) dùng \"close\" với nghĩa gần."),
  p2("p2-330", "How would you like to pay?", ["Yes, I'd like that.", "Every second Friday, I think.", "By card, if possible."], 2, ["wh_how"],
    "Hỏi cách trả tiền. (B) liên tưởng \"pay\" với ngày trả lương."),
  p2("p2-331", "What's the quickest way to the airport?", ["Take the express train.", "He's rather quick at math.", "At least two hours before."], 0, ["wh_what"],
    "Chỉ cách đi nhanh nhất. (B) dùng \"quick\" với nghĩa tính nhanh."),
  p2("p2-332", "Did you book the restaurant for tonight?", ["The book was fantastic.", "They were full, unfortunately.", "I'd rather rest for a little while."], 1, ["yes_no", "indirect_answer"],
    "Nhà hàng kín chỗ, tức là chưa đặt được. (C) dùng \"rest\" gần âm với \"restaurant\"."),
  p2("p2-333", "Do you want to walk or take a taxi?", ["Yes, let's do that.", "The tax was included in the price.", "It's such a lovely evening."], 2, ["choice_question", "indirect_answer"],
    "Buổi tối đẹp, ngụ ý muốn đi bộ. (B) dùng \"tax\" gần âm với \"taxi\"."),
  p2("p2-334", "Aren't these samples for Ms. Haruki?", ["Yes, she'll pick them up at noon.", "It's a very simple answer.", "I've met her twice before, I believe."], 0, ["negative_question"],
    "Đúng, trưa cô ấy đến lấy. (B) dùng \"simple\" gần âm với \"samples\"."),
  p2("p2-335", "The projector isn't working again.", ["We'll work on the project later.", "Then we'll have to use the whiteboard.", "He works in the evening."], 1, ["statement"],
    "Nêu cách thay thế. (A) dùng \"project\" gần âm với \"projector\"."),
  p2("p2-336", "Could you feed my fish while I'm away?", ["I'll have the fish, please.", "It's a long way from here.", "Sure, just show me which ones."], 2, ["request_offer"],
    "Nhận lời giúp. (B) dùng \"way\" gần âm với \"away\"."),
  p2("p2-337", "You haven't seen my car keys, have you?", ["They're under your newspaper.", "He's a key member of the team.", "I'll see you tomorrow."], 0, ["tag_question", "indirect_answer"],
    "Chìa khóa ở dưới tờ báo. (B) dùng \"key\" với nghĩa chủ chốt."),
  p2("p2-338", "How long have you worked with Priscilla?", ["It's a meter and a half long.", "Since we opened the Dublin office.", "She lives near the harbor."], 1, ["wh_how"],
    "Hỏi khoảng thời gian. (A) hiểu \"how long\" là độ dài."),
  p2("p2-339", "What did the landlord say about the roof?", ["The room is on the left.", "Four hundred and fifty dollars a month.", "He'll have it fixed this week."], 2, ["wh_what"],
    "Thuật lại lời chủ nhà. (A) dùng \"room\" gần âm với \"roof\"."),
  p2("p2-340", "Shall I open a window?", ["Please do. It's very warm.", "It opens at ten on Sundays.", "The wind was too strong."], 0, ["request_offer"],
    "Đồng ý. (C) dùng \"wind\" gần âm với \"window\"."),
  p2("p2-341", "Which entrance should I use?", ["He used to be an actor.", "The one facing the park.", "The entrance fee is six dollars."], 1, ["wh_what"],
    "Chỉ lối vào. (C) lặp từ \"entrance\" nhưng nói về tiền vé."),
  p2("p2-342", "I'd like to speak to the manager, please.", ["She speaks five languages.", "We managed to finish quite early, actually.", "I'm afraid she's in a meeting."], 2, ["statement"],
    "Quản lý đang họp. (B) dùng \"managed\" cùng gốc với \"manager\"."),
  p2("p2-343", "When's the best time to visit Lisbon?", ["Spring, before the crowds arrive.", "I've been there at least four or five times.", "By plane, from Brussels."], 0, ["wh_when"],
    "Gợi ý mùa xuân. (B) dùng \"times\" với nghĩa số lần."),
  p2("p2-344", "Has anyone fed the office cat?", ["It's sitting on the printer.", "Not that I know of.", "I'm fed up with this traffic."], 1, ["yes_no"],
    "Theo tôi biết thì chưa. (C) dùng \"fed up\" lặp âm với \"fed\"."),
  p2("p2-345", "Why don't you try the blue one on?", ["Because it was too loud.", "The sky is very clear today.", "It isn't really my color."], 2, ["request_offer", "indirect_answer"],
    "Từ chối vì không hợp màu. (B) liên tưởng \"blue\" với bầu trời."),
  p2("p2-346", "Where should I put the empty boxes?", ["There's a pile behind the door.", "About twenty or twenty-five of them.", "It's half empty already."], 0, ["wh_where"],
    "Chỉ chỗ để thùng. (C) lặp từ \"empty\"."),
  p2("p2-347", "Is the price per person or for the whole group?", ["There were nine or ten of us.", "It's for everyone together.", "She's a very nice person."], 1, ["choice_question"],
    "Giá cho cả nhóm. (C) lặp từ \"person\"."),
  p2("p2-348", "How come the lights are still on?", ["He's coming on Thursday.", "It's much lighter than it looks.", "Someone must have forgotten."], 2, ["wh_why"],
    "Có ai quên tắt. (B) dùng \"lighter\" với nghĩa nhẹ hơn."),
  p2("p2-349", "My flight lands at six in the morning.", ["I'll send a driver to meet you.", "It's a beautiful landscape.", "Six of them, in total."], 0, ["statement"],
    "Đề nghị cho xe đón. (B) dùng \"landscape\" gần âm với \"lands\"."),
  p2("p2-350", "Who's going to tell him the bad news?", ["In yesterday's newspaper.", "I was hoping you would.", "It isn't too bad, thank you."], 1, ["wh_who", "indirect_answer"],
    "Mong người hỏi sẽ nói. (A) dùng \"newspaper\" lặp âm với \"news\"."),
];

export const exam14ShortTraps = `
p1-79 aoa-
p1-80 -oaa
p1-81 aa-o
p1-82 a-aa
p1-83 -ooo
p1-84 aao-
p2-326 l-l
p2-327 st-
p2-328 -rr
p2-329 l-r
p2-330 yl-
p2-331 -rt
p2-332 r-s
p2-333 ys-
p2-334 -sl
p2-335 s-r
p2-336 rs-
p2-337 -rr
p2-338 r-l
p2-339 sl-
p2-340 -rs
p2-341 r-r
p2-342 rs-
p2-343 -rl
p2-344 l-r
p2-345 tl-
p2-346 -lr
p2-347 l-r
p2-348 rs-
p2-349 -sr
p2-350 s-r`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam14Listening = [
  // ---------- Part 3 ----------
  talk("p3-170", `
Man: Good morning, Elaine. Have you got a minute? It's about the bicycles in front of the building.
Woman: Is there a problem with them?
Man: There are too many. This morning, a woman with a stroller couldn't get past.
Woman: I noticed that, too. More people have been cycling since the subway got more expensive.
Man: We've got an empty storage room in the basement. If we built a ramp, people could keep their bikes down there.
Woman: That's a wonderful idea. They'd be dry, too. How much does a ramp cost?
Man: I don't know yet. I'll ask the carpenter who did our front door.`, [
    ["What problem does the man describe?", "Bicycles are blocking the way. | Someone's bicycle has been stolen. | The subway is often late. | The front door is damaged.", 0, "main_idea", "-nnm", "Quá nhiều xe đạp trước tòa nhà, người đẩy xe nôi không qua được."],
    ["What does the man suggest?", "Asking people to walk to work | Moving the bikes to the basement | Building a new garage | Buying tickets for the staff", 1, "detail", "n-nn", "Dùng phòng kho trống dưới hầm để xe đạp."],
    ["What will the man do next?", "Clean a storage room | Speak to the woman with the stroller | Repair the front door | Find out about a price", 3, "next_action", "mmm-", "\"I'll ask the carpenter ...\" về giá đường dốc."],
  ]),
  talk("p3-171", `
Woman: Hi, Gino. It's Rosalind from the Fig Tree. I'm calling about the tomatoes that you delivered this morning.
Man: Don't tell me that something's wrong with them.
Woman: They look beautiful, but they're as hard as stones. I can't put them in a salad tonight.
Man: I'm so sorry. The farm picked them too early because of the storm. Can you use them for soup?
Woman: I could, on Thursday. But what do I do about the salad?
Man: I have some smaller ones here that are perfectly ripe. I'll bring you three boxes before lunch, and you won't pay for those.
Woman: That's very fair. Thank you.`, [
    ["Who most likely is the woman?", "A farmer | A store cashier | A cook | A truck driver", 2, "place_role", "mn-m", "Bà cần cà chua cho món xà lách tối nay ở nhà hàng."],
    ["What is wrong with the tomatoes?", "They are not ripe. | They were damaged by the storm. | They are too expensive. | They arrived a day late.", 0, "detail", "-mnn", "\"They're as hard as stones.\""],
    ["What does the man offer to do?", "Take back the hard tomatoes | Give the woman a soup recipe | Send a bill on Thursday | Bring some vegetables for free", 3, "next_action", "nmm-", "Mang ba thùng cà chua chín, không tính tiền."],
  ]),
  talk("p3-172", `
Man: Thank you for meeting me, Ms. Abara. We loved your drawings for the first two chapters.
Woman: I'm glad. I'm a bit slower with chapter three, though. How strict is the deadline?
Man: The book has to be at the printer by the first of October. Why do you ask?
Woman: The author has changed the story. The dog is now a cat, so I'll have to draw eleven pages again.
Man: Nobody told me about that! I'll talk to him. In any case, we'll pay you for the extra pages.
Woman: Thank you. If I may choose, I'd rather have two more weeks than more money.
Man: You can have both.`, [
    ["What is the woman's profession?", "She draws pictures. | She writes books. | She works for a printer. | She trains animals.", 0, "place_role", "-mmm", "Bà vẽ tranh minh họa cho sách."],
    ["Why does the woman have to work more?", "She has lost some of her work. | Another chapter was added to the story. | A character in the story was changed. | The printer made a mistake.", 2, "detail", "nm-m", "\"The dog is now a cat.\""],
    ["What does the man agree to do?", "Remove eleven pages | Give the woman more time | Find another author | Draw the cat himself", 1, "next_action", "m-mm", "\"You can have both\": thêm hai tuần và thêm tiền."],
  ]),
  talk("p3-173", `
Woman: Front desk, this is Marta. How can I help you?
Man: Hello, I'm in room 208. I was going to take my kids swimming, but there's a sign on the door that says the pool is closed.
Woman: I'm very sorry, sir. It's being cleaned, and it'll be open again at three.
Man: Oh no. We're checking out at one, and I promised them.
Woman: I understand. There's a public pool five minutes from here. I can give you three free tickets, and I'll let you keep your room until four, so that you can shower afterwards.
Man: Really? That's fantastic. I'll come down and pick them up.`, [
    ["What is the man's complaint?", "His room has not been cleaned. | He cannot use the pool. | The water is too cold. | His children were not allowed to stay.", 1, "main_idea", "m-nm", "Hồ bơi đang đóng để dọn."],
    ["What does the woman allow the man to do?", "Leave his room later | Swim before three o'clock | Stay for another night | Bring food to the pool", 0, "detail", "-mmn", "Giữ phòng đến bốn giờ thay vì một giờ."],
    ["What will the man do next?", "Pack his bags | Take a shower | Speak to his children | Go to the front desk", 3, "next_action", "mmm-", "\"I'll come down and pick them up.\""],
  ]),
  talk("p3-174", `
Man: I've just come back from looking at our stand for the job fair. It's right next to the restrooms.
Woman: Again? We asked for a place near the entrance this year.
Man: I spoke to the organizer. She said that those places had been given to the companies that paid before March.
Woman: And we paid in April. That's my fault.
Man: It isn't all bad. At some point, everybody will walk past us.
Woman: That's one way to see it. Let's put up a big sign, then, and offer coffee. If people are waiting in line anyway, they might as well talk to us.`, [
    ["What event are the speakers preparing for?", "A sale | A concert | A job fair | An office move", 2, "detail", "nn-m", "\"Our stand for the job fair.\""],
    ["Why did the company not get a better place?", "It paid too late. | It asked for a small stand. | It did not contact the organizer. | It is a new company.", 0, "detail", "-nmn", "Trả tiền tháng Tư, sau hạn tháng Ba."],
    ["What does the woman suggest?", "Complaining to the organizer | Moving the stand closer to the entrance | Staying at home this year | Giving people something to drink", 3, "next_action", "mmn-", "Dựng biển to và mời cà phê."],
  ]),
  talk("p3-175", `
Woman: Gloria's last day is in two weeks, and we still don't have a present for her.
Man: What about flowers and a nice pen?
Woman 2: After twenty-six years? We can do better than that. She's always wanted to learn how to sail a boat.
Woman: That's true! There's a sailing school at the lake. A course for beginners is about three hundred dollars.
Man: If everybody gives ten, we'll have more than enough. There are forty of us.
Woman 2: I'll pass an envelope around. Could somebody else call the school?
Man: I'll do that. I'll ask whether she can choose the dates herself.`, [
    ["Why are the speakers buying a present?", "A colleague is having a birthday. | A colleague is leaving. | A colleague has won a race. | A colleague has moved to a lake.", 1, "main_idea", "m-mm", "\"Gloria's last day is in two weeks.\""],
    ["What do the speakers decide to give?", "Some flowers and a pen | A small boat | Swimming lessons | A sailing course", 3, "detail", "nmm-", "Khóa học lái thuyền buồm cho người mới."],
    ["What will the man do?", "Contact a school | Collect some money | Write a card | Choose the dates", 0, "next_action", "-nmn", "\"Could somebody else call the school?\" - \"I'll do that.\""],
  ]),
  talk("p3-176", `
Man: Sanne, can we find another time for the weekly call? It's at eight in the morning for you, but here in Vancouver, it's eleven at night.
Woman: I hadn't realized that it was so late for you. What would be better?
Man: If we moved it to five in the afternoon your time, it would be eight in the morning here.
Woman: That works for me, but Kenji would have to get up in the middle of the night in Osaka.
Man: Could we take turns, then? One week early, one week late?
Woman: That sounds fair. I'll ask Kenji, and then I'll change the calendar.`, [
    ["What are the speakers trying to do?", "Plan a trip to Vancouver | Find a better time for a meeting | Hire someone in Osaka | Repair a telephone line in Vancouver", 1, "main_idea", "m-mn", "Tìm giờ khác cho cuộc gọi hằng tuần."],
    ["What makes the task difficult?", "The participants live far apart. | The participants speak different languages. | One of the participants is ill. | The calendar is not working.", 0, "inference", "-nnm", "Ba người ở ba múi giờ khác nhau.", 2],
    ["What does the man suggest?", "Having two calls a week | Writing e-mails instead | Changing the time every week | Meeting without Kenji", 2, "next_action", "mn-m", "\"One week early, one week late\": luân phiên."],
  ]),
  talk("p3-177", `
Woman: Good afternoon. I run a small hotel, and I need new jackets for my staff. There are nine of them.
Man: Then you've come to the right place. Do you have a color in mind?
Woman: Dark red. But it has to be something that can go in the washing machine. The last ones had to be dry-cleaned, and it cost a fortune.
Man: In that case, I'd suggest this fabric. It's half wool, half polyester. Would you like to touch it?
Woman: Oh, that's nice and soft. How soon could you make them?
Man: If you send your staff here this week so that I can measure them, you'll have the jackets by the tenth.`, [
    ["Who most likely is the man?", "A hotel guest | A tailor | A painter | A laundry worker", 1, "place_role", "m-nm", "Ông may áo khoác và cần đo cho nhân viên."],
    ["What was the problem with the old jackets?", "They were too small. | They were the wrong color. | They were not very soft. | They were expensive to clean.", 3, "detail", "nmm-", "Phải giặt khô, tốn rất nhiều tiền."],
    ["What does the man ask the woman to do?", "Send her employees to him | Choose another fabric | Pay before the tenth | Wash all the jackets first", 0, "next_action", "-nmm", "\"If you send your staff here this week so that I can measure them ...\""],
  ]),
  talk("p3-178", `
Woman: Hi, Ravi. Did you get my message about the garden project? I sent it on Monday.
Man: You should see my inbox. I was away for a week, and I've still got two hundred to read.
Woman: Then let me tell you quickly. The city will give us five thousand dollars if we plant something for bees.
Man: Five thousand! What's the catch?
Woman: We have to hand in a drawing by Friday, and you're the only one who can draw.
Man: Friday, hmm. I could do it tomorrow night, if you bring me the measurements.
Woman: I've got them right here. And I'll bring you some dinner, too.`, [
    ["What does the man mean when he says, \"You should see my inbox\"?", "He wants the woman to answer his mail. | He has not read her message yet. | He would like to show her a project. | He is proud of his work.", 1, "speaker_intent", "n-mn", "Hộp thư còn hai trăm thư chưa đọc.", 2],
    ["What will the city pay for?", "A trip for a team | A drawing class | A garden for insects | A dinner for volunteers", 2, "detail", "nm-m", "\"If we plant something for bees.\""],
    ["What does the woman give the man?", "Some measurements | A list of plants | A check | A pencil drawing", 0, "detail", "-mmm", "\"I've got them right here.\""],
  ]),
  talk("p3-179", `
Man: Excuse me, I'm looking for a place to park my electric car. I'd like to charge it while I'm at the theater.
Woman: The charging stations used to be on the ground floor, but they've been moved. Have a look at this sign.
Man: I see. And how do I get from there to the theater?
Woman: There's an elevator that takes you straight to the lobby. But it stops running at eleven.
Man: The play ends at half past ten, so that's fine. How much does charging cost?
Woman: Four dollars an hour. Please move your car when it's full, though. Other people are often waiting.`, [
    ["Why has the man come to the area?", "To see a play | To buy a car | To repair an elevator | To meet a friend for dinner", 0, "detail", "-mmn", "\"While I'm at the theater.\""],
    ["Look at the graphic. Where will the man most likely park?", "On the ground floor | On level 1 | On level 2 | On level 3", 2, "graphic", "mn-n", "Trạm sạc nay ở tầng 2.", 2],
    ["What does the woman ask the man to do?", "Leave before eleven o'clock | Pay in advance | Use the stairs | Move his car after charging", 3, "next_action", "mnm-", "\"Please move your car when it's full.\""],
  ], "Parking Garage\nLevel 3: Monthly parking\nLevel 2: Electric cars\nLevel 1: Visitors\nGround floor: Motorcycles, bicycles"),
  talk("p3-180", `
Woman: Hi, I'd like to order some coffee for a meeting this afternoon. There'll be twenty-two of us.
Man: Our boxes come with cups, milk and sugar. Here are the sizes.
Woman: Let me think. Most people will have two coffees each, so I need about forty cups.
Man: Then I'd take this one. It's better value than two of the smaller ones, too.
Woman: All right. Will it stay hot? The meeting starts at two, but we won't have a break until half past three.
Man: It stays hot for three hours. Would you like some cookies with it? They're baked here.
Woman: Why not? Two dozen, please.`, [
    ["What is the woman preparing for?", "A birthday party | A business meeting | A coffee tasting | A baking class", 1, "detail", "m-mm", "\"Coffee for a meeting this afternoon.\""],
    ["Look at the graphic. How much will the woman pay for the coffee?", "$18 | $32 | $75 | $55", 3, "graphic", "nnm-", "Cần đủ cho khoảng bốn mươi tách: hộp lớn 55 đô la.", 2],
    ["What does the woman also order?", "Some cookies | Some cold drinks | More cups | A second box", 0, "detail", "-nmm", "\"Two dozen, please.\""],
  ], "Coffee to Go\nSmall box: 10 cups, $18\nMedium box: 20 cups, $32\nLarge box: 40 cups, $55\nParty box: 60 cups, $75"),
  talk("p3-181", `
Man: Yvonne, have you seen the plan for the new Web site? I think that we're in trouble.
Woman: Why? We finished the design last week, exactly on time.
Man: Yes, but the photographer has broken his arm. He can't start on Monday.
Woman: Oh, the poor man! Could we write the texts first, and take the pictures afterwards?
Man: That's what I was going to suggest. If we change the order of those two steps, we'll still be able to test everything in June.
Woman: Then I'd better tell the writers right away. They think that they have another month.`, [
    ["What has happened to the photographer?", "He has found another job. | He has moved away. | He has had an accident. | He has missed a deadline.", 2, "detail", "nn-m", "\"The photographer has broken his arm.\""],
    ["Look at the graphic. When will the texts most likely be written?", "In March | In April | In May | In June", 1, "graphic", "m-mm", "Đổi chỗ ảnh (tháng Tư) và bài viết (tháng Năm): bài viết làm trong tháng Tư.", 3],
    ["What will the woman do next?", "Visit the photographer | Test a Web site | Take some pictures | Inform some colleagues", 3, "next_action", "mmm-", "\"I'd better tell the writers right away.\""],
  ], "Web Site Project\nMarch: Design\nApril: Photographs\nMay: Texts\nJune: Testing"),
  talk("p3-182", `
Woman: Excuse me, my name's Ottoline Krause. I'm exhibiting my pottery here, but somebody else has already set up in my space.
Man: Let me check the plan. You're supposed to be between the wood carver and the café, aren't you?
Woman: That's right. There's a man there with leather bags.
Man: I see what's happened. He's read the plan upside down. I'll ask him to move to the other side.
Woman: He's put everything out so nicely. I feel bad about it.
Man: Don't worry. He'll be next to the entrance, so he'll sell more there. Would you like a coffee while you wait?`, [
    ["What does the woman sell?", "Wooden toys | Leather bags | Pottery | Coffee", 2, "detail", "mm-m", "\"I'm exhibiting my pottery here.\""],
    ["Look at the graphic. Which space belongs to the woman?", "Space 1 | Space 2 | Space 3 | Space 4", 3, "graphic", "nnm-", "Giữa thợ chạm gỗ (chỗ 3) và quán cà phê: chỗ 4.", 3],
    ["What does the man say about the other space?", "It is good for business. | It is smaller than hers. | It is more expensive. | It is next to the café.", 0, "detail", "-nnm", "\"He'll be next to the entrance, so he'll sell more there.\""],
  ], "Craft Market\nEntrance - Space 1 - Space 2: Jewelry - Space 3: Wood carver - Space 4 - Café"),

  // ---------- Part 4 ----------
  talk("p4-131", `
Woman: Hello, this is a message for the tenant in apartment nine. My name is Dolores, and I work for the water company. I was in your building this morning to read the meters, but you weren't at home. There are three things that you can do. You can read the meter yourself and send us the number. You can leave a key with a neighbor and tell us who it is. Or you can call me so that we can make an appointment, but only on weekdays. If we don't hear from you by the thirtieth, we'll have to estimate how much water you've used, and that's usually more expensive.`, [
    ["Why did the speaker visit the building?", "To read some meters | To repair a pipe | To deliver a water bill | To pick up a key", 0, "main_idea", "-nnm", "\"To read the meters.\""],
    ["What does the speaker offer the listener?", "A lower price | A free repair | Several choices | A new meter", 2, "detail", "mn-m", "Ba cách: tự đọc số, gửi chìa khóa, hoặc hẹn giờ."],
    ["What may happen after the thirtieth?", "The water will be turned off. | The bill may be higher. | The speaker will come back. | A neighbor will be asked for a key.", 1, "inference", "n-mm", "Ước tính thường đắt hơn."],
  ]),
  talk("p4-132", `
Man: Good evening. My guest tonight has three hundred thousand employees, and none of them has ever asked for a vacation. Freya Lindholm keeps bees on the roofs of eleven office buildings in the center of town. It started with one box on top of her own office, because she missed her grandfather's garden. Now companies call her, and she has a waiting list. The honey is given to the people who work in the buildings. Freya says that city bees are healthier than their cousins in the country, and in a moment, she'll explain why. If you have a question for her, our lines are open now.`, [
    ["What does Ms. Lindholm do?", "She manages an office building. | She plants gardens. | She looks after bees. | She sells food to companies.", 2, "main_idea", "mm-m", "Nuôi ong trên mái mười một tòa nhà văn phòng."],
    ["Who receives the honey?", "People working in the buildings | Listeners of the program | Members of Ms. Lindholm's family | Shops in the country", 0, "detail", "-nmm", "\"The honey is given to the people who work in the buildings.\""],
    ["What can listeners do?", "Visit a roof | Win a prize | Join a waiting list | Call the program", 3, "next_action", "mnm-", "\"If you have a question for her, our lines are open now.\""],
  ]),
  talk("p4-133", `
Woman: Ladies and gentlemen, the gallery will be closing in twenty minutes. Please begin to make your way to the exit on the ground floor. If you've left a coat or a bag in the cloakroom, remember to collect it, because we can't open the room again before tomorrow morning at nine. The gift shop will stay open for another half hour, and all the calendars are half price today. If you didn't manage to see everything, keep your ticket. It's valid for a second visit within seven days. Thank you for coming, and please watch the steps outside. There's some ice on them this evening.`, [
    ["What are visitors reminded to do?", "Pick up their belongings | Turn off their telephones | Buy a ticket for tomorrow | Return an audio guide", 0, "detail", "-nmn", "Lấy áo khoác, túi ở phòng gửi đồ."],
    ["What does the speaker say about the ticket?", "It includes a calendar. | It can be used again. | It is half price this evening. | It must be shown at the exit.", 1, "detail", "m-mm", "\"It's valid for a second visit within seven days.\""],
    ["What does the speaker warn visitors about?", "A closed exit | A crowded shop | A change in the opening hours | A slippery surface", 3, "detail", "mmm-", "\"There's some ice on them this evening.\""],
  ]),
  talk("p4-134", `
Man: One last point before we finish. As you know, we took out the walls two years ago, because we wanted people to talk to each other. It worked. Now everybody talks, and nobody can think. So from next Monday, the old copy room will be a quiet room. There'll be six desks, no telephones and no conversations. You don't have to reserve a place. Just go in and sit down. The only thing that I ask is that you don't leave your jacket on a chair and disappear for three hours. If it works well, we'll set up a second one on the fourth floor.`, [
    ["What problem is the speaker trying to solve?", "The copy machine is broken. | The office is too noisy. | There are not enough jackets. | Employees do not talk to each other.", 1, "main_idea", "m-nm", "\"Now everybody talks, and nobody can think.\""],
    ["What does the speaker say about the room?", "It must be booked at least a day in advance. | It is on the fourth floor. | It can be used without a reservation. | It is only for telephone calls.", 2, "detail", "nm-m", "\"You don't have to reserve a place.\""],
    ["What are the listeners asked not to do?", "Keep a seat that they are not using | Bring food into the room | Move the desks | Stay longer than three hours", 0, "detail", "-nnm", "Đừng để áo khoác giữ chỗ rồi biến mất ba tiếng."],
  ]),
  talk("p4-135", `
Woman: It's five to twelve, and somebody in your office asks the question. What shall we have for lunch? Half an hour later, you're still discussing it. Tablewise puts an end to that. Every morning at eleven, we bring a hot meal for the whole team. You can't choose, and that's the beauty of it. Our cooks do the choosing, with fresh vegetables from farms in the area. If somebody can't eat nuts, meat or milk, just tell us once, and we'll never forget it. Order for a team of ten or more, and we'll do the dishes as well. The first week costs only half.`, [
    ["What does Tablewise provide?", "Office furniture | Cooking lessons | Farm tours | Lunches for companies", 3, "main_idea", "mmm-", "Mỗi sáng mang bữa nóng đến cho cả nhóm."],
    ["What is special about the service?", "Customers do not choose the meals. | Meals are ready in five minutes. | Customers cook together. | The menu always contains some meat.", 0, "detail", "-mnm", "\"You can't choose, and that's the beauty of it.\""],
    ["What do large groups receive?", "A free first week | An extra dish for everyone | A cleaning service for the dishes | A discount on vegetables", 2, "detail", "mm-m", "\"We'll do the dishes as well\": rửa bát giúp."],
  ]),
  talk("p4-136", `
Man: Good morning from the flight deck. This is your captain, Leif Aronsen. We've reached our cruising height, and I have some good news. The winds are helping us today, so we should land in Edinburgh about twenty-five minutes early. The not-so-good news is that there may not be a gate for us yet, so we might have to wait on the ground for a little while. On the left side of the aircraft, you'll soon have a wonderful view of the fjords. If you're sitting on the right, perhaps your neighbors will let you have a look. Breakfast will be served in ten minutes.`, [
    ["Why will the plane arrive early?", "It left before the planned time. | The weather is favorable. | It is taking a shorter route. | There are few passengers.", 1, "detail", "n-nn", "\"The winds are helping us today.\""],
    ["What may happen after the landing?", "Passengers may have to wait. | Passengers may have to take a bus. | Breakfast may be served. | The plane may continue to another city.", 0, "detail", "-nmn", "Có thể chưa có cổng trống."],
    ["What does the speaker suggest to some passengers?", "Closing the window | Changing their flights | Sharing a view with others | Eating breakfast before the landing", 2, "next_action", "mn-m", "Người ngồi bên trái cho người bên phải ngắm cảnh cùng."],
  ]),
  talk("p4-137", `
Woman: Thank you all for giving up your Saturday morning. For those who are here for the first time, this is how it works. The supermarkets bring us food that they can't sell anymore, but that's still good to eat. We sort the food, and at noon, about two hundred families come to pick it up. Please check every single date. If you aren't sure about something, ask Winston, the tall man in the green apron. He's done this for fifteen years. We need four strong people for the boxes, and the rest of you can start with the bread. Oh, and please wash your hands first. The sink's behind you.`, [
    ["Who most likely are the listeners?", "Supermarket employees | Volunteers | Cooking students | Customers", 1, "place_role", "m-nm", "\"Thank you all for giving up your Saturday morning.\""],
    ["What are the listeners told to look at?", "The prices of the food | The addresses of the families | The size of the boxes | The dates on the food", 3, "detail", "nmm-", "\"Please check every single date.\""],
    ["What should the listeners do first?", "Clean their hands | Carry some boxes | Speak to Winston | Put on an apron", 0, "next_action", "-mmm", "\"Please wash your hands first.\""],
  ]),
  talk("p4-138", `
Man: And now to the prize that I look forward to most, the one for the best idea of the year. We received a hundred and six suggestions. Some were brilliant, and one was to give everybody a horse. The winner comes from the night shift in Leeds. Bernadette Okafor noticed that our trucks were driving back from Scotland empty, twice a week. She called a furniture maker in Glasgow, on her own telephone, and asked whether he needed transport. He did. Since May, that has saved us ninety thousand dollars. Bernadette, the prize is a thousand dollars. I've been told that you've already spent it on a horse.`, [
    ["What is the prize for?", "The safest driver | The longest career | The most useful suggestion | The largest number of sales", 2, "main_idea", "mn-n", "Giải cho ý tưởng hay nhất trong năm."],
    ["What did Ms. Okafor notice?", "Some trucks were not being fully used. | Some furniture was damaged. | A telephone bill was too high. | The night shift was too long.", 0, "detail", "-mmm", "Xe tải từ Scotland về không chở gì."],
    ["What does the speaker say about Ms. Okafor's idea?", "It will start in May. | It was one of two brilliant ideas. | It has cost a thousand dollars. | It has saved the company money.", 3, "detail", "mmm-", "\"That has saved us ninety thousand dollars.\""],
  ]),
  talk("p4-139", `
Woman: Good morning, hikers, and welcome to Crow Mountain. There are four trails that you can take today, and you'll find them on the board behind me. If you have small children with you, choose the shortest one. It's flat, and there's a playground at the end. For the rest of you, I'd normally recommend the lake, but a tree has fallen across the path, so that trail is closed. The best view of the valley is from the old tower. It's a steep climb, so take plenty of water. Whichever way you go, please write your name in the book here, and cross it out when you come back.`, [
    ["Look at the graphic. Which trail is best for families with small children?", "The red trail | The green trail | The blue trail | The yellow trail", 1, "graphic", "n-nn", "Đường ngắn nhất: màu xanh lá, 2 ki-lô-mét.", 2],
    ["Why is one of the trails closed?", "It is blocked by a tree. | It is under water after the rain. | It is too steep. | It is being measured.", 0, "detail", "-mmn", "\"A tree has fallen across the path.\""],
    ["What are all hikers asked to do?", "Carry a map | Stay together | Return before noon | Sign a book", 3, "next_action", "mnn-", "\"Please write your name in the book here.\""],
  ], "Crow Mountain Trails\nRed: Old Tower, 9 km\nGreen: Meadow, 2 km\nBlue: Lake, 6 km\nYellow: Waterfall, 5 km"),
  talk("p4-140", `
Man: Let's have a look at how we spent the money for last month's conference. In total, it was eighty thousand dollars, and that's exactly what we'd planned. The biggest part was the venue, as always. What surprised me is this number here. We spent more on printing than on the speakers. Two thousand people got a program with sixty pages, and we found most of them on the floor afterwards. Next year, everything will be on the telephone, and we'll have a few printed copies at the desk for anybody who asks. I'd like to use that money to invite somebody really famous. Any suggestions?`, [
    ["What does the speaker say about the total cost?", "It was as high as expected. | It was higher than last year. | It has not been calculated yet. | It was shared with another company.", 0, "detail", "-nmn", "\"That's exactly what we'd planned.\""],
    ["Look at the graphic. How much was spent on printing?", "$32,000 | $19,000 | $17,000 | $12,000", 2, "graphic", "mm-m", "In ấn tốn hơn diễn giả: 17.000 đô la.", 2],
    ["What does the speaker want to do next year?", "Find a cheaper venue | Pay for a well-known speaker | Print longer programs | Invite two thousand people", 1, "next_action", "m-mm", "\"To invite somebody really famous.\""],
  ], "Conference Costs\nVenue: $32,000\nFood: $19,000\nPrinting: $17,000\nSpeakers: $12,000"),
];
