import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { creditedPhoto } from "./part1";

/** Đề thứ mười tám: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam18Part1 = [
  creditedPhoto("103", "105", ["She's riding a horse along a beach.", "She's leading a horse across a field.", "She's feeding a horse by hand.", "She's putting a saddle on a horse."], 1, "one_person", 1,
    "Người phụ nữ cầm dây cương chạy bên cạnh con ngựa trên bãi cỏ, không cưỡi nó."),
  creditedPhoto("104", "106", ["The musicians are looking at some sheet music.", "The musicians are tuning a piano.", "The musicians are bowing to the audience.", "The musicians are folding up a stand."], 0, "people_things", 1,
    "Hai nhạc công vừa kéo đàn vừa nhìn bản nhạc trên giá. (C) dùng \"bowing\" (cúi chào), dễ lẫn với cây vĩ \"bow\"."),
  creditedPhoto("105", "107", ["Some chairs are being stacked.", "The audience is leaving the room.", "A flag is being folded.", "A speaker is standing at a podium."], 3, "people_things", 1,
    "Người phụ nữ đứng nói sau bục trên sân khấu. Ghế và cờ có trong ảnh nhưng không ai động vào."),
  creditedPhoto("106", "108", ["A plate is being washed in a sink.", "Some bread is being taken out of an oven.", "Some food has been arranged on a plate.", "Vegetables are being chopped on a board."], 2, "things", 1,
    "Bánh mì kẹp và rau được bày sẵn trên đĩa. Các câu còn lại nói việc đang làm mà ảnh không có."),
  creditedPhoto("107", "109", ["There are some trees behind a bus.", "Passengers are getting off a bus.", "A bus is crossing a bridge.", "A bus is being repaired in a garage."], 0, "things", 1,
    "Phía sau xe buýt là hàng cây lớn. Không thấy hành khách, cầu hay xưởng sửa xe."),
  creditedPhoto("108", "110", ["Some speakers are being unpacked.", "An empty chair is facing some equipment.", "A man is adjusting a microphone.", "The equipment is covered with a cloth."], 1, "things", 2,
    "Chiếc ghế trống đặt trước bàn điều khiển âm thanh. Trong ảnh không có người."),
];

export const exam18Part2 = [
  p2("p2-426", "Who's driving the clients back to their hotel?", ["The hotel has a new driveway.", "I think Marco volunteered.", "At about half past nine, I believe."], 1, ["wh_who"],
    "Hỏi người lái xe. (A) dùng \"driveway\" gần âm với \"driving\", (C) trả lời thời gian."),
  p2("p2-427", "Where are the spare batteries kept?", ["In the cabinet under the printer.", "Only in my spare time.", "Since the beginning of last month."], 0, ["wh_where"],
    "Hỏi chỗ để pin. (B) dùng \"spare\" với nghĩa thời gian rảnh."),
  p2("p2-428", "When does the lease on the office expire?", ["It's an expensive neighborhood.", "Nearly nine hundred dollars.", "On the last day of March."], 2, ["wh_when"],
    "Hỏi khi nào hết hạn. (A) dùng \"expensive\" gần âm với \"expire\", (B) trả lời số tiền."),
  p2("p2-429", "Why did the supplier raise its prices?", ["She raised her hand at once.", "Because fuel has become more expensive.", "First prize is a trip to Rome."], 1, ["wh_why"],
    "Nêu lý do tăng giá. (C) dùng \"prize\" gần âm với \"prices\"."),
  p2("p2-430", "How often do you update the Web site?", ["About twice a week.", "The building site is near the river.", "I'm up to date with my work."], 0, ["wh_how"],
    "Hỏi mức độ thường xuyên. (B) dùng \"site\" với nghĩa công trường."),
  p2("p2-431", "Would you like to see a sample of the fabric?", ["The factory is outside the city.", "It's a simple question.", "Yes, in dark blue, please."], 2, ["request_offer"],
    "Nhận lời xem mẫu vải. (A) dùng \"factory\" gần âm với \"fabric\", (B) dùng \"simple\" gần âm với \"sample\"."),
  p2("p2-432", "Isn't Ms. Palmer on vacation this week?", ["No, she leaves next Monday.", "The apartment is still vacant.", "The signal is very weak in here."], 0, ["negative_question"],
    "Thứ Hai tới cô ấy mới nghỉ. (B) dùng \"vacant\" gần âm với \"vacation\", (C) dùng \"weak\" đồng âm với \"week\"."),
  p2("p2-433", "What did the auditors find?", ["In the large auditorium, I suppose.", "Only a few minor errors.", "I'm fine, thank you."], 1, ["wh_what"],
    "Nêu điều tìm thấy. (A) dùng \"auditorium\" gần âm với \"auditors\"."),
  p2("p2-434", "The door to the storeroom won't close.", ["The store opens at half past six tomorrow.", "These clothes are on sale.", "I'll have someone look at the lock."], 2, ["statement"],
    "Nhận lời cho người xem ổ khóa. (B) dùng \"clothes\" gần âm với \"close\"."),
  p2("p2-435", "Should we take a taxi or walk to the restaurant?", ["It's only five minutes on foot.", "The taxes are due in April.", "Yes, that would be absolutely lovely."], 0, ["choice_question", "indirect_answer"],
    "Đi bộ chỉ năm phút, tức là nên đi bộ. (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-436", "Who's responsible for the company newsletter?", ["I got a letter from my cousin.", "Naomi in public relations.", "There was no response."], 1, ["wh_who"],
    "Nêu người phụ trách. (C) dùng \"response\" gần âm với \"responsible\"."),
  p2("p2-437", "Could you turn down the music a little?", ["It's your turn to speak now.", "She's an unusually talented young musician.", "Sorry, I didn't realize it was so loud."], 2, ["request_offer"],
    "Xin lỗi vì mở nhạc to. (A) dùng \"turn\" với nghĩa lượt."),
  p2("p2-438", "Have the new business cards been delivered?", ["They're on your desk.", "He's very busy this morning.", "I'm afraid we only accept cash."], 0, ["yes_no", "indirect_answer"],
    "Danh thiếp ở trên bàn, tức là đã giao. (C) liên tưởng \"cards\" với thẻ thanh toán."),
  p2("p2-439", "How long does the battery last?", ["It was the last one in the store.", "About ten hours.", "It's almost two meters long."], 1, ["wh_how"],
    "Hỏi thời gian dùng pin. (A) dùng \"last\" với nghĩa cuối cùng, (C) nói chiều dài."),
  p2("p2-440", "Why don't we invite the new clients to lunch?", ["Because I wasn't hungry.", "The launch was a great success.", "Let me check the budget first."], 2, ["request_offer", "indirect_answer"],
    "Muốn xem ngân sách rồi mới trả lời. (B) dùng \"launch\" gần âm với \"lunch\"."),
  p2("p2-441", "You've worked with this software before, haven't you?", ["Yes, at my previous job.", "The sofa is very soft.", "Before noon, if possible."], 0, ["tag_question"],
    "Đã dùng ở chỗ làm cũ. (B) dùng \"sofa\" và \"soft\" gần âm với \"software\"."),
  p2("p2-442", "Where did you put the stapler?", ["Rice is a staple food.", "Next to the copy machine.", "I put a lot of effort into it."], 1, ["wh_where"],
    "Hỏi chỗ để cái dập ghim. (A) dùng \"staple\" gần âm với \"stapler\"."),
  p2("p2-443", "When will the road construction be finished?", ["The instructions are on the back.", "He rode his bicycle to work.", "Not before the end of summer."], 2, ["wh_when"],
    "Hỏi khi nào xong. (A) dùng \"instructions\" gần âm với \"construction\", (B) dùng \"rode\" đồng âm với \"road\"."),
  p2("p2-444", "Do you want me to book the flight today?", ["Yes, before the price goes up.", "The book was hard to follow.", "The flight attendant was polite."], 0, ["yes_no"],
    "Đặt vé trước khi tăng giá. (B) dùng \"book\" với nghĩa quyển sách."),
  p2("p2-445", "What kind of person are you looking for?", ["That's very kind of you.", "Someone who's managed a team.", "Look on the top shelf."], 1, ["wh_what"],
    "Tả người cần tìm. (A) dùng \"kind\" với nghĩa tốt bụng."),
  p2("p2-446", "I can't read Dr. Moreau's handwriting.", ["He's written several novels.", "On the right-hand side.", "His assistant can type it up for you."], 2, ["statement"],
    "Gợi ý nhờ trợ lý đánh máy lại. (B) dùng \"right-hand\" lặp âm với \"handwriting\"."),
  p2("p2-447", "Which of these two logos do you prefer?", ["The simpler one.", "It's a very low number.", "I referred him to a specialist."], 0, ["wh_what"],
    "Chọn mẫu đơn giản hơn. (C) dùng \"referred\" gần âm với \"prefer\"."),
  p2("p2-448", "Didn't the technician fix the projector yesterday?", ["Yes, it's a fixed price.", "He's waiting for a replacement part.", "The project is on schedule."], 1, ["negative_question", "indirect_answer"],
    "Còn chờ linh kiện, tức là chưa sửa. (C) dùng \"project\" gần âm với \"projector\"."),
  p2("p2-449", "How much do we charge for gift wrapping?", ["The battery is fully charged.", "He is a very gifted painter.", "It's free during the holidays."], 2, ["wh_how"],
    "Dịp lễ thì miễn phí. (A) dùng \"charged\" với nghĩa sạc điện."),
  p2("p2-450", "The train to Porto leaves from platform seven, right?", ["That's what the board says.", "There are leaves on the tracks.", "We formed a team of seven."], 0, ["tag_question"],
    "Bảng thông báo ghi như vậy. (B) dùng \"leaves\" với nghĩa lá cây."),
];

export const exam18ShortTraps = `
p1-103 a-aa
p1-104 -oaa
p1-105 aaa-
p1-106 oo-a
p1-107 -aoo
p1-108 a-od
p2-426 r-t
p2-427 -rt
p2-428 st-
p2-429 r-s
p2-430 -rs
p2-431 ss-
p2-432 -ss
p2-433 s-s
p2-434 rs-
p2-435 -sy
p2-436 r-s
p2-437 rr-
p2-438 -sl
p2-439 r-r
p2-440 ls-
p2-441 -sr
p2-442 s-r
p2-443 ss-
p2-444 -rr
p2-445 r-r
p2-446 rs-
p2-447 -ss
p2-448 r-s
p2-449 rr-
p2-450 -rr`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam18Listening = [
  // ---------- Part 3 ----------
  talk("p3-222", `
Woman: Victor, do you have a moment? Dennis Colby has applied for a job in Toronto, and the company would like a reference from us.
Man: Dennis? He left almost three years ago. And didn't you work with him much longer than I did?
Woman: Only on one project. You were his supervisor, and you wrote his performance reviews. Could you do it?
Man: All right. I'll have a look at his personnel file first. When do they need it?
Woman: By next Tuesday. And he asked whether you could mention his language skills, because the job involves a lot of contact with customers in Quebec.
Man: I'm happy to. His French is excellent.`, [
    ["What does the woman ask the man to do?", "Interview a candidate | Translate a document | Write a reference | Contact a customer", 2, "main_idea", "nn-m", "Công ty ở Toronto muốn có thư giới thiệu về Dennis Colby."],
    ["What will the man do first?", "Read a personnel file | Call a company in Toronto | Speak to Mr. Colby | Review a project plan", 0, "next_action", "-mmn", "\"I'll have a look at his personnel file first.\""],
    ["What did Mr. Colby ask for?", "More time to decide | Information about salaries | A copy of his old contract | A comment on his language skills", 3, "detail", "nnn-", "Công việc cần tiếp xúc nhiều với khách ở Quebec."],
  ]),
  talk("p3-223", `
Man: Good morning, Sunita. I've just looked at our list of first-aid helpers. Four of the certificates run out at the end of this month.
Woman: Already? Then we'd have only two trained people left for the whole building. That isn't enough.
Man: No, we need at least five. The training center could offer us a course on the nineteenth. It takes a full day.
Woman: The nineteenth is the day of the sales conference. Half of the staff will be away. Isn't there anything earlier?
Man: They also have an evening course next week. But then we'd have to pay people overtime.
Woman: That's fine. Safety comes first. Could you ask the four of them whether the evenings suit them?`, [
    ["What problem are the speakers discussing?", "Some certificates are about to expire. | Some medicine is missing from the first-aid box. | An employee has been injured at work. | A conference has been canceled.", 0, "main_idea", "-nnm", "Bốn chứng chỉ sơ cứu hết hạn cuối tháng."],
    ["Why does the woman reject the nineteenth?", "The training center is closed. | Another event takes place on that day. | The course is too short. | She will be on vacation.", 1, "detail", "n-mn", "Hôm đó có hội nghị bán hàng, một nửa nhân viên đi vắng."],
    ["What does the woman ask the man to do?", "Pay for the course in advance | Order more first-aid kits | Talk to some employees | Find another training center", 2, "next_action", "mn-m", "Hỏi bốn người xem học buổi tối có tiện không."],
  ]),
  talk("p3-224", `
Woman: Hello, is this Corbin Insurance? My name's Helga Strand, and I own a jewelry store on Baker Street. Somebody broke our front window last night.
Man: I'm sorry to hear that. Was anything stolen?
Woman: Luckily not. The alarm went off, and they ran away. But there's glass everywhere, and I can't open the store like this.
Man: I understand. Please take photographs before you clean up, and ask the police for a copy of their report. You'll have to send us both.
Woman: All right. And who's going to repair the window?
Man: We work with a company that can cover it with wooden boards today. I'll send them right over. The new glass will take about a week.`, [
    ["What happened at the store?", "A window was broken. | Some jewelry was stolen. | The alarm did not work. | A customer had an accident.", 0, "main_idea", "-mmn", "Kính cửa trước bị đập vỡ nhưng không mất gì."],
    ["What does the man tell the woman to do?", "Change the locks | Write a list of missing items | Clean the store immediately | Take some pictures", 3, "detail", "nnm-", "Chụp ảnh trước rồi mới dọn."],
    ["What will the man do next?", "Visit the police station | Replace the alarm | Contact a repair company | Come to the store himself", 2, "next_action", "mm-n", "\"I'll send them right over.\""],
  ]),
  talk("p3-225", `
Man: I've got bad news about the bicycles for our spring sale. The container ship is still waiting off the coast of Portugal because of the storm.
Woman: How long will it be delayed?
Man: At least nine days. And after that, the harbor in Rotterdam will be full, so it could easily be two weeks.
Woman: That's a problem. The sale starts on the twentieth, and we've already printed the advertisements.
Man: I've spoken to our carrier. The ship could unload in Lisbon, and the bicycles would continue by train. It would cost about three thousand dollars more, but we'd have them by the sixteenth.
Woman: Let's do it. An empty store would cost us a lot more than that.`, [
    ["What is causing the delay?", "A strike at a harbor | Bad weather | A mistake in an order | Damage to a ship", 1, "detail", "m-nm", "Tàu hàng chờ ngoài khơi vì bão."],
    ["What is the woman worried about?", "An increase in prices | The quality of some bicycles | A sales event | A new competitor", 2, "main_idea", "mm-n", "Đợt giảm giá bắt đầu ngày 20 và quảng cáo đã in."],
    ["What do the speakers decide to do?", "Have the goods sent by train | Postpone the sale | Print new advertisements | Look for another carrier", 0, "next_action", "-mmm", "Dỡ hàng ở Lisbon rồi đi tiếp bằng tàu hỏa."],
  ]),
  talk("p3-226", `
Woman: Mr. Dupont, thank you for coming by. As you know, your contract for the second floor ends in June, and we'd like to extend it.
Man: So would we. But I was surprised by your letter. Twelve percent more is a lot.
Woman: I understand. Rents in this area have gone up, and we've just installed new heating.
Man: We've been here for nine years, and we've always paid on time. What if you asked for six percent? In return, we'd sign for five years instead of three.
Woman: I can't decide that on my own, but I think that the owners will like the idea.
Man: Could you let me know by Friday? We've also been offered an office on Mill Street.
Woman: I'll speak to them this afternoon.`, [
    ["What are the speakers discussing?", "The sale of a building | The repair of a heating system | The renewal of a lease | The opening of a second office", 2, "main_idea", "nm-m", "Hợp đồng thuê tầng hai hết hạn vào tháng Sáu."],
    ["What does the man offer to do?", "Pay for the new heating | Stay for a longer period | Move to a different floor | Rent additional rooms", 1, "detail", "m-nn", "Ký năm năm thay vì ba năm."],
    ["What will the woman do this afternoon?", "Sign a contract | Write another letter | Show the man an office | Talk to the owners", 3, "next_action", "mmm-", "\"I'll speak to them this afternoon.\""],
  ]),
  talk("p3-227", `
Man: Paloma, the video for the trade fair is nearly finished. Do you like the music?
Woman: I love it. Isn't it the song from that car commercial?
Man: That's right. But there's a problem. The record company wants four thousand dollars for the rights, and that's more than the whole video cost.
Woman: Hmm. My brother writes music for short films. I could ask him whether he has something similar.
Man: That would be great. It has to be exactly ninety seconds long, and we need it by Thursday.
Woman: Send me the video without the sound, and I'll pass it on to him tonight.`, [
    ["What is the problem?", "A video is too long. | Some music is too expensive. | A trade fair has been postponed. | A recording has been lost.", 1, "main_idea", "m-mm", "Tiền bản quyền bài hát là bốn nghìn đô la."],
    ["What does the woman suggest?", "Asking a relative for help | Buying the rights | Showing the video without music | Making a film about cars", 0, "detail", "-mmm", "Anh em của cô viết nhạc cho phim ngắn."],
    ["What does the woman ask for?", "A list of songs | More money | A copy of the video | A ticket to the trade fair", 2, "next_action", "mm-m", "\"Send me the video without the sound.\""],
  ]),
  talk("p3-228", `
Woman: Good morning. I'm Beverly Stokes from human resources. You wanted to talk about the company's retirement plan?
Man: Yes. I've been here for almost a year, and a colleague told me that the company adds money to whatever I save.
Woman: That's correct. For every dollar that you pay in, we add fifty cents.
Man: That sounds very good. How do I join?
Woman: You can sign up after twelve months with us. When did you start?
Man: On the second of May.
Woman: Then you'll have to wait three more weeks. I'll give you a brochure today. There's also an information session on the twenty-eighth, where our bank adviser will be happy to answer your questions.`, [
    ["What does the man want to know about?", "A savings plan | A salary increase | A bank loan | A training program", 0, "main_idea", "-mmn", "Quỹ hưu trí của công ty, công ty góp thêm tiền."],
    ["Why can't the man join immediately?", "He does not earn enough. | The deadline has already passed. | He is still too new to the company. | He has not received the brochure yet.", 2, "detail", "nn-m", "Phải làm đủ mười hai tháng, còn thiếu ba tuần."],
    ["What will happen on the twenty-eighth?", "The man will receive his salary. | The bank will be closed. | The man's contract will end. | An expert will answer questions.", 3, "next_action", "mmn-", "Buổi thông tin có tư vấn viên của ngân hàng."],
  ]),
  talk("p3-229", `
Man: Here are the two designs for our new green tea. What do you think?
Woman: I like the silver one. It looks modern, and you'd notice it right away on the shelf.
Man 2: I'm not so sure. We showed both of them to thirty customers, and most of them thought that the silver box contained coffee.
Woman: Really? Then that's out of the question.
Man: What did they say about the white one?
Man 2: They found it elegant, but a little boring. Several people suggested a picture of the tea garden.
Woman: I took some beautiful photographs there last summer.
Man: Good. I'll ask the designer to try one of them. Could you send me the best three by tonight?`, [
    ["What are the speakers discussing?", "A trip to a tea garden | The price of a new kind of coffee | The packaging of a product | The opening of a shop", 2, "main_idea", "mm-n", "Hai mẫu hộp cho loại trà xanh mới."],
    ["What did customers think about the silver design?", "It was misleading. | It was boring. | It was elegant. | It looked expensive.", 0, "detail", "-mmn", "Phần lớn tưởng trong hộp bạc là cà phê."],
    ["What is the woman asked to do?", "Travel to a tea garden | Provide some photographs | Interview more customers | Speak to a designer", 1, "next_action", "m-mm", "\"Could you send me the best three by tonight?\""],
  ]),
  talk("p3-230", `
Woman: Do you have a minute? Our supplier has just raised the price of olive oil by thirty percent.
Man: Again? That's the second time this year. We use almost forty liters a week.
Woman: I know. We could switch to a cheaper brand, at least for frying.
Man: For frying, yes. But not for the salads. Our guests would taste the difference.
Woman: Agreed. And what about the bread? We put a small bowl of oil on every table, and half of it comes back to the kitchen.
Man: You're right, that's a waste. From now on, let's serve it only when people ask for it.
Woman: I'll tell the waiters before the evening shift.`, [
    ["Where do the speakers most likely work?", "At a supermarket | At a restaurant | At a farm | At a bakery", 1, "place_role", "n-nm", "Có khách ăn, bàn ăn, bếp và phục vụ bàn."],
    ["What problem are the speakers discussing?", "The cost of a product has risen. | Some guests complained about a salad. | A delivery of oil has not arrived. | There are not enough tables.", 0, "main_idea", "-mmm", "Dầu ô liu tăng giá ba mươi phần trăm."],
    ["What will the woman do before the evening shift?", "Call the supplier again | Bake some bread | Clean the tables | Inform the waiters", 3, "next_action", "mmm-", "\"I'll tell the waiters before the evening shift.\""],
  ]),
  talk("p3-231", `
Man: Nadine, did you ask Mr. Kovacs about the extra person for our team?
Woman: I did, last Monday. He said that he'd think about it.
Man: We have forty open orders, and Felix is leaving at the end of the month. When do you think we'll get an answer?
Woman: I wouldn't hold my breath. The sales department asked for two people in the spring, and they're still waiting.
Man: Then we'll have to help ourselves. What if we stopped answering the phone in the mornings? We could work through the orders without being interrupted.
Woman: That might work. Reception could take messages for us. I'll talk to them about it.`, [
    ["What did the woman ask Mr. Kovacs for?", "A longer vacation | An additional employee | A new telephone | A larger office", 1, "detail", "n-mn", "\"The extra person for our team.\""],
    ["What does the woman mean when she says, \"I wouldn't hold my breath\"?", "She does not expect a quick decision. | She is feeling a little unwell. | She is not interested in the position. | She thinks that the office needs fresh air.", 0, "speaker_intent", "-nmn", "Phòng bán hàng xin từ mùa xuân vẫn chưa được trả lời.", 2],
    ["What does the man suggest?", "Canceling some orders | Talking to the sales department | Starting earlier in the morning | Not taking calls for part of the day", 3, "next_action", "mmm-", "Buổi sáng không nghe điện thoại để xử lý đơn hàng."],
  ]),
  talk("p3-232", `
Woman: Hello, I run a small travel agency, and we're moving into a new office. I'd like to order an Internet connection.
Man: Certainly. How many people will be using it?
Woman: Five of us. We have a lot of video calls, so the smallest plan wouldn't be enough.
Man: Then I'd recommend two hundred and fifty megabits. With that, you'd have no trouble at all.
Woman: Good, let's take that one. We're moving in on the twelfth. Could somebody come and set it up the day before?
Man: Let me check. Yes, between one and four in the afternoon.
Woman: Perfect. Is there a discount if I pay for the whole year at once?
Man: Yes, you'd get one month free.`, [
    ["What type of business does the woman run?", "A travel agency | A moving company | A film studio | A computer store", 0, "place_role", "-mmn", "\"I run a small travel agency.\""],
    ["Look at the graphic. How much will the woman pay per month?", "$35 | $49 | $65 | $99", 2, "graphic", "mm-m", "Gói 250 megabit giá 65 đô la.", 2],
    ["What will most likely happen on the eleventh?", "The woman will move to a new office. | The woman will receive a bill. | A discount will end. | A technician will visit the office.", 3, "next_action", "mnm-", "Lắp mạng một ngày trước khi chuyển vào ngày 12."],
  ], "Business Internet (per month)\nStarter, 50 megabits: $35\nOffice, 100 megabits: $49\nOffice Plus, 250 megabits: $65\nPremium, 1,000 megabits: $99"),
  talk("p3-233", `
Man: Swift Courier, good morning.
Woman: Good morning. I have to send some contracts to Madrid. They have to be there on Wednesday before a meeting starts at eleven.
Man: Today's Monday, so that's possible. We have two services that would arrive on Wednesday.
Woman: What's the difference?
Man: With one of them, your documents could be delivered at any time during the day. With the other, we guarantee that they'll be there by ten in the morning.
Woman: Then I need the second one. I can't take any risks.
Man: No problem. When would you like us to collect them?
Woman: Any time after two. My director still has to sign the last page.`, [
    ["What does the woman want to send?", "Some documents | Some samples | A birthday present | A passport", 0, "detail", "-nnn", "Vài bản hợp đồng gửi đi Madrid."],
    ["Look at the graphic. Which service will the woman choose?", "Economy | Standard | Morning | Overnight", 2, "graphic", "mm-m", "Đến thứ Tư trước 10 giờ sáng: dịch vụ Morning.", 2],
    ["Why should the courier come after two o'clock?", "The woman has a meeting in the morning. | A signature is still missing. | The office is closed for lunch. | The contracts must be translated.", 1, "detail", "m-nn", "Giám đốc còn phải ký trang cuối."],
  ], "Swift Courier to Spain\nEconomy (4 days): $18\nStandard (2 days): $32\nMorning (2 days, by 10 A.M.): $47\nOvernight (1 day): $75"),
  talk("p3-234", `
Woman: Hi, Thomas. I need a company car on Thursday. I'm visiting a supplier in Salzburg with two colleagues, and we have to bring back some sample doors.
Man: Sample doors? Then the small car won't be of much use to you.
Woman: No, we'd need the van. Is it free?
Man: I'm afraid it's in the repair shop until Friday. But the station wagon is available. If you fold down one of the seats in the back, there should be enough space.
Woman: That'll do. How do I get the key?
Man: It's at the reception desk. And please write down how many kilometers you've driven when you bring the car back. People keep forgetting that.`, [
    ["What is the purpose of the woman's trip?", "To attend a conference | To repair a door | To visit a supplier | To pick up the director", 2, "main_idea", "nm-m", "Thăm nhà cung cấp ở Salzburg và lấy cửa mẫu."],
    ["Look at the graphic. Which car will the woman use?", "Car 1 | Car 2 | Car 3 | Car 4", 1, "graphic", "m-mm", "Xe \"station wagon\" còn trống: xe số 2.", 2],
    ["What does the man ask the woman to do?", "Fill up the tank | Return the car by Friday | Clean the back seats | Record the distance", 3, "next_action", "nmm-", "Ghi lại số ki-lô-mét khi trả xe."],
  ], "Company Cars, Thursday\nCar 1, small car: available\nCar 2, station wagon: available\nCar 3, van: in repair\nCar 4, sedan: reserved for the director"),

  // ---------- Part 4 ----------
  talk("p4-171", `
Woman: Hello, this is Annette Krug from Flexible Staffing, with a message for Mr. Barrington. You asked us for a temporary receptionist while your colleague is on leave. I've found somebody who I think is just right. Her name's Monica Fabre. She's worked at the front desk of two hotels, and she speaks three languages. The only problem is that she can't start on Monday, as you'd hoped, because she's still working for another client. She could be with you from Wednesday morning. If that's all right, I'll send you the contract this afternoon. Please let me know by three o'clock, because two other companies are interested as well.`, [
    ["Why is the speaker calling?", "To apply for a job | To recommend a worker | To reserve a hotel room | To cancel a contract", 1, "main_idea", "m-mm", "Tìm được người trực lễ tân tạm thời."],
    ["What problem does the speaker mention?", "A person is not available immediately. | A client has not paid a bill. | A document has been lost. | A position has already been given to someone else.", 0, "detail", "-nnm", "Cô Fabre chỉ bắt đầu được từ sáng thứ Tư."],
    ["What does the speaker ask Mr. Barrington to do?", "Interview two candidates | Pick up a contract | Send her his résumé | Reply by a certain time", 3, "next_action", "mmn-", "\"Please let me know by three o'clock.\""],
  ]),
  talk("p4-172", `
Man: Ladies and gentlemen, may I have your attention, please? The fair will close in half an hour, but before you leave, don't miss our prize drawing. It takes place in ten minutes on the stage in Hall Two. The first prize is a weekend for two in Copenhagen. You have to be present to win, so please keep your ticket ready. When you leave, kindly put your visitor's badge in one of the boxes at the exit. We'll use them again next year. The shuttle bus to the station will run every ten minutes until seven o'clock. Thank you for visiting us, and have a safe trip home.`, [
    ["What will happen in ten minutes?", "The fair will close. | The last bus will leave. | A prize will be given away. | A film will be shown on the stage.", 2, "next_action", "mm-m", "Bốc thăm trúng thưởng trên sân khấu Hội trường 2."],
    ["What does the speaker say about the prize?", "The winner must be there in person. | It will be sent by mail. | It is a ticket for next year's fair. | It includes a free bus ride to the station.", 0, "detail", "-nmm", "\"You have to be present to win.\""],
    ["What are visitors asked to do at the exit?", "Show their tickets to a guard | Return their badges | Fill in a form | Wait for a guide", 1, "detail", "m-nn", "Bỏ thẻ khách vào hộp để năm sau dùng lại."],
  ]),
  talk("p4-173", `
Woman: What happens to your old documents? If you simply throw them away, anybody can read them. At Paper Safe, we make sure that nobody does. Once a month, our truck stops in front of your office. We carry your locked boxes downstairs, and our machine cuts everything into tiny pieces while you watch. It takes about fifteen minutes. You'll receive a certificate that you can show to your customers, and all of the paper is recycled. There's no long contract, and you pay only for the boxes that we empty. Call us before the end of May, and we'll empty the first two at no charge.`, [
    ["What does Paper Safe do?", "It delivers office supplies. | It stores old files. | It destroys documents. | It repairs machines.", 2, "main_idea", "nn-m", "Cắt vụn giấy tờ cũ ngay trước văn phòng."],
    ["What does the speaker say about the service?", "Customers can observe the work. | It is available at night. | It requires a long contract. | It takes several hours.", 0, "detail", "-nmm", "\"While you watch.\""],
    ["What is offered to people who call before the end of May?", "A special certificate | A lower monthly price | A set of locked boxes | A certain amount of free service", 3, "detail", "mnm-", "Hai hộp đầu tiên được làm miễn phí."],
  ]),
  talk("p4-174", `
Man: One last point before lunch. It's going to be thirty-five degrees next week, and the air-conditioning on our floor won't be repaired until the fifteenth. So until then, you don't have to wear a jacket or a tie. The only exception is when you have a meeting with a client. In that case, please dress as usual. We've also ordered eight large fans, which will arrive tomorrow. And if it gets too hot, you may start at six in the morning and go home at two. Just tell your team leader the day before, so that there's always somebody to answer the phones. Are there any questions?`, [
    ["What is the talk mainly about?", "A menu for a business lunch | Rules for client meetings | The installation of telephones | Measures against the heat", 3, "main_idea", "mmm-", "Trời nóng 35 độ mà điều hòa chưa sửa xong."],
    ["When should employees wear formal clothes?", "When they meet clients | When they work on Fridays | When they start at six | When the fans arrive", 0, "detail", "-nmm", "Ngoại lệ duy nhất là khi gặp khách hàng."],
    ["What should employees who want to start early do?", "Send an e-mail to the director | Inform their team leader | Switch on the fans | Bring their own lunch", 1, "next_action", "n-mm", "Báo trưởng nhóm từ hôm trước."],
  ]),
  talk("p4-175", `
Woman: Good evening, and welcome to the printing plant of the Harbor Herald. Most visitors are surprised that our tours start at ten at night, but that's when the work begins here. In about twenty minutes, the last pages will arrive from the newsroom, and then the big machine behind me will start up. It prints seventy thousand newspapers an hour. When it's running, it's too loud to talk, so I'll explain everything now, and afterward, we'll just watch. You'll find ear protection in the box over there. Please put it on when the red light starts to flash. At the end of the tour, each of you can take home tomorrow's newspaper.`, [
    ["Where are the listeners?", "At a printing plant | At a post office | At a harbor | At a television studio", 0, "place_role", "-nmn", "Nhà in của tờ Harbor Herald."],
    ["Why does the tour take place at night?", "It is cooler at that time. | The machines are in operation then. | The newsroom is closed then. | There are fewer visitors at that time.", 1, "detail", "n-mm", "Mười giờ đêm công việc ở đây mới bắt đầu."],
    ["What should the listeners do when a light flashes?", "Leave the building | Stop taking pictures | Protect their ears | Pick up a newspaper", 2, "next_action", "nn-m", "Đeo đồ bảo vệ tai khi đèn đỏ nhấp nháy."],
  ]),
  talk("p4-176", `
Man: Good morning. Here's the local news. The city council voted last night to make the harbor two meters deeper. At the moment, the largest container ships can't enter the port, and many of them go to Newport instead. According to the harbor master, the city has lost about a quarter of its cargo in five years. The project will cost eighty million dollars and take eighteen months. Fishermen are worried about the noise. The council has promised to stop all work in April and May, when the fish come to the bay. The first machines are expected in September. And now over to Yvonne with the weather.`, [
    ["What is the report about?", "The building of a new bridge across a bay | A project to improve a harbor | The results of an election | An accident involving a ship", 1, "main_idea", "n-mm", "Đào cảng sâu thêm hai mét."],
    ["Why is the project considered necessary?", "The fishing industry is growing. | The port is too noisy. | The water is not clean. | Large ships cannot use the port.", 3, "detail", "mmn-", "Tàu lớn không vào được nên sang Newport."],
    ["What has the council promised to do?", "Stop the work for two months | Give money to the fishermen | Reduce the cost of the project | Buy new machines", 0, "detail", "-mmm", "Ngừng mọi việc trong tháng Tư và tháng Năm."],
  ]),
  talk("p4-177", `
Woman: Thanks for coming. This will only take ten minutes. As you know, we've had new equipment installed in this room, and since then, half of all video meetings have started late. So here's how it works. You don't need a cable anymore. Just touch the screen on the table, type in the number of your meeting, and press the green button. The camera turns by itself and follows the person who's speaking. That's why you shouldn't all talk at the same time. If something doesn't work, please don't pull out any plugs. Press the question mark, and you'll be connected to a technician. Now I'd like each of you to try it once.`, [
    ["Why is the speaker giving the talk?", "Some meetings have not started on time. | A technician has left the company. | The room will be closed for repairs next week. | A number has been changed.", 0, "main_idea", "-mnm", "Từ khi có máy mới, một nửa số cuộc họp qua mạng bắt đầu trễ."],
    ["What does the speaker say about the camera?", "It has to be switched on first. | It needs a new cable. | It moves automatically. | It is being repaired.", 2, "detail", "nm-n", "\"The camera turns by itself.\""],
    ["What should the listeners do if there is a problem?", "Unplug the screen | Restart the meeting | Call the front desk | Press a certain symbol", 3, "next_action", "mmn-", "Bấm dấu hỏi để nói chuyện với kỹ thuật viên."],
  ]),
  talk("p4-178", `
Man: Welcome to another episode of Nobody's Perfect, the podcast in which business owners talk about their biggest mistakes. I'm your host, Rufus Hill. My guest today runs one of the best-known umbrella shops in Dublin. Nine years ago, she wanted to order five hundred umbrellas, and she accidentally typed five thousand. They filled her store, her garage and her parents' living room. What she did next was so clever that it's now taught at business schools. Before we begin, I'd like to thank everybody who sent in questions after last week's episode. We'll answer three of them at the end of the show. Nora Keane, welcome.`, [
    ["What is the podcast about?", "Weather and travel | Errors made by business owners | Careers in teaching | Famous shops in Dublin", 1, "main_idea", "m-mm", "Chủ doanh nghiệp kể sai lầm lớn nhất của mình."],
    ["What did Ms. Keane do nine years ago?", "She opened a business school. | She moved in with her parents. | She ordered too many goods. | She started a podcast.", 2, "detail", "mm-m", "Định đặt 500 chiếc ô mà gõ nhầm thành 5.000."],
    ["What will happen at the end of the show?", "Some questions will be answered. | A new product will be presented. | A winner will be announced. | Some umbrellas will be given away.", 0, "next_action", "-nnm", "Trả lời ba câu hỏi người nghe gửi đến."],
  ]),
  talk("p4-179", `
Woman: Good morning, everybody. I've just seen the weather forecast, and we'll have to change this week's schedule. There'll be heavy rain on Tuesday, so we can't work outside on that day. We'll move that job to Thursday, and do Thursday's job on Tuesday instead, since it's all indoors. The other days stay the same. Please cover the wood in the yard before you go home tonight. Last month, we had to throw away a whole pile of boards because they'd gotten wet. And one more thing. The client is coming to look at the site on Friday at noon, so I want the stairs to be clean by then.`, [
    ["Look at the graphic. What will the workers most likely do on Tuesday?", "Put in windows | Work on the roof | Lay a floor | Install wiring", 3, "graphic", "mmm-", "Việc thứ Năm (đi dây điện) đổi sang thứ Ba.", 2],
    ["What are the listeners asked to do tonight?", "Clean the stairs | Protect some material | Throw away some boards | Call the client", 1, "next_action", "m-mm", "Che gỗ ngoài sân trước khi về."],
    ["What will happen on Friday?", "New wood will be delivered. | The weather will get worse. | The client will visit the site. | The project will be finished ahead of time.", 2, "detail", "mm-n", "Khách đến xem công trình trưa thứ Sáu."],
  ], "Schedule, Site 4\nMonday: Windows\nTuesday: Roof\nWednesday: Kitchen floor\nThursday: Electrical wiring\nFriday: Painting"),
  talk("p4-180", `
Man: Thanks for writing down your working hours last month. On this slide, you can see how our sales team spends an average week. I was shocked. We pay people to talk to customers, and they do that for only nine hours. The largest block is paperwork, and that's where I'd like to start. From March on, two assistants will take over most of it. Then there's the second-largest block. I'm sure that we can cut that one in half. Thirty minutes is enough for most topics, and not everybody has to be in the room. E-mail is a more difficult question, and I don't have an answer yet. If you do, come and see me this week.`, [
    ["How did the company collect the information?", "Employees recorded their hours. | A consultant interviewed the team. | Customers filled in a form. | A computer program counted e-mails.", 0, "detail", "-nmm", "Nhân viên ghi lại giờ làm trong tháng trước."],
    ["Look at the graphic. What does the speaker want to cut in half?", "The time for customers | The time for paperwork | The time for e-mail | The time for meetings", 3, "graphic", "mmm-", "Khối lớn thứ hai là họp: 10 giờ.", 2],
    ["What will happen in March?", "The sales team will move. | New software will be introduced. | Two people will help with the paperwork. | A slide will be corrected.", 2, "next_action", "nn-m", "Hai trợ lý nhận phần lớn giấy tờ."],
  ], "Average Week, Sales Team\nPaperwork: 13 hours\nMeetings: 10 hours\nCustomers: 9 hours\nE-mail: 8 hours"),
];
