import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ bảy: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam7Part1 = [
  creditedPhoto("37", "39", ["He is climbing out of the water.", "He is paddling a boat.", "He is repairing a wooden fence.", "He is taking off a life jacket."], 1, "one_person", 1,
    "Ông đang chèo thuyền bằng mái chèo dài. Ông vẫn mặc áo phao, còn hàng rào gỗ phía sau không ai sửa."),
  creditedPhoto("38", "40", ["He is playing a game.", "He is washing a table.", "He is hanging a lamp from the ceiling.", "He is picking up a box of tools."], 0, "one_person", 1,
    "Anh đang cúi người đánh bi-a. Đèn đã treo sẵn phía trên, không ai đang lắp."),
  creditedPhoto("39", "41", ["Some people are moving chairs into a van.", "A man is erasing a whiteboard with a cloth.", "Everyone in the room is standing up.", "Some people are listening to a speaker."], 3, "people_things", 2,
    "Mọi người ngồi nghe người đứng trước bảng nói. Có một người đàn ông đứng, nhưng những người khác đang ngồi nên \"everyone is standing\" là sai."),
  creditedPhoto("40", "42", ["Passengers are boarding a ferry from a pier.", "The deck is empty of furniture.", "People are sitting outdoors on a boat.", "A boat is being painted by workers."], 2, "people_things", 2,
    "Hành khách ngồi trên boong tàu giữa mặt nước. Trên boong có nhiều ghế, không thấy bến tàu hay thợ sơn."),
  creditedPhoto("41", "43", ["Fruit is on display in a store.", "A clerk is weighing some vegetables.", "Shopping carts are lined up outside.", "Some bananas are being peeled."], 0, "people_things", 1,
    "Chuối, dưa hấu và nhiều loại quả bày trên kệ. Không có nhân viên cân hàng hay xe đẩy xếp hàng."),
  creditedPhoto("42", "44", ["Towels are being washed in a pool.", "The umbrella has been folded up.", "Some trees are being cut down.", "Some lounge chairs are near a pool."], 3, "things", 2,
    "Ghế dài đặt cạnh hồ bơi, khăn vắt trên ghế. Chiếc ô đang mở nên \"folded up\" (gập lại) là sai."),
];

export const exam7Part2 = [
  p2("p2-151", "When does the pharmacy close tonight?", ["It's close to the hospital.", "At nine, I think.", "Twice a day after meals."], 1, ["wh_when"],
    "Hỏi giờ đóng cửa. (A) dùng \"close\" với nghĩa gần, (C) nói về cách uống thuốc."),
  p2("p2-152", "Who recommended this restaurant to you?", ["The fish is excellent here.", "Yes, I'd recommend it to anyone.", "My dentist, believe it or not."], 2, ["wh_who"],
    "Hỏi người giới thiệu. (A) nói về món ăn, (B) lặp lại \"recommend\"."),
  p2("p2-153", "Where did you put the spare key?", ["Under the blue flowerpot.", "There's no piano in here.", "Yes, I have some spare time."], 0, ["wh_where"],
    "Hỏi chỗ để chìa khóa. (C) dùng \"spare\" với nghĩa rảnh."),
  p2("p2-154", "Why are all the lights off?", ["It's quite light, only two kilos.", "They're testing the power this morning.", "Turn left at the next traffic light."], 1, ["wh_why"],
    "Nêu lý do tắt đèn. (A) dùng \"light\" với nghĩa nhẹ, (C) dùng với nghĩa đèn giao thông."),
  p2("p2-155", "How much did the repairs cost?", ["On the west coast, near Porto.", "It took them three full days.", "Less than we'd expected."], 2, ["wh_how"],
    "Hỏi chi phí. (A) dùng \"coast\" gần âm với \"cost\", (B) trả lời thời gian."),
  p2("p2-156", "Are these seats for anyone who wants them?", ["No, the front row is reserved.", "I'd like two adults and one child.", "The sheets are in the closet."], 0, ["yes_no"],
    "Hàng ghế đầu đã giữ chỗ. (C) dùng \"sheets\" gần âm với \"seats\"."),
  p2("p2-157", "What's in the box on your desk?", ["At the end of the hallway.", "Just some old photographs.", "The boxing match starts at eight."], 1, ["wh_what"],
    "Hỏi vật trong hộp. (C) dùng \"boxing\" với nghĩa đấm bốc."),
  p2("p2-158", "Would you like me to call you a taxi?", ["Yes, they called me yesterday.", "The tax form is on the table.", "Thanks, but I'd rather walk."], 2, ["request_offer"],
    "Từ chối lịch sự. (B) dùng \"tax\" gần âm với \"taxi\"."),
  p2("p2-159", "The projector isn't connecting to my laptop.", ["Did you try a different cable?", "He's a very well-connected man.", "The project is due on Friday."], 0, ["statement"],
    "Hỏi lại để tìm cách sửa. (C) dùng \"project\" gần âm với \"projector\"."),
  p2("p2-160", "Didn't you use to live in Dublin?", ["You can use it whenever you like.", "Yes, for almost six years.", "The live show starts at eight."], 1, ["negative_question"],
    "Xác nhận từng sống ở đó. (A) và (C) dùng \"use\" và \"live\" với ý khác."),
  p2("p2-161", "Which of these jackets is yours?", ["She packed it for me this morning.", "Yes, all of them are.", "The one with the red buttons."], 2, ["wh_what"],
    "Chỉ ra chiếc áo của mình. (A) dùng \"packed it\" gần âm với \"jacket\"."),
  p2("p2-162", "Should we invite the neighbors or keep it small?", ["The more people, the better.", "The bay is very wide here.", "Yes, it's a small world, isn't it?"], 0, ["choice_question"],
    "Càng đông càng vui, tức là mời hàng xóm. (C) dùng \"small\" với ý khác."),
  p2("p2-163", "You're not leaving already, are you?", ["The leaves are turning yellow.", "I have an early flight tomorrow.", "Yes, I think I'm ready to order now."], 1, ["tag_question", "indirect_answer"],
    "Giải thích vì sao phải về sớm. (C) dùng \"ready\" gần âm với \"already\"."),
  p2("p2-164", "How did you hear about this job?", ["He's been here since March.", "The working hours are quite flexible.", "Through a friend from college."], 2, ["wh_how"],
    "Hỏi biết tin bằng cách nào. (A) dùng \"here\" đồng âm với \"hear\"."),
  p2("p2-165", "Can you read what this sign says?", ["Not without my glasses.", "Sign at the bottom, please.", "It's a red one, I think."], 0, ["yes_no", "indirect_answer"],
    "Không có kính thì không đọc được. (B) dùng \"sign\" với nghĩa ký tên."),
  p2("p2-166", "I'm thinking of painting the kitchen green.", ["The chicken needs ten more minutes.", "That would look lovely with the wood.", "It's a painting by a local artist."], 1, ["statement"],
    "Khen ý tưởng. (A) dùng \"chicken\" gần âm với \"kitchen\"."),
  p2("p2-167", "When was the last time you had a vacation?", ["For two weeks, usually.", "In a small cabin by the lake.", "Longer ago than I'd like."], 2, ["wh_when", "indirect_answer"],
    "Ý nói đã lâu lắm rồi. (A) trả lời bao lâu, (B) trả lời ở đâu."),
  p2("p2-168", "Has the budget been approved yet?", ["The director is reading it now.", "I've got the proof right here.", "It was a very cheap hotel."], 0, ["yes_no", "indirect_answer"],
    "Giám đốc còn đang đọc, tức là chưa duyệt. (B) dùng \"proof\" gần âm với \"approved\"."),
  p2("p2-169", "Where can I get these pants shortened?", ["They're too long for me.", "There's a tailor on Hope Street.", "The shortest one in the picture is mine."], 1, ["wh_where"],
    "Hỏi chỗ cắt ngắn quần. (A) nói về quần nhưng không chỉ nơi nào."),
  p2("p2-170", "Why don't you sit down for a minute?", ["It only lasts for a minute.", "Because all of the chairs were wet.", "Thanks, my feet are killing me."], 2, ["request_offer"],
    "Nhận lời mời ngồi vì mỏi chân. (B) hiểu nhầm thành câu hỏi lý do."),
  p2("p2-171", "Who's going to replace Ms. Duarte?", ["They haven't told us yet.", "It's a beautiful place.", "She left at the end of May."], 0, ["wh_who", "indirect_answer"],
    "Chưa có thông tin. (B) dùng \"place\" gần âm với \"replace\"."),
  p2("p2-172", "Is it all right if I bring my dog?", ["No, it's on the left side.", "As long as he stays off the sofa.", "The documents are all here in this folder."], 1, ["request_offer"],
    "Cho phép có điều kiện. (A) hiểu \"right\" là bên phải, (C) dùng \"documents\" gần âm với \"dog\"."),
  p2("p2-173", "What kind of music do you like?", ["The musicians were very kind.", "Yes, I like it a lot.", "Mostly jazz, but almost anything."], 2, ["wh_what"],
    "Hỏi thể loại nhạc. (A) dùng \"kind\" với nghĩa tốt bụng."),
  p2("p2-174", "The line for lunch is awfully long, isn't it?", ["That's why I bring my own.", "The phone line has been busy all day.", "It's about two meters long."], 0, ["tag_question"],
    "Đồng ý bằng cách nói mình tự mang đồ ăn. (B) dùng \"line\" với nghĩa đường dây điện thoại, (C) dùng \"long\" với nghĩa chiều dài."),
  p2("p2-175", "There's a scratch on this table.", ["I'll have it at the corner table.", "We could give you a discount.", "Start again from scratch."], 1, ["statement"],
    "Người bán đề nghị giảm giá. (C) dùng \"scratch\" trong cụm \"from scratch\": làm lại từ đầu."),
];

export const exam7ShortTraps = `
p1-37 a-ad
p1-38 -aao
p1-39 aad-
p1-40 ad-a
p1-41 -aoa
p1-42 ada-
p2-151 r-l
p2-152 lr-
p2-153 -lr
p2-154 r-r
p2-155 st-
p2-156 -ls
p2-157 t-r
p2-158 rs-
p2-159 -rs
p2-160 r-r
p2-161 sy-
p2-162 -lr
p2-163 s-s
p2-164 sl-
p2-165 -rl
p2-166 s-r
p2-167 tt-
p2-168 -sl
p2-169 l-r
p2-170 rt-
p2-171 -sl
p2-172 r-s
p2-173 rr-
p2-174 -rr
p2-175 r-r`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam7Listening = [
  // ---------- Part 3 ----------
  talk("p3-79", `
Woman: Hi, I'd like to pick up a prescription for Marta Kovac.
Man: Let me check. I'm sorry, but we're out of that medicine at the moment. We'll have it tomorrow after ten.
Woman: Oh. I'm leaving for the airport at eight.
Man: I see. Our branch on Castle Street may have some. Would you like me to call them?
Woman: Yes, please. That's on my way home.
Man: Good news. They have one box left, and they'll keep it for you until seven tonight.`, [
    ["Where does the conversation take place?", "At an airport | At a pharmacy | At a doctor's office | At a post office", 1, "place_role", "m-nn", "Cô đến lấy thuốc theo đơn."],
    ["What does the woman mean when she says, \"I'm leaving for the airport at eight\"?", "She needs a taxi. | She is worried about the traffic. | She cannot come back tomorrow. | She would like to pay quickly.", 2, "speaker_intent", "nn-n", "Thuốc sau mười giờ mới có, mà tám giờ sáng cô đã đi.", 2],
    ["What will the woman probably do next?", "Go to another store | Cancel her trip | Call her doctor | Wait until ten o'clock", 0, "next_action", "-mnm", "Chi nhánh phố Castle còn một hộp và giữ cho cô đến bảy giờ tối."],
  ]),
  talk("p3-80", `
Man: Ms. Bauer? I'm Elliot, from the newspaper. Thank you for letting me visit your workshop.
Woman: My pleasure. Mind your head, the ceiling's low. So, what would you like to see?
Man: I'm curious about how you make the violins. How long does one take?
Woman: About two hundred hours. This one's been drying for a month already.
Man: And who buys them?
Woman: Students, mostly. I keep my prices down, because I remember what it was like to have no money. Would you like to try one?
Man: I'd love to, but I promise you, you'll regret it.`, [
    ["Who most likely is the man?", "A music student | A violin maker | A reporter | A builder", 2, "place_role", "mm-n", "\"I'm Elliot, from the newspaper.\""],
    ["What does the woman say about her prices?", "They have gone up recently. | They are higher for students. | They depend on the wood. | They are kept low on purpose.", 3, "detail", "nmn-", "\"I keep my prices down.\""],
    ["What does the man imply at the end?", "He cannot play the violin well. | He does not want to buy anything. | He is in a hurry to leave. | He has hurt his hand.", 0, "inference", "-nnn", "Anh nói đùa rằng nghe anh chơi thì cô sẽ hối hận.", 2],
  ]),
  talk("p3-81", `
Woman: Good morning, Lakeview Property. This is Denise.
Man: Hi, Denise. It's Hassan in 4B. There's water coming through my bathroom ceiling again.
Woman: Again? I thought the plumber fixed that in March.
Man: So did I. It started last night. I've put a bucket under it, but it's getting worse.
Woman: The apartment above you is empty this month, so I'll have to go in with my own key. I'll be there in twenty minutes.
Man: Thank you. Should I turn anything off?
Woman: Yes, turn off the light in the bathroom, just in case. And don't use it until I get there.`, [
    ["Why is the man calling?", "To rent an apartment | To report a leak | To ask for a new key | To thank a plumber", 1, "main_idea", "m-mm", "Nước nhỏ từ trần phòng tắm."],
    ["What does the woman say about the apartment upstairs?", "Nobody is living there. | It was painted in March. | It belongs to a plumber. | Its owner has complained.", 0, "detail", "-mmn", "\"The apartment above you is empty this month.\""],
    ["What does the woman tell the man to do?", "Leave the building | Empty a bucket | Call a plumber | Switch off a light", 3, "next_action", "nmm-", "\"Turn off the light in the bathroom, just in case.\""],
  ]),
  talk("p3-82", `
Man: How was the training in Oslo, Freya?
Woman: Really useful. They showed us how to run a meeting in half the time. The trick is to send everybody the questions a day before.
Man: That sounds good. Could you teach the rest of us?
Woman: I was hoping you'd ask. I've already made some slides. When's a good time?
Man: We have an hour on Friday mornings that's supposed to be for reading reports, but nobody does it.
Woman: Then let's use that. I'll need the big screen, though.
Man: I'll book the room this afternoon.`, [
    ["What did the woman learn in Oslo?", "How to make slides | How to write reports | How to shorten meetings | How to teach a language", 2, "detail", "mm-n", "\"How to run a meeting in half the time.\""],
    ["What does the man ask the woman to do?", "Share what she learned | Travel to Oslo again | Read some reports | Choose a new screen", 0, "next_action", "-mmm", "\"Could you teach the rest of us?\""],
    ["What does the man say about Friday mornings?", "The office is closed. | A guest is expected. | The meeting room is being painted then. | A period of time is not being used well.", 3, "inference", "nnn-", "Giờ dành để đọc báo cáo nhưng không ai đọc."],
  ]),
  talk("p3-83", `
Woman: Welcome back to Trailhead Outdoor. How did the tent work out?
Man: The tent was great. It rained for three days, and we stayed completely dry. But the sleeping bags were a different story.
Woman: Oh dear. Too thin?
Man: Way too thin. We wore our coats all night. The label says that they're good down to zero, but it was only five degrees.
Woman: That's not right. You're the third person to tell me this week. I'm going to take them off the shelf.
Man: So can I return them?
Woman: Of course, and I'm going to give you ten percent off a better pair.`, [
    ["What was the man happy with?", "The tent | The coats | The sleeping bags | The weather", 0, "detail", "-mmm", "\"The tent was great.\""],
    ["What problem did the man have?", "A label was missing. | He was cold at night. | His tent let in water. | He got lost for three days.", 1, "detail", "m-mm", "Túi ngủ quá mỏng nên cả đêm phải mặc áo khoác."],
    ["What will the woman do with the sleeping bags?", "Lower their price | Send them for cleaning | Put a new label on them | Stop selling them", 3, "next_action", "nnm-", "\"I'm going to take them off the shelf.\""],
  ]),
  talk("p3-84", `
Man: Thanks for staying, Imani. I wanted to ask you about the Lisbon job.
Woman: The one Carlos is leaving?
Man: Yes. He goes at the end of June, and I think you'd be perfect. You speak Portuguese, and the team there already knows you.
Woman: Wow. I don't know what to say. It's a big step. My husband has just started a business here.
Man: I understand completely. You don't have to decide today. Why don't you both fly out for a weekend and look around? The company will pay.
Woman: That's very generous. Can I let you know by Monday?
Man: Monday's fine.`, [
    ["What is the man offering the woman?", "A language course | A new position | A longer vacation | A loan for a business", 1, "main_idea", "m-nm", "Vị trí ở Lisbon mà Carlos sắp rời đi."],
    ["Why does the woman hesitate?", "She does not speak Portuguese. | She does not like flying. | Her husband has work in the city. | Her team in the office would miss her.", 2, "inference", "mn-n", "Chồng cô vừa mở công ty ở đây."],
    ["What does the man suggest?", "Making a short visit | Speaking with Carlos | Deciding immediately | Working from home", 0, "next_action", "-mmn", "\"Why don't you both fly out for a weekend and look around?\""],
  ]),
  talk("p3-85", `
Woman: Is this where we vote for the best cake?
Man: It is. There are nine of them, and you can taste as many as you like. Write the number of your favorite on this card.
Woman: They all look amazing. Who made number four?
Man: I'm not allowed to say! The names are in an envelope until five o'clock.
Woman: Fair enough. Is it true that the winner's recipe will be sold at the bakery?
Man: Yes, for the whole month of October, and part of the money goes to the children's hospital.
Woman: What a nice idea. I'd better start tasting, then.`, [
    ["What are the speakers attending?", "A birthday party | The opening of a bakery | A baking contest | A hospital visit", 2, "main_idea", "nm-m", "Mọi người nếm và bỏ phiếu cho chiếc bánh ngon nhất."],
    ["Why can the man NOT answer the woman's question?", "He has not tasted the cakes. | He arrived at the event only recently. | He has lost an envelope. | He must keep some information secret.", 3, "detail", "nnm-", "\"I'm not allowed to say!\" Tên người làm bánh được giữ kín đến năm giờ."],
    ["What will happen in October?", "A cake will be sold for charity. | A new contest will begin. | A hospital will open. | A cookbook will be published.", 0, "detail", "-nmn", "Bánh theo công thức thắng cuộc được bán, một phần tiền tặng bệnh viện nhi."],
  ]),
  talk("p3-86", `
Man: OK, let's go over the moving day one more time. The moving company gets here at seven.
Woman: I've labeled all the boxes in our department. Blue is for the second floor, and yellow is for the third.
Woman 2: What about the plants? They won't survive in the truck.
Man: Good point. Could anybody take them by car?
Woman 2: I can. I've got a van this week, actually. My sister's lending it to me.
Woman: And who's staying here to hand over the keys?
Man: I will. The owner's coming at noon to check the rooms. Once that's done, I'll join you, and lunch is on me.`, [
    ["What are the speakers planning?", "An office move | A garden project | A family visit | A truck repair", 0, "main_idea", "-mmm", "Ngày chuyển văn phòng: xe tải, thùng dán nhãn, bàn giao chìa khóa."],
    ["What will the second woman transport?", "Some boxes | Some plants | Some keys | Some lunches", 1, "detail", "m-mm", "Cây không chịu được trong xe tải nên cô chở bằng xe nhỏ."],
    ["Why will the man arrive later than the others?", "He has to return a van. | He is meeting his sister for lunch. | He must label some boxes. | He has to meet a building's owner.", 3, "detail", "mmm-", "\"The owner's coming at noon to check the rooms.\""],
  ]),
  talk("p3-87", `
Woman: Mr. Lindqvist, your report on the bridge is excellent. The mayor has read it twice.
Man: I'm relieved to hear that. I was afraid it was too technical.
Woman: Well, there is one thing. The town council meets next Thursday, and most of them aren't engineers. Could you explain it to them in ten minutes?
Man: Ten minutes? It took me four months to write.
Woman: I know. But all they really need to know is whether it's safe, and what it'll cost.
Man: It's safe for another two years, if trucks stop using it. That's the short version.
Woman: You see? You've just done it in ten seconds.`, [
    ["What is the man's profession?", "He is a mayor. | He is a truck driver. | He is an engineer. | He is a journalist.", 2, "place_role", "mm-n", "Anh viết báo cáo kỹ thuật về cây cầu; hội đồng thì \"aren't engineers\" như anh."],
    ["What does the woman ask the man to do?", "Give a short presentation | Write a second report | Repair the bridge | Read the document again", 0, "next_action", "-nmn", "\"Could you explain it to them in ten minutes?\""],
    ["What does the man say about the bridge?", "It must be closed at once. | It should not carry heavy vehicles. | It was built four months ago. | It will cost less than expected.", 1, "detail", "n-mn", "\"It's safe for another two years, if trucks stop using it.\""],
  ]),
  talk("p3-88", `
Man: Hello, I'd like to book a table for Saturday. It's for my parents' fortieth anniversary.
Woman: How lovely! How many people?
Man: There'll be sixteen of us. I looked at the menus on your Web site, and I'd like something with fish, but nothing with nuts. My niece is allergic.
Woman: Then I'd suggest this one. The dessert normally comes with almonds, but the one on this menu doesn't.
Man: Perfect. Could we bring our own cake as well?
Woman: Certainly. There's a small charge for plates, but for an anniversary, we'll forget about that.
Man: That's very kind of you.`, [
    ["What is the man organizing?", "A business lunch | A family celebration | A cooking class | A wedding for his niece", 1, "main_idea", "n-nm", "Kỷ niệm bốn mươi năm ngày cưới của cha mẹ."],
    ["Look at the graphic. Which menu will the man most likely choose?", "Menu A | Menu B | Menu C | Menu D", 2, "graphic", "mm-m", "Cần có cá và không có hạt: thực đơn C.", 3],
    ["What will the woman do for the man?", "Not charge him for something | Bake a cake | Move the date of the party | Send him a new menu", 0, "detail", "-mnm", "\"There's a small charge for plates, but ... we'll forget about that.\""],
  ], "Group Menus\nMenu A: roast chicken, chocolate cake\nMenu B: grilled salmon, almond tart\nMenu C: baked cod, lemon ice cream\nMenu D: vegetable curry, walnut pie"),
  talk("p3-89", `
Woman: Excuse me. I've been waiting for bag number 318 for half an hour. My flight was from Zurich.
Man: Let me look. The Zurich bags came out on belt four, but it was full, so the last ones were moved to another belt. Didn't you hear the announcement?
Woman: No, I was on the phone with my office.
Man: Not to worry. If you look at the screen, your flight's there twice. Try the second one.
Woman: Oh, I see it now. Is it far?
Man: It's just past the café. If your bag isn't there, come back to me, and we'll fill out a form.`, [
    ["What is the woman looking for?", "Her luggage | Her telephone | A café | A flight to Zurich", 0, "main_idea", "-mmm", "Cô chờ chiếc túi số 318."],
    ["Look at the graphic. Which belt should the woman go to?", "Belt 2 | Belt 4 | Belt 5 | Belt 7", 3, "graphic", "mmm-", "Chuyến Zurich hiện hai lần: băng 4 và băng 7. Anh bảo thử băng thứ hai.", 2],
    ["Why did the woman miss the announcement?", "She was in the café. | She arrived late. | She was making a call. | She does not speak the language.", 2, "detail", "mn-n", "\"I was on the phone with my office.\""],
  ], "Baggage Claim\nBelt 2: Madrid\nBelt 4: Zurich\nBelt 5: Cairo\nBelt 7: Zurich / Vienna"),
  talk("p3-90", `
Man: Do you have the results of the staff survey, Noriko?
Woman: Here they are. I asked everybody what would make the biggest difference to their day.
Man: I'm sure they all want more money.
Woman: That's the funny thing. Pay wasn't even in the top three. The first is flexible hours, which we're already working on.
Man: Hmm, and look at the second one. We could do something about that by next week. The storage room has two big windows. We could move the desks in there.
Woman: I like it. And the third would only cost us a few hundred dollars.
Man: Then let's do both. I'll talk to the building manager.`, [
    ["What surprised the woman about the survey?", "Few people answered it. | Pay was not a main concern. | People want to work at home. | Everyone chose the same answer.", 1, "detail", "n-nn", "\"Pay wasn't even in the top three.\""],
    ["Look at the graphic. What problem does the man want to solve by using the storage room?", "Noise | Long hours | A lack of natural light | Old chairs", 2, "graphic", "mm-m", "Mục thứ hai là ánh sáng ban ngày, và phòng kho có hai cửa sổ lớn.", 3],
    ["What will the man do next?", "Speak with a manager | Buy some chairs | Send out a new survey | Clean the storage room", 0, "next_action", "-mmn", "\"I'll talk to the building manager.\""],
  ], "What Would Help You Most?\n1. Flexible hours: 41%\n2. More daylight: 27%\n3. Better chairs: 18%\n4. Less noise: 14%"),
  talk("p3-91", `
Woman: Hi, I ordered some flowers online for my mother, but I'd like to change the card.
Man: No problem. What's the name?
Woman: Alvarez. They're going to Pine Hospital this afternoon. She's just had an operation on her knee.
Man: I hope she feels better soon. OK, I have it here. It says, "Happy Birthday, Mom."
Woman: Yes, that was last month's message. I must have clicked the wrong button. Could it say, "Get well soon, and stay off the stairs"?
Man: I like it. Anything else?
Woman: Could you make sure that they get there before visiting time ends? It's at six.
Man: They're leaving in ten minutes.`, [
    ["What mistake did the woman make?", "She ordered the wrong flowers. | She gave an old address. | She paid for the order twice. | She sent an incorrect message.", 3, "main_idea", "mnn-", "Thiệp ghi chúc mừng sinh nhật thay vì chúc mau khỏe."],
    ["What is indicated about the woman's mother?", "She works as a nurse at a hospital. | She is recovering from surgery. | It is her birthday today. | She sells flowers.", 1, "inference", "m-mm", "\"She's just had an operation on her knee.\""],
    ["What does the man say about the delivery?", "It will leave soon. | It will arrive at six. | It costs extra. | It has already been made.", 0, "detail", "-mnn", "\"They're leaving in ten minutes.\""],
  ]),

  // ---------- Part 4 ----------
  talk("p4-61", `
Man: Good morning, everyone, and welcome to the Harbor Market. My name's Silvio, and I'll be your guide for the next two hours. We'll begin with the fish, because the best of it is gone by nine. After that, we'll taste some cheese that's been sitting in a cave for a year. I promise that it's better than it sounds. Two things before we go. The floor is wet, so watch your step. And if you'd like to buy something, ask me first. I know every seller here, and I can usually get you a better price.`, [
    ["Why does the tour begin with the fish?", "It is close to the entrance. | It is the guide's favorite. | It has to be tasted first. | It sells out early.", 3, "detail", "nnm-", "\"The best of it is gone by nine.\""],
    ["What does the speaker warn listeners about?", "High prices | A slippery floor | A strong smell of fish | Crowded streets", 1, "detail", "m-nn", "\"The floor is wet, so watch your step.\""],
    ["What does the speaker offer to do?", "Help people get a lower price | Carry their bags to the station | Cook some fish | Show them a cave", 0, "next_action", "-nmm", "\"I can usually get you a better price.\""],
  ]),
  talk("p4-62", `
Woman: Hello, this is Bridget Kane from the Oakdale School office, calling for the parents of Leo Marsh. Please don't worry, Leo's fine. He left his jacket on the bus this morning, and the driver has just brought it back. The reason I'm calling is that there was an envelope in the pocket with forty dollars in it. I think it's for Friday's trip to the science museum. We'll keep the money in our safe. If you'd like us to use it for the trip, just call me back and say so, and I'll give Leo a receipt.`, [
    ["What did Leo do?", "He lost some money at school. | He missed the school bus. | He left something on a bus. | He forgot to bring a form.", 2, "detail", "mm-n", "Em để quên áo khoác trên xe buýt."],
    ["What did the speaker find in the pocket?", "Some cash | A bus ticket | A telephone number | A museum map", 0, "detail", "-mnm", "Phong bì có bốn mươi đô la."],
    ["What are the parents asked to do?", "Come to the office | Return a phone call | Speak with the driver | Sign a receipt", 1, "next_action", "m-mm", "\"Just call me back and say so.\""],
  ]),
  talk("p4-63", `
Man: Do your windows rattle when a truck goes by? Is your living room cold, even with the heating on? Then it's time to call Snug. We've been replacing old windows in this county for thirty years, and we do most homes in a single day. Our workers cover your floors, take away the old glass, and even wash the new windows before they leave. Until the end of November, we'll measure your home for free and tell you exactly what it'll cost. No surprises, no salesman on your sofa for three hours. Just warm, quiet rooms.`, [
    ["What does the company do?", "It repairs trucks. | It installs windows. | It cleans carpets and floors. | It sells sofas.", 1, "main_idea", "m-mm", "\"We've been replacing old windows ... for thirty years.\""],
    ["What does the speaker say about the work?", "It takes about three hours. | It is done only in summer. | It is usually finished in one day. | It must be paid for in advance.", 2, "detail", "mn-n", "\"We do most homes in a single day.\""],
    ["What can customers get until the end of November?", "A free visit to measure their home | A discount for older houses | A second window for half of the price | A free heating system", 0, "detail", "-nnm", "\"We'll measure your home for free.\""],
  ]),
  talk("p4-64", `
Woman: I'd like to welcome our summer interns. There are eleven of you, and we had more than six hundred applications, so you should be very proud. For the first week, you won't do any work at all. You'll simply follow a different person each day, from the kitchen to the director's office. Yes, the kitchen. If you don't know how the soup is made, you don't know this company. At the end of the week, you'll tell me which department you'd like to join. I can't promise that everybody will get their first choice, but I'll try.`, [
    ["What does the speaker suggest about the interns?", "They were carefully chosen. | They have worked there before. | They are studying to be cooks. | They will be paid weekly.", 0, "inference", "-nmn", "Hơn sáu trăm đơn mà chỉ nhận mười một người."],
    ["What will the interns do in the first week?", "Take a written test | Prepare meals in the kitchen | Choose a manager | Observe different employees", 3, "detail", "nmm-", "\"You'll simply follow a different person each day.\""],
    ["What will the interns tell the speaker at the end of the week?", "How they liked the food | Which department they prefer | When they can start | What they would like to change", 1, "next_action", "m-nn", "\"You'll tell me which department you'd like to join.\""],
  ]),
  talk("p4-65", `
Man: Our next story is about a very patient dog. Every evening for the past three years, a dog called Milo has walked alone to Fernley Station to meet the five forty train. His owner, Greta Holm, works in the city. But last month, Ms. Holm changed jobs, and now she works from home. Milo still goes. "I've tried to explain it to him," she told us. So now they walk to the station together, wait for the train, and go home again. Every time, the driver smiles and says hello. If you'd like to see a picture of Milo, visit our Web site.`, [
    ["What is the report mainly about?", "A lost pet | A new train service to the city | An animal's unusual habit | A job in the city", 2, "main_idea", "nm-m", "Chú chó tối nào cũng ra ga đón chuyến tàu 5:40."],
    ["What changed last month?", "Ms. Holm stopped taking the train. | The train began to arrive earlier. | Milo became too old to walk. | The conductor retired.", 0, "detail", "-nnm", "Cô đổi việc và giờ làm ở nhà."],
    ["What can people find on the Web site?", "A train schedule | An interview | A map of the station | A photograph", 3, "detail", "mnm-", "\"If you'd like to see a picture of Milo, visit our Web site.\""],
  ]),
  talk("p4-66", `
Woman: Let's look at the numbers for the new sandwich. In the first week, we sold nine hundred. In the second week, two thousand. In the third week, just over three hundred. So what happened? Did people suddenly stop liking cheese? I don't think so. On Monday of the third week, the supermarket next door started giving away free samples of theirs. We can't compete with free. But ours is made fresh every morning, and theirs comes out of a freezer. We need to tell people that. Diego has some ideas for a poster.`, [
    ["What is the speaker discussing?", "The sales of a product | A plan to open a supermarket | A new recipe for cheese | Complaints from customers", 0, "main_idea", "-mmn", "Số bán của món bánh mì kẹp mới qua ba tuần."],
    ["According to the speaker, why was the third week different?", "The price went up. | The kitchen was closed. | A nearby store offered something for free. | The cheese was not as fresh as before, some said.", 2, "detail", "nn-m", "Siêu thị bên cạnh phát mẫu thử miễn phí."],
    ["What will the listeners probably hear about next?", "A change in the menu | An advertising idea | A new supplier | A visit to a factory", 1, "next_action", "n-nn", "\"Diego has some ideas for a poster.\""],
  ]),
  talk("p4-67", `
Man: Good evening, everyone. This is your stage manager. Thank you for your patience. As you've noticed, the curtain hasn't gone up yet. Our lead actor is stuck in an elevator on the third floor of this very building. He's in good spirits, and he's asked me to tell you that he's practicing his lines. The repair crew says that they need about fifteen minutes. In the meantime, the bar is open, and drinks are at half price. If you have to catch the last train, please speak to one of our staff, and we'll exchange your ticket for another night.`, [
    ["Why has the show not started?", "The curtain on the stage is broken. | An actor cannot reach the stage. | Some lines have been forgotten. | The audience arrived late.", 1, "main_idea", "m-mn", "Diễn viên chính bị kẹt trong thang máy."],
    ["What does the speaker say is available for a lower price?", "Drinks | Train tickets | Programs | Seats near the stage", 0, "detail", "-mnn", "\"Drinks are at half price.\""],
    ["Who can exchange a ticket?", "People who are sitting on the third floor | People who paid full price | People with small children | People who must leave early", 3, "detail", "mnn-", "Ai phải kịp chuyến tàu cuối thì đổi vé sang tối khác."],
  ]),
  talk("p4-68", `
Woman: Hi, Paul, it's Yvonne at the print shop. I'm looking at the invitations you sent us, and before I print eight hundred of them, I wanted to check something. It says that the dinner is on Saturday, the fourteenth of June. But the fourteenth is a Friday this year. I'm sure you want people to come on the right day! I've stopped the machine for now. If I hear from you by three, I can still have them ready tomorrow. Otherwise it'll be Monday, because we're closed over the weekend.`, [
    ["What is the problem with the invitations?", "They were printed too late. | The paper is the wrong color. | The date and the day do not match. | Some names are missing.", 2, "main_idea", "mn-n", "Ghi thứ Bảy ngày 14, nhưng ngày 14 là thứ Sáu."],
    ["What does the speaker say she has done?", "She has sent out the invitations. | She has corrected the mistake. | She has called the guests. | She has not started the printing.", 3, "detail", "mnn-", "\"I've stopped the machine for now.\""],
    ["What will happen if Paul calls after three o'clock?", "He will receive the order on Monday. | He will have to pay more. | The dinner will have to be canceled. | The shop will be closed.", 0, "detail", "-nmm", "\"Otherwise it'll be Monday.\""],
  ]),
  talk("p4-69", `
Man: Welcome to Sunny Acres. Before you start picking, a few words about where things are. If you look at the map, you'll see four fields. The strawberries nearest the parking area have been picked almost clean, I'm afraid, so I'd walk a little farther. The best ones today are in the field beside the pond. You can eat as many as you like while you pick. I won't tell anyone. When your basket is full, bring it to the red barn to be weighed. And please close the gates behind you, or the goats will get in. They love strawberries even more than you do.`, [
    ["Look at the graphic. Which field does the speaker recommend?", "Field 1 | Field 2 | Field 3 | Field 4", 2, "graphic", "mm-m", "Ruộng cạnh cái ao là ruộng số 3.", 2],
    ["What should listeners do with a full basket?", "Take it to a building | Leave it at the gate | Put it in the back of their car | Give it to the goats", 0, "detail", "-mnm", "\"Bring it to the red barn to be weighed.\""],
    ["Why are listeners asked to close the gates?", "To keep children safe | To keep some animals out | To protect the flowers | To stop cars from entering", 1, "detail", "n-nm", "Không đóng thì dê vào ăn dâu."],
  ], "Sunny Acres Map\nField 1: next to the parking area\nField 2: behind the red barn\nField 3: beside the pond\nField 4: along the main road"),
  talk("p4-70", `
Woman: Good morning, this is your captain. We're now flying at eleven thousand meters, and we should land in Halifax about twenty minutes early, thanks to a strong wind behind us. If you look at the card in your seat pocket, you'll see that hot meals are normally served on this flight. Unfortunately, one of our ovens isn't working today. So we'll serve the cold plate instead, and everyone will get a free dessert. If you've ordered a special meal, don't worry. Yours was prepared before we left. Now sit back, and enjoy the view of the ice on your left.`, [
    ["What does the speaker say about the flight?", "It will arrive ahead of schedule. | It will land in a different city. | It is flying through a storm. | It left twenty minutes late.", 0, "detail", "-nnm", "\"We should land in Halifax about twenty minutes early.\""],
    ["Look at the graphic. What will most passengers receive?", "Chicken with rice | Vegetable pasta | Fruit salad | Cheese and cold meat", 3, "graphic", "mmm-", "Lò hỏng nên phục vụ \"cold plate\": phô mai và thịt nguội.", 2],
    ["What does the speaker say about special meals?", "They are no longer available. | They are ready as planned. | They cost extra today. | They must be ordered again.", 1, "detail", "n-nn", "\"Yours was prepared before we left.\""],
  ], "On Board Today\nHot meal 1: chicken with rice\nHot meal 2: vegetable pasta\nCold plate: cheese and cold meat\nBreakfast: fruit salad"),
];
