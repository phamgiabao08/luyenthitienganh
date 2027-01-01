/** Cặp từ dễ nhầm. Tự soạn. Trong `practice`, chỗ trống là ___ và đáp án là chỉ số trong `words`. */
export type ConfusedPair = {
  slug: string;
  words: { word: string; meaning: string }[];
  tip: string;
  practice: { sentence: string; answer: number }[];
};

const pair = (a: string, aMeaning: string, b: string, bMeaning: string, tip: string, practice: [string, number][]): ConfusedPair => ({
  slug: `${a}-${b}`.toLowerCase().replaceAll(" ", "-"),
  words: [{ word: a, meaning: aMeaning }, { word: b, meaning: bMeaning }],
  tip,
  practice: practice.map(([sentence, answer]) => ({ sentence, answer })),
});

/** Từ trong cặp không có ở bộ từ vựng nên có file phát âm riêng. */
export const confusedId = (word: string) => `de-nham/${word}`;
export const ONLY_IN_PAIRS = ["stationary", "legible", "complementary"];

export const CONFUSED_PAIRS: ConfusedPair[] = [
  pair("resign", "từ chức, xin nghỉ việc", "retire", "nghỉ hưu", "Resign là tự xin nghỉ ở bất kỳ tuổi nào. Retire là nghỉ hẳn vì đã lớn tuổi.",
    [["He is only thirty, but he decided to ___ and start his own company.", 0], ["After forty years at the bank, Ms. Lee will ___ and move to the coast.", 1]]),
  pair("stationery", "văn phòng phẩm", "stationary", "đứng yên", "Stationery có e như trong envelope (phong bì). Stationary có a như trong stay.",
    [["We need to order pens and other ___.", 0], ["Please stay seated until the bus is ___.", 1]]),
  pair("eligible", "đủ điều kiện", "legible", "dễ đọc (chữ viết)", "Eligible đi với for: eligible for a bonus. Legible dùng cho chữ viết.",
    [["Part-time staff are not ___ for the bonus.", 0], ["Please make sure your handwriting is ___.", 1]]),
  pair("complimentary", "miễn phí; khen ngợi", "complementary", "bổ sung cho nhau", "Đồ tặng ở khách sạn là complimentary, có i như trong gift.",
    [["Guests receive a ___ breakfast.", 0], ["The two partners have ___ skills, so they work well together.", 1]]),
  pair("departure", "sự khởi hành", "arrival", "sự đến nơi", "Hai từ trái nghĩa hay nằm cạnh nhau trên bảng giờ tàu xe.",
    [["Boarding begins thirty minutes before ___.", 0], ["A driver will meet you on your ___ in Tokyo.", 1]]),
  pair("postpone", "hoãn lại", "cancel", "hủy hẳn", "Postpone nghĩa là vẫn làm nhưng muộn hơn, thường có until. Cancel là không làm nữa.",
    [["Let's ___ the meeting until next week.", 0], ["Nobody bought tickets, so they had to ___ the show for good.", 1]]),
  pair("receipt", "biên lai", "recipe", "công thức nấu ăn", "Receipt có chữ p câm, liên quan đến receive. Recipe đọc ba âm tiết.",
    [["Keep your ___ in case you want to return the shoes.", 0], ["The chef shared her ___ for tomato soup.", 1]]),
  pair("invoice", "hóa đơn đòi tiền", "receipt", "biên lai đã trả tiền", "Invoice được gửi trước khi trả tiền. Receipt được đưa sau khi trả tiền.",
    [["Please pay this ___ within thirty days.", 0], ["The cashier gave me a ___ after I paid.", 1]]),
  pair("fare", "tiền vé đi lại", "fee", "phí dịch vụ", "Fare chỉ dùng cho xe, tàu, máy bay. Fee dùng cho dịch vụ, hội viên, đăng ký.",
    [["The bus ___ is two dollars.", 0], ["Members pay a yearly ___ of fifty dollars.", 1]]),
  pair("employee", "nhân viên", "employer", "chủ, nơi thuê lao động", "Đuôi -ee là người nhận hành động, đuôi -er là người làm: interviewee và interviewer cũng vậy.",
    [["Each ___ must wear a badge at work.", 0], ["The city hospital is the largest ___ in the area, with 4,000 workers.", 1]]),
  pair("desert", "sa mạc", "dessert", "món tráng miệng", "Dessert có hai chữ s, như strawberry shortcake.",
    [["Very little rain falls in the ___.", 0], ["We had chocolate cake for ___.", 1]]),
  pair("personal", "cá nhân, riêng tư", "personnel", "nhân sự", "Personal là tính từ. Personnel là danh từ, trọng âm ở cuối.",
    [["Do not send ___ e-mails from your work account.", 0], ["Only security ___ may enter this room.", 1]]),
  pair("quality", "chất lượng", "quantity", "số lượng", "Quality trả lời tốt thế nào. Quantity trả lời bao nhiêu.",
    [["Customers like the high ___ of our leather.", 0], ["We ordered a large ___ of paper: two hundred boxes.", 1]]),
  pair("advice", "lời khuyên (danh từ)", "advise", "khuyên (động từ)", "Danh từ có c, động từ có s. Advice không đếm được: some advice.",
    [["Thank you for your helpful ___.", 0], ["Doctors ___ patients to drink more water.", 1]]),
  pair("affect", "ảnh hưởng đến (động từ)", "effect", "tác động (danh từ)", "Affect là Action, effect là End result.",
    [["The delay will not ___ our plans.", 0], ["The new law had a big ___ on small shops.", 1]]),
  pair("lately", "gần đây", "late", "muộn, trễ", "Late vừa là tính từ vừa là trạng từ. Lately không có nghĩa là một cách muộn.",
    [["Have you talked to Mr. Kim ___?", 0], ["The train arrived ten minutes ___.", 1]]),
  pair("hardly", "hầu như không", "hard", "chăm chỉ; cứng", "She works hard là chăm chỉ. She hardly works là hầu như không làm gì.",
    [["The room was so dark that I could ___ see.", 0], ["The team worked ___ to finish on time.", 1]]),
  pair("nearly", "gần như, suýt", "near", "ở gần", "Nearly đi với số lượng: nearly 100 people. Near chỉ khoảng cách.",
    [["___ two hundred people came to the opening.", 0], ["The hotel is ___ the airport.", 1]]),
  pair("prescription", "đơn thuốc", "subscription", "việc đăng ký dài hạn", "Prescription từ bác sĩ. Subscription cho báo, tạp chí, dịch vụ hằng tháng.",
    [["Take this ___ to the pharmacy.", 0], ["My magazine ___ ends in December.", 1]]),
  pair("expand", "mở rộng", "extend", "kéo dài, gia hạn", "Expand là to ra về quy mô. Extend là dài thêm về thời gian hoặc chiều dài.",
    [["The company will ___ into three new countries.", 0], ["Could you ___ the deadline by one week?", 1]]),
  pair("economic", "thuộc về kinh tế", "economical", "tiết kiệm", "Economic growth là tăng trưởng kinh tế. An economical car là xe ít tốn xăng.",
    [["The report describes ___ growth in Asia.", 0], ["A small car is more ___ because it uses less gas.", 1]]),
  pair("borrow", "mượn, vay", "lend", "cho mượn, cho vay", "Người nhận thì borrow from, người đưa thì lend to.",
    [["May I ___ your pen for a minute?", 0], ["The bank agreed to ___ us the money.", 1]]),
  pair("raise", "nâng lên, tăng (có tân ngữ)", "rise", "tăng lên (không có tân ngữ)", "Ai đó raise cái gì. Cái gì đó tự rise.",
    [["The landlord wants to ___ the rent.", 0], ["Prices usually ___ in the summer.", 1]]),
  pair("beside", "bên cạnh", "besides", "ngoài ra", "Beside chỉ vị trí. Besides thêm thông tin.",
    [["Please sit ___ me.", 0], ["___ English, she speaks French and Thai.", 1]]),
];
