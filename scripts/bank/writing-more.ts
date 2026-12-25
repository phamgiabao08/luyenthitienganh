import { type NewQuestion, sourceNote } from "./base";

/** Viết câu theo tranh và viết bài luận. Tự soạn, chưa qua giáo viên duyệt. */
const sentence = (n: string, image: string, tag: string, difficulty: number, by: string, file: string, words: string, sampleAnswer: string, explanation: string): NewQuestion => ({
  key: `ws-${n}`, part: "writing_sentence", status: "published", prompt: words, imageUrl: `/images/mo-ta-${image}.jpg`,
  sampleAnswer, explanation, tags: [tag], difficulty,
  sourceNote: `${sourceNote}. Ảnh: ${by}, giấy phép CC0, https://commons.wikimedia.org/wiki/File:${file}`,
});

const essay = (n: string, tag: string, difficulty: number, prompt: string, sampleAnswer: string, explanation: string): NewQuestion => ({
  key: `wo-${n}`, part: "writing_essay", status: "published", prompt, sampleAnswer: sampleAnswer.trim(), explanation, tags: [tag], difficulty, sourceNote,
});

export const writingMore: NewQuestion[] = [
  sentence("01", "12", "verb_noun", 1, "Crew", "Desks_in_an_open_office_space_(Unsplash).jpg", "work / laptop",
    "A man is working on his laptop at a wooden desk.", "Danh từ và động từ: tả người đang làm gì bằng is + -ing. Đừng quên a, his trước danh từ."),
  sentence("02", "04", "verb_noun", 1, "Ryan Tang", "Train_to_catch_(Unsplash).jpg", "walk / platform",
    "A man is walking along the platform next to a train.", "Walk đi với along the platform hoặc on the platform."),
  sentence("03", "13", "verb_noun", 1, "Artificial Photography", "Hangers_in_a_clothes_store_(Unsplash).jpg", "clothes / hang",
    "Many clothes are hanging on a rack outside the store.", "Clothes luôn ở số nhiều nên đi với are."),
  sentence("04", "18", "verb_noun", 1, "John Legrand", "Restaurant_Workers_(Unsplash).jpg", "cook / kitchen",
    "A man is cooking food in a busy kitchen.", "Cook vừa là động từ (nấu) vừa là danh từ (đầu bếp), dùng nghĩa nào cũng được."),
  sentence("05", "15", "preposition", 2, "Breather", "Large_meeting_room_(Unsplash).jpg", "chair / around",
    "Many black chairs have been placed around the long tables.", "Around là giới từ, theo sau là danh từ. Phòng trống nên dùng bị động."),
  sentence("06", "09", "preposition", 2, "Alice Young", "Yellow_Gram_In_Dong_Ba_Market_(Unsplash).jpg", "banana / next to",
    "Some ripe bananas are next to the mangoes on the newspaper.", "Được đổi banana thành số nhiều. Next to theo sau là một danh từ khác trong ảnh."),
  sentence("07", "05", "preposition", 2, "Tim Gouw", "Busy_people_at_a_coffee_shop_(Unsplash).jpg", "sit / window",
    "Three people are sitting near the window of a coffee shop.", "Sit thành sitting, nhân đôi chữ t."),
  sentence("08", "08", "conjunction", 3, "Camila Damásio", "Train_station_crowd_in_black_and_white_(Unsplash).jpg", "crowded / because",
    "The platform is crowded because many people are getting off the train.", "Because cần một mệnh đề có chủ ngữ và động từ. Crowded là tính từ nên đi với is."),
  sentence("09", "17", "conjunction", 3, "Alejandro Escamilla", "Two_people_meeting_with_iphone_and_ipad_(Unsplash).jpg", "write / while",
    "One person is writing in a notebook while they are having a meeting.", "While nối hai việc diễn ra cùng lúc, cả hai vế dùng tiếp diễn."),
  sentence("10", "19", "conjunction", 3, "rawpixel.com", "Fistbump_over_desk.jpg", "hand / so",
    "The team has finished its work, so everyone is putting their hands together.", "So nối nguyên nhân với kết quả, trước so có dấu phẩy."),

  essay("01", "work", 1,
    "Some people prefer to work for a large company. Others prefer to work for a small company. Which do you prefer? Give reasons or examples to support your opinion.", `
When people look for a job, one of the first things they consider is the size of the company. Large companies are often famous and can pay well. However, I would rather work for a small company because I can learn more skills and build closer relationships with my colleagues.

The first reason is that employees in small companies have a chance to learn many different things. In a large company, each person usually has one narrow task. In a small company, there are fewer people, so everyone has to help with different kinds of work. For example, my cousin joined a company with only twelve employees after she graduated. She was hired as a designer, but within one year she had also learned how to talk to clients, prepare budgets, and manage a Web site. Because of this experience, she became a project manager much sooner than her friends who had joined bigger firms.

The second reason is that people know each other better in a small company. When I worked for a large hotel during my summer vacation, I met new people every day, but I hardly knew anyone's name. When there was a problem, I did not know whom to ask. In contrast, my current office has fifteen people. We eat lunch together, and the owner always listens to our ideas. As a result, I feel that my work matters, and I am happy to stay late when the team needs me.

Of course, small companies have some disadvantages. They may offer lower salaries and fewer benefits. Nevertheless, I believe that experience and good relationships are more valuable, especially at the beginning of a career.

In conclusion, although large companies can be attractive, I prefer to work for a small company. It allows me to develop a wide range of skills and to feel like part of a real team.`,
    "Năm đoạn: mở bài nêu ý kiến và hai lý do, hai đoạn thân bài mỗi đoạn một lý do kèm ví dụ, một đoạn nhìn từ phía kia, kết bài nhắc lại."),
  essay("02", "education", 2,
    "Do you agree or disagree with the following statement? \"Students should have a part-time job while they are at university.\" Give reasons or examples to support your opinion.", `
University life is not only about books and exams. Many students also work a few hours a week in shops, restaurants, or offices. I agree that students should have a part-time job while they are at university, because it teaches them how to manage time and prepares them for their future careers.

First, having a job helps students learn to manage their time. When students have nothing to do but study, they often wait until the last minute. A student who works three evenings a week must plan carefully. During my second year, I worked in a bookstore from Thursday to Saturday. I knew that I could not study on those evenings, so I finished my assignments early in the week. Surprisingly, my grades were better than they had been in my first year.

Second, a part-time job gives students skills that they cannot learn in a classroom. They have to speak politely to angry customers, work with people of different ages, and solve problems quickly. These skills are exactly what employers are looking for. When I had my first interview after graduation, the manager was more interested in my experience at the bookstore than in my test scores. I was able to describe how I had dealt with a difficult customer, and I believe that is why I was offered the position.

Some people worry that working will make students too tired to study. This can happen if they work too many hours. For this reason, I think that students should work no more than fifteen hours a week and should stop working before important exams.

To sum up, a part-time job teaches students responsibility and gives them useful experience. As long as they keep a good balance, working is one of the best things that students can do during their university years.`,
    "Đề agree or disagree: nói rõ lập trường ngay mở bài. Đoạn phản biện nên đi kèm cách giải quyết, không chỉ nêu ra."),
  essay("03", "technology", 2,
    "Many people now do most of their shopping online. Do you think that this is a positive or a negative change? Give reasons or examples to support your opinion.", `
Ten years ago, I went to the market or a department store whenever I needed something. Today, I buy almost everything on my phone. Although online shopping has some drawbacks, I think that it is a positive change because it saves time and gives customers more choices.

To begin with, online shopping saves a great deal of time. Most people work all day, and they do not want to spend their free evenings in traffic or in long lines. With an online store, they can order what they need in a few minutes. My mother, for example, takes care of my grandfather and cannot leave the house for long. She now orders food and medicine online, and they arrive the same afternoon. This has made her life much easier. Without this service, she would have to ask a neighbor for help every week.

In addition, customers can choose from many more products. A store in a small town can only keep a limited number of items on its shelves. On the Internet, people can compare hundreds of products, read reviews, and find the best price. Last month, I needed a part for an old bicycle. No shop in my area sold it, but I found it online in less than ten minutes. This also helps small businesses, because they can sell their products to people who live far away.

On the other hand, it is true that online shopping can hurt local stores and create a lot of waste. These are serious problems. However, they can be solved. Shops can offer services that Web sites cannot, and companies can use less plastic in their packaging.

In short, online shopping has made life more convenient for busy people and has given everyone access to more products. For these reasons, I believe that it is a positive change.`,
    "Đề hỏi tích cực hay tiêu cực: chọn một bên, nhưng nên thừa nhận một nhược điểm rồi trả lời nó."),
  essay("04", "community", 2,
    "What is the best way for a city to reduce traffic: building more roads, improving public transportation, or encouraging people to work from home? Choose one and give reasons or examples to support your opinion.", `
Heavy traffic is a daily problem in many cities. It wastes time, costs money, and makes the air dirty. There are several ways to deal with it, but I believe that improving public transportation is the best solution because it moves more people and helps everyone, including those with low incomes.

The main reason is that buses and trains can carry far more people than cars. One bus can hold about sixty passengers, while most cars on the road have only one person inside. If a city runs buses that are frequent, clean, and on time, many drivers will leave their cars at home. This happened in my own city. When a new train line opened between the airport and the center, my father stopped driving to work. The trip now takes him thirty minutes instead of an hour, and he reads the news on the way.

Another reason is that good public transportation is fair. Not everyone can afford a car, and some people, such as students and older people, cannot drive at all. Building more roads only helps people who already have cars. Better buses, however, allow everybody to reach schools, hospitals, and jobs. In this way, the whole community benefits. My grandmother, for instance, can visit her friends again because a bus now stops in front of her building.

The other two ideas are less effective. New roads are expensive, and they often fill up with cars again after a few years. Working from home is a good idea for office employees, but nurses, cooks, and factory workers have to be at their workplace.

In conclusion, a city that wants to reduce traffic should put its money into public transportation. It takes cars off the road, it serves people of all ages and incomes, and its benefits last for a long time.`,
    "Đề ba lựa chọn: dành một đoạn ngắn nói vì sao hai lựa chọn kia kém hơn."),
  essay("05", "life", 3,
    "Some people believe that success comes mainly from hard work. Others believe that luck plays a more important role. What is your opinion? Give reasons or examples to support your opinion.", `
When we read about successful people, we often ask how they did it. Some were born into rich families or met the right person at the right time. Even so, I believe that hard work is more important than luck, because it prepares people for opportunities and helps them continue after they fail.

First of all, luck is useful only to people who are ready for it. An opportunity can appear at any moment, but a person without skills cannot use it. A friend of mine is a good example. For five years, she practiced photography every weekend, although nobody paid her. One day, the photographer at a wedding became ill, and the family asked her to take his place. Some people said that she was lucky. In my view, she succeeded because she had practiced for hundreds of hours. Without that work, the same chance would have meant nothing.

Furthermore, hard work helps people recover from failure. Everyone has bad luck from time to time. A business may lose an important customer, or a student may fail an exam because of illness. People who depend on luck usually give up at that point. Those who are used to working hard look for their mistakes and try again. I failed my first driving test, and I felt terrible. Instead of blaming the weather or the examiner, I practiced every morning for a month and passed the second time.

I do not deny that luck exists. Where we are born and whom we meet can make life easier or harder. However, we cannot control these things. We can only control our own effort.

For these reasons, I am convinced that hard work is the main cause of success. Luck may open a door, but it is hard work that allows us to walk through it.`,
    "Đề trừu tượng cần ví dụ cụ thể của một người. Câu kết có thể dùng một hình ảnh để người đọc nhớ."),
];
