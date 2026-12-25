import { type NewQuestion, sourceNote } from "./base";

/** Bốn dạng Speaking còn lại. Tự soạn, chưa qua giáo viên duyệt. Audio tạo bằng scripts/make-audio.py. */
const note = `${sourceNote}. Audio: giọng máy Kokoro (Apache 2.0)`;

const read = (n: string, tag: string, difficulty: number, text: string, explanation: string): NewQuestion => ({
  key: `rd-${n}`, part: "speaking_read", status: "published", prompt: text, sampleAnswer: text, audioUrl: `/audio/rd-${n}.mp3`,
  tags: [tag], difficulty, explanation, sourceNote: note,
});

/** `prompt` là phần hiện trên màn hình, `options` là ba câu hỏi được đọc lên, bài mẫu gồm ba câu trả lời cách nhau một dòng trống. */
const set = (part: "speaking_questions" | "speaking_information", key: string, tag: string, difficulty: number, prompt: string, pairs: [question: string, answer: string][], explanation: string): NewQuestion => ({
  key, part, status: "published", prompt: prompt.trim(), options: pairs.map((p) => p[0]), sampleAnswer: pairs.map((p) => p[1]).join("\n\n"),
  audioUrl: `/audio/${key}.mp3`, tags: [tag], difficulty, explanation, sourceNote: note,
});

const opinion = (n: string, tag: string, difficulty: number, prompt: string, sampleAnswer: string, explanation: string): NewQuestion => ({
  key: `so-${n}`, part: "speaking_opinion", status: "published", prompt, sampleAnswer, audioUrl: `/audio/so-${n}.mp3`,
  tags: [tag], difficulty, explanation, sourceNote: note,
});

export const speakingMore: NewQuestion[] = [
  // ---------- Đọc to đoạn văn ----------
  read("01", "announcement", 1,
    "Good afternoon, shoppers. The Maple Street Market will be closing in twenty minutes. Please bring your items to the front of the store, where our cashiers are ready to help you. Don't forget that fresh bread, cheese, and fruit are half price this evening. We open again tomorrow at eight. Thank you for shopping with us, and have a pleasant night.",
    "Ngắt hơi ở dấu phẩy và dấu chấm. Khi liệt kê bread, cheese, and fruit: lên giọng ở hai từ đầu, xuống giọng ở từ cuối."),
  read("02", "advertisement", 1,
    "Are you looking for a quiet place to relax after work? Visit the Garden Tea Room on Park Avenue. We serve more than thirty kinds of tea, homemade cakes, and light meals. Our friendly staff will be happy to help you find a new favorite. Bring a friend this Friday, and your second drink is free!",
    "Câu hỏi Yes/No ở đầu thì lên giọng cuối câu. Nhấn các từ mang thông tin: quiet, thirty, homemade, free."),
  read("03", "message", 2,
    "Thank you for calling Westbrook Dental Clinic. Our office is open Monday through Friday, from nine A.M. to six P.M. If you would like to make, change, or cancel an appointment, please press one. For questions about a bill, press two. To speak with a member of our staff, stay on the line. Your call is important to us.",
    "Đọc rõ các con số và phím bấm. Nghỉ ngắn trước press one, press two để người nghe kịp ghi nhớ."),
  read("04", "news", 2,
    "In local news, the city library will reopen its doors on Saturday after a six-month renovation. Visitors will find new study rooms, faster computers, and a colorful reading area for children. Mayor Linda Torres will speak at the opening ceremony, which begins at ten o'clock. Because parking is limited, residents are encouraged to walk or take the bus.",
    "Chú ý âm cuối của rooms, computers, residents, encouraged. Nghỉ sau which begins... và sau mệnh đề Because."),
  read("05", "introduction", 3,
    "Tonight, I have the honor of introducing Professor Alan Whitfield. Over the past twenty years, he has studied how people learn, how they remember, and why they forget. His latest book, The Curious Mind, has been translated into eleven languages. Although he is known around the world, he still teaches first-year students every spring. Please join me in welcoming him to the stage.",
    "Ba vế how..., how..., and why... đọc cùng nhịp. Hạ giọng nhẹ và nghỉ quanh tên sách, vì đó là phần chen giữa."),
  read("06", "tour", 3,
    "Welcome aboard the Harbor Express. During our ninety-minute cruise, you will see the old lighthouse, the fishing village, and the famous white cliffs. For your safety, please remain seated while the boat is moving. If you have any questions, our guide, Rebecca, will gladly answer them. Snacks and cold drinks are available on the lower deck.",
    "Cụm phụ âm khó: lighthouse, cliffs, remain seated, guide. Nghỉ ngắn trước và sau tên Rebecca."),

  // ---------- Trả lời câu hỏi ----------
  set("speaking_questions", "sq-01", "daily_life", 1,
    "Imagine that a British marketing firm is doing research in your country. You have agreed to take part in a telephone interview about coffee shops.", [
      ["How often do you go to a coffee shop, and who do you usually go with?", "I go to a coffee shop about twice a week. I usually go with my coworkers after lunch."],
      ["What do you usually order there?", "I usually order an iced coffee with milk. If I'm hungry, I also get a small piece of cake."],
      ["What makes a coffee shop a good place to work or study? Why?", "I think a good coffee shop should be quiet and have fast Internet. When it's noisy, I can't concentrate on my work. Comfortable chairs are also important, because I often stay for two or three hours. For example, the coffee shop near my office has big tables and soft music, so I go there to prepare for exams."],
    ], "Câu 1 hỏi hai ý, phải trả lời đủ cả how often và who. Câu 3 có 30 giây: nêu ý, lý do, rồi một ví dụ."),
  set("speaking_questions", "sq-02", "travel", 1,
    "Imagine that a travel magazine is writing an article about short trips. You have agreed to take part in a telephone interview.", [
      ["When was the last time you took a short trip, and where did you go?", "The last time was in April. I went to a small beach town with my family for two days."],
      ["How do you usually travel when you take a short trip?", "I usually travel by bus, because it's cheap and I can sleep on the way."],
      ["Do you prefer to plan a trip carefully or to decide things after you arrive? Why?", "I prefer to plan my trips carefully. First, I can find cheaper hotel rooms if I book early. Second, I don't waste time looking for places to visit. Last year, I went to Da Lat without a plan, and all the good hotels were full. After that, I always make a list before I leave."],
    ], "Câu hỏi ở quá khứ thì trả lời ở quá khứ. Câu so sánh hai lựa chọn: chọn một bên rồi nêu hai lý do."),
  set("speaking_questions", "sq-03", "work_study", 2,
    "Imagine that a company that makes office furniture is doing research in your area. You have agreed to take part in a telephone interview about the place where you work or study.", [
      ["How many hours a day do you spend sitting at a desk?", "I spend about seven hours a day at my desk. I sit there from nine to five, with a short break for lunch."],
      ["What do you like most about the place where you work or study?", "I like the large windows the most. They let in a lot of sunlight, so the room feels warm and bright."],
      ["What is one thing that would improve the place where you work or study? Why?", "I would like to have adjustable desks in my office. Many of us have back pain because we sit all day. If we could stand up while we work, we would feel healthier and have more energy. I also think people would take fewer sick days, so it would be good for the company, too."],
    ], "Câu 3 dùng would để nói điều chưa có thật: would like, would feel, would be."),
  set("speaking_questions", "sq-04", "shopping", 2,
    "Imagine that a department store is doing research in your country. You have agreed to take part in a telephone interview about buying gifts.", [
      ["When did you last buy a gift, and what did you buy?", "I last bought a gift two weeks ago. I bought a blue scarf for my mother's birthday."],
      ["Would you rather buy a gift online or in a store?", "I would rather buy it in a store, because I can see the real color and check the quality."],
      ["Describe the best gift that you have ever received.", "The best gift I've ever received was a camera. My older brother gave it to me when I finished high school. It wasn't expensive, but he had saved money for months to buy it. I took it everywhere with me, and that's how I became interested in photography. I still have it on my desk today."],
    ], "Would rather + động từ gốc. Câu tả món quà: là gì, ai tặng, khi nào, vì sao đặc biệt."),

  // ---------- Trả lời dựa trên thông tin cho sẵn ----------
  set("speaking_information", "si-01", "schedule", 1, `
RIVERSIDE COOKING FESTIVAL
Saturday, June 14, Riverside Park
Admission: $12 (children under 10 free)

10:00 A.M.  Opening, Mayor Diane Cole
10:30 A.M.  Demonstration: Fresh Pasta, Chef Marco Bianchi
11:30 A.M.  Class: Baking Bread at Home (sign-up required)
12:30 P.M.  Lunch from local food trucks
2:00 P.M.  Demonstration: Thai Curry, Chef Anong Suda
3:00 P.M.  Children's cake decorating contest`, [
      ["Hi, I'd like to know when the festival is and what time it starts.", "Sure. The festival is on Saturday, June fourteenth, and it starts at ten in the morning."],
      ["I heard that children have to pay twelve dollars. Is that right?", "Actually, no. Admission is twelve dollars, but children under ten can get in for free."],
      ["I can only come in the afternoon. Can you tell me what will happen after lunch?", "Of course. There are two events after lunch. First, at two o'clock, Chef Anong Suda will show you how to make Thai curry. Then, at three o'clock, there will be a cake decorating contest for children. If you come a little earlier, you can also buy lunch from the local food trucks at twelve thirty."],
    ], "Câu 9 thường chứa thông tin sai để bạn sửa: Actually, no. Câu 10 kể đủ các mục theo thứ tự, đổi dòng ghi chú thành câu hoàn chỉnh."),
  set("speaking_information", "si-02", "itinerary", 2, `
TRAVEL ITINERARY: Helen Park, Sales Director

Tuesday, March 4
8:15 A.M.  Depart Chicago, Flight 482
11:30 A.M.  Arrive Boston, driver will meet you at Exit C
1:00 P.M.  Lunch with Mr. Ortega, Harbor Grill
3:00 P.M.  Factory tour, Ortega Lighting

Wednesday, March 5
9:00 A.M.  Contract meeting, Ortega Lighting, Room 6
12:45 P.M.  Depart Boston, Flight 519
Hotel: Lexington Inn (breakfast included)`, [
      ["Hi, this is Helen. What time does my flight leave on Tuesday, and what's the flight number?", "Hello, Ms. Park. Your flight leaves Chicago at eight fifteen in the morning. The flight number is four eighty-two."],
      ["I think I need to take a taxi from the airport in Boston. Is that correct?", "No, you don't need a taxi. A driver will meet you at Exit C when you arrive at eleven thirty."],
      ["Could you tell me everything I'll be doing on Wednesday?", "Certainly. On Wednesday, you have a contract meeting at nine A.M. It will be held at Ortega Lighting, in Room Six. After that, your flight leaves Boston at twelve forty-five P.M., and it's Flight five nineteen. Breakfast is included at your hotel, the Lexington Inn, so you can eat there before the meeting."],
    ], "Người gọi là sếp nên giọng lịch sự: Certainly. Thêm giới từ khi đọc lịch: at nine, in Room 6, on Wednesday."),
  set("speaking_information", "si-03", "course", 2, `
NORTHSIDE COMMUNITY CENTER
Evening Classes, September 8 – October 31

Class / Day / Time / Teacher / Fee
Yoga for Beginners / Monday / 6:00–7:00 P.M. / Sara Lind / $60
Spanish 1 / Tuesday / 6:30–8:00 P.M. / Diego Ramos / $90
Digital Photography / Wednesday / 7:00–8:30 P.M. / Kenji Mori / $85
Spanish 2 / Thursday / 6:30–8:00 P.M. / Diego Ramos / $90
Guitar / Friday / canceled

Register by September 1. Members save 10%.`, [
      ["Hello, when do the evening classes begin, and when do I need to register?", "Hello. The classes begin on September eighth, and you need to register by September first."],
      ["I'm interested in learning the guitar. That class is on Friday, right?", "I'm sorry, but the guitar class has been canceled this time. There are no classes on Friday evenings."],
      ["My friend would like to learn Spanish. Could you give me all the details about your Spanish classes?", "Sure. We offer two Spanish classes, and Diego Ramos teaches both of them. Spanish One is on Tuesdays, and Spanish Two is on Thursdays. Both classes are from six thirty to eight P.M., and each one costs ninety dollars. If your friend is a member, they'll save ten percent."],
    ], "Câu 10 hỏi tất cả thông tin về một nhóm: lọc đúng hai dòng Spanish, gộp điểm chung bằng both."),
  set("speaking_information", "si-04", "schedule", 3, `
BRIGHTWAY SOFTWARE: Interview Schedule
Friday, November 21, Conference Room B

Time / Applicant / Position / Interviewer
9:30 A.M. / Laura Chen / Web Designer / Tom Avery
10:15 A.M. / Marcus Bell / Accountant / Rita Shaw
11:00 A.M. / Priya Nair / Web Designer / Tom Avery
1:30 P.M. / Jonas Weber / Office Manager / Rita Shaw
2:15 P.M. / canceled
3:00 P.M. / Alicia Gomez / Web Designer / Tom Avery`, [
      ["Hi, this is Tom Avery. Where will the interviews be held on Friday, and who is the first person I'm meeting?", "Hi, Tom. The interviews will be held in Conference Room B. You'll meet Laura Chen first, at nine thirty A.M."],
      ["I have another meeting at two fifteen. Will that be a problem?", "No, that won't be a problem. The two fifteen interview has been canceled, so you're free at that time."],
      ["Can you tell me about all of the interviews for the web designer position?", "Yes, of course. There are three interviews for the web designer position, and you're the interviewer for all of them. The first is with Laura Chen at nine thirty A.M. The second is with Priya Nair at eleven A.M. The last one is with Alicia Gomez at three P.M. All of them will be in Conference Room B."],
    ], "Đọc bảng theo cột cần tìm (Web Designer), rồi nối bằng the first, the second, the last one."),

  // ---------- Nêu ý kiến ----------
  opinion("01", "work", 1,
    "Some people prefer to work from home. Others prefer to work in an office with their colleagues. Which do you prefer, and why? Give specific reasons or examples to support your opinion.",
    "I prefer to work in an office with my colleagues for two reasons. First, it's easier to solve problems when people are in the same place. For example, last month I had trouble with a computer program. My coworker was sitting next to me, so she showed me what to do in just five minutes. If I had been at home, I would have had to send an e-mail and wait. Second, I can focus better in an office. At home, there are too many distractions, such as television and housework. In an office, everyone around me is working, so I feel motivated, too. Of course, working from home saves travel time, but I still think that an office is a better place to work.",
    "Khung bài: chọn ý, lý do 1 + ví dụ, lý do 2 + ví dụ, một câu kết. Nói được khoảng 110 đến 130 từ trong 60 giây."),
  opinion("02", "education", 1,
    "Do you agree or disagree with the following statement? \"It is better to learn a new skill from a teacher than from online videos.\" Give reasons or examples to support your opinion.",
    "I agree that it's better to learn from a teacher. The main reason is that a teacher can correct your mistakes. When I started learning English, I watched a lot of videos, but nobody told me that my pronunciation was wrong. After I joined a class, my teacher helped me fix it in a few weeks. Another reason is that a teacher keeps you on schedule. When I study with videos, I often stop after a few days because nobody is waiting for me. In a class, I have homework and tests, so I study regularly. Videos are cheap and convenient, but for me, learning from a teacher is much more effective.",
    "Câu đầu nói rõ agree hay disagree. Có thể thừa nhận ưu điểm của phía kia trong một câu rồi quay lại ý mình."),
  opinion("03", "technology", 2,
    "Do you think that companies should allow employees to use their personal phones during working hours? Why or why not?",
    "Yes, I think companies should allow it, as long as employees use their phones responsibly. First of all, people sometimes have emergencies. For instance, my sister has a young child, and his school may need to call her at any time. If she couldn't answer her phone, she would worry all day. In addition, phones can be useful for work. Many people use them to check maps, take photos of documents, or reply to clients quickly. I know that some employees waste time on social media. However, a good manager can solve that by looking at results, not by taking away phones. For these reasons, I believe that phones should be allowed.",
    "Đặt điều kiện cho ý kiến bằng as long as khiến bài nói chặt chẽ hơn."),
  opinion("04", "community", 2,
    "If your city had extra money to spend, should it build a new park or improve public transportation? Choose one and give reasons for your opinion.",
    "If my city had extra money, I think it should improve public transportation. The most important reason is that it would help more people. Not everyone visits parks, but almost everyone needs to travel every day. In my city, the buses are often late and very crowded, so many people drive instead. If there were more buses, there would be fewer cars on the road. That leads to my second reason, which is the environment. Fewer cars would mean cleaner air and less noise for everybody. A new park would be nice, but people only use it on weekends. Better buses would improve our lives every single day.",
    "Đề giả định thì dùng if + quá khứ đơn và would trong cả bài."),
  opinion("05", "work", 3,
    "What is the most important quality for a manager to have: being organized, being friendly, or being experienced? Give reasons or examples to support your opinion.",
    "In my opinion, the most important quality for a manager is being organized. A manager is responsible for many people, so if the manager is not organized, the whole team has problems. For example, my first manager was very friendly, and everybody liked him. However, he often forgot deadlines, and we had to work late to finish things at the last minute. My current manager plans everything clearly. Each person knows what to do and when to finish it, so we're less stressed. Experience is valuable, too, but it comes with time. Someone who is organized can learn quickly and make good decisions. That's why I think being organized matters the most.",
    "Ba lựa chọn: chọn một, và nói ngắn vì sao hai cái kia kém quan trọng hơn."),
  opinion("06", "travel", 3,
    "Some companies give employees one long vacation each year. Others give several short vacations. Which policy do you think is better? Give specific reasons for your opinion.",
    "I think it's better to have several short vacations. To begin with, short breaks help people stay fresh throughout the year. If I had to wait twelve months for a vacation, I would be exhausted by the end. But when I know that I have a few days off next month, I can keep working hard. Another advantage is that it's easier for the company. When one person is away for a month, someone else has to do all of their work. If that person is away for only three days, it isn't a big problem. It's true that a long vacation is better for traveling abroad. Even so, I believe that several short vacations are better for both employees and companies.",
    "Nhìn vấn đề từ hai phía (nhân viên và công ty) giúp có hai lý do khác nhau rõ rệt."),
];
