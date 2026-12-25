import type { Group } from "./groups";

/** Cùng với groups.ts thành 54 câu Part 7: 10 bài đơn (29 câu), 2 bài đôi và 3 bài ba (25 câu), đúng cấu trúc đề thật. */
export const readingGroups: Group[] = [
  {
    key: "p7-06", part: "reading_7",
    passage: `NOTICE TO VISITORS

The east elevator is out of service from March 3 to March 7. Please use the west elevator, next to the gift shop, or the main stairs.

Visitors who use a wheelchair may ask any guard to take them up in the staff elevator.

We are sorry for the inconvenience.
Hartwell Museum of Art`,
    questions: [
      { prompt: "What is the purpose of the notice?", options: ["To announce new opening hours", "To report that an elevator is not working", "To advertise a gift shop", "To introduce a new exhibition"], answer: 1, tag: "main_idea", difficulty: 1, why: "\"Out of service\" nghĩa là ngừng hoạt động." },
      { prompt: "What can some visitors ask a guard for?", options: ["A wheelchair", "A map of the museum", "A refund", "Access to a staff elevator"], answer: 3, tag: "detail", difficulty: 1, why: "Người dùng xe lăn có thể nhờ bảo vệ đưa lên bằng thang máy của nhân viên; họ đã có xe lăn sẵn." },
    ],
  },
  {
    key: "p7-07", part: "reading_7",
    passage: `Anya Petrova (4:12 P.M.)
Hi, Ben. I'm still at the client's office. The meeting is running long, and I won't make the 4:45 train.

Ben Sato (4:13 P.M.)
No problem. There's another one at 5:30. Do you want me to tell the others you'll be late for dinner?

Anya Petrova (4:14 P.M.)
Please do. And could you order for me? You know what I like.

Ben Sato (4:15 P.M.)
Consider it done. See you around 6:15.`,
    questions: [
      { prompt: "Why is Ms. Petrova writing to Mr. Sato?", options: ["To say that she has been delayed", "To cancel a meeting", "To ask for directions", "To recommend a restaurant"], answer: 0, tag: "main_idea", difficulty: 1, why: "Cuộc họp kéo dài nên cô lỡ chuyến tàu 4:45." },
      { prompt: "At 4:15 P.M., what does Mr. Sato mean when he writes, \"Consider it done\"?", options: ["He has finished his meal.", "He thinks the meeting is over.", "He will do what Ms. Petrova asked.", "He has already bought a train ticket."], answer: 2, tag: "speaker_intent", why: "Cô nhờ báo mọi người và gọi món giúp; câu này nghĩa là \"cứ yên tâm, tôi sẽ làm\"." },
    ],
  },
  {
    key: "p7-08", part: "reading_7",
    passage: `POSITION AVAILABLE: Front Desk Assistant

Oakridge Veterinary Clinic is looking for a friendly, organized person to join our front desk team. The position is part-time (Tuesday, Thursday and Saturday, 8 A.M. to 2 P.M.).

Duties:
• Greeting pet owners and answering the telephone
• Making appointments and updating records
• Keeping the waiting area clean

Experience in an office is required. Experience with animals is helpful, but we will train the right person. Staff receive free checkups for up to two pets.

To apply, bring your résumé to the clinic at 48 Oakridge Road. Please do not call or e-mail.`,
    questions: [
      { prompt: "What is NOT listed as a duty of the position?", options: ["Speaking on the phone", "Scheduling visits", "Feeding animals", "Cleaning an area"], answer: 2, tag: "not_true", why: "Tin tuyển dụng nêu trả lời điện thoại, đặt lịch hẹn, giữ sạch khu chờ; không nói đến cho thú ăn." },
      { prompt: "What must applicants have?", options: ["Office experience", "A driver's license", "Training in animal care", "A pet of their own"], answer: 0, tag: "detail", why: "\"Experience in an office is required.\" Kinh nghiệm với động vật chỉ là lợi thế." },
      { prompt: "How should people apply?", options: ["By telephone", "By e-mail", "Through a Web site", "In person"], answer: 3, tag: "detail", why: "Mang sơ yếu lý lịch đến phòng khám, không gọi hay gửi email." },
    ],
  },
  {
    key: "p7-09", part: "reading_7",
    passage: `From: Yusuf Demir, Operations
To: All drivers
Date: November 2
Subject: Winter tires

Snow is expected earlier than usual this year, so we are moving our tire change forward. All vans must have winter tires by November 15, not November 30 as we told you last month.

Please bring your van to Kole's Garage on Mill Road on the date shown next to your name on the attached list. The work takes about forty minutes. You do not need to pay. Kole's will send the bill directly to our office.

If you cannot go on your date, trade with another driver and let me know. Please do not contact the garage yourself, as they have arranged their schedule around our list.

Thank you,
Yusuf`,
    questions: [
      { prompt: "What is the memo mainly about?", options: ["A new delivery route", "A change to a deadline", "A list of new drivers", "An increase in repair costs"], answer: 1, tag: "main_idea", why: "Hạn thay lốp mùa đông được dời lên sớm, từ 30 xuống 15 tháng 11." },
      { prompt: "What is indicated about Kole's Garage?", options: ["It will charge the company for the work.", "It closes on November 15.", "It sells used vans.", "It is next to the company's office."], answer: 0, tag: "inference", why: "Tài xế không phải trả tiền; hóa đơn được gửi thẳng về văn phòng." },
      { prompt: "What should drivers do if they cannot go on their scheduled date?", options: ["Call the garage", "Wait until November 30", "Change the tires themselves", "Switch dates with a coworker"], answer: 3, tag: "detail", why: "\"Trade with another driver\": đổi ngày với tài xế khác, rồi báo cho Yusuf." },
    ],
  },
  {
    key: "p7-10", part: "reading_7",
    passage: `Small Town, Big Screen

PORT ELLIS (May 9). When the Regal Cinema closed in 2015, residents of Port Ellis had to drive forty minutes to see a film. --[1]-- That changed last Friday, when the building reopened under a new name, the Harbor Screen.

The project was led by Lucy Okoro, a retired teacher who had never run a business. "I kept saying that someone should do something," she laughed. "Then I realized that I was someone." --[2]--

Ms. Okoro raised the money by selling shares for $50 each. More than 1,400 people bought at least one, and all of them are now part owners. --[3]-- The seats came from a theater in the capital that was being torn down, and local art students painted the lobby.

The Harbor Screen will show two films a week and will lend the space to schools on weekday mornings. --[4]--`,
    questions: [
      { prompt: "What is the article about?", options: ["The history of filmmaking", "A teacher's new book", "The reopening of a cinema", "The sale of a school"], answer: 2, tag: "main_idea", why: "Rạp Regal đóng cửa năm 2015 nay mở lại với tên Harbor Screen." },
      { prompt: "What is suggested about the people who bought shares?", options: ["They own part of the business.", "They receive free tickets.", "They live in the capital.", "They used to work at the Regal Cinema."], answer: 0, tag: "inference", why: "\"All of them are now part owners.\" Các ý còn lại không được nhắc đến." },
      { prompt: "In which of the positions marked [1], [2], [3], and [4] does the following sentence best belong? \"Even so, there was not enough left for new furniture.\"", options: ["[1]", "[2]", "[3]", "[4]"], answer: 2, tag: "sentence_insertion", difficulty: 3, why: "\"Even so\" nối với số tiền vừa quyên góp, và câu sau giải thích ghế được lấy từ một nhà hát cũ." },
    ],
  },
  {
    key: "p7-11", part: "reading_7",
    passage: `Thank you for choosing the ClearAir 200 air purifier.

Before first use
Remove the plastic bag from the filter. The machine will run with the bag in place, but it will not clean the air.

Where to put it
Leave at least 30 centimeters of space on every side. Do not place the machine near a window that is often open.

The light on the front
• Blue: the air is clean
• Orange: the machine is working to clean the air
• Red: the filter must be changed

A filter lasts about eight months in a normal home. If you have pets or live near a busy road, you may need to change it sooner. New filters can be ordered at clearair.example. Never wash a filter, as water will ruin it.`,
    questions: [
      { prompt: "What are users told to do before using the machine?", options: ["Wash a part", "Take off a covering", "Open a window", "Order a new filter"], answer: 1, tag: "detail", why: "Phải tháo túi nhựa bọc bộ lọc." },
      { prompt: "What does a red light mean?", options: ["The air is clean.", "The machine is too close to a wall.", "The power is off.", "A part needs to be replaced."], answer: 3, tag: "detail", difficulty: 1, why: "\"The filter must be changed\": cần thay bộ lọc." },
      { prompt: "The word \"ruin\" in the last paragraph is closest in meaning to", options: ["damage", "cover", "empty", "clean"], answer: 0, tag: "vocabulary", why: "\"Ruin\" là làm hỏng." },
    ],
  },
  // ---------- Bài đôi ----------
  {
    key: "p7-12", part: "reading_7",
    passage: `[Text 1: Web page]
BLUE DOOR COOKING SCHOOL: March classes

Fresh Pasta: Saturday, March 5, 10 A.M. $60
Thai Street Food: Sunday, March 13, 2 P.M. $65
Bread for Beginners: Saturday, March 19, 9 A.M. $50
Fish and Seafood: Sunday, March 27, 4 P.M. $75

All classes last three hours. Each class is limited to ten people. Aprons are provided, and you will take home everything you make. If you cancel at least five days before a class, you will receive your money back. After that, we can only offer a place in another class.

[Text 2: E-mail]
To: hello@bluedoor.example
From: Carmen Ruiz
Date: March 16
Subject: Saturday's class

Hello,

My sister and I have places in your class this Saturday morning. Unfortunately, she has a bad cold and will not be able to come. I will still be there.

Could my sister join the seafood class instead? I know that it costs more, and we are happy to pay the difference.

I took your pasta class two weeks ago and loved it. Chef Lorenzo was patient and very funny. Will he be teaching this Saturday as well?

Best wishes,
Carmen Ruiz`,
    questions: [
      { prompt: "What is true about all of the classes?", options: ["They are held on Saturdays.", "They cost the same.", "They are the same length.", "They are for beginners."], answer: 2, tag: "not_true", why: "\"All classes last three hours.\" Ngày học và giá tiền thì khác nhau." },
      { prompt: "Which class will Ms. Ruiz attend this week?", options: ["Bread for Beginners", "Fresh Pasta", "Thai Street Food", "Fish and Seafood"], answer: 0, tag: "cross_reference", why: "Thư viết ngày 16 tháng 3, thứ Bảy tuần đó là ngày 19, tức lớp làm bánh mì." },
      { prompt: "Why will Ms. Ruiz's sister probably NOT receive a refund?", options: ["She has already taken a class.", "She did not pay for the class.", "She wants to bring a friend.", "She is canceling too late."], answer: 3, tag: "cross_reference", difficulty: 3, why: "Phải hủy trước ít nhất năm ngày, trong khi thư ngày 16 mà lớp học là ngày 19." },
      { prompt: "How much more will Ms. Ruiz's sister have to pay?", options: ["$10", "$25", "$50", "$75"], answer: 1, tag: "cross_reference", difficulty: 3, why: "Lớp hải sản $75, lớp bánh mì $50, chênh $25." },
      { prompt: "What does Ms. Ruiz ask about?", options: ["What to wear", "Where to park", "Who the teacher will be", "How long the class is"], answer: 2, tag: "detail", why: "Cô hỏi Chef Lorenzo có dạy thứ Bảy này không." },
    ],
  },
  // ---------- Bài ba văn bản ----------
  {
    key: "p7-13", part: "reading_7",
    passage: `[Text 1: Advertisement]
OFFICE SPACE FOR RENT
Granger Building, 210 Lincoln Avenue

Suite 2A: 60 square meters, $1,400 a month
Suite 3C: 85 square meters, $1,900 a month
Suite 5B: 120 square meters, $2,600 a month

Heating and water are included. Tenants pay for electricity and Internet. Two free parking spaces come with any suite larger than 80 square meters. Contact Dale Whitman at dwhitman@granger.example.

[Text 2: E-mail]
To: Dale Whitman
From: Sofia Lindgren
Date: August 4
Subject: Office space

Dear Mr. Whitman,

I run a small design company with nine employees, and we need a new office by October 1. Your building is in a perfect location for us.

We can spend up to $2,000 a month. Three of us drive to work, but we could manage with two parking spaces. We would also like to paint the walls in our company colors. Would that be allowed?

I am free to visit any afternoon next week except Wednesday.

Sofia Lindgren
Lindgren Studio

[Text 3: E-mail]
To: Sofia Lindgren
From: Dale Whitman
Date: August 5
Subject: Re: Office space

Dear Ms. Lindgren,

Thank you for your message. I believe we have exactly what you need. The suite I have in mind will be empty from September 15, so you would have two weeks to prepare it before you move in.

You may paint the walls, but we ask tenants to return them to white when they leave.

Would Tuesday, August 9, at 2 P.M. suit you? Please come to the front desk and ask for me.

Dale Whitman`,
    questions: [
      { prompt: "What is included in the rent?", options: ["Internet service", "Water", "Electricity", "Furniture"], answer: 1, tag: "detail", why: "\"Heating and water are included.\" Điện và Internet người thuê tự trả." },
      { prompt: "Which suite will Mr. Whitman most likely show Ms. Lindgren?", options: ["Suite 3C", "Suite 2A", "Suite 5B", "All three suites"], answer: 0, tag: "cross_reference", difficulty: 3, why: "Cần dưới $2,000 và có chỗ đỗ xe (trên 80 mét vuông): chỉ có 3C đạt cả hai." },
      { prompt: "When does Ms. Lindgren need to be in a new office?", options: ["By August 9", "By August 5", "By September 15", "By October 1"], answer: 3, tag: "detail", why: "\"We need a new office by October 1.\"" },
      { prompt: "What does Mr. Whitman say about painting?", options: ["It must be done by his staff.", "It is not allowed.", "The original color must be restored later.", "It will cost extra."], answer: 2, tag: "detail", why: "Người thuê phải sơn lại màu trắng khi dọn đi." },
      { prompt: "What is suggested about Tuesday, August 9?", options: ["Ms. Lindgren will be available that afternoon.", "The front desk will be closed.", "A suite will become empty.", "Mr. Whitman will be on vacation."], answer: 0, tag: "cross_reference", why: "Cô nói rảnh mọi buổi chiều tuần sau trừ thứ Tư, nên chiều thứ Ba cô rảnh." },
    ],
  },
  {
    key: "p7-14", part: "reading_7",
    passage: `[Text 1: Schedule]
REGIONAL NURSING CONFERENCE
Friday, June 14, Marlow Convention Center

9:00 Welcome: Dr. Helen Brandt (Main Hall)
9:30 Caring for Older Patients: Tomas Keller (Room 1)
11:00 New Tools for Small Clinics: Priya Nair (Room 2)
12:30 Lunch (Garden Café)
1:45 Talking with Families: Joan Whitaker (Room 1)
3:15 Night Shifts and Sleep: Dr. Samuel Osei (Room 2)

[Text 2: E-mail]
To: All registered participants
From: Conference Office
Date: June 12
Subject: Changes to Friday's program

Dear participants,

Ms. Nair's flight has been canceled, and she will not reach Marlow until early afternoon. She will therefore exchange times with Ms. Whitaker. The rooms will not change: each speaker will stay in the room shown on the printed schedule.

Because rain is expected, lunch will be served in the Main Hall instead of the Garden Café.

Please remember to bring your badge. You will need it to enter every session.

[Text 3: Comment card]
Name: Beatriz Santos
Workplace: Hillcrest Family Clinic

What did you enjoy most? The talk on new tools. We are a clinic of only six people, and I have already ordered one of the machines that the speaker showed us.

What could be better? I had to miss the session on sleep because the last bus to my town leaves at 3:30. Please think about starting earlier next year.`,
    questions: [
      { prompt: "Who is the conference for?", options: ["Bus drivers", "Hotel managers", "Health care workers", "Event planners"], answer: 2, tag: "main_idea", difficulty: 1, why: "Hội nghị điều dưỡng, các chủ đề đều về chăm sóc bệnh nhân." },
      { prompt: "Why was the program changed?", options: ["A speaker's travel plans were affected.", "A room was too small.", "A speaker became ill.", "Few people registered."], answer: 0, tag: "detail", why: "Chuyến bay của cô Nair bị hủy." },
      { prompt: "At what time did Ms. Nair speak?", options: ["9:30", "11:00", "3:15", "1:45"], answer: 3, tag: "cross_reference", difficulty: 3, why: "Cô đổi giờ với Ms. Whitaker, người ban đầu nói lúc 1:45." },
      { prompt: "Where did participants have lunch?", options: ["In Room 1", "In the Main Hall", "In the Garden Café", "At a nearby hotel"], answer: 1, tag: "cross_reference", why: "Vì trời mưa nên bữa trưa dời từ Garden Café vào Main Hall." },
      { prompt: "Whose session was Ms. Santos unable to attend?", options: ["Dr. Osei's", "Mr. Keller's", "Ms. Whitaker's", "Dr. Brandt's"], answer: 0, tag: "cross_reference", why: "Cô lỡ phần về giấc ngủ, \"Night Shifts and Sleep\", do Dr. Osei trình bày." },
    ],
  },
  {
    key: "p7-15", part: "reading_7",
    passage: `[Text 1: Product page]
TRAILMATE 40 BACKPACK
$89

A strong, light backpack for walks of one to three days.
• Holds 40 liters
• Rain cover included
• Colors: forest green, gray, orange
• Weight: 1.1 kilograms

Every TrailMate product is guaranteed for five years. If a zipper, strap or seam breaks, we will repair it or send you a new bag. Damage caused by fire or animals is not covered.

[Text 2: Customer review]
★★★★☆ "Almost perfect"
Posted by Martin H. on September 20

I took this bag on a two-day walk in heavy rain, and everything inside stayed dry. It is comfortable even when it is full. My only complaint is the color. I ordered the green one, and in the photograph it looks dark. The bag I received is much brighter. I decided to keep it anyway.

[Text 3: E-mail]
To: Martin Hughes
From: TrailMate Customer Care
Date: April 11
Subject: Your repair request

Dear Mr. Hughes,

Thank you for sending us pictures of your TrailMate 40. We can see that one of the shoulder straps has come loose. We are sorry about this, and there will be no charge.

As we no longer make the bag in the color you bought, we cannot replace it with the same one. You may choose a gray or orange bag, or we can repair your own bag, which will take about two weeks. Please let us know which you would prefer.

We also read your review from last fall. You were right about the photograph, and we have now changed it.

Kind regards,
Ines Moreau`,
    questions: [
      { prompt: "What is mentioned about the TrailMate 40?", options: ["It is made for long trips of a week or more.", "It comes with protection from rain.", "It is available in five colors.", "It is the company's cheapest bag."], answer: 1, tag: "detail", why: "\"Rain cover included.\" Túi dành cho chuyến đi một đến ba ngày và có ba màu." },
      { prompt: "What does Martin H. criticize in his review?", options: ["The size of the bag", "The price of the bag", "The way the bag looks in a picture", "The time it took to arrive"], answer: 2, tag: "detail", why: "Màu trong ảnh tối hơn màu thật." },
      { prompt: "Why will Mr. Hughes NOT have to pay for the repair?", options: ["The problem is covered by a guarantee.", "He wrote a positive review.", "He is an employee of the company.", "He bought two bags."], answer: 0, tag: "cross_reference", why: "Dây đeo hỏng nằm trong bảo hành năm năm nêu ở trang sản phẩm." },
      { prompt: "What color is no longer produced?", options: ["Gray", "Orange", "Black", "Green"], answer: 3, tag: "cross_reference", difficulty: 3, why: "Email nói màu ông đã mua không còn sản xuất; theo bài đánh giá, ông mua màu xanh lá." },
      { prompt: "What did TrailMate do because of the review?", options: ["It lowered a price.", "It replaced a photograph.", "It redesigned a strap.", "It offered a discount."], answer: 1, tag: "cross_reference", why: "\"You were right about the photograph, and we have now changed it.\"" },
    ],
  },
];
