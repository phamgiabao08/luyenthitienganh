import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười một: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam11Part5 = [
  p5(301, "The technician explained the procedure in a ------- manner.", "simplify|simple|simply|simplicity", 1, "word_form", 1, "Đứng trước danh từ \"manner\" nên cần tính từ."),
  p5(302, "The board gave its ------- to the merger on Tuesday.", "approve|approving|approved|approval", 3, "word_form", 1, "Sau \"its\" cần danh từ: sự chấp thuận."),
  p5(303, "Ms. Kwon handled the difficult customer very -------.", "professionally|professional|profession|professionalism", 0, "word_form", 1, "Bổ nghĩa cho động từ \"handled\" nên cần trạng từ."),
  p5(304, "Our ------- in renewable energy has doubled since 2020.", "invest|investor|investment|invested", 2, "word_form", 2, "Sau \"our\" cần danh từ; cái tăng gấp đôi là khoản đầu tư, không phải nhà đầu tư."),
  p5(305, "The hotel staff were extremely ------- to our needs.", "attention|attentive|attentively|attend", 1, "word_form", 2, "Sau \"were extremely\" cần tính từ."),
  p5(306, "The shipment ------- customs yesterday and will be delivered today.", "clears|has cleared|cleared|will clear", 2, "tense", 1, "\"Yesterday\" đi với quá khứ đơn."),
  p5(307, "Mr. Adeyemi ------- in the Paris office since he was promoted.", "works|worked|is working|has been working", 3, "tense", 2, "\"Since he was promoted\" và còn tiếp diễn: hiện tại hoàn thành tiếp diễn."),
  p5(308, "The new rules ------- into effect as soon as they are signed.", "will come|came|have come|coming", 0, "tense", 2, "\"As soon as\" + hiện tại đơn chỉ tương lai: vế chính dùng tương lai."),
  p5(309, "All travel requests should ------- to Ms. Bianchi by Friday.", "submit|be submitted|have submitted|be submitting", 1, "voice", 1, "Yêu cầu được nộp, sau \"should\" dùng \"be\" + quá khứ phân từ."),
  p5(310, "The old factory ------- into apartments two years ago.", "converted|has converted|was converting|was converted", 3, "voice", 2, "Nhà máy được cải tạo, mốc \"two years ago\": quá khứ đơn bị động."),
  p5(311, "Each of the candidates ------- asked to prepare a short presentation.", "was|were|are|have been", 0, "agreement", 2, "\"Each\" chia số ít."),
  p5(312, "The number of complaints ------- fallen sharply this year.", "have|are|has|were", 2, "agreement", 3, "\"The number of\" chia số ít, khác với \"a number of\"."),
  p5(313, "We are looking forward to ------- with your company.", "work|working|worked|works", 1, "gerund_infinitive", 2, "\"To\" trong \"look forward to\" là giới từ nên dùng danh động từ."),
  p5(314, "The museum plans ------- its opening hours during the summer.", "extending|extend|extended|to extend", 3, "gerund_infinitive", 1, "\"Plan\" đi với \"to\" + động từ."),
  p5(315, "Guests ------- a vegetarian meal should inform the staff in advance.", "require|required|requiring|requires", 2, "participle", 2, "Rút gọn của \"who require\"."),
  p5(316, "The instructions in the manual are rather -------.", "confusing|confused|confuse|confusion", 0, "participle", 1, "Hướng dẫn gây rối nên dùng đuôi -ing."),
  p5(317, "The conference will be held ------- the Grand Hotel in Dublin.", "on|to|of|at", 3, "preposition", 1, "\"At\" + tên địa điểm cụ thể."),
  p5(318, "Please respond ------- this invitation no later than June 5.", "for|to|with|at", 1, "preposition", 1, "\"Respond to\": trả lời."),
  p5(319, "The restaurant is popular ------- both tourists and local residents.", "for|by|with|from", 2, "preposition", 2, "\"Popular with\": được ai ưa thích."),
  p5(320, "------- sales have improved, the company is still losing money.", "Although|Because|Despite|Therefore", 0, "conjunction", 1, "Hai ý đối lập, theo sau là mệnh đề."),
  p5(321, "Turn off all machines ------- leaving the workshop.", "during|until|so that|before", 3, "conjunction", 1, "Tắt máy trước khi rời xưởng: \"before\" + -ing."),
  p5(322, "The course is open to anyone, ------- of age or experience.", "instead|regardless|because|except", 1, "conjunction", 2, "Cụm cố định \"regardless of\": bất kể."),
  p5(323, "The report, ------- took three months to write, was praised by the board.", "that|who|which|whose", 2, "relative_clause", 2, "Mệnh đề bổ sung nằm giữa hai dấu phẩy, chỉ vật: \"which\"."),
  p5(324, "Employees should lock ------- desks at the end of the day.", "their|they|them|theirs", 0, "pronoun", 1, "Đứng trước danh từ \"desks\" nên dùng \"their\"."),
  p5(325, "The new assembly line is twice ------- fast as the old one.", "so|more|than|as", 3, "comparison", 1, "Cấu trúc \"twice as ... as\"."),
  p5(326, "------- the package not arrive by Monday, please contact us.", "If|Should|Unless|Had", 1, "conditional", 3, "Đảo ngữ của \"If the package should not arrive\"."),
  p5(327, "There is very ------- difference between the two contracts.", "few|many|little|several", 2, "determiner", 2, "\"Difference\" ở đây không đếm được, sau \"very\": \"little\"."),
  p5(328, "The store will ------- the opening of its new branch with a week of discounts.", "celebrate|cooperate|complicate|calculate", 0, "vocabulary", 1, "\"Celebrate the opening\": mừng khai trương."),
  p5(329, "Ms. Osei has the ------- to make decisions in the director's absence.", "quantity|variety|popularity|authority", 3, "vocabulary", 2, "\"Have the authority to\": có quyền."),
  p5(330, "The two offices are ------- by a covered walkway.", "collected|connected|corrected|conducted", 1, "vocabulary", 1, "\"Connected by\": nối với nhau bằng."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam11Reading = [
  // ---------- Part 6 ----------
  text("p6-41", `
To: Customer service team
From: Imelda Cruz
Date: May 12
Subject: Our new telephone system

Dear team,

The new telephone system will be installed this weekend. When you arrive on Monday, you ---(1)--- a new handset and a headset on your desk.

The most important change is that calls will be recorded for training purposes. ---(2)--- You do not need to explain this yourselves.

Short training sessions will be held on Monday at 9 A.M. and 2 P.M. Please attend one of them, ---(3)--- you have used a similar system before.

The old handsets should be left on your desks. They will be ---(4)--- on Tuesday.`, [
    ["Chỗ trống (1)", "found | will find | have found | finding", 1, "tense", "", "Việc xảy ra vào thứ Hai tới nên dùng tương lai."],
    ["Chỗ trống (2)", "The headsets are available in two colors. | Some of our customers prefer to write e-mails rather than call us. | Training helps new employees. | Callers will hear a message about this before they are connected.", 3, "sentence_choice", "", "Câu sau \"You do not need to explain this yourselves\": đã có lời nhắn tự động báo cho khách."],
    ["Chỗ trống (3)", "even if | because of | in order to | as well as", 0, "linking", "", "Dù đã từng dùng hệ thống tương tự."],
    ["Chỗ trống (4)", "collecting | collect | collected | collection", 2, "voice", "", "Máy cũ sẽ được thu lại: \"will be collected\"."],
  ]),
  text("p6-42", `
Dear Mr. Haddad,

Thank you for taking the time to visit our factory last week. We were pleased to hear that you were ---(1)--- by our production methods.

As promised, I am enclosing a price list for orders of more than one thousand units. ---(2)--- They are valid until the end of September.

You also asked about delivery to North Africa. We work with a reliable shipping company, and goods ---(3)--- reach Tunis within nine days.

I would be happy to answer any ---(4)--- questions. You can reach me directly at 555-0139.

Yours sincerely,
Elena Marchetti`, [
    ["Chỗ trống (1)", "impressive | impressed | impressing | impression", 1, "word_form", "", "Người có ấn tượng nên dùng \"impressed\"."],
    ["Chỗ trống (2)", "The prices include packaging and insurance. | Our factory employs ninety people. | September is a busy month for us. | We hope that you had a pleasant flight.", 0, "sentence_choice", "", "\"They are valid until...\" ở câu sau chỉ các mức giá."],
    ["Chỗ trống (3)", "typical | types | type | typically", 3, "word_form", "", "Bổ nghĩa cho động từ \"reach\" nên cần trạng từ."],
    ["Chỗ trống (4)", "farther | another | further | every", 2, "vocabulary", "", "\"Any further questions\": thêm câu hỏi nào nữa."],
  ]),
  text("p6-43", `
STAFFORD (August 3) — The Stafford Farmers' Market will move to a new location next month. ---(1)--- 1987, the market has been held in the square in front of the town hall. From September 6, it will take place in the old railway station.

The move will allow the market to stay open in bad weather. It will also ---(2)--- space for twenty additional stalls. ---(3)---

"Some customers were worried at first," said organizer Lidia Moran. "But once they saw the building, they ---(4)--- their minds. It has a glass roof, and the light is beautiful."

Parking at the station is free on Saturdays until 1 P.M.`, [
    ["Chỗ trống (1)", "For | Until | Since | During", 2, "vocabulary", "", "Mốc bắt đầu + hiện tại hoàn thành: \"since\"."],
    ["Chỗ trống (2)", "create | created | creating | creation", 0, "word_form", "", "Sau \"will also\" dùng động từ nguyên mẫu."],
    ["Chỗ trống (3)", "The town hall was built in 1902. | Trains no longer stop in Stafford. | Glass must be cleaned regularly. | Several bakers and cheese makers have already applied for them.", 3, "sentence_choice", "", "\"Them\" là hai mươi quầy mới ở câu trước."],
    ["Chỗ trống (4)", "exchanged | changed | charged | chose", 1, "vocabulary", "", "\"Change one's mind\": đổi ý."],
  ]),
  text("p6-44", `
Thank you for choosing Alpine Water Coolers. To keep your water fresh, the filter must be replaced ---(1)--- six months.

First, switch off the machine and close the blue valve at the back. Turn the old filter to the left and pull it out. ---(2)--- Push the new filter in and turn it to the right until you hear a click.

Open the valve again and let the water run for one minute. The water may look cloudy at first. This is harmless and will ---(3)--- quickly.

If water leaks from the filter, it has not been inserted ---(4)---. Remove it and try again.`, [
    ["Chỗ trống (1)", "all | each of | every | some", 2, "vocabulary", "", "\"Every six months\": sáu tháng một lần."],
    ["Chỗ trống (2)", "A little water may drip out, so have a cloth ready. | The machine weighs eleven kilograms. | Fresh water is important for your health. | Filters are used in many machines.", 0, "sentence_choice", "", "Lưu ý ngay khi rút bộ lọc cũ ra."],
    ["Chỗ trống (3)", "disappoint | disagree | discover | disappear", 3, "vocabulary", "", "Nước đục sẽ nhanh chóng hết."],
    ["Chỗ trống (4)", "correct | correctly | correction | corrected", 1, "word_form", "", "Bổ nghĩa cho \"has not been inserted\" nên cần trạng từ."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-151", `
BUILDING ACCESS THIS WEEKEND

The main entrance will be closed on Saturday, October 11, while a new door is fitted. Please use the side entrance on Mill Lane. You will need your staff card.

Deliveries cannot be accepted on that day.

Questions? Call Security at extension 100.`, [
    ["Why will the entrance be closed?", "A door will be replaced. | A card reader is broken. | There is a holiday. | A delivery is expected.", 0, "detail", "", "\"While a new door is fitted.\""],
    ["What must employees do on Saturday?", "Call Security before they arrive | Leave through Mill Lane only | Carry their staff cards | Accept some packages", 2, "detail", "", "\"You will need your staff card.\""],
  ]),
  text("p7-152", `
Lorenzo Vitale, 4:05 P.M.
Hi, Agnes. I've sent you the draft of the press release. Could you look at it before five?

Agnes Thorne, 4:07 P.M.
I have it open now. The second paragraph says that we have 400 employees. Isn't it 460?

Lorenzo Vitale, 4:08 P.M.
You're right. I used last year's text.

Agnes Thorne, 4:09 P.M.
I'll check the other figures against the annual report, then.

Lorenzo Vitale, 4:10 P.M.
That would be a great help. The newspaper closes its page at six.

Agnes Thorne, 4:11 P.M.
You'll have it by half past five.`, [
    ["What mistake did Mr. Vitale make?", "He sent a text to the wrong person. | He used an old number. | He forgot a meeting. | He missed a deadline.", 1, "detail", "", "Dùng lại số liệu của năm ngoái."],
    ["At 4:09 P.M., what does Ms. Thorne suggest when she writes, \"I'll check the other figures\"?", "She has finished her work. | She would like to write the text. | She disagrees with the newspaper. | There may be more errors.", 3, "speaker_intent", "", "Một số đã sai nên các số khác cũng có thể sai."],
  ]),
  text("p7-153", `
THE GARDEN CAFÉ
Lunch offer, Monday to Friday, 11:30 A.M. to 2 P.M.

Soup of the day with bread: $6
Sandwich and salad: $9
Daily main course: $12
Add a drink to any meal for $2

Working nearby? Order by 11 A.M. on our Web site, and your meal will be waiting for you.
Loyalty card: after ten lunches, the next soup is free.`, [
    ["What is indicated about the offer?", "It is available only on weekdays. | It includes a free drink. | It must be ordered online. | It ends at 11 A.M.", 0, "detail", "", "\"Monday to Friday.\""],
    ["What can customers with a full loyalty card receive?", "A sandwich | A 10 percent discount | A bowl of soup | A main course", 2, "detail", "", "\"After ten lunches, the next soup is free.\""],
  ]),
  text("p7-154", `
To: Theodora Lang
From: Bookings, Seaview Apartments
Date: March 28
Subject: Reservation 3310

Dear Ms. Lang,

Thank you for your reservation from July 12 to July 19. Your apartment has two bedrooms, a kitchen and a balcony facing the sea.

A deposit of $200 is due by April 15. The remaining $640 can be paid on arrival. If you cancel before June 1, the deposit will be returned in full.

You mentioned that you will be traveling with a small child. We are happy to provide a baby bed and a high chair at no charge. Please let us know a week before you arrive.

Check-in is from 3 P.M. If you expect to arrive after 9 P.M., call us so that we can leave the key in a safe place.

Kind regards,
Seaview Apartments`, [
    ["How much will Ms. Lang pay in total?", "$200 | $440 | $640 | $840", 3, "detail", "", "Đặt cọc 200 + còn lại 640 = 840 đô la."],
    ["What will happen if Ms. Lang cancels in May?", "She will get her deposit back. | She must pay $640. | She can change the dates. | She will lose half of the money.", 0, "detail", "", "Hủy trước 1 tháng 6 được trả lại toàn bộ tiền cọc."],
    ["What should Ms. Lang do if she arrives late in the evening?", "Pay an extra fee | Telephone the company | Bring her own key | Stay at another place", 1, "detail", "", "\"Call us so that we can leave the key in a safe place.\""],
  ]),
  text("p7-155", `
WORKING FROM HOME: OUR GUIDELINES

Employees may work from home for up to two days a week, provided that their manager agrees.

Be available. Please answer messages and calls between 9 A.M. and 4 P.M. Outside of these hours, you may organize your time as you like.

Protect our data. Use only the laptop that you received from the company. Do not print customer information at home.

Look after yourself. We can lend you a chair and a screen. Contact Facilities to arrange this.

New employees are asked to come to the office every day during their first three months, so that they can get to know their colleagues. Team meetings on Wednesdays take place in person for everybody.`, [
    ["What is required before an employee can work from home?", "A new laptop | The approval of a manager | Three years of experience | A visit from Facilities", 1, "detail", "", "\"Provided that their manager agrees.\""],
    ["What are employees told NOT to do at home?", "Work before 9 A.M. | Use a company chair | Print details about customers | Answer calls after 4 P.M.", 2, "not_true", "", "\"Do not print customer information at home.\""],
    ["On which day must all employees be in the office?", "Monday | Tuesday | Thursday | Wednesday", 3, "detail", "", "Họp nhóm trực tiếp vào thứ Tư."],
  ]),
  text("p7-156", `
A BETTER WAY TO RECYCLE SHOES

Every year, more than twenty billion pairs of shoes are made, and most of them end up in the ground. The problem is glue. A shoe can contain forty different materials, and they are stuck together so firmly that they cannot be separated.

Engineers at the University of Porto believe that they have found an answer. Their new glue holds as well as ordinary glue at normal temperatures. When it is heated to 90 degrees for ten minutes, however, it lets go. The leather, rubber and cloth simply fall apart and can be used again.

Two Portuguese shoe companies are already testing the glue. It costs about eight percent more than what they use now. "That is less than one euro per pair," says project leader Marta Queirós. "The question is not whether we can afford it. It is who will collect the old shoes."`, [
    ["What problem does the article describe?", "Shoes are too expensive. | People buy too few shoes. | Too much glue is harmful to workers. | Shoes are difficult to recycle.", 3, "main_idea", "", "Keo dán quá chắc nên không tách được vật liệu."],
    ["What is special about the new glue?", "It stops working when it is heated. | It is made from old shoes. | It is cheaper than the glue used today. | It works only on leather.", 0, "detail", "", "Nung 90 độ trong mười phút thì keo nhả ra."],
    ["What does Ms. Queirós see as the main difficulty?", "Paying for the glue | Finding companies to test it | Getting used shoes back | Heating the shoes safely", 2, "inference", "", "\"It is who will collect the old shoes.\"", 2],
  ]),
  text("p7-157", `
To: All branch managers
From: Conrad Weiss, Head Office
Date: November 3
Subject: Holiday season

Dear colleagues,

The busiest weeks of our year are about to begin. --[1]-- Here is what you need to know.

Extra staff. Each branch may hire up to four temporary employees from November 20 to January 5. --[2]-- Please send their contracts to Human Resources at least five days before they start.

Opening hours. All branches will stay open until 9 P.M. from December 8. On December 24, we will close at 2 P.M.

Returns. Customers often ask whether gifts can be exchanged. --[3]-- Anything bought after November 15 may be returned until January 31. Please put up the sign that you will receive this week.

Thank you in advance for your hard work. --[4]-- Last year, we served more than 90,000 customers in December, and we received only eleven complaints.

Conrad Weiss`, [
    ["What are managers allowed to do?", "Close early on December 8 | Employ extra workers | Lower their prices | Change the opening hours", 1, "detail", "", "Tuyển tối đa bốn nhân viên thời vụ."],
    ["What will managers receive this week?", "A list of customers | Some contracts | A sign for customers | A bonus", 2, "detail", "", "\"The sign that you will receive this week.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"This year, the answer is simple.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "Trả lời cho câu khách hay hỏi về đổi quà.", 2],
  ]),
  text("p7-158", `
THE BRIDGE THAT PAYS FOR ITSELF

When the town of Varn needed a new footbridge over its river, the lowest offer was $1.2 million. The town had $300,000. Most councils would have waited for better times. Varn's mayor, Jonna Lehto, asked a different question: what else could a bridge do?

The answer is now attracting visitors from all over the country. The bridge, which opened in May, has a roof made of solar panels and eleven small shops along one side. The shops pay rent, and the panels produce enough electricity for the street lights of the whole center.

"People ask me how we paid for a bridge," says Ms. Lehto. "I tell them that we built a market and a power station, and that the bridge was free."

The bank that lent the town the missing money expects to be repaid in fourteen years. Two neighboring towns have already asked for copies of the plans. Varn has sent them the drawings, together with a note: "Order more ice cream than you think."`, [
    ["What was the town's problem?", "The old bridge was dangerous. | It did not have enough money. | Few people visited the center. | Its electricity was too expensive.", 1, "detail", "", "Giá thấp nhất 1,2 triệu mà thị trấn chỉ có 300.000."],
    ["What is stated about the bridge?", "It is open only in summer. | It was designed by a bank. | It produces electricity. | It is used by cars.", 2, "detail", "", "Mái làm bằng tấm pin mặt trời."],
    ["What does the note to the other towns suggest?", "The bridge has many visitors. | Food is expensive in Varn. | The shops on the bridge are too small. | The plans are not complete.", 0, "inference", "", "Cần nhiều kem hơn dự tính, tức là rất đông khách.", 2],
  ]),
  text("p7-159", `
Farah Aziz (9:02 A.M.) Good morning. The trainer for today's first-aid course has just called. Her train is stuck, and she won't be here before eleven.

Magnus Berg (9:04 A.M.) The course starts at half past nine. We have eighteen people coming.

Farah Aziz (9:05 A.M.) I know. Should we send them home?

Celine Roux (9:07 A.M.) Some of them are coming from other cities. Could we start with the online part? It takes about ninety minutes.

Magnus Berg (9:08 A.M.) That was planned for the afternoon.

Celine Roux (9:09 A.M.) It doesn't matter in which order they do it. We only need enough laptops.

Farah Aziz (9:11 A.M.) IT has ten that we can borrow. The others could share.

Magnus Berg (9:12 A.M.) Good. I'll get them now. Celine, could you tell the people as they arrive?

Celine Roux (9:13 A.M.) Of course. I'll have some coffee brought up as well.`, [
    ["What is the problem?", "Too many people have registered. | A room is not available. | An instructor will be late. | Some laptops have been stolen.", 2, "main_idea", "", "Tàu của người hướng dẫn bị kẹt."],
    ["Why does Ms. Roux NOT want to cancel the course?", "Some participants have traveled far. | The course has been paid for. | The room cannot be used again this month. | The trainer is already there.", 0, "detail", "", "\"Some of them are coming from other cities.\""],
    ["At 9:09 A.M., what does Ms. Roux mean when she writes, \"It doesn't matter in which order they do it\"?", "Everyone will receive a laptop. | The participants may choose their seats. | The afternoon session is not important. | The program can be changed.", 3, "speaker_intent", "", "Có thể làm phần trực tuyến trước."],
    ["What will Mr. Berg do next?", "Welcome the participants | Collect some equipment | Order some coffee | Call the trainer", 1, "detail", "", "Đi lấy máy tính xách tay của phòng IT."],
  ]),
  text("p7-160", `
WHO OWNS A RECIPE?

When baker Yann Le Goff left the Maison Perrin in Rennes to open his own shop, he took nothing with him but his apron. Three months later, his former employer took him to court. The reason was a cake. --[1]--

The Maison Perrin had sold its walnut cake since 1931. Mr. Le Goff's version, the company said, was the same. Mr. Le Goff did not deny it. "I made that cake every morning for eleven years," he told the judge. "I cannot unlearn it." --[2]--

Under French law, a recipe cannot be protected in the way that a book or a machine can. A company can, however, ask its employees to sign an agreement to keep its methods secret. The Maison Perrin had done this with its office staff. --[3]--

The case ended last week in an unusual way. After tasting both cakes, the two sides agreed that Mr. Le Goff may continue to sell his, but under another name. --[4]-- He calls it "The Judge." It is outselling everything else in the shop.`, [
    ["Why did the Maison Perrin go to court?", "A former employee was selling a similar product. | An employee had stolen some tools from the kitchen. | A shop had used its name. | A customer had become ill.", 0, "main_idea", "", "Thợ bánh cũ bán chiếc bánh óc chó giống hệt."],
    ["What did Mr. Le Goff say about the cake?", "He had improved the recipe. | He had bought the recipe from a friend. | He admitted that it was the same. | He had never made it before.", 2, "detail", "", "\"Mr. Le Goff did not deny it.\""],
    ["What is suggested about \"The Judge\"?", "It is no longer sold. | It is more expensive than the original. | It was created by a lawyer. | It is very successful.", 3, "inference", "", "\"It is outselling everything else in the shop.\""],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"It had forgotten to ask its bakers.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"It\" là Maison Perrin; đối lại với việc đã cho nhân viên văn phòng ký.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-161", `
[Text 1: Announcement]
SUPPLIER DAY AT VOLTAIRE KITCHENS
Thursday, September 25, 9 A.M. to 4 P.M.

We invite manufacturers to present their products to our buyers. Each company will receive a table and a twenty-minute appointment.

We are looking for:
• Kitchen tools made of wood or steel
• Energy-saving appliances
• Packaging without plastic

To take part, send a description of your product and a price list to suppliers@voltaire.example by September 5. There is no charge. Companies that are chosen will be informed by September 12.

[Text 2: E-mail]
To: suppliers@voltaire.example
From: Tove Lindgren
Date: September 2
Subject: Supplier Day

Dear Sir or Madam,

I run a small company in the north of Sweden with six employees. We make cutting boards and spoons from birch wood that is left over from furniture production.

I am attaching photographs and our price list. All of our products are treated with natural oil and packed in recycled paper.

If we are chosen, I have one request. I will be coming by train, and the first one arrives at 10:20 A.M. Could our appointment be in the late morning or in the afternoon?

I look forward to hearing from you.

Sincerely,
Tove Lindgren
Nordbirk`, [
    ["What is the purpose of the event?", "To train new buyers | To find new products | To sell kitchens to customers | To open a factory", 1, "main_idea", "", "Mời nhà sản xuất giới thiệu sản phẩm cho bộ phận mua hàng."],
    ["What does Nordbirk offer that Voltaire Kitchens is looking for?", "Steel pots | Appliances that save energy | Wooden kitchen tools | Large tables", 2, "cross_reference", "", "Thông báo tìm dụng cụ nhà bếp bằng gỗ hoặc thép; Nordbirk làm thớt và thìa bằng gỗ bạch dương.", 3],
    ["When will Ms. Lindgren learn whether she has been chosen?", "By September 12 | By September 5 | On September 2 | On September 25", 0, "cross_reference", "", "\"Companies that are chosen will be informed by September 12.\"", 2],
    ["What is indicated about Nordbirk's products?", "They are made in several countries. | They are painted by hand. | They are sold only in Sweden. | They are made from unused material.", 3, "detail", "", "Làm từ gỗ bạch dương còn thừa khi đóng đồ nội thất."],
    ["What does Ms. Lindgren ask for?", "A larger table | A later appointment | Help with transportation | A list of buyers", 1, "detail", "", "Tàu 10:20 mới tới nên xin hẹn cuối buổi sáng hoặc buổi chiều."],
  ]),
  text("p7-162", `
[Text 1: Policy]
MARLOWE COLLEGE LIBRARY: BORROWING EQUIPMENT

Students and staff may borrow the following with a valid library card:

Laptops: 3 days
Cameras: 5 days
Projectors: 1 day
Headphones: 1 day

Equipment must be reserved online at least one day in advance and picked up at the front desk. It cannot be renewed.
Late returns: $5 a day for each item. A person who returns equipment late twice in one term may not borrow any more until the next term.

[Text 2: E-mail]
To: Kwabena Asante
From: Marlowe College Library
Date: Thursday, March 13
Subject: Overdue equipment

Dear Mr. Asante,

According to our records, you borrowed the following on Wednesday, March 5:

• Camera (item C-14)
• Headphones (item H-02), returned on March 6

The camera has not been returned. It was due on Monday, March 10. Please bring it back as soon as possible, as another student is waiting for it.

Please note that you also returned a laptop two days late in February, during this same term.

If you believe that there has been a mistake, reply to this e-mail or call 555-0188.

Marlowe College Library`, [
    ["How can equipment be borrowed?", "By making a reservation online | By calling the front desk | By paying a deposit | By asking a teacher for permission", 0, "detail", "", "\"Must be reserved online at least one day in advance.\""],
    ["How long may a projector be kept?", "For three hours | For three days | For five days | For one day", 3, "detail", "", "\"Projectors: 1 day.\""],
    ["If Mr. Asante returns the camera on March 13, how much will he have to pay?", "$5 | $10 | $15 | $25", 2, "cross_reference", "", "Hạn 10, trả ngày 13: trễ ba ngày × 5 = 15 đô la.", 3],
    ["What is suggested about Mr. Asante?", "He cannot borrow equipment for the rest of the term. | He has lost his library card. | He is a member of the staff. | He returned the headphones late.", 0, "cross_reference", "", "Trả trễ hai lần trong một học kỳ thì không được mượn nữa.", 3],
    ["What reason does the library give for wanting the camera back soon?", "It needs to be repaired. | Someone else would like to use it. | The term is ending. | It was borrowed by mistake.", 1, "detail", "", "\"Another student is waiting for it.\""],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-163", `
[Text 1: Web page]
RIVERBANK CATERING: MENUS FOR BUSINESS EVENTS

Breakfast meeting: coffee, juice, pastries, $11 a person
Working lunch: sandwiches, salad, fruit, $16 a person
Hot buffet: two main dishes, vegetables, dessert, $27 a person
Evening reception: small hot and cold dishes, $24 a person

Minimum order: 15 people
Delivery within the city is free. Dishes and glasses are included.
Changes to the number of guests are possible until 48 hours before the event.

[Text 2: E-mail]
To: orders@riverbank.example
From: Penelope Hart
Date: Monday, June 2
Subject: Lunch on June 12

Hello,

Our company is celebrating the end of a large project on Thursday, June 12. We would like to order a hot buffet for 40 people at 12:30 P.M.

About ten of our guests do not eat meat. Could one of the two main dishes be vegetarian?

The meal will be served in our courtyard. If it rains, we will move to the canteen on the first floor.

Please confirm the price, including tablecloths if you have them.

Thank you,
Penelope Hart
Solberg Engineering

[Text 3: E-mail]
To: orders@riverbank.example
From: Penelope Hart
Date: Tuesday, June 10, 9:15 A.M.
Subject: Re: Lunch on June 12

Hello again,

Thank you for your quick reply last week and for the vegetable curry, which sounds delicious.

Four colleagues from our Madrid office have just told me that they will join us, so we will be 44. I hope that this is not too late.

The forecast is good, so please come to the courtyard gate on Weir Street. My colleague Jonas will let you in at noon.

Best wishes,
Penelope Hart`, [
    ["What is included with every order?", "Tables and chairs | Tablecloths | Dishes and glasses | A waiter", 2, "detail", "", "\"Dishes and glasses are included.\""],
    ["Why is the company having the event?", "To welcome new employees | To mark the completion of some work | To open a new courtyard | To say goodbye to a colleague who is retiring", 1, "detail", "", "\"Celebrating the end of a large project.\""],
    ["What is true about Ms. Hart's change on June 10?", "It was made in time. | It will reduce the price. | It must be made by telephone. | It concerns the menu.", 0, "cross_reference", "", "Báo 9:15 ngày 10, sự kiện 12:30 ngày 12: hơn 48 giờ.", 3],
    ["How much will the food cost?", "$1,080 | $704 | $1,056 | $1,188", 3, "cross_reference", "", "44 người × 27 = 1.188 đô la.", 3],
    ["What will Jonas most likely do?", "Prepare a curry | Drive guests from Madrid | Check the weather | Meet the caterers", 3, "detail", "", "\"My colleague Jonas will let you in at noon.\""],
  ]),
  text("p7-164", `
[Text 1: Article]
HARLAN'S OLDEST HARDWARE STORE GOES ONLINE

HARLAN (February 9) — For 112 years, Dobbs Hardware has sold nails by weight and advice for free. Since last month, it has also had a Web site.

The idea came from Priya Dobbs, 29, who joined the family business after working for a software company. Customers can now order from more than 8,000 products and pick them up the same day. "My grandfather thought that nobody would use it," she said. "He now checks the orders every morning before his coffee."

The site has a feature that larger competitors do not offer. Under "Ask Walter," customers can send a photograph of a broken object, and Walter Dobbs, 81, will tell them how to repair it.

[Text 2: Online form]
ASK WALTER

Name: Sienna Ortiz
Date: February 21
Photograph: attached

My problem: The handle of my kitchen drawer has come off. The wood around the screw is worn away, so the screw no longer holds. I rent the apartment and would rather not ask the owner for a new drawer.

[Text 3: E-mail]
To: Sienna Ortiz
From: Walter Dobbs
Date: February 22
Subject: Your drawer

Dear Ms. Ortiz,

You do not need a new drawer. You need a match.

Take a wooden match, cut off the red end and put some glue on it. Push it into the hole, and break it off so that it is level with the wood. Let it dry overnight. Then put the screw back in. It will hold better than it did when it was new.

You probably have everything at home except wood glue. We sell a small bottle for $3.50. If you come in on a weekday morning, I will show you how much to use.

Tell the owner nothing.

Walter Dobbs`, [
    ["What is the article mainly about?", "A store that is closing | A new service at an old business | A competition for young inventors | A course in software", 1, "main_idea", "", "Tiệm đồ sắt 112 năm mở trang web."],
    ["What is suggested about Walter Dobbs?", "He is no longer against the Web site. | He used to work for a software company. | He lives in Ms. Ortiz's building. | He plans to retire soon.", 0, "inference", "", "Ban đầu nghi ngờ, nay sáng nào cũng xem đơn hàng.", 2],
    ["How are Priya Dobbs and Walter Dobbs related?", "They are brother and sister. | They are father and daughter. | They are husband and wife. | They are grandfather and granddaughter.", 3, "cross_reference", "", "\"My grandfather\" của Priya chính là Walter, 81 tuổi.", 2],
    ["What does Ms. Ortiz want to avoid?", "Visiting the store | Paying for wood glue | Contacting the owner of her apartment | Sending a photograph", 2, "detail", "", "\"Would rather not ask the owner for a new drawer.\""],
    ["What will Ms. Ortiz most likely have to buy?", "A match | Some glue | A screw | A drawer", 1, "cross_reference", "", "Mọi thứ có sẵn ở nhà trừ keo dán gỗ.", 2],
  ]),
  text("p7-165", `
[Text 1: Memo]
To: All staff, Greystone Hotel
From: Marguerite Leclerc, General Manager
Date: January 15
Subject: Employee of the Year

It is time to choose our Employee of the Year. Anyone may suggest a colleague. Tell us in a few sentences what this person has done to make the hotel a better place for guests or for the rest of us.

Send your suggestion to Bruno in Human Resources by January 31. Managers cannot be chosen. The winner will receive $1,000 and a weekend for two at our sister hotel in Annecy.

[Text 2: Suggestion]
Name of the person you are suggesting: Olu Bankole, night porter
Your name: Teresa Mann, reception

In August, the water in the whole street was cut off at two in the morning. By six, when the first guests woke up, Olu had filled a bucket and a kettle for every room on all four floors. There are fifty-two rooms, and the elevator was not working. He then stayed until noon to explain the situation to each guest himself.

We received no complaints that day. We received nine thank-you cards.

[Text 3: E-mail]
To: All staff, Greystone Hotel
From: Marguerite Leclerc
Date: February 10
Subject: Our Employee of the Year

Dear all,

Bruno received twenty-seven suggestions for nineteen different people, which tells me how lucky we are.

Eleven of them were for the same person. Olu Bankole will receive his prize on Friday at 3 P.M. in the breakfast room. That is not a time at which he is normally awake, so please applaud loudly.

He has already told me what he would like to do with the money. He wants to buy a better kettle for the night staff. We will buy the kettle. The money is his.

Marguerite Leclerc`, [
    ["Who can be chosen as Employee of the Year?", "Any guest of the hotel | Only employees at reception | Employees who are not managers | People who have worked there for ten years", 2, "detail", "", "\"Managers cannot be chosen.\""],
    ["What did Mr. Bankole do in August?", "He repaired an elevator. | He brought water to the rooms. | He wrote thank-you cards. | He cooked breakfast for the guests.", 1, "detail", "", "Mang một xô và một ấm nước đến từng phòng."],
    ["Why was Mr. Bankole's work especially hard?", "He was new at the hotel. | The guests were angry with him. | It was very cold. | He had to use the stairs.", 3, "inference", "", "Bốn tầng, năm mươi hai phòng mà thang máy không chạy.", 2],
    ["How many people suggested Mr. Bankole?", "Eleven | Nine | Nineteen | Twenty-seven", 0, "cross_reference", "", "\"Eleven of them were for the same person.\"", 2],
    ["What does Ms. Leclerc say about the kettle?", "It was a gift from a guest. | It must be returned. | The hotel will pay for it. | It costs $1,000.", 2, "detail", "", "\"We will buy the kettle. The money is his.\""],
  ]),
];
