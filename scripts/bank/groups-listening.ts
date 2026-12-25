import type { Group } from "./groups";

export const listeningGroups: Group[] = [
  // ---------- Part 3 ----------
  {
    key: "p3-05", part: "listening_3", audio: "p3-05",
    passage: `Woman: Excuse me, I bought this coffee maker here on Sunday, and it won't turn on.
Man: Oh, I'm sorry to hear that. Did you bring your receipt with you?
Woman: Yes, here it is. I'd rather not get my money back, though. I'd like the same model if you have one.
Man: Let me check. Yes, there are two left in the back. While you wait, could you write your name and phone number on this card? We keep a record of all exchanges.`,
    questions: [
      { prompt: "What is the woman's problem?", options: ["She lost a receipt.", "She was charged twice.", "She bought the wrong size.", "Her purchase does not work."], answer: 3, tag: "main_idea", why: "\"It won't turn on\": máy pha cà phê không bật được." },
      { prompt: "What does the woman want to do?", options: ["Exchange a product", "Get a refund", "Speak to a supervisor", "Order a spare part"], answer: 0, tag: "detail", why: "Cô ấy không muốn lấy lại tiền mà muốn một máy cùng loại." },
      { prompt: "What does the man ask the woman to do?", options: ["Come back on Sunday", "Test another machine", "Provide contact information", "Look at a catalog"], answer: 2, tag: "next_action", why: "Ghi \"name and phone number\": thông tin liên lạc." },
    ],
  },
  {
    key: "p3-06", part: "listening_3", audio: "p3-06",
    passage: `Man: Hi, Elena. Did you see that the Wilson Library job was posted this morning?
Woman: The renovation? I did. It's bigger than anything we've done before. Do you think we should apply?
Man: I do. We finished the school on Grant Avenue ahead of schedule, and that will look good.
Woman: True. But the proposal is due in ten days, and we'd need drawings, a cost estimate and three references.
Man: I can start on the estimate today. Why don't you call some of our former clients about the references?`,
    questions: [
      { prompt: "What industry do the speakers most likely work in?", options: ["Publishing", "Construction", "Education", "Transportation"], answer: 1, tag: "place_role", why: "Họ nói về cải tạo thư viện, bản vẽ và công trình trường học đã hoàn thành." },
      { prompt: "What does the man say about a school project?", options: ["It was completed early.", "It cost too much.", "It is still under way.", "It won an award."], answer: 0, tag: "detail", why: "\"Ahead of schedule\" nghĩa là sớm hơn kế hoạch." },
      { prompt: "What does the man suggest the woman do?", options: ["Prepare some drawings", "Visit a library", "Extend a deadline", "Contact past customers"], answer: 3, tag: "next_action", why: "\"Call some of our former clients\": gọi khách hàng cũ." },
    ],
  },
  {
    key: "p3-07", part: "listening_3", audio: "p3-07",
    passage: `Woman: Welcome to the Seaview Hotel. How can I help you?
Man: Hello. My name is Omar Farouk. I have a reservation for tonight, but I've arrived a little early.
Woman: Let me see. Yes, Mr. Farouk, a single room for two nights. I'm afraid it won't be ready until two o'clock.
Man: That's fine. I have a lunch meeting nearby anyway. Is there somewhere I could leave my suitcase?
Woman: Of course. We'll keep it behind the desk for you. And if you're walking, take an umbrella from the stand by the door. It's just started to rain.`,
    questions: [
      { prompt: "Why is the man unable to go to his room?", options: ["He has no reservation.", "He must pay a deposit.", "The room is not ready.", "The elevator is broken."], answer: 2, tag: "detail", why: "\"It won't be ready until two o'clock.\"" },
      { prompt: "What will the man most likely do next?", options: ["Attend a meeting", "Take a taxi to the airport", "Change his reservation", "Have breakfast at the hotel"], answer: 0, tag: "next_action", why: "Anh ấy có \"a lunch meeting nearby\"." },
      { prompt: "What does the woman offer the man?", options: ["A free meal", "A larger room", "A city map", "The use of an umbrella"], answer: 3, tag: "detail", why: "Cô ấy mời lấy một chiếc ô ở giá cạnh cửa." },
    ],
  },
  {
    key: "p3-08", part: "listening_3", audio: "p3-08",
    passage: `Man: Thanks for meeting me, both of you. As you know, Mr. Costa is retiring at the end of June. I'd like to plan something nice for him.
Woman: A dinner would be good. He loves the Italian place on Fifth Street.
Woman 2: He does, but it only has about forty seats, and I'm sure the whole department will want to come. That's nearly seventy people.
Man: Good point. What about the garden behind our building? It's free, and we could have the food brought in.
Woman: I like that. I'll ask the Italian restaurant if they cater.
Woman 2: And I can make the invitations. Just let me know the date.`,
    questions: [
      { prompt: "What are the speakers planning?", options: ["A training course", "A retirement party", "A product launch", "A family holiday"], answer: 1, tag: "main_idea", why: "Ông Costa sắp nghỉ hưu và họ muốn tổ chức tiệc." },
      { prompt: "What problem is mentioned about the restaurant?", options: ["It is too small.", "It is too expensive.", "It closes in June.", "It is far from the office."], answer: 0, tag: "detail", why: "Chỗ đó chỉ có khoảng 40 ghế, trong khi có gần 70 người." },
      { prompt: "What will one of the women do?", options: ["Reserve some seats", "Buy a gift", "Create some invitations", "Decorate a garden"], answer: 2, tag: "next_action", why: "Người phụ nữ thứ hai nói: \"I can make the invitations.\"" },
    ],
  },
  {
    key: "p3-09", part: "listening_3", audio: "p3-09",
    graphic: `CITY TOURS
Harbor Tour: 9:00 A.M.
Old Town Walk: 11:00 A.M.
Garden Tour: 1:30 P.M.
Night Bus: 7:00 P.M.`,
    passage: `Man: Good morning. I'd like two tickets for one of your tours today, please.
Woman: Certainly. The first one has already left, but there is still space on the others.
Man: Well, my wife can't walk very far at the moment, so the Old Town is out. And our train leaves at six.
Woman: Then there's really only one choice. It lasts two hours, and it's mostly on a small electric cart, so your wife will be comfortable.
Man: Perfect. Can I pay by card?
Woman: Yes. And if you show me your train tickets, I can give you ten percent off.`,
    questions: [
      { prompt: "Look at the graphic. Which tour will the man probably take?", options: ["Harbor Tour", "Old Town Walk", "Night Bus", "Garden Tour"], answer: 3, tag: "graphic", difficulty: 3, why: "Tour đầu đã đi, Old Town phải đi bộ, Night Bus lúc 7 giờ tối thì tàu đã chạy. Chỉ còn Garden Tour." },
      { prompt: "What does the man say about his wife?", options: ["She has already bought a ticket.", "She has difficulty walking.", "She is waiting at the station.", "She prefers to travel at night."], answer: 1, tag: "detail", why: "\"My wife can't walk very far at the moment.\"" },
      { prompt: "How can the man receive a discount?", options: ["By showing train tickets", "By paying in cash", "By joining a club", "By booking two tours"], answer: 0, tag: "detail", why: "Đưa vé tàu ra thì được giảm mười phần trăm." },
    ],
  },
  {
    key: "p3-10", part: "listening_3", audio: "p3-10",
    passage: `Woman: Raj, the printer on our floor is making that noise again.
Man: Again? A technician was here only last week.
Woman: I know. And I have to print sixty copies of the training booklet before three.
Man: You could use the machine on the second floor. It's faster, anyway. You'll just need the code. It's 2 5 8 0.
Woman: Great, thanks. Should I report the problem, or have you already done it?
Man: Leave that to me. I want to ask them why it wasn't fixed properly the first time.`,
    questions: [
      { prompt: "What is the conversation mainly about?", options: ["A broken machine", "A late delivery", "A training schedule", "A noisy office"], answer: 0, tag: "main_idea", why: "Máy in lại phát ra tiếng lạ." },
      { prompt: "What does the man give the woman?", options: ["A booklet", "A phone number", "An access code", "A key"], answer: 2, tag: "detail", why: "Anh ấy đọc mã \"2 5 8 0\" để dùng máy ở tầng hai." },
      { prompt: "What does the man imply when he says, \"Leave that to me\"?", options: ["He will print the booklets.", "He will contact the repair service.", "He wants to keep a document.", "He will move the printer."], answer: 1, tag: "speaker_intent", why: "Cô hỏi ai sẽ báo hỏng, anh nhận phần đó để hỏi vì sao lần trước sửa không tốt." },
    ],
  },
  {
    key: "p3-11", part: "listening_3", audio: "p3-11",
    passage: `Man: Good afternoon. Bright Smile Dental.
Woman: Hello. This is Grace Nolan. I have a cleaning on Thursday at four, but something has come up at work. Do you have anything next week?
Man: Let me look. I have Tuesday at eleven or Friday at five fifteen.
Woman: Friday would be better. I finish early that day.
Man: All right, you're down for Friday the ninth. Oh, and we've moved since your last visit. We're now on the third floor of the Miller Building, across from the post office.
Woman: Thank you for telling me. I would have gone to the old place.`,
    questions: [
      { prompt: "Why is the woman calling?", options: ["To ask about a bill", "To apply for a job", "To complain about a service", "To change an appointment"], answer: 3, tag: "main_idea", why: "Cô ấy có việc đột xuất nên muốn dời lịch hẹn." },
      { prompt: "Why does the woman prefer Friday?", options: ["The office is less busy.", "She leaves work early.", "The price is lower.", "She has the day off."], answer: 1, tag: "detail", why: "\"I finish early that day\": hôm đó cô tan làm sớm, không phải nghỉ cả ngày." },
      { prompt: "What has recently changed at the business?", options: ["Its location", "Its opening hours", "Its telephone number", "Its owner"], answer: 0, tag: "detail", why: "\"We've moved since your last visit.\"" },
    ],
  },
  {
    key: "p3-12", part: "listening_3", audio: "p3-12",
    graphic: `FLOOR DIRECTORY
1st floor: Shoes and bags
2nd floor: Women's clothing
3rd floor: Men's clothing
4th floor: Kitchen and home`,
    passage: `Woman: Excuse me, do you work here? I'm looking for a wedding present for my cousin. I was thinking of a nice set of pans.
Man: You're in luck. All of our cooking items are thirty percent off until Saturday.
Woman: Wonderful. And do you wrap gifts?
Man: We do, at the service desk on the first floor. There's no charge if you spend more than fifty dollars.
Woman: That's good to know. Which way are the elevators?
Man: Just past the scarves. But they're quite slow today, so the escalator might be better.`,
    questions: [
      { prompt: "Why is the woman shopping?", options: ["She is starting a new job.", "She has moved to a new home.", "She needs a gift.", "She is returning an item."], answer: 2, tag: "main_idea", why: "Cô tìm \"a wedding present for my cousin\"." },
      { prompt: "Look at the graphic. Which floor will the woman probably go to next?", options: ["The first floor", "The fourth floor", "The second floor", "The third floor"], answer: 1, tag: "graphic", difficulty: 3, why: "Cô tìm bộ chảo, thuộc \"Kitchen and home\" ở tầng bốn. Quầy gói quà ở tầng một chỉ dùng sau khi mua." },
      { prompt: "What does the man suggest?", options: ["Using the escalator", "Coming back on Saturday", "Paying by credit card", "Trying on a scarf"], answer: 0, tag: "next_action", why: "Thang máy hôm nay chậm nên anh khuyên đi thang cuốn." },
    ],
  },
  {
    key: "p3-13", part: "listening_3", audio: "p3-13",
    passage: `Man: Have you had a chance to read the article I sent you?
Woman: The one about our new bicycle helmet? I have. The writer liked the design, but she said the price would scare people away.
Man: I'm not worried. The first two thousand sold out in a week.
Woman: That's true, but those were our regular customers. If we want to reach people who have never bought from us, we might need a cheaper version.
Man: Hmm. Could we do that without making it less safe?
Woman: I think so. We could use a simpler strap and fewer colors. Let me ask the design team to work out the cost.`,
    questions: [
      { prompt: "What product are the speakers discussing?", options: ["A bicycle", "A backpack", "A pair of shoes", "A helmet"], answer: 3, tag: "main_idea", why: "\"Our new bicycle helmet\": mũ bảo hiểm xe đạp, không phải xe đạp." },
      { prompt: "Why does the man say, \"The first two thousand sold out in a week\"?", options: ["To correct a mistake", "To show that the price is acceptable", "To apologize for a delay", "To suggest ordering more materials"], answer: 1, tag: "speaker_intent", difficulty: 3, why: "Bài báo chê giá cao, anh nêu việc bán hết nhanh để cho thấy khách vẫn chấp nhận giá đó." },
      { prompt: "What will the woman ask the design team to do?", options: ["Calculate a cost", "Write an article", "Test a strap", "Add more colors"], answer: 0, tag: "next_action", why: "\"Work out the cost\": tính chi phí. Số màu sẽ giảm chứ không tăng." },
    ],
  },
  // ---------- Part 4 ----------
  {
    key: "p4-04", part: "listening_4", audio: "p4-04",
    passage: `Man: You've reached the Lakeside Community Center. We are closed today, Monday, for the public holiday. Our normal hours are 8 A.M. to 9 P.M., Tuesday through Sunday. Registration for summer swimming lessons opens tomorrow at eight. Places fill up quickly, so we recommend signing up online rather than waiting in line. If you left something at the center over the weekend, please press two and describe the item after the tone. Thank you for calling.`,
    questions: [
      { prompt: "Why is the community center closed?", options: ["It is being cleaned.", "It is a holiday.", "The weather is bad.", "The staff are in training."], answer: 1, tag: "detail", why: "\"Closed today ... for the public holiday.\"" },
      { prompt: "What does the speaker recommend?", options: ["Arriving before eight", "Bringing a towel", "Registering on the Internet", "Taking lessons in the evening"], answer: 2, tag: "next_action", why: "\"We recommend signing up online\": đăng ký trên mạng." },
      { prompt: "Why should listeners press two?", options: ["To report a lost item", "To hear the opening hours", "To cancel a lesson", "To speak to an instructor"], answer: 0, tag: "detail", why: "Ai để quên đồ thì bấm số hai và mô tả món đồ." },
    ],
  },
  {
    key: "p4-05", part: "listening_4", audio: "p4-05",
    passage: `Woman: Good evening, and welcome to the tenth annual Green Business Awards. Tonight's final prize goes to a company that began in a garage with two employees. Six years ago, Hugo Brandt asked a simple question. Why do we throw away so many glass jars? Today his firm, Second Glass, collects more than a million jars a year, cleans them and sells them back to food makers. This spring it will open a second plant, creating eighty new jobs. Please join me in welcoming Mr. Brandt to the stage.`,
    questions: [
      { prompt: "Where is the speech being given?", options: ["At a factory opening", "At a job interview", "At a cooking class", "At an awards ceremony"], answer: 3, tag: "place_role", why: "\"Welcome to the tenth annual Green Business Awards.\"" },
      { prompt: "What does Mr. Brandt's company do?", options: ["It reuses glass containers.", "It designs garages.", "It grows vegetables.", "It repairs machines."], answer: 0, tag: "detail", why: "Công ty thu gom, rửa và bán lại lọ thủy tinh." },
      { prompt: "What will the company do this spring?", options: ["Change its name", "Move to another country", "Open another facility", "Introduce a new food"], answer: 2, tag: "detail", why: "\"It will open a second plant.\" Plant ở đây là nhà máy." },
    ],
  },
  {
    key: "p4-06", part: "listening_4", audio: "p4-06",
    graphic: `SATURDAY WORKSHOPS
Room A: Photography basics
Room B: Bread baking
Room C: Garden design
Room D: Public speaking`,
    passage: `Man: Hi, everyone. Before you go to your workshops, I have one change to announce. The oven in Room B isn't working, so that group will use the kitchen on the ground floor instead. Just follow the yellow signs. All of the other workshops will be held in the rooms shown on your schedule. Lunch is at twelve thirty in the main hall. After lunch, please don't rush off. At one fifteen we'll draw the names of three people who will each win a free course.`,
    questions: [
      { prompt: "Look at the graphic. Which workshop has been moved?", options: ["Bread baking", "Garden design", "Public speaking", "Photography basics"], answer: 0, tag: "graphic", why: "Nhóm bị đổi chỗ là phòng B, tức lớp làm bánh mì." },
      { prompt: "Why was the change made?", options: ["A teacher is ill.", "A room is too small.", "Some equipment is broken.", "Too few people signed up."], answer: 2, tag: "detail", why: "\"The oven in Room B isn't working.\"" },
      { prompt: "What will happen at one fifteen?", options: ["Lunch will be served.", "Prizes will be given.", "A new course will begin.", "Photographs will be taken."], answer: 1, tag: "detail", why: "Lúc đó sẽ rút thăm ba người được một khóa học miễn phí." },
    ],
  },
  {
    key: "p4-07", part: "listening_4", audio: "p4-07",
    passage: `Woman: This is Nina Patel with your morning traffic report. If you're heading downtown, expect delays on Harbor Bridge. A truck lost part of its load around six thirty, and only one lane is open. Crews are working to clear the road, but it will probably take until nine. Drivers coming from the north should take the Elm Street tunnel. Things are much better on the ring road, where traffic is moving at normal speed. I'll be back in fifteen minutes. And now, here's Leo with the weather.`,
    questions: [
      { prompt: "What has caused a delay?", options: ["A bicycle race", "Heavy rain", "A closed tunnel", "Items on the road"], answer: 3, tag: "detail", why: "Xe tải làm rơi một phần hàng xuống đường." },
      { prompt: "What does the speaker advise some drivers to do?", options: ["Leave after nine", "Use a different route", "Take the train", "Drive slowly on the ring road"], answer: 1, tag: "next_action", why: "Người đi từ phía bắc nên đi đường hầm Elm Street." },
      { prompt: "What will listeners hear next?", options: ["A weather forecast", "An advertisement", "Some music", "An interview"], answer: 0, tag: "next_action", why: "\"Here's Leo with the weather.\"" },
    ],
  },
  {
    key: "p4-08", part: "listening_4", audio: "p4-08",
    passage: `Man: Good morning, team. I've just come from a meeting with the owners, and I have some news. Starting in March, the restaurant will be open for breakfast. We've had many requests from guests staying at the hotel next door. Now, I know what you're thinking. Nobody here wants to work from six in the morning until midnight. You won't have to. We're going to hire eight more people. If you have friends who are looking for a job in a kitchen or as a server, please tell them to send me an e-mail this week.`,
    questions: [
      { prompt: "What is the speaker announcing?", options: ["A change of ownership", "A new menu for dinner", "Longer business hours", "The closing of a hotel"], answer: 2, tag: "main_idea", why: "Nhà hàng sẽ mở thêm bữa sáng từ tháng Ba." },
      { prompt: "What does the speaker mean when he says, \"You won't have to\"?", options: ["The listeners will not work longer days.", "The listeners do not need to attend a meeting.", "The listeners may keep their uniforms.", "The listeners should not call the owners."], answer: 0, tag: "speaker_intent", difficulty: 3, why: "Ông trấn an rằng họ không phải làm từ 6 giờ sáng đến nửa đêm, vì sẽ tuyển thêm người." },
      { prompt: "What are the listeners asked to do?", options: ["Arrive at six o'clock", "Tell friends about job openings", "Write a report for guests", "Clean the kitchen"], answer: 1, tag: "next_action", why: "Bạn bè ai cần việc thì bảo họ gửi email cho ông." },
    ],
  },
  {
    key: "p4-09", part: "listening_4", audio: "p4-09",
    passage: `Woman: Tired of carrying heavy shopping bags up the stairs? Let Doorstep do it for you. Choose your groceries on our app before noon, and we'll bring them to your kitchen the same day. Our prices are the same as in the supermarket, and every fruit and vegetable is picked by hand. Not happy with something? Send us a photo, and we'll replace it, no questions asked. Try Doorstep this month and your first three deliveries are free. Download the app today.`,
    questions: [
      { prompt: "What is being advertised?", options: ["A moving company", "A grocery delivery service", "A cooking school", "A kitchen design firm"], answer: 1, tag: "main_idea", why: "Dịch vụ giao thực phẩm tận bếp." },
      { prompt: "What must customers do to receive an order on the same day?", options: ["Order in the morning", "Spend a certain amount", "Call the store", "Live near a supermarket"], answer: 0, tag: "detail", why: "Phải chọn hàng \"before noon\", tức trong buổi sáng." },
      { prompt: "Why would a customer send a photograph?", options: ["To win a prize", "To join a program", "To show an address", "To report a problem"], answer: 3, tag: "detail", why: "Không hài lòng món nào thì gửi ảnh để được đổi." },
    ],
  },
  {
    key: "p4-10", part: "listening_4", audio: "p4-10",
    passage: `Man: Welcome to the Dunmore Clock Museum. I'm Arthur, and I'll be your guide for the next hour. The building you're standing in was a clock factory until 1968, and some of the people who worked here still visit us. We'll begin upstairs, with the oldest clock in the collection, and finish in the workshop, where you can try to repair a small clock yourself. You're welcome to take pictures, but please don't use a flash, because it can damage the paint. All right, the stairs are this way. Watch your step.`,
    questions: [
      { prompt: "What was the building used for in the past?", options: ["A school", "A private home", "A paint store", "A factory"], answer: 3, tag: "detail", why: "\"A clock factory until 1968.\"" },
      { prompt: "What can visitors do at the end of the tour?", options: ["Buy an old clock", "Meet a former worker", "Work on a clock", "Watch a film"], answer: 2, tag: "detail", why: "Cuối buổi, khách được thử sửa một chiếc đồng hồ nhỏ." },
      { prompt: "What does the speaker ask listeners not to do?", options: ["Use a camera flash", "Take any photographs", "Touch the walls", "Walk upstairs"], answer: 0, tag: "next_action", why: "Được chụp ảnh nhưng không dùng đèn flash." },
    ],
  },
];
