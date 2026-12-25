import { type CompactQuestion, group } from "./compact";

/** Đề thứ hai: Part 6 và Part 7. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam2Reading = [
  // ---------- Part 6 ----------
  text("p6-05", `
To: All tenants
From: Lakeview Property Management
Date: September 8
Subject: Window cleaning

The outside windows of the building will be cleaned next week. A crew will begin on the top floor on Monday and work its way down, ---(1)--- the job by Thursday afternoon.

Please keep your windows closed while the crew is working. We also ask that you move plants and other small items away from the glass. ---(2)---

The crew will not need to enter your apartment. ---(3)---, you do not have to be at home. If you would like the inside of your windows cleaned as well, this can be arranged for a small ---(4)---. Contact the office for details.`, [
    ["Chỗ trống (1)", "finished | finishing | finishes | to be finished", 1, "word_form", "", "Rút gọn mệnh đề mang nghĩa chủ động: \"and will finish\" thành \"finishing\"."],
    ["Chỗ trống (2)", "The crew has worked here for many years. | New windows are quite expensive. | We cannot be responsible for anything that is damaged. | The office is on the ground floor.", 2, "sentence_choice", "", "Vừa nhắc dời đồ đạc, câu kế tiếp nói về đồ bị hỏng là hợp lý."],
    ["Chỗ trống (3)", "Nevertheless | Meanwhile | For instance | Therefore", 3, "linking", "", "Không cần vào nhà, vì vậy cư dân không cần có mặt: quan hệ kết quả."],
    ["Chỗ trống (4)", "fee | ticket | fine | salary", 0, "vocabulary", "", "\"Fee\" là phí dịch vụ. \"Fine\" là tiền phạt."],
  ]),
  text("p6-06", `
Dear Ms. Whitlock,

Thank you for ordering from Northern Lamp Company. We are writing to let you know that the brass desk lamp you ordered on May 2 is temporarily out of stock. We ---(1)--- a new shipment on May 20, and your lamp will be sent to you the same day.

If you would ---(2)--- not wait, we can send you the same lamp in black immediately. ---(3)--- Simply reply to this e-mail to tell us which you would like.

We are sorry for the delay. To thank you for your ---(4)---, we have added a ten-dollar credit to your account.

Sincerely,
Customer Care Team`, [
    ["Chỗ trống (1)", "expected | have expected | are expecting | were expecting", 2, "tense", "", "Lô hàng mới sắp về trong tương lai gần nên dùng hiện tại tiếp diễn."],
    ["Chỗ trống (2)", "rather | prefer | better | instead", 0, "vocabulary", "", "Cụm \"would rather not\" + động từ nguyên mẫu: không muốn làm gì."],
    ["Chỗ trống (3)", "Our store was founded in 1984. | Brass should be cleaned with a soft cloth. | The desk is sold separately. | You may also cancel your order for a full refund.", 3, "sentence_choice", "", "Đoạn đang đưa ra các lựa chọn, câu sau hỏi khách muốn cách nào."],
    ["Chỗ trống (4)", "patient | patience | patiently | patients", 1, "word_form", "", "Sau \"your\" cần danh từ chỉ sự kiên nhẫn. \"Patients\" là bệnh nhân."],
  ]),
  text("p6-07", `
MILLBROOK (June 14) — The Millbrook Farmers' Market will move to a new home next month. Since 2009, the market ---(1)--- in the parking lot behind Town Hall. Beginning on July 6, it will be held in Riverside Park, where there is room for twice as many stalls.

"We had to turn away more than thirty farmers last year," said market director Joan Pell. "Now we can welcome ---(2)--- all."

The new location has other advantages. ---(3)--- Customers will also be able to eat lunch at tables beside the water. The market will be open every Saturday from 8 A.M. to 1 P.M., ---(4)--- in heavy rain.`, [
    ["Chỗ trống (1)", "is taking place | takes place | will take place | has taken place", 3, "tense", "", "\"Since 2009\" đi với hiện tại hoàn thành."],
    ["Chỗ trống (2)", "they | their | them | themselves", 2, "word_form", "", "Tân ngữ của \"welcome\", thay cho \"farmers\"."],
    ["Chỗ trống (3)", "The trees there provide plenty of shade. | Ms. Pell has two children. | Town Hall will be painted this summer. | Prices have risen since last year.", 0, "sentence_choice", "", "Câu nêu một ưu điểm của địa điểm mới; câu sau có \"also\"."],
    ["Chỗ trống (4)", "despite | except | without | between", 1, "vocabulary", "", "\"Except in heavy rain\": trừ khi mưa to."],
  ]),
  text("p6-08", `
MEMO
To: Sales team
From: Hiro Tanaka
Date: November 3

As many of you know, Paula Reyes ---(1)--- to our Lisbon office at the end of this month. Paula has been with us for eight years, and she has trained almost everyone on this team.

We will say goodbye to her at a lunch on Friday, November 21, at Casa Verde. ---(2)--- so that I can tell the restaurant how many of us to expect.

Until we find someone to take over Paula's customers, I will be looking after them ---(3)---. Please send me any questions about their orders. I expect to announce her ---(4)--- before the end of the year.`, [
    ["Chỗ trống (1)", "transferred | will be transferring | had transferred | to transfer", 1, "tense", "", "Việc xảy ra vào cuối tháng này, tức là trong tương lai."],
    ["Chỗ trống (2)", "Casa Verde serves Portuguese food. | The lunch was a great success. | Lisbon is a beautiful city. | Please let me know by Monday if you can come", 3, "sentence_choice", "", "Phần sau \"so that I can tell the restaurant how many of us\" cho biết cần báo có đến không."],
    ["Chỗ trống (3)", "myself | mine | my | me", 0, "word_form", "", "Đại từ phản thân để nhấn mạnh: chính tôi sẽ phụ trách."],
    ["Chỗ trống (4)", "promotion | retirement | replacement | interview", 2, "vocabulary", "", "Người thay Paula: \"her replacement\". Paula chuyển văn phòng, không nghỉ hưu."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-16", `
COAT CHECK
Orpheum Theater

Please keep this ticket. You will need it to collect your belongings.

• $2 for each item
• Umbrellas are free
• We cannot accept food, computers or jewelry
• Items must be collected within 30 minutes of the end of the show

Lost your ticket? Please wait until all other guests have been served.`, [
    ["What can be left at the coat check without charge?", "A hat | An umbrella | A computer | A bag", 1, "detail", "", "\"Umbrellas are free.\" Các món khác mất 2 đô la, máy tính thì không nhận."],
    ["What should a person without a ticket do?", "Go to the ticket office | Pay an extra fee | Return the next day | Wait for others to finish", 3, "detail", "", "\"Please wait until all other guests have been served.\""],
  ]),
  text("p7-17", `
Nadia Rahman, 9:12 A.M.
Hi, Colin. I'm at the Hartwell site, but the gate is locked and there's nobody here.

Colin Drew, 9:14 A.M.
That's strange. The builder said he'd be there from eight. Are you at the front?

Nadia Rahman, 9:15 A.M.
Yes, on Mill Road.

Colin Drew, 9:16 A.M.
Ah, that's it. They moved the entrance last week. Drive around to Canal Street.

Nadia Rahman, 9:21 A.M.
Found it. He's waving at me. Do you still want photos of the roof?

Colin Drew, 9:22 A.M.
Please. The client is asking for them every hour.`, [
    ["At 9:16 A.M., what does Mr. Drew mean when he writes, \"Ah, that's it\"?", "He has found a key. | He is ready to leave. | He understands the problem. | He agrees with a decision.", 2, "speaker_intent", "", "Nghe Nadia đứng ở Mill Road, Colin hiểu ngay cô đến nhầm cổng."],
    ["What will Ms. Rahman most likely do next?", "Take some pictures | Call a client | Repair a roof | Lock a gate", 0, "inference", "", "Colin nhờ chụp ảnh mái nhà: \"Please.\""],
  ]),
  text("p7-18", `
PART-TIME LIBRARY ASSISTANT

The Oakridge Public Library is looking for a friendly person to work on Tuesday and Thursday evenings from 5 P.M. to 9 P.M. and every other Saturday.

You will check books in and out, return them to the shelves and help visitors use our computers. No library experience is necessary, as we will train you. However, you should enjoy working with children, because our after-school program is very popular.

To apply, bring a completed form to the front desk by March 15. Forms can be picked up at the library or printed from our Web site. We do not accept applications by e-mail.`, [
    ["What is indicated about the job?", "It includes some weekend work. | It begins on March 15. | It requires a university degree. | It is only for students.", 0, "not_true", "", "\"Every other Saturday\": cách một tuần làm một thứ Bảy."],
    ["How should people apply?", "By sending an e-mail | By calling the library | By delivering a form in person | By completing an online test", 2, "detail", "", "Mang đơn đã điền đến quầy; không nhận đơn qua email."],
  ]),
  text("p7-19", `
To: Ruth Adeyemi
From: Paul Lindqvist
Date: February 20
Subject: Your talk

Dear Dr. Adeyemi,

Thank you for agreeing to speak at our annual meeting on April 9. Our members still talk about the presentation you gave three years ago.

You asked how long you should speak. We have set aside an hour, but we would like to leave the last fifteen minutes for questions. The room has a screen and a microphone. If you plan to show slides, please send them to me by April 2 so that we can test them.

We would be happy to pay for your train ticket and a night at the Bridge Hotel. I can make the hotel reservation for you, but please buy the ticket yourself and send me the receipt.

Best regards,
Paul Lindqvist
Northern Gardeners' Society`, [
    ["What is suggested about Dr. Adeyemi?", "She lives near the Bridge Hotel. | She has spoken to the group before. | She is a member of the society. | She wrote a book about gardens.", 1, "inference", "", "\"The presentation you gave three years ago.\""],
    ["For about how long will Dr. Adeyemi most likely speak?", "15 minutes | 30 minutes | 45 minutes | 60 minutes", 2, "inference", "", "Một giờ trừ 15 phút hỏi đáp còn 45 phút.", 2],
    ["What is Dr. Adeyemi asked to do herself?", "Reserve a hotel room | Test a microphone | Print some slides | Purchase a train ticket", 3, "detail", "", "\"Please buy the ticket yourself and send me the receipt.\""],
  ]),
  text("p7-20", `
A SECOND LIFE FOR OLD PHONES

Most people have at least one old mobile phone lying in a drawer. Priti Shah had eleven. "My family kept giving me theirs because I was the one who could fix things," she says.

In 2019, Ms. Shah began repairing the phones and giving them to older people in her neighborhood who had none. --[1]-- Word spread quickly. Soon strangers were leaving bags of phones at her door. --[2]--

Today her organization, Ring Again, has a small workshop and fourteen volunteers. Last year it gave away more than two thousand phones. --[3]-- Each one comes with a printed guide in large letters and a free lesson.

Ms. Shah still works as an engineer during the week. --[4]-- "People ask when I sleep," she laughs. "I tell them to call me and find out."`, [
    ["What is the article mainly about?", "A new type of telephone | A woman who helps older people | A course for engineers | A store that sells used goods", 1, "main_idea", "", "Bài kể về Priti Shah, người sửa điện thoại cũ tặng người lớn tuổi."],
    ["What do people receive with a phone from Ring Again?", "A bag | A new battery | A free repair | Some training", 3, "detail", "", "\"A printed guide... and a free lesson\": kèm một buổi hướng dẫn."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"She spends her evenings and Saturdays at the workshop.\"", "[1] | [2] | [3] | [4]", 3, "sentence_insertion", "", "Câu trước nói cô làm kỹ sư trong tuần; câu sau là \"People ask when I sleep\".", 2],
  ]),
  text("p7-21", `
GREENWAY BICYCLE RENTAL
Customer agreement

Name: Tomas Vargas
Date: July 18
Bicycle: City model, blue, number 27
Rented from: 10:00 A.M. To be returned by: 4:00 P.M.
Extras: helmet (free), child seat ($5)
Price: $24 + $5 = $29, paid by card

Please note:
1. A charge of $6 will be made for each hour that the bicycle is late.
2. If you have a flat tire, call us at 555-0119. We will come to you at no cost.
3. The lock is under the seat. If the bicycle is stolen while it is not locked, you will be charged $300.
4. Bicycles may not be taken on trains.`, [
    ["What is indicated about Mr. Vargas?", "He rented a helmet for $5. | He paid in cash. | He will probably ride with a child. | He has rented from Greenway before.", 2, "inference", "", "Anh thuê thêm ghế trẻ em (child seat)."],
    ["How much will Mr. Vargas pay in addition if he returns at 6:00 P.M.?", "$12 | $6 | $5 | $24", 0, "inference", "", "Trễ hai giờ, mỗi giờ 6 đô la.", 2],
    ["According to the agreement, when will Greenway help for free?", "When a bicycle is stolen | When a customer is late | When a lock is lost | When a tire is flat", 3, "detail", "", "\"If you have a flat tire... We will come to you at no cost.\""],
  ]),
  text("p7-22", `
Dear Sir or Madam,

I have stayed at the Belmont Hotel many times, and I have always recommended it to my colleagues. My stay last week, however, was a disappointment.

I had asked for a quiet room, as I was giving an important presentation the next morning. Instead, I was put directly above the bar, where a band played until midnight. When I called the front desk, I was told that the hotel was full. The young man was polite, but he could offer me nothing except earplugs.

I do not expect my money back. I would simply like to know how you will make sure that this does not happen again. I will be in town again in May, and I would be sorry to have to stay elsewhere.

Yours faithfully,
Gregory Holt`, [
    ["Why did Mr. Holt write the letter?", "To reserve a room | To thank an employee | To complain about noise | To ask for a refund", 2, "main_idea", "", "Ông phàn nàn về tiếng ồn của ban nhạc; ông nói rõ không đòi lại tiền."],
    ["What is suggested about the hotel on the night in question?", "It had no rooms available. | Its bar was closed. | Its telephone was not working. | It was being repaired.", 0, "detail", "", "\"I was told that the hotel was full.\""],
    ["What does Mr. Holt imply?", "He will never return to the town. | He may stay at a different hotel. | He plans to cancel a presentation. | He knows the hotel's owner.", 1, "inference", "", "\"I would be sorry to have to stay elsewhere\": nếu không cải thiện, ông có thể ở chỗ khác.", 2],
  ]),
  text("p7-23", `
KEEPING YOUR HERBS ALIVE
From the Sutton Garden Center newsletter

Fresh herbs are easy to grow in a kitchen, yet most of them die within a month. Here is why.

Too much water. More herbs are killed by kindness than by anything else. Touch the soil with your finger. If it feels wet, wait another day.

Not enough light. Put the pot beside a window that gets sun for at least five hours. If you have none, basil will struggle, but mint and parsley can still do well.

Too crowded. A pot from the supermarket often holds twenty tiny plants. Divide them into three or four pots, and each one will grow stronger.

Finally, use them! Cutting the top leaves makes the plant produce more. Come and see us on the first Sunday of any month for a free lesson.`, [
    ["What does the article say is the most common mistake?", "Giving plants too much water | Using very large pots | Cutting the leaves too often | Growing herbs in winter", 0, "detail", "", "\"More herbs are killed by kindness than by anything else\" nằm trong mục tưới quá nhiều nước."],
    ["Which herb is NOT recommended for a room with little sun?", "Mint | Parsley | Basil | All of them", 2, "not_true", "", "\"Basil will struggle\", còn bạc hà và mùi tây vẫn sống tốt."],
    ["What is offered once a month?", "A discount on pots | A class | A new newsletter | A bag of soil", 1, "detail", "", "\"The first Sunday of any month for a free lesson.\""],
  ]),
  text("p7-24", `
Ling Zhao (2:03 P.M.) Hi, all. The printer has just called. They need the final cover for the spring brochure by five today.

Marcus Bell (2:05 P.M.) Today? I thought we had until Thursday.

Ling Zhao (2:06 P.M.) So did I. One of their machines is being repaired tomorrow, so they've had to change the schedule.

Ana Costa (2:08 P.M.) The cover itself is done. I'm only waiting for the new logo.

Marcus Bell (2:09 P.M.) That's with me. I sent two versions to Mr. Hale this morning, but he hasn't replied.

Ling Zhao (2:10 P.M.) He's in a meeting until three. I sit right outside his office, so I can catch him when he comes out.

Ana Costa (2:12 P.M.) Perfect. As soon as he picks one, I'll need about twenty minutes.

Marcus Bell (2:13 P.M.) Then we should be fine. Ling, tell him that I prefer the green one!`, [
    ["Why was the deadline changed?", "A brochure contains a mistake. | A machine must be repaired. | A manager is on vacation. | A customer placed a larger order.", 1, "detail", "", "\"One of their machines is being repaired tomorrow.\""],
    ["What is Ms. Costa waiting for?", "A logo | A photograph | A price list | A cover", 0, "detail", "", "\"I'm only waiting for the new logo.\""],
    ["What will Ms. Zhao probably do at three o'clock?", "Call the printer | Repair a machine | Speak to Mr. Hale | Attend a meeting", 2, "inference", "", "Cô sẽ gặp ông Hale khi ông họp xong lúc ba giờ."],
    ["At 2:13 P.M., what does Mr. Bell most likely mean when he writes, \"Then we should be fine\"?", "He is feeling better. | He likes both designs. | He will not have to pay. | He thinks the work will be finished on time.", 3, "speaker_intent", "", "Ba giờ có quyết định, thêm 20 phút là kịp trước năm giờ.", 2],
  ]),
  text("p7-25", `
CITY TO TEST QUIETER GARBAGE TRUCKS

HARLOW (October 2) — For years, the first sound many Harlow residents have heard each morning is the roar of a garbage truck. That may soon change. --[1]-- Beginning on November 1, the city will test four electric trucks in the Old Town and Station areas.

"They are so quiet that we had to add a warning sound," said Dana Osborne, who heads the city's cleaning department. --[2]--

The trucks cost almost twice as much as ordinary ones. However, they need little maintenance, and the city expects to recover the difference within seven years. --[3]--

Not everyone is convinced. Driver Pete Gallo wonders how the trucks will perform on the steep streets of North Hill in winter. "Ask me again in February," he said. --[4]--

If the test goes well, the city will replace its remaining thirty-six trucks over the next ten years. Residents can share their opinions at a public meeting on December 5.`, [
    ["What is the purpose of the article?", "To advertise a truck company | To describe a trial of new vehicles | To report a traffic accident | To announce new collection days", 1, "main_idea", "", "Thành phố chạy thử bốn xe rác điện."],
    ["The word \"recover\" in paragraph 3 is closest in meaning to", "get back | get well | cover again | find out", 0, "vocabulary", "", "\"Recover the difference\": thu lại khoản chênh lệch, không phải hồi phục sức khỏe."],
    ["What does Mr. Gallo imply?", "He is planning to retire. | He would like a higher salary. | He is not sure the trucks will work well in winter. | He has already driven one of the trucks.", 2, "inference", "", "Ông băn khoăn xe chạy thế nào trên dốc vào mùa đông và bảo hỏi lại vào tháng Hai."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"Fuel savings alone should amount to $9,000 a year for each truck.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Câu về tiền tiết kiệm nối tiếp ý chi phí và thời gian thu hồi vốn.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-26", `
[Text 1: Notice]
HARBOR POINT SWIMMING POOL
Winter schedule, starting January 6

Early swim: Monday to Friday, 6:00–8:00 A.M. (adults only)
Family swim: Saturday and Sunday, 10:00 A.M.–1:00 P.M.
Water exercise class: Tuesday and Thursday, 11:00 A.M.
Evening swim: Monday to Thursday, 7:00–9:00 P.M.

Single visit: $6. Monthly pass: $40. The monthly pass covers all swimming times, but classes cost an additional $4 each. The pool will be closed for cleaning on the last Friday of every month.

[Text 2: E-mail]
To: info@harborpoint.example
From: Joyce Tremblay
Date: January 22
Subject: Questions

Hello,

I bought a monthly pass at the beginning of January and have been coming to the early swim nearly every day. It is a wonderful way to start the morning.

I have two questions. First, my doctor has suggested that I try your Tuesday class. Do I need to sign up in advance? Second, my grandson, who is seven, will be staying with me next weekend. Is there a lower price for children?

I also wanted to mention that one of the showers in the women's changing room has no hot water. It has been like that since Monday.

Thank you,
Joyce Tremblay`, [
    ["What is indicated about the pool?", "It is closed on Sundays. | It is not open to children. | It is closed one day each month for cleaning. | It offers classes every morning.", 2, "not_true", "", "\"Closed for cleaning on the last Friday of every month.\""],
    ["At what time does Ms. Tremblay usually swim?", "Between 6:00 and 8:00 A.M. | At 11:00 A.M. | Between 10:00 A.M. and 1:00 P.M. | Between 7:00 and 9:00 P.M.", 0, "cross_reference", "", "Bà đến \"early swim\", trong lịch là 6:00 đến 8:00 sáng."],
    ["How much will Ms. Tremblay have to pay to attend the Tuesday class?", "Nothing | $4 | $6 | $40", 1, "cross_reference", "", "Có thẻ tháng nhưng lớp học vẫn thêm 4 đô la mỗi buổi.", 2],
    ["When will Ms. Tremblay most likely bring her grandson?", "During the early swim | During the evening swim | During an exercise class | During the family swim", 3, "cross_reference", "", "Cháu đến vào cuối tuần, chỉ có giờ bơi gia đình vào thứ Bảy và Chủ nhật."],
    ["What problem does Ms. Tremblay report?", "A pass was lost. | A shower is not working properly. | The pool is too cold. | A class is full.", 1, "detail", "", "\"One of the showers... has no hot water.\""],
  ]),
  text("p7-27", `
[Text 1: Article]
SMALL BUSINESS OF THE MONTH: PENNY LANE PIES

When Penny Okafor lost her job at a bank four years ago, she had $3,000 and her grandmother's recipe for apple pie. Today her bakery on Weaver Street sells four hundred pies a week.

"For the first year, I baked at home and delivered everything by bicycle," Ms. Okafor remembers. She opened the shop after a local café placed an order for fifty pies a week. That café, The Daily Cup, is still her largest customer.

Ms. Okafor has six employees and hopes to open a second shop next spring. Her advice to others? "Start small, and answer every single e-mail."

[Text 2: E-mail]
To: Penny Okafor
From: Samuel Reed
Date: August 12
Subject: Your story

Dear Ms. Okafor,

I enjoyed reading about you in this month's Weaver Street Journal. I manage the café mentioned in the article, although I started here only last year, so I never knew how important that first order had been!

I am writing because we are opening another café, near the university, on September 15. We would love to serve your pies there, too. We would need about thirty a week to begin with, and students seem to prefer smaller ones that they can eat while walking. Is that something you could make?

If so, could you bring some samples on Thursday? I am here every day until four.

Warm regards,
Samuel Reed`, [
    ["What did Ms. Okafor do before she started her business?", "She taught at a university. | She managed a café. | She repaired bicycles. | She worked at a bank.", 3, "detail", "", "\"Lost her job at a bank four years ago.\""],
    ["In the article, the word \"placed\" in paragraph 2 is closest in meaning to", "put down | made | finished | found", 1, "vocabulary", "", "\"Placed an order\" nghĩa là đặt hàng (made an order)."],
    ["Where does Mr. Reed work?", "At The Daily Cup | At Penny Lane Pies | At the Weaver Street Journal | At a bank", 0, "cross_reference", "", "Anh quản lý quán cà phê được nhắc trong bài báo, tức The Daily Cup."],
    ["What does Mr. Reed want to know?", "Whether a recipe is for sale | When a shop will open | Whether smaller pies can be made | How much a pie costs", 2, "detail", "", "Sinh viên thích bánh nhỏ: \"Is that something you could make?\""],
    ["What is suggested about Ms. Okafor's business if she accepts?", "It will move to a different street. | It will sell more pies to its largest customer. | It will need to close its shop. | It will stop delivering orders.", 1, "cross_reference", "", "The Daily Cup là khách lớn nhất, nay đặt thêm khoảng ba mươi bánh mỗi tuần.", 3],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-28", `
[Text 1: Web page]
WESTFIELD TRAINING CENTER
One-day courses for busy people

Course A: Speaking in Public, Tuesday, May 6
Course B: Better Business Writing, Wednesday, May 14
Course C: Managing Your Time, Thursday, May 22
Course D: Working with Numbers, Tuesday, May 27

All courses run from 9:30 A.M. to 4:30 P.M. The price is $150 per person and includes lunch. Companies sending five or more people to the same course pay $120 per person.

[Text 2: E-mail]
To: All staff
From: Irene Falk, Human Resources
Date: April 11
Subject: Training in May

Dear all,

The company will pay for each of you to attend one course at the Westfield Training Center in May. Please choose from the attached list and let me know by April 18.

Our office will be moving on May 13 and 14, and everyone will be needed on those two days. Please do not choose a course that takes place then.

Irene

[Text 3: E-mail]
To: Irene Falk
From: Derek Mbeki
Date: April 15
Subject: Re: Training in May

Hi Irene,

Thanks for organizing this. I would have liked the writing course, but I understand why it isn't possible. I'd like to do Speaking in Public instead, as I'll be presenting our results in June. Four of my colleagues in accounting have chosen the same one, so we can share a car.

One question: I don't eat meat. Should I tell the center myself, or will you?

Derek`, [
    ["What is included in the price of a course?", "A textbook | A meal | Parking | A certificate", 1, "detail", "", "\"The price... includes lunch.\""],
    ["Which course does the company NOT want employees to choose?", "Course A | Course C | Course D | Course B", 3, "cross_reference", "", "Văn phòng chuyển vào ngày 13 và 14 tháng 5; khóa B diễn ra ngày 14."],
    ["On what date will Mr. Mbeki attend a course?", "May 6 | May 14 | May 22 | May 27", 0, "cross_reference", "", "Speaking in Public là khóa A, ngày 6 tháng 5."],
    ["How much will the company most likely pay for Mr. Mbeki's place?", "$100 | $150 | $120 | $600", 2, "cross_reference", "", "Anh và bốn đồng nghiệp là năm người cùng khóa nên được giá 120 đô la mỗi người.", 3],
    ["What does Mr. Mbeki ask about?", "Who will report a food requirement | Where to park a car | When results are due | How to reach the center", 0, "detail", "", "Anh không ăn thịt và hỏi ai sẽ báo cho trung tâm."],
  ]),
  text("p7-29", `
[Text 1: Advertisement]
SUNNY SIDE MOVING
We make moving day easy!

Small van and one mover: $60 an hour
Large van and two movers: $95 an hour
Truck and three movers: $140 an hour

• Two-hour minimum
• Boxes: $2 each, or free with any truck rental
• 10% off all moves from Monday to Thursday

Call 555-0133 for a free estimate.

[Text 2: Customer review]
Sunny Side Moving
Reviewed by Hannah Price on June 20

I moved from a one-bedroom apartment on Wednesday. The two movers, Carl and Deshawn, arrived ten minutes early and worked without a break. They were careful with my piano, which I had been very nervous about. The whole move took three hours.

My only complaint is that I was charged for my boxes although I returned them the same evening. I would still use this company again.

[Text 3: Reply from the company]
Dear Ms. Price,

Thank you for your kind words about Carl and Deshawn. I have shown them your review, and Carl says that he hopes you will play for him one day!

You are right about the boxes. We buy them back for half the price if they are in good condition, and our office should have told you so. I have sent the money to your card today.

We hope to see you again, though perhaps not too soon!

Ron Sunny, Owner`, [
    ["What is stated in the advertisement?", "Every move lasts at least two hours. | Estimates cost $60. | Moves are not possible on weekends. | Customers must provide their own boxes.", 0, "not_true", "", "\"Two-hour minimum\": tính tối thiểu hai giờ."],
    ["What did Ms. Price most likely use for her move?", "A small van | A truck | A large van | A bicycle", 2, "cross_reference", "", "Có hai người khuân vác, tương ứng với xe van lớn."],
    ["What is true about Ms. Price's move?", "It took place on a weekend. | It qualified for a discount. | It was delayed by ten minutes. | It required three movers.", 1, "cross_reference", "", "Cô chuyển vào thứ Tư, được giảm 10% từ thứ Hai đến thứ Năm.", 2],
    ["How much money did Ms. Price probably receive for each box?", "50 cents | $2 | $10 | $1", 3, "cross_reference", "", "Hộp giá 2 đô la, công ty mua lại bằng nửa giá.", 3],
    ["What does Mr. Sunny suggest about Carl?", "He is interested in hearing music. | He is leaving the company. | He made a mistake with a payment. | He works in the office.", 0, "inference", "", "Carl mong có ngày được nghe cô Price chơi đàn piano."],
  ]),
  text("p7-30", `
[Text 1: Schedule]
LAKESIDE HOTEL
Meeting rooms, Friday, October 17

Maple Room (20 people): 9:00 A.M.–12:00 P.M., Dalton Insurance
Cedar Room (45 people): 9:00 A.M.–5:00 P.M., Teachers' Association
Birch Room (45 people): 1:00 P.M.–4:00 P.M., Reyes wedding planning
Grand Hall (200 people): 6:00 P.M.–11:00 P.M., Chamber of Commerce dinner

[Text 2: E-mail]
To: Events desk, Lakeside Hotel
From: Olivia Dalton
Date: October 15
Subject: Friday's meeting

Hello,

I have reserved a room for Friday morning. When I made the reservation, I expected fifteen people, but thirty-two have now said that they will come. Is there a larger room we could use at the same time?

We will also need a second screen and coffee for everyone at 10:30. Please send the bill to our new address, 60 Quay Street.

Thank you,
Olivia Dalton
Dalton Insurance

[Text 3: E-mail]
To: Olivia Dalton
From: Felix Baum, Events desk
Date: October 15
Subject: Re: Friday's meeting

Dear Ms. Dalton,

I am glad to say that we can help. A room of the right size is free until the early afternoon, and I have moved your meeting there. It costs $80 more than your original room. The Grand Hall would also have been possible, but it is being decorated for the evening.

Everything else you asked for has been arranged. The hotel parking area will be busy on Friday, so I suggest that your guests use the one on Shore Road.

Kind regards,
Felix Baum`, [
    ["Why did Ms. Dalton write the first e-mail?", "To cancel a meeting | To report a mistake in a bill | To request a bigger room | To invite the hotel staff", 2, "main_idea", "", "Số người tăng từ 15 lên 32 nên cô cần phòng lớn hơn."],
    ["Which room was Ms. Dalton's meeting originally going to be held in?", "The Maple Room | The Cedar Room | The Birch Room | The Grand Hall", 0, "cross_reference", "", "Lịch ghi Dalton Insurance ở Maple Room."],
    ["Where will Ms. Dalton's meeting most likely take place?", "In the Maple Room | In the Birch Room | In the Cedar Room | In the Grand Hall", 1, "cross_reference", "", "Phòng đủ chỗ và trống đến đầu giờ chiều là Birch Room (từ 1:00 mới có khách); Cedar Room bận cả ngày.", 3],
    ["What has recently changed at Dalton Insurance?", "Its owner | Its name | Its telephone number | Its address", 3, "detail", "", "\"Our new address, 60 Quay Street.\""],
    ["What does Mr. Baum recommend?", "Starting the meeting earlier | Using a different parking area | Ordering lunch | Bringing a screen", 1, "detail", "", "Bãi xe khách sạn đông, nên dùng bãi trên đường Shore Road."],
  ]),
];
