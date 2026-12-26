import { p2 } from "./base";
import { type CompactQuestion, group } from "./compact";
import { photo } from "./part1";

/** Đề thứ năm: phần Nghe. Tự soạn, chưa qua giáo viên duyệt. */
export const exam5Part1 = [
  photo("25", "27", "Hannah Morgan", "Women's_clothes_store_(Unsplash).jpg",
    ["Shoes are arranged on the floor.", "Some clothes are on display.", "A customer is trying on a sweater.", "Some shirts are being folded."], 1, "things", 1,
    "Quần áo treo trên giá để trưng bày. Không có khách hay người gấp áo, cũng không thấy giày."),
  photo("26", "28", "Crew", "Desks_and_cubicles_(Unsplash).jpg",
    ["Desks have been set up in a row.", "Employees are typing at their desks.", "Some plants are being watered.", "A chair is lying on its side."], 0, "things", 2,
    "Các bàn làm việc xếp nối nhau thành một hàng. Không có người, chậu cây đứng yên và ghế vẫn dựng thẳng."),
  photo("27", "29", "Ali Yahya", "Restaurant_crew_socializing_(Unsplash_VCJgvwJbC50).jpg",
    ["Some customers are paying their bill.", "A man is setting a table.", "Some dishes are being washed in a sink.", "Some workers are standing near a counter."], 3, "people_things", 2,
    "Nhóm nhân viên đeo tạp dề đứng cạnh quầy. Không ai dọn bàn, rửa bát hay trả tiền."),
  photo("28", "30", "Grant Lemons", "Modern_apartment_building_(Unsplash).jpg",
    ["Workers are painting a building.", "A crane is lifting some glass panels.", "The building has balconies on different levels.", "The windows are covered with wooden boards."], 2, "things", 2,
    "Tòa nhà có ban công nhô ra ở nhiều tầng. Không có công nhân, cần cẩu hay ván gỗ."),
  photo("29", "31", "Aleks Dorohovich", "Books,_pencils,_laptop,_and_iphone_on_a_desk_(Unsplash).jpg",
    ["A phone has been left on an open book.", "Some pencils are in a cup.", "The laptop has been closed.", "Books are scattered on the floor."], 0, "things", 2,
    "Điện thoại nằm trên cuốn sách đang mở. Bút chì đặt trên sổ, máy tính đang mở, sách xếp trên bàn."),
  photo("30", "32", "Yingchou Han", "Stockholm_man_with_headphones_(Unsplash).jpg",
    ["He is taking off a jacket.", "He is opening a backpack.", "He is crossing a bridge.", "He is wearing earphones."], 3, "one_person", 1,
    "Dây tai nghe màu trắng thấy rõ. Anh đang mặc áo khoác và đeo ba lô, không cởi hay mở chúng ra."),
];

export const exam5Part2 = [
  p2("p2-101", "Where's the nearest place to buy stamps?", ["Yes, I'll have one, thanks.", "There's a shop on the corner.", "It cost less than a dollar."], 1, ["wh_where"],
    "Hỏi nơi mua tem. (C) nói về giá, liên quan nhưng sai loại thông tin."),
  p2("p2-102", "Who left these gloves in the kitchen?", ["They look like Anton's.", "They're in the bottom drawer.", "I love cooking, too."], 0, ["wh_who"],
    "Đoán chủ nhân của đôi găng. (B) trả lời nơi chốn, (C) nhắc tới việc bếp núc."),
  p2("p2-103", "When are they going to announce the winner?", ["The announcer was very funny.", "In front of the whole class.", "Sometime next week, I think."], 2, ["wh_when"],
    "Hỏi thời điểm. (A) dùng \"announcer\" cùng gốc với \"announce\"."),
  p2("p2-104", "Are you coming to Sofia's farewell party?", ["She's moving to Lisbon next month.", "I wouldn't miss it.", "It was a welcome change."], 1, ["yes_no", "indirect_answer"],
    "\"I wouldn't miss it\" nghĩa là chắc chắn đến. (A) nói về Sofia nhưng không trả lời câu hỏi."),
  p2("p2-105", "Why is the front gate locked?", ["Because the guard is on his break.", "At about six in the morning.", "I'll look for it later this afternoon."], 0, ["wh_why"],
    "Nêu lý do. (C) dùng \"look\" gần âm với \"locked\"."),
  p2("p2-106", "How many copies should I print?", ["On both sides of the paper.", "Yes, a cup of coffee, please.", "Thirty will be enough."], 2, ["wh_how"],
    "Hỏi số lượng. (A) nói cách in, (B) dùng \"coffee\" gần âm với \"copies\"."),
  p2("p2-107", "Could I borrow your ladder this weekend?", ["He wrote me a long letter.", "Sure, it's in the garage.", "The weekend went by so fast."], 1, ["request_offer"],
    "Đồng ý cho mượn thang. (A) dùng \"letter\" gần âm với \"ladder\"."),
  p2("p2-108", "What's the fastest way to the stadium?", ["Take the subway at this hour.", "About forty thousand seats.", "It was built last year."], 0, ["wh_what"],
    "Hỏi cách đi nhanh nhất. (B) và (C) nói về sân vận động nhưng không phải đường đi."),
  p2("p2-109", "The air conditioner is making me cold.", ["Yes, the condition is excellent.", "I caught it last winter.", "I can turn it down for you."], 2, ["statement"],
    "Đề nghị giảm máy lạnh. (A) dùng \"condition\" gần âm với \"conditioner\"."),
  p2("p2-110", "Didn't Mr. Abara sign the form?", ["The sign is above the door.", "He's doing it right now.", "It's a different kind of farm."], 1, ["negative_question", "indirect_answer"],
    "Ông ấy đang ký. (A) dùng \"sign\" với nghĩa biển hiệu, (C) dùng \"farm\" gần âm với \"form\"."),
  p2("p2-111", "Do you prefer the round table or the square one?", ["The round one, if there's space.", "Let's meet at the main square downtown.", "Yes, I'd prefer that."], 0, ["choice_question"],
    "Chọn bàn tròn. (C) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
  p2("p2-112", "Which bus goes to the university?", ["He studied chemistry there.", "Every fifteen minutes or so.", "The blue one, number twelve."], 2, ["wh_what"],
    "Hỏi xe buýt nào. (B) trả lời tần suất."),
  p2("p2-113", "You ordered enough chairs, didn't you?", ["Put them in alphabetical order.", "Fifty, just like you said.", "He's sharing an office."], 1, ["tag_question"],
    "Xác nhận đã đặt năm mươi ghế. (A) dùng \"order\" với nghĩa thứ tự, (C) dùng \"sharing\" gần âm với \"chairs\"."),
  p2("p2-114", "How was your interview at the bank?", ["They offered me the job!", "By the river bank.", "It started at a quarter past ten."], 0, ["wh_how"],
    "Kể kết quả buổi phỏng vấn. (B) dùng \"bank\" với nghĩa bờ sông."),
  p2("p2-115", "Is this seat taken?", ["I'll take two of them.", "The seats are very comfortable.", "My wife will be right back."], 2, ["yes_no", "indirect_answer"],
    "\"Vợ tôi quay lại ngay\" nghĩa là ghế đã có người. (A) dùng \"take\" với nghĩa mua."),
  p2("p2-116", "Why don't we eat outside today?", ["Because he wasn't hungry.", "It looks like it might rain.", "Yes, the inside is painted."], 1, ["request_offer", "indirect_answer"],
    "Lời rủ, đáp án từ chối khéo vì trời có thể mưa. (A) hiểu nhầm thành câu hỏi lý do."),
  p2("p2-117", "When did you move into this neighborhood?", ["Just after my son was born.", "My neighbor is a dentist.", "It's about two blocks from the park."], 0, ["wh_when"],
    "Mốc thời gian là lúc con trai chào đời. (B) dùng \"neighbor\" gần âm với \"neighborhood\"."),
  p2("p2-118", "I can't get this door to open.", ["We open at nine on weekdays.", "Yes, it's an open question.", "Try pulling it toward you."], 2, ["statement"],
    "Hướng dẫn cách mở cửa. (A) và (B) dùng \"open\" với nghĩa khác."),
  p2("p2-119", "What should I wear to the ceremony?", ["In the city hall, I believe.", "Something formal would be best.", "I really don't know where it is."], 1, ["wh_what"],
    "Hỏi trang phục. (C) dùng \"where\" đồng âm với \"wear\"."),
  p2("p2-120", "Hasn't the mail arrived yet?", ["It usually comes after lunch.", "Yes, he's a male nurse.", "I arrived by train this morning."], 0, ["negative_question", "indirect_answer"],
    "Thường sau bữa trưa thư mới đến, tức là chưa có. (B) dùng \"male\" đồng âm với \"mail\"."),
  p2("p2-121", "Who's responsible for updating the Web site?", ["It was updated on Monday.", "Because the old one was slow.", "That would be Ingrid's team."], 2, ["wh_who"],
    "Hỏi người phụ trách. (A) trả lời thời điểm, (B) trả lời lý do."),
  p2("p2-122", "Would you mind closing the window?", ["The store closes at eight.", "Not at all.", "I've changed my mind."], 1, ["request_offer"],
    "\"Would you mind\" trả lời \"Not at all\" là đồng ý giúp. (C) dùng \"mind\" với nghĩa khác."),
  p2("p2-123", "How often does the committee meet?", ["On the first Monday of every month.", "They serve meat and fish.", "They're in the small meeting room upstairs."], 0, ["wh_how"],
    "Hỏi mức độ thường xuyên. (B) dùng \"meat\" đồng âm với \"meet\"."),
  p2("p2-124", "This suitcase is heavier than I expected.", ["In case it rains, I suppose.", "I expect him at four.", "Let me carry it for you."], 2, ["statement"],
    "Đề nghị xách giúp. (A) dùng \"case\" gần âm với \"suitcase\"."),
  p2("p2-125", "Did you call the client or send an e-mail?", ["Yes, I certainly did.", "I haven't done either yet.", "He's a new client of ours."], 1, ["choice_question"],
    "Chưa làm việc nào trong hai việc. (A) trả lời \"Yes\" cho câu hỏi lựa chọn nên sai."),
];

export const exam5ShortTraps = `
p1-25 o-oo
p1-26 -oad
p1-27 oao-
p1-28 oo-o
p1-29 -ddd
p1-30 aao-
p2-101 y-t
p2-102 -tl
p2-103 st-
p2-104 l-r
p2-105 -ts
p2-106 ts-
p2-107 s-r
p2-108 -tl
p2-109 sl-
p2-110 r-s
p2-111 -ry
p2-112 lt-
p2-113 r-s
p2-114 -rt
p2-115 rr-
p2-116 t-r
p2-117 -st
p2-118 rr-
p2-119 t-s
p2-120 -sr
p2-121 tt-
p2-122 r-r
p2-123 -st
p2-124 sr-
p2-125 y-r`;

const talk = (key: string, passage: string, questions: CompactQuestion[], graphic?: string) =>
  group(key, key.startsWith("p3") ? "listening_3" : "listening_4", passage, questions, graphic);

export const exam5Listening = [
  // ---------- Part 3 ----------
  talk("p3-53", `
Man: Good evening. I have a table for two at seven, under the name Bertrand.
Woman: Welcome, Mr. Bertrand. I'm afraid the group at your table is still having coffee. It'll be about fifteen minutes.
Man: That's all right. Could we wait outside? It's such a lovely evening.
Woman: Of course. There are some benches in the garden, and I'll bring you a drink. It's on the house.
Man: That's very kind. Oh, and could we have a table by the window? It's our anniversary.
Woman: Congratulations! I'll see what I can do.`, [
    ["Where are the speakers?", "In a garden store | In a hotel lobby | In a restaurant | In a theater", 2, "place_role", "mn-n", "Người nam đặt bàn hai người lúc bảy giờ."],
    ["What does the woman offer the man?", "A free drink | A new date | A discount on a meal | A larger table", 0, "detail", "-nnm", "\"I'll bring you a drink. It's on the house\": nhà hàng mời."],
    ["What does the man mention about the evening?", "He has a train to catch. | He is meeting a client. | It is his birthday. | It is a special occasion.", 3, "detail", "nnn-", "\"It's our anniversary\": kỷ niệm ngày cưới."],
  ]),
  talk("p3-54", `
Woman: Hi, Dmitri. I'm putting together the welcome folder for the new interns. Is there anything I should change from last year?
Man: The map. We've moved two departments since then, and last summer half the group ended up in the basement.
Woman: I remember that! Do you have a newer one?
Man: I drew one for the fire drill. I'll send it to you. You might also add a page about the cafeteria hours.
Woman: Good idea. They arrive on Monday, so I want to print everything by Thursday.
Man: Then use the printer on the third floor. The one on this floor is almost out of ink.`, [
    ["What is the woman preparing?", "Some information for new staff | A schedule for a fire drill | A lunch menu | A plan for moving two departments", 0, "main_idea", "-mnm", "\"The welcome folder for the new interns.\""],
    ["What problem did last year's interns have?", "They missed a meal. | They got lost. | They had no printer. | They arrived on the wrong day.", 1, "inference", "n-mn", "Bản đồ cũ khiến nửa nhóm đi nhầm xuống tầng hầm.", 2],
    ["What does the man recommend?", "Buying more ink | Printing everything on Monday | Drawing a new map | Using a different printer", 3, "next_action", "mmm-", "\"Use the printer on the third floor.\" Bản đồ thì anh đã vẽ sẵn."],
  ]),
  talk("p3-55", `
Man: Excuse me, does this train stop at Fulton?
Woman: Not on weekends, I'm sorry to say. You'll need to get off at Grant Street and take the number five bus.
Man: How long does that take?
Woman: About twenty minutes in all. But there's a street fair near Fulton today, so the bus may be slow. Are you in a hurry?
Man: My niece is playing the violin at three. I promised her I'd be there.
Woman: Then I'd walk from Grant Street if I were you. It's only a mile, and you'll pass the fair on the way.`, [
    ["What does the woman say about the train?", "It is running almost an hour late. | It does not stop at Fulton today. | It goes to the airport. | It is only for ticket holders.", 1, "detail", "n-nn", "\"Not on weekends.\""],
    ["Where is the man going?", "To a street fair | To a bus station | To a performance | To a family dinner", 2, "inference", "mm-n", "Cháu gái anh chơi vĩ cầm lúc ba giờ.", 2],
    ["What does the woman suggest?", "Going part of the way on foot | Taking a taxi | Coming back on another day | Buying a different ticket", 0, "next_action", "-nnn", "\"I'd walk from Grant Street if I were you.\""],
  ]),
  talk("p3-56", `
Woman: Mr. Quist, thanks for sending your designs for our new logo. The team really likes the one with the wave.
Man: I'm glad to hear it. Is there anything you'd like me to change?
Woman: Only the color. The green is beautiful, but our main competitor uses almost the same shade.
Man: I didn't realize that. I could try a dark blue, or maybe orange.
Woman: Let's look at both. Our director is back from Seoul on Tuesday, and she'd like to choose before the trade show.
Man: No problem. You'll have two new versions by Monday morning.`, [
    ["Who most likely is the man?", "A sales director | A travel agent | A boat builder | A graphic designer", 3, "place_role", "mnn-", "Anh thiết kế biểu tượng cho công ty."],
    ["Why does the woman want to change the color?", "It is hard to print. | The director does not like green very much. | It is similar to another company's. | It looks too dark.", 2, "detail", "nm-n", "\"Our main competitor uses almost the same shade.\""],
    ["What will the man do by Monday?", "Prepare more designs | Meet with the director | Travel to Seoul | Visit a trade show", 0, "next_action", "-mmm", "\"You'll have two new versions by Monday morning.\""],
  ]),
  talk("p3-57", `
Man: Did you hear about the bakery downstairs? They're closing at the end of the month.
Woman: No! I buy my breakfast there every day. What happened?
Man: Nothing bad. The owners are retiring. They've been there for thirty-four years.
Woman: Good for them. But where will we get our birthday cakes now?
Man: Funny you should say that. They're teaching their recipes to a young couple who want to open a place on Canal Street.
Woman: Really? We should organize something for the owners. Maybe a card signed by the whole building.
Man: I love it. I'll buy one at lunch.`, [
    ["What are the speakers mainly discussing?", "A new recipe | The closing of a shop | A birthday party | The price of breakfast", 1, "main_idea", "m-mn", "Tiệm bánh dưới nhà sắp đóng cửa cuối tháng."],
    ["What does the man say about the bakery owners?", "They are passing on their knowledge. | They are moving to Canal Street. | They are having money problems. | They started the business last year.", 0, "detail", "-wnn", "\"They're teaching their recipes to a young couple.\" Người mở tiệm ở phố Canal là cặp đôi trẻ."],
    ["What will the man buy?", "A cake | Some breakfast | A present | A card", 3, "next_action", "mmn-", "Người nữ gợi ý tấm thiệp, anh nói \"I'll buy one at lunch.\""],
  ]),
  talk("p3-58", `
Woman: Hello, this is Nadia from Greenfield Garage. Your car is ready, Mr. Sung.
Man: Already? I thought it would take until Friday.
Woman: It wasn't the engine after all. A small part had come loose, and that was making the noise.
Man: What a relief. So how much do I owe you?
Woman: Just forty dollars. We also noticed that your back tires are quite worn. They're fine for now, but you should replace them before winter.
Man: Thanks for telling me. I finish work at five thirty. Will you still be open?
Woman: We close at five, but I'll leave the key with the café next door. You can pay tomorrow.`, [
    ["Why is the man surprised?", "The price is very high. | The work was finished early. | The whole engine was replaced. | The garage has moved.", 1, "detail", "n-mn", "\"Already? I thought it would take until Friday.\""],
    ["What does the woman advise the man to do before winter?", "Buy new tires | Check the engine | Sell the car | Change the oil", 0, "detail", "-mnn", "\"Your back tires are quite worn ... you should replace them before winter.\""],
    ["How will the man get his key?", "The woman will bring it to his office. | It will be sent by mail. | He will collect it from a café. | He will wait until Friday.", 2, "next_action", "nn-m", "\"I'll leave the key with the café next door.\""],
  ]),
  talk("p3-59", `
Man: Thanks for meeting me, Ms. Ferro. I've read your plan for the community theater, and I'd love to support it. But I have a few questions.
Woman: Please, go ahead.
Man: You expect to sell two hundred tickets for each show. The old theater never sold more than ninety.
Woman: The old theater had uncomfortable seats and no heating! Besides, we'll offer half-price tickets to students, and there are three schools nearby.
Man: That's a fair point. And who would run it from day to day?
Woman: I would, at least for the first two years. I managed a concert hall in Porto before I moved here.
Man: I see. Could you send me the full budget? I'd like my accountant to look at it.`, [
    ["What is the purpose of the meeting?", "To audition for a part in a play | To sell some tickets | To repair a building | To discuss support for a project", 3, "main_idea", "nmn-", "\"I've read your plan for the community theater, and I'd love to support it.\""],
    ["Why does the man say, \"The old theater never sold more than ninety\"?", "To praise the old theater | To correct a spelling mistake | To express doubt about a number | To suggest a lower price", 2, "speaker_intent", "nn-n", "Anh nghi ngờ con số hai trăm vé mỗi buổi.", 2],
    ["What did Ms. Ferro do in Porto?", "She managed a concert hall. | She taught at a school. | She worked as an accountant. | She studied music.", 0, "detail", "-mmn", "\"I managed a concert hall in Porto before I moved here.\""],
  ]),
  talk("p3-60", `
Woman: The flower order for the Hendricks wedding just came in, and it's all wrong. We asked for cream roses, and these are bright yellow.
Man: Oh no. The wedding's tomorrow! Did you call the farm?
Woman: Yes, and they were very sorry, but the next delivery isn't until Monday.
Woman 2: What about the market on Dock Street? They get fresh flowers at four in the morning.
Man: That could work. I live near there, so I'll go. How many do we need?
Woman: A hundred and twenty. And take the van, because they won't fit in your car.
Woman 2: I'll come in early, too. If we start at six, we can finish by ten.`, [
    ["What is the problem?", "A wedding has been canceled. | The wrong flowers were delivered. | A van has broken down. | A flower farm has closed for the winter.", 1, "main_idea", "n-nn", "Đặt hồng kem nhưng nhận hồng vàng."],
    ["What will the man do tomorrow morning?", "Call a farm | Attend a wedding | Repair a van | Go to a market", 3, "next_action", "mmm-", "Chợ có hoa tươi lúc bốn giờ sáng, anh ở gần đó nên sẽ đi."],
    ["What does the second woman offer to do?", "Start work early | Deliver the flowers | Speak with the customer | Lend her car", 0, "next_action", "-nnm", "\"I'll come in early, too.\""],
  ]),
  talk("p3-61", `
Man: Hi, I'm calling about the apartment on Alder Road. Is it still available?
Woman: Yes, it is. It has two bedrooms and a small study, and the rent includes heating.
Man: That sounds perfect. I work from home, so I need a quiet place. Is there much traffic?
Woman: The street itself is quiet, but I should tell you that there's a music school on the ground floor. The lessons finish at seven.
Man: Hmm. I'm on the phone with customers most of the day.
Woman: I understand. We have another one on Elm Street that might suit you better. It's a bit smaller, but it's on the top floor.
Man: Could I see that one this week?`, [
    ["What is the man looking for?", "A music teacher | An office building | A place to live | A job near his home", 2, "main_idea", "mn-m", "Anh gọi hỏi về căn hộ còn trống."],
    ["What does the man imply when he says, \"I'm on the phone with customers most of the day\"?", "The music lessons would be a problem. | He does not have time for a visit this week. | He needs a better telephone. | His customers live nearby.", 0, "speaker_intent", "-nnn", "Anh cần yên tĩnh mà tầng trệt có trường dạy nhạc.", 2],
    ["What is true about the property on Elm Street?", "It includes a study. | It has two floors. | It is on the ground floor near a school. | It is smaller than the other one.", 3, "detail", "mnm-", "\"It's a bit smaller, but it's on the top floor.\""],
  ]),
  talk("p3-62", `
Woman: Good afternoon, Pinewood Library. How can I help?
Man: Hi. I'd like to use one of your meeting rooms on Thursday evening. There'll be nine of us. We're starting a chess club.
Woman: What fun! Let me see. For nine people, the Birch Room would be big enough, but it's taken on Thursday. I could give you the next size up for the same price.
Man: Wonderful. Is there anything we need to know?
Woman: Food isn't allowed, but drinks with lids are fine. And please put the tables back when you've finished.
Man: Of course. Should I pay now?
Woman: No, just stop by the desk when you arrive.`, [
    ["Why does the man need a room?", "For a club meeting | For a birthday party | For a job interview | For a music lesson", 0, "main_idea", "-nnn", "\"We're starting a chess club.\""],
    ["Look at the graphic. Which room will the man use?", "The Maple Room | The Birch Room | The Cedar Room | The Oak Room", 2, "graphic", "mm-m", "Birch (10 người) đã có người đặt, lấy phòng lớn hơn một cỡ là Cedar.", 3],
    ["What are the man and his group asked to do?", "Bring their own tables and chairs | Return the furniture to its place | Pay in advance | Leave before seven", 1, "detail", "m-mn", "\"Please put the tables back when you've finished.\""],
  ], "Meeting Rooms\nMaple Room: up to 6 people\nBirch Room: up to 10 people\nCedar Room: up to 18 people\nOak Room: up to 40 people"),
  talk("p3-63", `
Man: Are you joining the company picnic on Sunday, Greta?
Woman: I'd love to, but I'm not sure how to get there. My car is at my sister's this month.
Man: They've organized a bus. Here's the timetable. Where do you live again?
Woman: On Mill Lane, right behind the post office.
Man: Then that's your stop. I get on at the one after yours, so save me a seat!
Woman: I will. Do we need to bring anything?
Man: Just something to sit on. The food's being taken care of, and there'll be games for the kids.`, [
    ["Why is the woman unsure about the picnic?", "She has to work. | She does not have her car. | She does not like the food. | She is visiting her sister.", 1, "detail", "n-nm", "\"My car is at my sister's this month.\""],
    ["Look at the graphic. What time will the man get on the bus?", "9:00 | 9:15 | 9:40 | 9:25", 3, "graphic", "mmm-", "Người nữ lên ở bưu điện lúc 9:15, người nam ở trạm kế tiếp: 9:25.", 3],
    ["What should the woman bring?", "A blanket or a chair | A birthday cake | A game for the children | Some drinks", 0, "inference", "-nmn", "\"Just something to sit on.\"", 2],
  ], "Picnic Bus\n9:00 Town Hall\n9:15 Post Office\n9:25 Swimming Pool\n9:40 Hospital"),
  talk("p3-64", `
Woman: Excuse me. I'm looking for a wall paint for my daughter's bedroom. She wants something bright, but not too bright.
Man: How about one of these? They're all washable, which is useful in a child's room.
Woman: That's exactly what I need. She draws on everything! Is there one that dries quickly? I'd like to finish in a day.
Man: Let me show you the list. This one dries in an hour, so you can put on a second coat the same morning.
Woman: Perfect. The room is about twelve square meters. Will one can be enough?
Man: For two coats, I'd take two. You can always return a can if you haven't opened it.`, [
    ["Who is the woman shopping for?", "A neighbor | A customer | Her daughter | Her sister", 2, "detail", "nn-n", "\"A wall paint for my daughter's bedroom.\""],
    ["Look at the graphic. Which paint will the woman most likely buy?", "Sunrise | Meadow | Lagoon | Coral", 1, "graphic", "m-mm", "Loại khô trong một giờ là Meadow.", 2],
    ["What does the man say about unopened cans?", "They can be brought back. | They must be kept in a cool place. | They last for one year. | They are cheaper in pairs.", 0, "detail", "-nnn", "\"You can always return a can if you haven't opened it.\""],
  ], "Washable Wall Paint: Drying Time\nSunrise (yellow): 4 hours\nMeadow (green): 1 hour\nLagoon (blue): 3 hours\nCoral (pink): 2 hours"),
  talk("p3-65", `
Man: Good news, Alicia. The museum wants us to clean all four of the paintings from the storm.
Woman: That's wonderful! When do we start?
Man: The first one arrives on Monday. They'd like to have the portrait back before their gala in June, so we'll begin with that.
Woman: How bad is the damage?
Man: Mostly water stains. But the frame of the largest one is cracked, and that's not something we can fix.
Woman: My old teacher repairs frames. He's retired, but he still takes on small jobs. Shall I ask him?
Man: Please do. And let's take photographs of everything before we touch it.`, [
    ["What do the speakers do?", "They sell frames. | They clean paintings. | They give museum tours. | They forecast the weather.", 1, "place_role", "m-mn", "Bảo tàng giao cho họ làm sạch bốn bức tranh."],
    ["Why will they begin with the portrait?", "It is the smallest one. | It has the most serious damage. | It has already arrived. | It is needed for an event.", 3, "detail", "nnn-", "Bảo tàng cần nó trước buổi tiệc tháng Sáu."],
    ["What does the woman offer to do?", "Contact someone she knows | Take some photographs | Repair the frame by herself | Drive to the museum", 0, "next_action", "-mmn", "Cô đề nghị hỏi thầy cũ, người sửa khung tranh."],
  ]),

  // ---------- Part 4 ----------
  talk("p4-41", `
Woman: Hi, Kenji, it's Laura from the front office. I'm calling about the training day on Wednesday. The room we booked has a leak in the ceiling, so we've moved to the conference center across the street. The time is the same, half past nine. I know you were planning to bring your own speakers, but you won't need them, since the new room has everything. One more thing. Three people from the Leeds office have asked to join us. Could you print some extra handouts? Thanks, and see you then.`, [
    ["Why was the location changed?", "The first room was too small. | The first room was damaged. | The new room is cheaper. | The new room is closer to Leeds.", 1, "detail", "n-nm", "\"The room we booked has a leak in the ceiling.\""],
    ["What does the woman say Kenji should NOT bring?", "Some handouts | A computer | Some speakers | A key", 2, "detail", "mn-n", "\"You won't need them, since the new room has everything.\""],
    ["What does the woman ask Kenji to do?", "Make more copies | Call the Leeds office | Arrive earlier | Repair a ceiling", 0, "next_action", "-mnm", "\"Could you print some extra handouts?\""],
  ]),
  talk("p4-42", `
Man: Attention, passengers waiting for flight 206 to Montreal. We're sorry to announce a delay of about ninety minutes. The plane that will take you there is on its way from Boston, where it had to wait for snow to be cleared from the runway. In the meantime, please show your boarding pass at any café in the departure hall, and you'll receive a free hot drink and a sandwich. We'll make another announcement at a quarter to five. Please stay close to gate twelve.`, [
    ["What caused the delay?", "A mechanical problem | A missing passenger | A sudden change of gate | Weather in another city", 3, "detail", "nnn-", "Máy bay phải chờ dọn tuyết ở Boston."],
    ["What can passengers receive?", "A hotel room | Something to eat and drink | A new boarding pass at gate twelve | Money for a taxi", 1, "detail", "n-mn", "\"You'll receive a free hot drink and a sandwich.\""],
    ["What will happen at 4:45?", "The plane will leave. | The cafés will close. | More information will be given. | Passengers will move to another gate.", 2, "detail", "mm-n", "\"We'll make another announcement at a quarter to five.\""],
  ]),
  talk("p4-43", `
Woman: If you've ever moved to a new home, you know the feeling. You open a box marked "kitchen," and you find winter boots. My name is Olive Tran, and I started Label Lady after my third move in five years. We don't carry your sofa. What we do is spend one afternoon at your home, sort what you own, and give every box a code. You scan the code with your phone and see a photograph of what's inside. Call this week, and we'll sort your garage for free.`, [
    ["What service does the company provide?", "It organizes belongings. | It carries furniture. | It sells winter clothes. | It repairs garages.", 0, "main_idea", "-mmm", "\"Sort what you own, and give every box a code.\" Họ nói rõ là không khuân sofa."],
    ["How can customers see what is in a box?", "By opening it | By reading a list | By calling Ms. Tran | By using a phone", 3, "detail", "mnm-", "\"You scan the code with your phone.\""],
    ["Why does the speaker mention winter boots?", "To describe a new product | To explain why she likes the winter season | To give an example of a common problem | To talk about her hobby", 2, "inference", "nn-n", "Thùng ghi \"kitchen\" mà lại đựng ủng, một tình huống ai chuyển nhà cũng gặp.", 2],
  ]),
  talk("p4-44", `
Man: Good morning, everyone, and thanks for coming out so early. Today we're going to plant two hundred trees along the river. Each of you should have a pair of gloves and a small spade. If not, see Bettina by the blue truck. Please work in pairs. One person digs, and the other holds the tree straight. Now, the ground near the water is softer than it looks, so stay behind the white line. We'll stop at noon for soup, and I promise you, you'll have earned it.`, [
    ["Who most likely are the listeners?", "Truck drivers | Volunteers | Cooks | River guides", 1, "place_role", "m-nm", "Nhóm người đến trồng cây dọc bờ sông."],
    ["Why should some listeners see Bettina?", "To get some equipment | To sign a form | To find a partner to work with | To order lunch", 0, "detail", "-nmm", "Ai chưa có găng tay và xẻng thì gặp cô ấy."],
    ["What does the speaker warn listeners about?", "Heavy tools | Cold weather | Fast trucks | Soft ground", 3, "detail", "nnm-", "\"The ground near the water is softer than it looks.\""],
  ]),
  talk("p4-45", `
Woman: And finally, some news about our own station. After twenty-two years, Gerald Finch is leaving the breakfast show. Gerald has woken up at three thirty every working day since he joined us, and he says that he's looking forward to finding out what the evening is like. His last program will be on Friday, the thirtieth. From the following Monday, you'll wake up with Zara Osman, who many of you know from the weekend sports report. Do you have a favorite moment from Gerald's show? Leave us a message, and we may play it on Friday.`, [
    ["What is the announcement mainly about?", "A new sports program | A change of radio hosts | A station's anniversary | A late-night show", 1, "main_idea", "m-nn", "Gerald rời chương trình sáng, Zara thay thế."],
    ["What does the speaker suggest about Mr. Finch?", "He is used to getting up early. | He prefers working in the evening. | He will report on sports. | He joined the station recently.", 0, "inference", "-nmn", "Ngày làm việc nào anh cũng dậy lúc ba rưỡi sáng."],
    ["What are listeners invited to do?", "Visit the station | Vote for a new host | Share a memory | Apply for a job", 2, "next_action", "nn-n", "\"Do you have a favorite moment from Gerald's show? Leave us a message.\""],
  ]),
  talk("p4-46", `
Man: Thank you all for staying late. As you've seen, we sold more umbrellas in September than in the whole of last year. That's the good news. The bad news is that we've run out, and October is usually even wetter. I called the factory this morning. They can send us five thousand by the twelfth, but only if we order today. It's a lot of money. I'd like to hear what you think, because I don't want to make this decision alone. And if the sun shines all month, well, we'll all be getting umbrellas for our birthdays.`, [
    ["What does the speaker say about September?", "It rained every day. | The factory was closed. | Prices were reduced. | Sales were very high.", 3, "detail", "nmn-", "Tháng Chín bán được nhiều ô hơn cả năm ngoái."],
    ["What does the speaker want the listeners to do?", "Give their opinions | Work every evening | Call the factory | Count the umbrellas", 0, "next_action", "-nmn", "\"I'd like to hear what you think.\""],
    ["What does the speaker imply when he says, \"we'll all be getting umbrellas for our birthdays\"?", "He likes giving presents. | Employees will receive a bonus. | Many of the products might not be sold. | The umbrellas are of high quality.", 2, "speaker_intent", "nn-n", "Nói đùa: nếu trời nắng cả tháng thì ô sẽ ế.", 3],
  ]),
  talk("p4-47", `
Woman: Hello, you've reached the Seaview Dental Clinic. We're closed for the holidays and will open again on January third at eight A.M. If you need to change an appointment, please leave your name and number after the tone, and we'll call you back on the third. If you're in pain and can't wait, Dr. Harlan at the Bridge Street Clinic is seeing our patients until then. His number is on our Web site, along with some advice on what to do in the meantime. Happy New Year.`, [
    ["Why is the clinic closed?", "It is a holiday. | A doctor is ill. | It is being repaired. | It is moving to Bridge Street.", 0, "detail", "-nnm", "\"We're closed for the holidays.\""],
    ["Who should contact Dr. Harlan?", "New patients | People who want to change an appointment | People who need help right away | Dentists looking for work", 2, "detail", "nm-n", "\"If you're in pain and can't wait.\""],
    ["What can be found on the Web site?", "A list of prices | A telephone number | A map of the town | A holiday schedule", 1, "detail", "n-nm", "\"His number is on our Web site.\""],
  ]),
  talk("p4-48", `
Man: Welcome to the Glass House. In a few minutes, we'll walk through four rooms, and you'll see how a simple cup is made from sand and fire. In the first room, it's warm. In the second, it's very warm, so I suggest leaving your coats on the hooks behind you. You may take pictures everywhere except in the last room, where our artists are working on a secret order for a royal family. That's all I'm allowed to say! After the tour, you'll have a chance to blow your own glass ball. It'll be cool enough to take home tomorrow.`, [
    ["What are the listeners advised to do?", "Buy a cup | Stay near the exit doors | Leave their coats behind | Drink some water", 2, "detail", "mn-n", "Phòng thứ hai rất nóng nên nên treo áo khoác lại."],
    ["What is not allowed in the last room?", "Taking photographs | Talking to the artists | Eating and drinking | Touching the walls", 0, "detail", "-mnn", "\"You may take pictures everywhere except in the last room.\""],
    ["What can listeners do at the end of the tour?", "Meet a royal family | Place a special order for a cup | Watch a short film | Make something themselves", 3, "detail", "mmn-", "\"You'll have a chance to blow your own glass ball.\""],
  ]),
  talk("p4-49", `
Woman: Good morning, team. Here's the plan for the store opening on Saturday. You can see your positions on the sheet. There's one change. Pavel has hurt his back, so he can't lift anything this week. He'll take over the welcome desk, and Mina, you'll do his job instead. The doors open at ten, but I need everyone here at eight thirty for photographs. Please wear your green shirts. Oh, and the mayor is coming at eleven to cut the ribbon, so if you see a man with very big scissors, be nice to him.`, [
    ["Look at the graphic. Where will Mina work on Saturday?", "At the welcome desk | In the stockroom | At the cash registers | In the café", 1, "graphic", "m-mm", "Mina đổi việc với Pavel, người vốn làm ở kho hàng.", 3],
    ["Why must employees arrive at 8:30?", "To have pictures taken | To receive their shirts | To unload some boxes | To meet the mayor", 0, "detail", "-mnm", "\"I need everyone here at eight thirty for photographs.\""],
    ["What will happen at eleven o'clock?", "The store will open. | Free coffee will be served. | Employees will change their places in the store. | A guest will take part in a ceremony.", 3, "detail", "mnm-", "Thị trưởng đến cắt băng khánh thành."],
  ], "Saturday Positions\nMina: Welcome desk\nPavel: Stockroom\nRosa: Cash registers\nTheo: Café"),
  talk("p4-50", `
Man: This is your traffic update at a quarter to eight. If you're driving into the city from the north, you'll want to avoid Highway 9. A truck has lost its load of oranges, and two lanes are closed while they pick them up. Expect to wait at least forty minutes. The coast road is moving well, and so is the tunnel, but remember that the price goes up at eight. If you can, leave the car at home. All trains are on time this morning, and it's a beautiful day for a walk to the station.`, [
    ["What is causing a problem on Highway 9?", "Heavy rain | Road repairs | A broken traffic light | Fruit on the road", 3, "detail", "nnn-", "\"A truck has lost its load of oranges.\""],
    ["Look at the graphic. How much does it cost to use the tunnel after eight o'clock?", "$3 | $5 | $7 | $9", 2, "graphic", "mm-n", "Sau tám giờ là giờ cao điểm: 7 đô la.", 2],
    ["What does the speaker recommend?", "Leaving after eight | Traveling by train | Driving on the coast road at noon | Buying a monthly pass", 1, "next_action", "m-nn", "\"If you can, leave the car at home. All trains are on time.\""],
  ], "Harbor Tunnel Prices (cars)\nBefore 6:00: $3\n6:00 to 8:00: $5\n8:00 to 10:00: $7\nAfter 10:00: $5"),
];
