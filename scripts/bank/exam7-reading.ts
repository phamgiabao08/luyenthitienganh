import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ bảy: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam7Part5 = [
  p5(181, "The hotel's new pool has been very ------- with families.", "popularity|popular|popularly|popularize", 1, "word_form", 1, "Sau \"has been very\" cần tính từ."),
  p5(182, "Mr. Ferro spoke ------- about the need for a new school.", "passionately|passionate|passion|passions", 0, "word_form", 1, "Bổ nghĩa cho động từ \"spoke\" nên cần trạng từ."),
  p5(183, "The ------- of the bridge will take at least two years.", "construct|constructive|constructed|construction", 3, "word_form", 1, "Giữa \"the\" và \"of\" cần danh từ."),
  p5(184, "All of the guides are highly ------- about local history.", "knowledge|knowing|knowledgeable|knowingly", 2, "word_form", 2, "Sau \"are highly\" cần tính từ: am hiểu."),
  p5(185, "The two paintings look ------- identical from a distance.", "nearness|nearly|near|nearer", 1, "word_form", 2, "Bổ nghĩa cho tính từ \"identical\" nên cần trạng từ: gần như."),
  p5(186, "Ms. Volkova usually ------- the office before anyone else.", "reaches|is reaching|reach|has reached", 0, "tense", 1, "\"Usually\" đi với hiện tại đơn, chủ ngữ số ít."),
  p5(187, "While Mr. Grant ------- dinner, the fire alarm went off.", "cooks|has cooked|will cook|was cooking", 3, "tense", 2, "Việc đang diễn ra thì việc khác xen vào: quá khứ tiếp diễn."),
  p5(188, "The band ------- more than forty concerts by the time the tour ends in May.", "gave|gives|will have given|has given", 2, "tense", 3, "\"By the time ... in May\": hoàn tất trước một mốc tương lai."),
  p5(189, "The keys must ------- to the front desk before noon.", "return|be returned|have returned|be returning", 1, "voice", 1, "Chìa khóa được trả lại, sau \"must\" dùng \"be\" + quá khứ phân từ."),
  p5(190, "The apartment ------- since the last tenants moved out.", "has not been cleaned|has not cleaned|did not clean|is not cleaning", 0, "voice", 2, "Căn hộ chưa được dọn, có \"since\": hiện tại hoàn thành bị động."),
  p5(191, "Two hours ------- enough time to visit the whole museum.", "are|were|have been|is", 3, "agreement", 3, "Khoảng thời gian coi như một khối nên động từ chia số ít."),
  p5(192, "The manager, along with her two assistants, ------- the trade fair every year.", "attend|are attending|attends|have attended", 2, "agreement", 3, "\"Along with ...\" không đổi số của chủ ngữ \"the manager\"."),
  p5(193, "The doctor advised Mr. Kim ------- more water during the day.", "drinking|to drink|drink|drank", 1, "gerund_infinitive", 1, "\"Advise someone to do something\"."),
  p5(194, "Would you mind ------- the window a little?", "opening|to open|open|opened", 0, "gerund_infinitive", 1, "\"Mind\" đi với danh động từ."),
  p5(195, "Passengers ------- for London should go to platform two.", "head|headed|to head|have headed", 1, "participle", 3, "\"Headed for London\": đang đi về phía London, rút gọn mệnh đề quan hệ."),
  p5(196, "The guests found the magic show truly -------.", "amazed|amaze|amazement|amazing", 3, "participle", 2, "Buổi diễn gây kinh ngạc nên dùng đuôi -ing."),
  p5(197, "The gift shop is on the ground floor, right ------- the entrance.", "among|across|beside|through", 2, "preposition", 1, "\"Beside\": ngay cạnh lối vào."),
  p5(198, "Ms. Tran has been responsible ------- the garden for ten years.", "for|of|with|to", 0, "preposition", 1, "Cụm cố định \"responsible for\"."),
  p5(199, "The price has risen ------- eight percent since last year.", "in|to|on|by", 3, "preposition", 2, "Mức tăng dùng \"by\"."),
  p5(200, "The meeting ended early ------- everyone could catch the last train.", "because of|so that|in case of|as if", 1, "conjunction", 2, "Nêu mục đích, theo sau là mệnh đề."),
  p5(201, "------- it was his first day, Mr. Osman answered every question correctly.", "Even though|Since|Therefore|Until", 0, "conjunction", 2, "Hai ý đối lập: dù là ngày đầu tiên."),
  p5(202, "You may pay in full today ------- in three monthly payments.", "and|but|or|nor", 2, "conjunction", 1, "Hai cách để chọn: \"or\"."),
  p5(203, "Anyone ------- wishes to join the trip should sign up by Friday.", "whose|which|whom|who", 3, "relative_clause", 1, "Thay cho \"anyone\" và làm chủ ngữ của \"wishes\"."),
  p5(204, "Please send ------- the final version of the poster before you print it.", "I|me|my|mine", 1, "pronoun", 1, "Tân ngữ của \"send\": \"send me\"."),
  p5(205, "This is the ------- winter the town has seen in thirty years.", "colder|cold|coldest|more cold", 2, "comparison", 1, "Có \"the\" và \"in thirty years\": so sánh nhất."),
  p5(206, "I would take the job if it ------- so far from my home.", "were not|is not|will not be|has not been", 0, "conditional", 2, "Giả định trái với hiện tại: vế \"if\" dùng \"were\"."),
  p5(207, "------- student received a certificate at the end of the course.", "All|Some|Each|Most", 2, "determiner", 1, "Theo sau là danh từ đếm được số ít \"student\"."),
  p5(208, "The museum relies on ------- from local businesses to stay open.", "donations|locations|decorations|vacations", 0, "vocabulary", 1, "\"Donations\": tiền quyên góp."),
  p5(209, "The instructions were so ------- that nobody could follow them.", "reliable|complicated|convenient|generous", 1, "vocabulary", 1, "Không ai làm theo được vì hướng dẫn phức tạp."),
  p5(210, "Because of a strike, the airline had to ------- more than fifty flights.", "consult|convince|contain|cancel", 3, "vocabulary", 1, "\"Cancel flights\": hủy chuyến bay."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam7Reading = [
  // ---------- Part 6 ----------
  text("p6-25", `
To: Volunteers
From: Oona Riley, City Marathon
Date: May 2
Subject: Sunday's race

Dear volunteers,

Thank you for giving up your Sunday to help at the marathon. Please arrive at your station ---(1)--- 7 A.M. The first runners will pass about an hour later.

Each station will have water, bananas and a first-aid box. ---(2)--- If a runner looks unwell, do not wait to be asked. Call the number on your badge at once.

Rain is expected, so please bring a waterproof jacket. ---(3)---, free hot drinks will be provided at every station.

We could not hold this event ---(4)--- you.

Oona Riley`, [
    ["Chỗ trống (1)", "since | by | until | during", 1, "vocabulary", "", "Hạn chót đến nơi: \"by 7 A.M.\""],
    ["Chỗ trống (2)", "Last year's race was won by a teacher. | The city has several other running events during the summer. | Bananas are grown in warm countries. | Please check that nothing is missing when you arrive.", 3, "sentence_choice", "", "Nối tiếp câu liệt kê đồ có ở mỗi trạm."],
    ["Chỗ trống (3)", "In addition | Otherwise | For example | On the contrary", 0, "linking", "", "Thêm một thông tin nữa để giữ ấm."],
    ["Chỗ trống (4)", "despite | between | without | beside", 2, "vocabulary", "", "\"Without you\": nếu không có các bạn."],
  ]),
  text("p6-26", `
Dear Mr. Haas,

We are writing to remind you that your magazine subscription ---(1)--- on June 30. We hope that you have enjoyed the past twelve issues.

If you renew before June 15, you will pay last year's price of $48. ---(2)--- That is a saving of twelve dollars.

This summer, our writers will travel the length of the Danube by boat, and ---(3)--- will also receive a free map of the river. To continue your subscription, simply return the card below. You do not need to send any money now. We will ---(4)--- you a bill in July.

Yours sincerely,
Reader Services`, [
    ["Chỗ trống (1)", "expired | will expire | has expired | expiring", 1, "tense", "", "Ngày 30 tháng 6 còn ở phía trước nên dùng tương lai."],
    ["Chỗ trống (2)", "Our office is open from Monday to Friday. | The magazine was first printed in 1974. | From that date, the price will be $60. | You can read it on a train or at home.", 2, "sentence_choice", "", "48 + 12 = 60, khớp với \"a saving of twelve dollars\" ở câu sau."],
    ["Chỗ trống (3)", "subscribers | subscriptions | subscribing | subscribed", 0, "word_form", "", "Người nhận bản đồ là người đặt báo: \"subscribers\"."],
    ["Chỗ trống (4)", "sent | sending | to send | send", 3, "word_form", "", "Sau \"will\" dùng động từ nguyên mẫu."],
  ]),
  text("p6-27", `
EASTPORT (October 11) — The fishing museum on Pier Road will close for the winter on October 31. When it opens again in April, visitors will find it ---(1)--- changed.

The main hall is being rebuilt around a real fishing boat, the *Annabel*, which ---(2)--- to the museum last year by the Costa family. "My grandfather bought her in 1938," said Rui Costa. ---(3)---

Visitors will be able to climb on board, sit in the captain's chair and listen to recordings of a storm at sea. "We wanted something that children would remember," said director Hanna Berg. "Nobody remembers a sign ---(4)--- says 'Do not touch.'"`, [
    ["Chỗ trống (1)", "completely | complete | completion | completed", 0, "word_form", "", "Bổ nghĩa cho \"changed\" nên cần trạng từ."],
    ["Chỗ trống (2)", "gave | was giving | was given | has given", 2, "voice", "", "Con thuyền được tặng, có \"by the Costa family\"."],
    ["Chỗ trống (3)", "\"The pier was damaged by a storm in 2015.\" | \"I am happy that others will enjoy her now.\" | \"Our town has excellent restaurants.\" | \"The museum shop sells postcards.\"", 1, "sentence_choice", "", "\"Her\" là con thuyền mà ông nội mua, nối tiếp lời Rui Costa."],
    ["Chỗ trống (4)", "who | it | what | that", 3, "linking", "", "Đại từ quan hệ thay cho \"a sign\", làm chủ ngữ của \"says\"."],
  ]),
  text("p6-28", `
To: All employees
From: Information Technology
Subject: Your password

On Monday, November 3, everyone will be asked to choose a new password. The message will appear ---(1)--- when you turn on your computer.

Your new password must have at least twelve characters. ---(2)--- "Three words that make you laugh" is much better than the name of your dog.

Please do not write your password on a piece of paper and stick it to your screen. ---(3)--- it may seem harmless, we found eleven of these last month. If you have ---(4)--- remembering it, ask us about a free program that does the job for you.`, [
    ["Chỗ trống (1)", "automatic | automate | automation | automatically", 3, "word_form", "", "Bổ nghĩa cho \"will appear\" nên cần trạng từ."],
    ["Chỗ trống (2)", "Our team is on the fifth floor. | It should be easy for you to remember but hard for others to guess. | New computers will be ordered next year. | Dogs are welcome in the office on Fridays, as long as they are quiet and clean.", 1, "sentence_choice", "", "Câu sau đưa ví dụ mật khẩu dễ nhớ mà khó đoán."],
    ["Chỗ trống (3)", "Although | Because | Unless | Whether", 0, "linking", "", "Hai ý đối lập: tưởng vô hại nhưng vẫn là vấn đề."],
    ["Chỗ trống (4)", "problem | difficult | trouble | hard", 2, "vocabulary", "", "\"Have trouble doing something\": gặp khó khăn khi làm gì."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-91", `
NOTICE

The clock above this door is seven minutes fast. We know. The staff have voted to leave it that way, because nobody has missed a train since it broke.

For the correct time, please ask at the counter or look at your phone.

Junction Café`, [
    ["What is indicated about the clock?", "It was sold to the café. | It stopped working at some time last week. | It does not show the correct time. | It will be repaired soon.", 2, "detail", "", "\"The clock above this door is seven minutes fast.\""],
    ["Why do the staff like the clock?", "It helps customers to be on time. | It looks good above the door. | It was a gift from a traveler. | It is much quieter than a new clock would be.", 0, "inference", "", "Từ khi đồng hồ chạy nhanh, không ai lỡ tàu nữa."],
  ]),
  text("p7-92", `
Nils Berg, 6:52 P.M.
Hi, Aysha. I'm in the cinema lobby. Where are you?

Aysha Rahman, 6:53 P.M.
Looking for a parking space. It's a nightmare here tonight.

Nils Berg, 6:54 P.M.
There's a concert at the hall next door. Try behind the library. It's free after six.

Aysha Rahman, 6:55 P.M.
You're a genius. Give me five minutes. Did you get the tickets?

Nils Berg, 6:56 P.M.
Two in the back row. Popcorn?

Aysha Rahman, 6:57 P.M.
Is that a real question?

Nils Berg, 6:58 P.M.
A large one, then.`, [
    ["Why is it difficult to park?", "The library is closed. | The street is being repaired. | The cinema has no parking area. | There is another event nearby.", 3, "detail", "", "\"There's a concert at the hall next door.\""],
    ["At 6:57 P.M., what does Ms. Rahman most likely mean when she writes, \"Is that a real question\"?", "She did not understand the message. | She would certainly like some popcorn. | She thinks that the tickets are too expensive. | She has already eaten dinner.", 1, "speaker_intent", "", "Dĩ nhiên là có. Anh Berg hiểu nên mua cỡ lớn."],
  ]),
  text("p7-93", `
QUICKSTITCH
Clothing repairs while you wait

New button: $4
New zipper: from $18
Shorten pants: $15
Shorten a dress: from $22
Mend a hole: from $8

Bring three or more items and get the cheapest one done for free.
Wedding dresses by appointment only.
We are closed on Mondays, when we do our own laundry.`, [
    ["What is true about the shop?", "It sells new clothes. | It is open every day. | It offers a deal on several items. | It delivers clothes to customers' homes.", 2, "detail", "", "Mang từ ba món thì món rẻ nhất được miễn phí."],
    ["For which service must customers make an appointment?", "Work on a wedding dress | Shortening pants | Changing a zipper | Mending a hole", 0, "detail", "", "\"Wedding dresses by appointment only.\""],
  ]),
  text("p7-94", `
To: Lars Nyberg
From: Carmen Ortiz, Sunhill Language School
Date: April 9
Subject: Your Spanish course

Dear Mr. Nyberg,

Thank you for taking our placement test. Your reading and writing are excellent, and I would normally put you in Level 4. However, during our telephone call, you seemed less comfortable with speaking.

I would therefore like to suggest something a little different. You could join the Level 3 class on Tuesday evenings, where the students talk a great deal, and move up in June if you feel ready. The two levels use the same textbook, so you would need to buy only one.

The course begins on April 22. Please let me know what you think by April 16. If you prefer Level 4, I will gladly save you a place.

Kind regards,
Carmen Ortiz`, [
    ["What does Ms. Ortiz say about Mr. Nyberg?", "He writes well in Spanish. | He failed the placement test. | He has studied at the school before. | He speaks better than he reads.", 0, "detail", "", "\"Your reading and writing are excellent.\""],
    ["Why does Ms. Ortiz recommend the Level 3 class?", "It is less expensive. | It has fewer students. | It begins at a later date than Level 4. | It includes a lot of conversation.", 3, "detail", "", "\"Where the students talk a great deal.\""],
    ["What is suggested about the textbook?", "It is free for new students. | It is used in more than one level. | It will be changed in June. | It is available only in the library.", 1, "inference", "", "\"The two levels use the same textbook.\""],
  ]),
  text("p7-95", `
VISITING THE BUTTERFLY HOUSE

• Please close each door behind you before you open the next one.
• Walk slowly and watch where you put your feet. Butterflies like to rest on the warm floor.
• Do not touch the butterflies. If one lands on you, stand still and enjoy it.
• Before you leave, look in the mirror by the exit. You may have a passenger on your back!

The temperature inside is 28 degrees all year. Lockers for coats are free. The best time to visit is a sunny morning, when the butterflies are most active. On cloudy days, they hide under the leaves, and so would you.`, [
    ["Why should visitors watch their feet?", "The floor is wet. | There are steps near the exit. | Butterflies may be on the ground. | The lights are not very bright.", 2, "detail", "", "Bướm thích đậu trên sàn ấm."],
    ["What is the purpose of the mirror?", "To help visitors check for butterflies | To make the room look larger than it really is | To let visitors fix their hair | To show the way to the lockers", 0, "inference", "", "\"You may have a passenger on your back!\": có con bướm bám trên lưng."],
    ["When are visitors likely to see the most butterflies in motion?", "On cloudy afternoons | On warm evenings | Early in the winter | On bright mornings", 3, "detail", "", "\"The best time to visit is a sunny morning.\""],
  ]),
  text("p7-96", `
To: Night staff
From: Dr. Helen Abiola
Date: September 12
Subject: The third-floor kitchen

Dear colleagues,

I worked a night shift last week for the first time in years, and I learned two things. The first is that you are all remarkable. The second is that there is nothing to eat after 9 P.M. except chocolate from a machine.

I have spoken to the head of the cafeteria. From October 1, a refrigerator on the third floor will be filled each evening with soup, salads and sandwiches. You may take what you need and pay with your staff card at the small screen next to it.

It will be a three-month trial. If the food is eaten, it will stay. If you would like to see something particular in there, write it on the list on the door. "More chocolate" has already been suggested.

Helen Abiola`, [
    ["What problem did Dr. Abiola notice?", "The night shift is too long. | The cafeteria is too expensive. | Staff cards do not work in the machine at night. | There is little food available at night.", 3, "main_idea", "", "Sau 9 giờ tối chỉ có sô-cô-la trong máy bán hàng."],
    ["How will employees pay for the food?", "At the cafeteria the next day | By using a card at a screen | By leaving money in a box | Through a monthly charge", 1, "detail", "", "\"Pay with your staff card at the small screen next to it.\""],
    ["What will decide whether the service continues?", "How much it is used | How much it costs | What the doctors say | How many people work at night", 0, "inference", "", "\"If the food is eaten, it will stay.\""],
  ]),
  text("p7-97", `
A WALL THAT LISTENS

Last spring, artist Mercy Adeyemi painted a long wall near the river in plain white and hung a hundred pens beside it. --[1]-- At the top, she wrote a single question: "What do you miss?"

She expected jokes, and there were some. --[2]-- A bus driver missed the smell of his mother's kitchen. A girl of about six missed "my tooth." Someone had written, in tiny letters near the ground, "being asked."

By the end of the first week, there was no white left. The city, which had planned to paint over the wall in June, decided to leave it alone. --[3]-- A photographer has recorded every word, and a book will be published in November.

Adeyemi has been invited to do the same in four other cities. --[4]-- "I'll need more pens," she says.`, [
    ["What did Ms. Adeyemi ask people to do?", "Paint a picture of the river | Buy a book | Write an answer on a wall | Tell a joke", 2, "main_idea", "", "Cô viết câu hỏi \"What do you miss?\" và để bút cạnh tường."],
    ["What did the city decide?", "To keep the wall as it was | To paint the wall white again | To move the wall to a museum | To pay for more pens", 0, "detail", "", "\"Decided to leave it alone.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"But most people answered seriously.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "\"But\" đối lại với \"there were some (jokes)\", rồi tới các ví dụ nghiêm túc.", 2],
  ]),
  text("p7-98", `
FROM OUR READERS: THE BEST ADVICE I EVER GOT

"Never buy the first apartment you see," my grandmother told me. I bought the second one, and I have regretted it for nine years.

The kitchen is dark. The neighbor plays the drums. On windy nights, the front door whistles a tune that I now know by heart. So last month, I finally put the place up for sale. A young woman came to look at it on a stormy evening. The door began to whistle. I started to apologize, but she held up her hand and listened.

"It's in tune with the drums," she said.

She is a composer. She moves in on the first of March, and she has asked me not to repair a thing. My grandmother, who is ninety-three, says that this proves her point, although she will not tell me how.

— Dimitra K., Thessaloniki`, [
    ["What is suggested about Dimitra?", "She followed her grandmother's advice exactly. | She has not enjoyed living in her apartment. | She is a professional musician. | She bought her home last month.", 1, "inference", "", "\"I have regretted it for nine years.\""],
    ["Why did Dimitra start to apologize?", "She arrived late. | The kitchen was not clean. | She had forgotten a name. | The door was making a noise.", 3, "detail", "", "Cửa bắt đầu rít trước mặt người xem nhà."],
    ["What did the young woman think of the apartment?", "She liked what others would not. | She thought it was too expensive. | She wanted the door to be fixed. | She preferred a quieter building.", 0, "inference", "", "Cô là nhạc sĩ, thích tiếng cửa hòa với tiếng trống, và xin đừng sửa gì.", 2],
  ]),
  text("p7-99", `
Katya Orlova (4:01 P.M.) Hi, team. The client from Marsh Hotels loved the blue uniforms, but she wants to see one on a real person before she signs.

Ben Tully (4:03 P.M.) We have one sample here. It's a medium.

Katya Orlova (4:04 P.M.) Who's a medium?

Ruth Castel (4:05 P.M.) Not me. Ben is, though.

Ben Tully (4:06 P.M.) I'm a designer, not a model!

Ruth Castel (4:07 P.M.) You have twenty minutes to become one. The client's train is at five fifteen.

Katya Orlova (4:09 P.M.) Please, Ben? All you have to do is walk around the meeting room and carry a tray.

Ben Tully (4:10 P.M.) A tray? Fine. But no photographs.

Ruth Castel (4:12 P.M.) I'll iron the jacket. The sleeves got a bit creased in the box.

Katya Orlova (4:13 P.M.) You two are the best. I'll keep her busy with coffee until half past four.`, [
    ["What do the people most likely do?", "They manage a hotel. | They run a café. | They sell train tickets. | They make work clothing.", 3, "inference", "", "Khách là chuỗi khách sạn, họ thiết kế đồng phục cho khách."],
    ["Why was Mr. Tully chosen?", "He knows the client. | He is the right size. | He designed the jacket. | He has worked as a model.", 1, "detail", "", "Mẫu áo cỡ M, chỉ anh Ben mặc vừa."],
    ["At 4:10 P.M., what does Mr. Tully mean when he writes, \"Fine\"?", "He agrees to help. | He is feeling better. | He likes the color. | He has finished his work.", 0, "speaker_intent", "", "Anh miễn cưỡng nhận lời, kèm điều kiện không chụp ảnh."],
    ["What will Ms. Castel do next?", "Make some coffee | Take some photographs of Ben | Prepare a piece of clothing | Call the client", 2, "detail", "", "\"I'll iron the jacket.\""],
  ]),
  text("p7-100", `
THE SLOWEST DELIVERY SERVICE IN THE COUNTRY

If you need something tomorrow, do not call Wim Postma. His sailing barge, the *Drie Zusters*, was built in 1911 and moves at about the speed of a person jogging. --[1]-- On a windless day, it does not move at all.

Yet Postma's calendar is full until next spring. He carries olive oil, coffee, wine and honey between eleven small ports, using almost no fuel. Each bottle and bag gets a stamp that says "Brought by wind." --[2]-- Shops that sell these goods say that customers happily pay a little more for them.

Postma, 58, used to manage a warehouse where 4,000 packages an hour rolled past his window. "I never knew what was in them," he says. "Now I know the farmer, the beekeeper and the dog." He bought the barge in 2016 with his savings, and it took three years to restore. --[3]--

There are problems, of course. A shipment of cheese once arrived so late that it had become a different kind of cheese. --[4]-- The shop owner tasted it, gave it a new name and ordered forty more.`, [
    ["What is unusual about Mr. Postma's business?", "It is powered mainly by wind. | It delivers packages overnight. | It operates only in the spring. | It has eleven ships.", 0, "main_idea", "", "Thuyền buồm chở hàng, gần như không tốn nhiên liệu."],
    ["What did Mr. Postma do before he bought the barge?", "He kept bees. | He sold coffee. | He repaired old ships. | He managed a warehouse.", 3, "detail", "", "\"Postma, 58, used to manage a warehouse.\""],
    ["Why does the article mention a shipment of cheese?", "To describe Mr. Postma's favorite food | To show that a delay had a good result | To explain why a shop closed | To compare two farms", 1, "inference", "", "Phô mai đến trễ thành loại khác, chủ tiệm thích và đặt thêm bốn mươi.", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"He did most of the work himself, often in the rain.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Nối tiếp câu về ba năm phục hồi con thuyền.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-101", `
[Text 1: Flyer]
SUMMER WORKSHOPS AT THE CLAY STUDIO

Week 1 (July 7–11): Bowls and Cups — beginners — $180
Week 2 (July 14–18): Tiles and Colors — all levels — $210
Week 3 (July 21–25): Large Pots — experienced students — $260
Week 4 (July 28–August 1): Animals in Clay — children aged 8 to 12 — $140

Classes run from 9 A.M. to noon. Clay and tools are included. Finished pieces can be collected two weeks after each workshop, once they have been fired.

Families: when a parent and a child both take a workshop, the child's costs half.

[Text 2: E-mail]
To: hello@claystudio.example
From: Stefan Lindt
Date: June 3
Subject: Two places

Hello,

I would like to reserve two places. My daughter Pia, who is ten, wants to come to the animal workshop. She has already decided to make a giraffe, and I have warned her about the neck.

I would like to come, too, but in a different week. I have never touched clay in my life. I could not come in the week of July 14, because I will be in Vienna on business.

We are leaving for a long holiday on August 10. Is there any chance that Pia's giraffe could be ready before then? She will talk about nothing else until she has it.

Best wishes,
Stefan Lindt`, [
    ["What is included in the price of the workshops?", "Lunch | Delivery of finished pieces | Materials | A book about clay", 2, "detail", "", "\"Clay and tools are included.\""],
    ["Which workshop will Mr. Lindt most likely take?", "Bowls and Cups | Tiles and Colors | Large Pots | Animals in Clay", 0, "cross_reference", "", "Anh chưa từng làm gốm và bận tuần 14 tháng 7: lớp tuần 1 cho người mới.", 2],
    ["How much will Pia's workshop most likely cost?", "$140 | $90 | $180 | $70", 3, "cross_reference", "", "Có cha cùng học nên phí của con giảm một nửa: 140 / 2 = 70.", 2],
    ["Why might Mr. Lindt's request be difficult?", "The workshop is already full. | Finished pieces usually take two weeks. | Children are not allowed to make giraffes. | The studio is closed in August.", 1, "cross_reference", "", "Lớp kết thúc 1 tháng 8, hai tuần sau mới lấy được, mà nhà anh đi ngày 10.", 3],
    ["What does Mr. Lindt suggest about giraffes?", "They are hard to make from clay. | They are Pia's favorite animal at the zoo. | They are too large for the studio. | They are popular with beginners.", 0, "inference", "", "\"I have warned her about the neck\": cái cổ dài khó nặn."],
  ]),
  text("p7-102", `
[Text 1: Memo]
To: All drivers
From: Pilar Santos, Fleet Manager
Date: October 27
Subject: Winter tires

All company vehicles must have winter tires by November 15. Kessler's Garage will change them for us at the times below. Please bring your vehicle yourself, and allow forty-five minutes.

Vans 1–10: Monday, November 3
Vans 11–20: Wednesday, November 5
Trucks: Friday, November 7
Cars: Monday, November 10

If you cannot come on your day, please find a colleague with the same kind of vehicle who will change places with you, and tell me by October 31.

[Text 2: E-mail]
To: Pilar Santos
From: Moses Tembo
Date: October 29
Subject: Tires

Hi, Pilar,

I drive van 7, and my day is a problem. I have a delivery in Lyon that morning, and I will not be back until late in the evening.

I have spoken to Agnes, who drives van 15. She is happy to change places with me. She says that the earlier day is better for her anyway, because she is having a tooth pulled in the middle of that week.

One more thing. The light on my dashboard that looks like a small teapot has been on since yesterday. Could the garage look at it while I am there? The van is running normally, but I do not like being stared at by a teapot.

Thanks,
Moses`, [
    ["What are drivers asked to do?", "Buy their own tires | Take their vehicles to a garage | Clean their vehicles by November 15 | Work on Saturdays in winter", 1, "main_idea", "", "\"Please bring your vehicle yourself.\""],
    ["When will Mr. Tembo most likely have his tires changed?", "On November 3 | On November 7 | On November 5 | On November 10", 2, "cross_reference", "", "Đổi chỗ với Agnes lái xe số 15, ngày của nhóm 11-20 là thứ Tư 5 tháng 11.", 2],
    ["Why does the change suit Agnes?", "She has a dentist's appointment on Wednesday. | She will be in Lyon. | Her van has a problem that must be repaired first. | She works at night.", 0, "cross_reference", "", "\"She is having a tooth pulled in the middle of that week\", tức là thứ Tư.", 3],
    ["What did Mr. Tembo do correctly according to the memo?", "He called the garage himself. | He changed places with the driver of a truck. | He asked for a longer appointment. | He replied before the end of October.", 3, "cross_reference", "", "Phải báo trước 31 tháng 10, anh viết ngày 29.", 2],
    ["What does Mr. Tembo ask for?", "A new van for the winter | A day off | A check of a warning light | A cup of tea", 2, "detail", "", "Đèn hình ấm trà trên bảng đồng hồ sáng từ hôm qua."],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-103", `
[Text 1: Advertisement]
THE GREEN BASKET
Fresh vegetables from local farms, brought to your door every Thursday

Small basket (1–2 people): $18
Medium basket (3–4 people): $27
Large basket (5 or more people): $36

You can leave out up to two vegetables that you do not like. No contract. Tell us by Monday noon if you do not want a basket that week.
New customers: your fourth basket is free!

[Text 2: E-mail]
To: orders@greenbasket.example
From: Joanna Quill
Date: Tuesday, May 6
Subject: This week's basket

Hello,

We have had three of your medium baskets now, and we love them. My children have even started eating spinach, which I had thought was impossible.

I am afraid that I forgot to write yesterday. We are going to my parents' house tomorrow and will not be back until Sunday. Is it too late to stop this week's delivery? If it is, please leave the basket with Mr. Osborne at number 9. He is on his own, but he cooks for half the street.

Also, from next week, could you leave out the beets? They have turned everything in my kitchen pink.

Joanna Quill

[Text 3: E-mail]
To: Joanna Quill
From: Tobias at The Green Basket
Date: Tuesday, May 6
Subject: Re: This week's basket

Dear Ms. Quill,

The vegetables for this week were picked this morning, so yes, I am afraid it is a little late. We will take your basket to number 9, as you suggest. The good news is that you will not pay for this one.

I have made a note about the beets. You are the third person to mention pink kitchens this month.

If Mr. Osborne makes anything interesting, we would love the recipe for our Web site.

Best wishes,
Tobias`, [
    ["What is stated about The Green Basket?", "It delivers once a week. | Customers must sign a contract. | It grows its own vegetables. | It sells fruit in the summer.", 0, "detail", "", "\"Brought to your door every Thursday.\""],
    ["Why was Ms. Quill's request too late?", "She wrote after the deadline on Monday. | Her basket had already been delivered. | The office was closed. | She had already paid.", 0, "cross_reference", "", "Phải báo trước trưa thứ Hai, cô viết thư hôm thứ Ba.", 2],
    ["Why will Ms. Quill NOT pay for this week's basket?", "It is smaller than usual. | A mistake was made. | It is her fourth one. | Mr. Osborne will pay for it.", 2, "cross_reference", "", "Cô đã nhận ba giỏ, giỏ thứ tư miễn phí cho khách mới.", 3],
    ["What does Ms. Quill suggest about Mr. Osborne?", "He has a large family to look after. | He is a farmer. | He dislikes spinach. | He often cooks for his neighbors.", 3, "inference", "", "\"He cooks for half the street.\""],
    ["What does Tobias ask for?", "A new address | A recipe | A picture of a kitchen | A review of the service", 1, "detail", "", "\"We would love the recipe for our Web site.\""],
  ]),
  text("p7-104", `
[Text 1: Web page]
THE LIGHTHOUSE INN, SKERRY ISLAND

Only four rooms, each with its own view:
North Room: seals on the rocks (two single beds)
East Room: sunrise (one double bed)
South Room: the harbor and its boats (one double bed, room for a baby's bed)
West Room: sunset (one double bed, balcony)

$140 a night, breakfast included. Dinner ($25) must be ordered by noon.
The boat to the island leaves at 10 A.M. and 4 P.M. When the sea is rough, it does not leave at all. Guests who cannot reach us because of the weather pay nothing.

[Text 2: E-mail]
To: stay@lighthouseinn.example
From: Meera Pillai
Date: September 9
Subject: October 4 to 6

Hello,

My sister and I would like to stay for two nights from October 4. We shared a bed when we were small, and she kicks, so we will need separate ones.

We will take the afternoon boat, as our train does not arrive until two. Could we have dinner on the first evening? I eat everything. My sister does not eat meat.

Is it true that there is no telephone signal on the island? If so, please do not tell my sister. I am planning to let her find out by herself.

Meera Pillai

[Text 3: Guest book]
October 7

We were supposed to leave yesterday. Then the wind came, and the boat did not. Hamish, who owns the inn, just shrugged and put more soup on the stove.

So we had a third night. He would not take any money for it. "It is my sea," he said, "so it is my fault." We played cards by the fire, and a seal watched us through the window for an hour.

My sister has not looked at her phone since Saturday. She says that she has never slept so well. I can confirm that she still kicks. I could hear her blankets.

Meera P.`, [
    ["Which room did Ms. Pillai most likely stay in?", "The East Room | The North Room | The South Room | The West Room", 1, "cross_reference", "", "Hai chị em cần giường riêng, chỉ phòng North có hai giường đơn. Hải cẩu nhìn qua cửa sổ cũng khớp.", 2],
    ["When did Ms. Pillai most likely travel to the island?", "At 10 A.M. | At noon | At 2 P.M. | At 4 P.M.", 3, "cross_reference", "", "Tàu hỏa hai giờ mới đến nên đi chuyến thuyền buổi chiều, 4 giờ.", 2],
    ["What does Ms. Pillai plan to hide from her sister?", "The lack of a telephone signal | The price of the room | The size of the beds in the room | The time of the boat", 0, "detail", "", "\"Please do not tell my sister.\""],
    ["Why did the sisters stay for a third night?", "They wanted to see more seals. | Hamish invited them to a party. | The boat could not run. | They missed their train.", 2, "detail", "", "\"Then the wind came, and the boat did not.\""],
    ["How much did Ms. Pillai and her sister pay for the room in total?", "$140 | $280 | $420 | $330", 1, "cross_reference", "", "Hai đêm × 140 = 280, đêm thứ ba chủ quán không lấy tiền.", 3],
  ]),
  text("p7-105", `
[Text 1: Job advertisement]
WANTED: SCHOOL CROSSING GUARD
Elm Road Primary School

Help our pupils to cross the road safely.
Hours: 8:00 to 9:00 A.M. and 3:00 to 4:00 P.M., Monday to Friday, during school terms
Pay: $19 an hour
You must be friendly, patient and never late. A bright yellow coat, a hat and a large sign will be provided. No experience is needed.
Apply in person at the school office by August 20.

[Text 2: Letter of recommendation]
August 14

To Elm Road Primary School:

I have known Arthur Bell for twenty-six years. For most of that time, he drove the number 12 bus, and I was one of his passengers. In all those years, he was late twice. Once there was a flood, and once there was a cow.

He knew the name of every child on that bus. When my own son was seven and forgot his lunch, Arthur gave him half of his. He retired in the spring and, according to his wife, he has already repaired everything in the house, including things that were not broken.

I cannot think of a better person for the job.

Dolores Vega

[Text 3: School newsletter]
WELCOME, MR. BELL!

If you came to school on foot this week, you have already met our new crossing guard. On his first morning, Arthur Bell learned forty names. By Friday, he knew them all.

He has only one complaint. The hat we gave him was too small, so Year 4 has made him a new one. It is purple, it has ears, and he has promised to wear it every Friday.

Mr. Bell asks parents to please stop parking on the corner. "I am quite large," he says, "but the children behind your car are not."`, [
    ["What is true about the job?", "It is available all year. | It requires a driver's license. | It takes two hours a day. | It is for experienced people only.", 2, "detail", "", "Một giờ buổi sáng và một giờ buổi chiều."],
    ["Which requirement does Ms. Vega give the most evidence for?", "Being on time | Being strong | Having a yellow coat | Living near the school", 0, "cross_reference", "", "Quảng cáo đòi \"never late\", cô kể suốt bao năm ông chỉ trễ hai lần.", 2],
    ["What is suggested about Mr. Bell's retirement?", "He traveled a great deal. | He taught at a school. | He was often ill. | He did not have enough to do.", 3, "inference", "", "Ông sửa mọi thứ trong nhà, kể cả thứ không hỏng."],
    ["Which item provided by the school was replaced?", "The coat | The hat | The sign | The shoes", 1, "cross_reference", "", "Mũ của trường quá nhỏ nên lớp Bốn làm cho ông chiếc khác.", 2],
    ["Why does Mr. Bell ask parents not to park on the corner?", "He needs the space for his own car. | The corner of the road belongs to the school. | Drivers cannot see small children there. | The street is being repaired.", 2, "inference", "", "Trẻ nhỏ đứng sau xe thì người lái khác không thấy.", 2],
  ]),
];
