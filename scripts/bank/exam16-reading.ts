import { p5 as question } from "./base";
import { type CompactQuestion, group } from "./compact";

/** Đề thứ mười sáu: phần Đọc. Tự soạn, chưa qua giáo viên duyệt. Nhãn bẫy Part 7 do traps.ts tự xác định. */
const p5 = (n: number, prompt: string, options: string, answer: number, tag: string, difficulty: number, why: string) =>
  question(`p5-${String(n).padStart(3, "0")}`, prompt, options.split("|"), answer, tag, difficulty, why);

export const exam16Part5 = [
  p5(451, "The agency is looking for an ------- designer to join its new project.", "imagination|imaginative|imaginatively|imagine", 1, "word_form", 1, "Đứng trước danh từ \"designer\" nên cần tính từ."),
  p5(452, "Ms. Sandoval spoke ------- about the company's plans for next year.", "confident|confidence|confidently|confiding", 2, "word_form", 1, "Bổ nghĩa cho động từ \"spoke\" nên cần trạng từ."),
  p5(453, "The ------- of the new branch is scheduled for October 4.", "openly|opened|opens|opening", 3, "word_form", 1, "Sau \"The\" và trước \"of\" cần danh từ: lễ khai trương."),
  p5(454, "Our accountant has made several useful ------- for cutting costs.", "suggestions|suggest|suggestive|suggested", 0, "word_form", 1, "Sau \"several useful\" cần danh từ số nhiều."),
  p5(455, "The new air conditioners are more ------- than the old ones.", "economy|economically|economical|economize", 2, "word_form", 2, "Sau \"are more\" cần tính từ: tiết kiệm."),
  p5(456, "The accounting office ------- to the fifth floor last week.", "moves|is moving|has moved|moved", 3, "tense", 1, "\"Last week\" đi với quá khứ đơn."),
  p5(457, "The company ------- more than two hundred people since it opened its second plant.", "hired|hires|has hired|is hiring", 2, "tense", 2, "\"Since\" + mốc quá khứ: hiện tại hoàn thành."),
  p5(458, "Mr. Castellano ------- with a client when the lights went out.", "was talking|talks|has talked|will talk", 0, "tense", 2, "Việc đang diễn ra thì việc khác xen vào: quá khứ tiếp diễn."),
  p5(459, "The annual awards ------- at a dinner on December 12.", "will present|presented|are presenting|will be presented", 3, "voice", 1, "Giải thưởng được trao trong tương lai: \"will be\" + quá khứ phân từ."),
  p5(460, "Passengers ------- to keep their seat belts fastened during the flight.", "advise|are advised|have advised|advising", 1, "voice", 1, "Hành khách được khuyên: bị động."),
  p5(461, "The manager, together with her two assistants, ------- attending the trade fair in Milan.", "are|have been|is|were", 2, "agreement", 3, "Chủ ngữ là \"The manager\"; cụm \"together with ...\" không làm đổi số."),
  p5(462, "There ------- several reasons for the change in our delivery schedule.", "are|is|was|has been", 0, "agreement", 1, "\"Several reasons\" là số nhiều."),
  p5(463, "The board is considering ------- a second office in Singapore.", "to open|open|opened|opening", 3, "gerund_infinitive", 2, "\"Consider\" đi với danh động từ."),
  p5(464, "The technician was asked ------- the server over the weekend.", "repairing|to repair|repair|repaired", 1, "gerund_infinitive", 1, "\"Be asked to\" + động từ."),
  p5(465, "All employees ------- in the east wing should use the side entrance.", "work|worked|working|works", 2, "participle", 2, "Rút gọn của \"who work\"."),
  p5(466, "Customers who are not ------- with a product may return it within two weeks.", "satisfied|satisfying|satisfaction|satisfy", 0, "participle", 1, "Người có cảm giác nên dùng đuôi -ed."),
  p5(467, "The price of the room depends ------- the season.", "of|from|in|on", 3, "preposition", 1, "\"Depend on\": tùy thuộc vào."),
  p5(468, "Ms. Arslan has been working here ------- more than ten years.", "since|for|during|by", 1, "preposition", 1, "\"For\" + khoảng thời gian."),
  p5(469, "The documents must be handed in ------- 5 P.M. on Thursday.", "until|in|by|between", 2, "preposition", 2, "\"By\" + hạn chót: muộn nhất là lúc đó. \"Until\" dùng cho việc kéo dài đến lúc đó."),
  p5(470, "The elevator is out of order, ------- visitors will have to use the stairs.", "so|but|or|because", 0, "conjunction", 1, "Vế sau là kết quả: \"so\"."),
  p5(471, "------- the new software is expensive, it saves a great deal of time.", "Despite|Because|Unless|While", 3, "conjunction", 2, "Hai ý đối lập, theo sau là mệnh đề; \"While\" ở đây nghĩa là \"tuy\"."),
  p5(472, "You may take photographs in the museum ------- you do not use a flash.", "in case|as long as|even though|so that", 1, "conjunction", 2, "Điều kiện: miễn là không dùng đèn chớp."),
  p5(473, "The warehouse ------- we rent near the airport will be expanded.", "who|where|which|whose", 2, "relative_clause", 2, "Thay cho \"the warehouse\", làm tân ngữ của \"rent\"."),
  p5(474, "Mr. Haddad and ------- assistant will welcome the delegation at the airport.", "his|him|he|himself", 0, "pronoun", 1, "Đứng trước danh từ \"assistant\" nên dùng \"his\"."),
  p5(475, "This is the ------- contract that our company has ever signed.", "large|larger|more large|largest", 3, "comparison", 1, "\"... has ever signed\": so sánh nhất."),
  p5(476, "If we ------- the train at noon, we will arrive in time for the meeting.", "will take|take|took|had taken", 1, "conditional", 1, "Câu điều kiện loại một: vế \"if\" dùng hiện tại đơn."),
  p5(477, "------- of the two candidates has experience abroad.", "All|Both|Neither|Every", 2, "determiner", 3, "\"Of the two\" và động từ số ít \"has\": \"neither\"."),
  p5(478, "Please ------- the attached invoice and let us know if anything is missing.", "review|reveal|retire|rely", 0, "vocabulary", 1, "\"Review the invoice\": xem lại hóa đơn."),
  p5(479, "The warranty does not ------- damage caused by water.", "hide|pack|meet|cover", 3, "vocabulary", 2, "Bảo hành không áp dụng cho: \"cover\"."),
  p5(480, "Due to high -------, the store has ordered five hundred more units.", "attention|demand|distance|expense", 1, "vocabulary", 2, "\"High demand\": nhu cầu cao."),
];

const text = (key: string, passage: string, questions: CompactQuestion[]) => group(key, key.startsWith("p6") ? "reading_6" : "reading_7", passage, questions);

export const exam16Reading = [
  // ---------- Part 6 ----------
  text("p6-61", `
To: All department managers
From: Ingrid Solano, Human Resources
Date: November 3
Subject: Annual performance reviews

The annual performance reviews will take place from November 17 to December 5. Please ---(1)--- a meeting of about forty-five minutes with each member of your team.

This year, we are using a new form. It is shorter than the old one and ---(2)--- more space for the employee's own comments. ---(3)---

After the meeting, both you and the employee should sign the form and send it to our office ---(4)--- December 12.

If you have not led a review before, I would be glad to help you prepare.`, [
    ["Chỗ trống (1)", "schedule | scheduled | scheduling | to schedule", 0, "word_form", "", "Sau \"Please\" dùng động từ nguyên mẫu."],
    ["Chỗ trống (2)", "leave | leaving | leaves | left", 2, "tense", "", "Song song với \"is shorter\", chủ ngữ \"It\": hiện tại đơn số ít."],
    ["Chỗ trống (3)", "The office will be closed on December 24. | Forty-five minutes is a long time. | Some of our employees work at home. | You can download it from our internal Web site.", 3, "sentence_choice", "", "\"It\" là mẫu đơn mới vừa nói."],
    ["Chỗ trống (4)", "until | by | within | since", 1, "vocabulary", "", "Hạn chót gửi mẫu: \"by December 12\"."],
  ]),
  text("p6-62", `
Dear Mr. Okafor,

We value your business and would like to inform you of a change that will take effect on January 1.

The cost of raw materials has risen sharply over the past year. ---(1)---, we have no choice but to raise the prices of our packaging materials by 4 percent. This is our first price increase ---(2)--- three years.

Orders that are placed before December 31 will not be affected. ---(3)---

An updated price list is enclosed. If you have any questions, please do not hesitate to ---(4)--- your account manager, Ms. Renner.

Sincerely,
Thomas Weidner
Sales Director`, [
    ["Chỗ trống (1)", "However | For example | As a result | Otherwise", 2, "linking", "", "Giá nguyên liệu tăng dẫn đến phải tăng giá bán."],
    ["Chỗ trống (2)", "in | since | until | between", 0, "vocabulary", "", "\"Our first price increase in three years\": lần đầu sau ba năm."],
    ["Chỗ trống (3)", "Our factory was built in 1974. | Good packaging protects goods during transport. | Ms. Renner joined the company in January. | You may therefore wish to order early.", 3, "sentence_choice", "", "Đặt trước 31 tháng 12 thì giá cũ, nên khuyên đặt sớm."],
    ["Chỗ trống (4)", "contacting | contact | contacted | contacts", 1, "word_form", "", "\"Hesitate to\" + động từ nguyên mẫu."],
  ]),
  text("p6-63", `
HOLLINGDALE (June 18) — Hollingdale Regional Airport will receive a second terminal, the airport authority ---(1)--- on Tuesday. The new building will have nine gates and is expected to open in four years.

The number of passengers has doubled since 2016, ---(2)--- the current terminal was designed for far fewer people. "On some mornings, the line for security reaches the parking lot," said airport director Carol Nakamura.

---(3)--- Residents had asked for fewer night flights, and the airport has agreed to a limit of six per night.

Construction will be ---(4)--- in two stages so that the airport can remain open.`, [
    ["Chỗ trống (1)", "announced | announces | will announce | announcing", 0, "tense", "", "Đã công bố hôm thứ Ba: quá khứ đơn."],
    ["Chỗ trống (2)", "so | nor | but | unless", 2, "linking", "", "Khách tăng gấp đôi nhưng nhà ga thiết kế cho ít người hơn."],
    ["Chỗ trống (3)", "Flights to Paris leave twice a day. | The plans were changed after a series of public meetings. | Parking at the airport costs eight dollars an hour. | The director has worked there for many years.", 1, "sentence_choice", "", "Câu sau kể yêu cầu của cư dân, nêu tại các cuộc họp."],
    ["Chỗ trống (4)", "carrying out | carry out | carries out | carried out", 3, "voice", "", "Việc xây dựng được tiến hành: \"will be carried out\"."],
  ]),
  text("p6-64", `
INFORMATION FOR EXHIBITORS

Thank you for taking part in the Riverside Business Fair. Please read the following points ---(1)--- before you arrive.

You may set up your stand on Thursday between noon and 8 P.M. Vehicles can be parked at the loading entrance for ---(2)--- thirty minutes. After that, please move them to parking area C.

Each stand is provided with a table, two chairs and one power outlet. ---(3)--- An order form can be found on our Web site.

All stands must remain in place until the fair closes on Saturday at 5 P.M. Exhibitors who leave ---(4)--- may not be invited again next year.`, [
    ["Chỗ trống (1)", "careful | care | carefully | careless", 2, "word_form", "", "Bổ nghĩa cho \"read\" nên cần trạng từ."],
    ["Chỗ trống (2)", "up to | as if | close by | along", 0, "vocabulary", "", "\"Up to thirty minutes\": tối đa ba mươi phút."],
    ["Chỗ trống (3)", "The fair was held for the first time in 1999. | More furniture can be rented for a small fee. | Most visitors come on Saturday morning. | The loading entrance is on Dock Street.", 1, "sentence_choice", "", "Câu sau nói về mẫu đặt hàng: thuê thêm đồ."],
    ["Chỗ trống (4)", "late | soon | nearly | early", 3, "vocabulary", "", "Phải ở lại đến khi hội chợ đóng cửa, ai về sớm có thể không được mời lại."],
  ]),
  // ---------- Part 7: bài đơn ----------
  text("p7-226", `
HARWICK BANK
Elm Street Branch

This branch will close permanently on Friday, March 28. From Monday, March 31, our staff will be happy to serve you at the branch on Station Road.

Your account number and your cards will not change. The cash machine at this location will remain in service.

If you have a safe-deposit box here, please contact us before March 14 to arrange the move.`, [
    ["What is the purpose of the notice?", "To announce longer opening hours | To inform customers about a closure | To introduce a new type of account | To warn customers about a broken cash machine", 1, "main_idea", "", "\"This branch will close permanently.\""],
    ["Who is asked to contact the bank by mid-March?", "Customers who need a new card | Customers who live on Station Road | Customers who use the cash machine | Customers who have a safe-deposit box", 3, "detail", "", "Người có két an toàn ở chi nhánh cần hẹn chuyển."],
  ]),
  text("p7-227", `
Dominika Wolska, 8:52 A.M.
Good morning. I'm in Prague for the client meeting, and I've just noticed that page 6 of the offer shows last year's prices.

Edwin Sato, 8:53 A.M.
Oh no. Have they seen it yet?

Dominika Wolska, 8:54 A.M.
No, we don't start until half past nine. Can you send me a corrected version?

Edwin Sato, 8:55 A.M.
Give me ten minutes. Does the hotel have a printer?

Dominika Wolska, 8:56 A.M.
There's a business center on the ground floor.

Edwin Sato, 8:57 A.M.
Perfect. Once you have it, check the total on the last page, too.`, [
    ["What is the problem?", "A document contains old information. | A client has canceled a meeting. | A hotel has no business center. | An offer has been rejected.", 0, "main_idea", "", "Trang 6 ghi giá của năm ngoái."],
    ["At 8:55 A.M., what does Mr. Sato mean when he writes, \"Give me ten minutes\"?", "He will arrive at the hotel soon. | He would like to take a short break. | He can make the correction quickly. | He wants the meeting to start later.", 2, "speaker_intent", "", "Anh cần mười phút để sửa bảng giá."],
  ]),
  text("p7-228", `
STAPLETON OFFICE SUPPLIES
Order 60418, placed on May 6

Customer: Brandt Legal Services, 14 Kessler Avenue

Printer paper, 10 boxes: $240
Ink cartridges, 4 at $35 each: $140
Desk lamps, 2 at $45 each: $90
Subtotal: $470
Business customer discount (10%): $47
Delivery: free for orders over $200
Total: $423

Your order will be delivered on May 9 between 8 A.M. and noon. Someone must be present to sign for it.`, [
    ["Why does Brandt Legal Services not have to pay for delivery?", "It will pick up the goods itself. | It has never ordered before. | Its order is large enough. | Its office is close to the store.", 2, "detail", "", "\"Free for orders over $200.\""],
    ["What is required on May 9?", "A payment of $423 | A person to sign for the goods | A copy of the order form | A telephone call before noon", 1, "detail", "", "\"Someone must be present to sign for it.\""],
  ]),
  text("p7-229", `
To: Renaldo Cruz
From: Sylvie Marchand, Human Resources
Date: August 21
Subject: Your request for tuition support

Dear Renaldo,

Thank you for your application for financial support for the evening course in project management at Westfield College. I am pleased to let you know that it has been approved.

The company will pay 75 percent of the course fee of $1,600. Please pay the full amount yourself first. Once you have completed the course, send us the receipt and a copy of your certificate, and the money will be transferred together with your next salary.

There is one condition. Employees who leave the company within a year of completing a course are required to pay back half of the amount.

Your supervisor, Ms. Hale, has agreed that you may leave at 4:30 P.M. on the days of the course.

If you would like to accept the offer, please sign the attached form and return it to me by August 29.

Best regards,
Sylvie Marchand`, [
    ["Why was the e-mail written?", "To advertise a course for employees | To approve a request | To announce new working hours | To ask for a missing receipt", 1, "main_idea", "", "Đơn xin hỗ trợ học phí được duyệt."],
    ["How much will the company pay?", "$400 | $600 | $1,200 | $1,600", 2, "detail", "", "75% của 1.600 là 1.200 đô la.", 2],
    ["What does Mr. Cruz have to do to receive the money?", "Prove that he has finished the course | Stay with the company for two years | Work until 4:30 P.M. every day for a year | Pay half of the fee in advance", 0, "detail", "", "Gửi biên lai và bản sao chứng chỉ."],
  ]),
  text("p7-230", `
VISITORS TO THE PLANT: SAFETY INFORMATION

Welcome to Norvik Chemicals. For your own safety, please follow these rules during your visit.

• Sign in at the gatehouse, and wear your visitor's badge where it can be seen.
• Put on the safety glasses and the helmet that you receive at the gatehouse. Closed shoes are required. Visitors in sandals will not be admitted.
• Stay with your host at all times. Do not touch any equipment.
• Telephones must be switched off in the areas marked with a red line.
• If you hear a long, continuous signal, leave the building by the nearest exit and go to the meeting point next to parking area B. Do not go back for your belongings.

Please hand in your badge and your equipment before you leave.

If you feel unwell, tell your host at once. The medical room is on the ground floor of Building 2 and is staffed around the clock.`, [
    ["What do visitors receive at the gatehouse?", "A map of the plant | A pair of closed shoes | A list of telephone numbers | Protective equipment", 3, "detail", "", "Kính bảo hộ và mũ bảo hộ."],
    ["What should visitors do if they hear a long signal?", "Wait for their host | Go to a certain place outside | Switch off their telephones | Collect their belongings and leave", 1, "detail", "", "Ra khỏi tòa nhà, đến điểm tập trung cạnh bãi xe B."],
    ["What is stated about the medical room?", "It is open day and night. | It is next to parking area B. | It may be used by employees only. | It is marked with a red line.", 0, "detail", "", "\"Is staffed around the clock\": có người trực suốt ngày đêm."],
  ]),
  text("p7-231", `
THE BUTTON MAKERS OF BERGEDORF

You have probably pressed one of their products today. Hartwig and Daughters makes elevator buttons, about four million of them a year, and sells them to manufacturers in sixty countries.

When Ute Hartwig took over the company from her father in 2009, it had thirty employees and a serious problem. Cheaper buttons from abroad had cut its sales in half. Her bank advised her to lower her prices. Instead, she asked building managers what annoyed them most about elevators. It was not the speed or the noise. It was the buttons, which wore out after a few years and could be replaced only by a specialist.

Two years later, the company introduced a button that lasts for thirty years and can be changed by anybody with a screwdriver. It costs three times as much as an ordinary one. It is now the company's best-selling product, and the number of employees has grown to 140.

"People will pay for something that they never have to think about again," says Ms. Hartwig.`, [
    ["What problem did the company have in 2009?", "Its employees were not well trained. | Its bank refused to lend it money. | It was losing sales to cheaper competitors. | Its products were too noisy.", 2, "detail", "", "\"Cheaper buttons from abroad had cut its sales in half.\""],
    ["What did building managers complain about?", "Parts that had to be replaced too often | Elevators that were too slow for their buildings | Repairs that were too noisy | Specialists who were unfriendly", 0, "detail", "", "Nút bấm mòn sau vài năm và chỉ thợ chuyên mới thay được."],
    ["What does Ms. Hartwig suggest about customers?", "They always choose the lowest price. | They value products that cause no trouble. | They prefer to call a specialist for repairs. | They rarely know what they want.", 1, "inference", "", "Khách trả tiền cho thứ không bao giờ phải nghĩ đến nữa.", 2],
  ]),
  text("p7-232", `
To: All sales representatives
From: Keiko Arai, Operations
Date: January 12
Subject: New company cars

From February 1, our sales team will drive electric cars. --[1]-- The first twelve vehicles will be handed over during the last week of January. You will receive an e-mail with your personal appointment.

Please bring your current car with its service record, and remove all personal items. --[2]-- The handover takes about forty minutes, including a short test drive.

Each car can travel about 400 kilometers before it has to be charged. --[3]-- You can charge it at all of our offices at no cost. On the road, use the card that you will find in the glove compartment. Please do not pay with your own money, as we cannot reimburse you for electricity.

We know that this is a big change. --[4]-- If you have any concerns, come to the information session on January 19 at 3 P.M. in the main conference room.`, [
    ["What are the sales representatives asked to do before the handover?", "Attend a driving course | Empty their current cars | Pay for the electricity that they have used | Choose one of twelve vehicles", 1, "detail", "", "\"Remove all personal items.\""],
    ["How should drivers pay for charging on the road?", "With a card that is in the car | With their own money | By sending the bill to the nearest office | By making an appointment", 0, "detail", "", "Dùng thẻ để sẵn trong hộc xe."],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"For most of you, this will be enough for two working days.\"", "[1] | [2] | [3] | [4]", 2, "sentence_insertion", "", "\"This\" là quãng đường 400 ki-lô-mét vừa nói.", 2],
  ]),
  text("p7-233", `
ASK THE EXPERT
This week: Business coach Naomi Fairweather

Question: I run a small printing company. Last month, a regular customer approved a design, and we printed 5,000 flyers. Now he has discovered a mistake in the telephone number, and he wants us to print them again at our own expense. He approved the text in writing. What should I do?

Answer: Legally, you are in the right. He approved the text, and you could insist on full payment for a second printing. But ask yourself another question: what is this customer worth to you over the next five years?

I would suggest meeting him halfway. Offer to reprint the flyers at cost, that is, without any profit for you. Explain clearly that you are doing this because you value the relationship, not because you made a mistake.

Then change your procedure so that it does not happen again. Many printers ask their customers to read telephone numbers, dates and prices aloud before they sign. It takes one minute, and in my experience, nine out of ten errors are found that way.`, [
    ["What happened at the printing company?", "A customer refused to pay his bill. | Flyers were printed with an incorrect number. | A design was lost before it was printed. | The wrong kind of paper was used for an order.", 1, "main_idea", "", "Số điện thoại trên 5.000 tờ rơi bị sai."],
    ["What does Ms. Fairweather recommend?", "Taking the customer to court | Printing the flyers again for free | Ending the relationship with the customer | Offering a reprint at a reduced price", 3, "detail", "", "In lại với giá vốn, không lấy lãi."],
    ["What does Ms. Fairweather say about reading details aloud?", "It helps to find most mistakes. | It annoys many regular customers. | It takes more time than expected. | It is required by law.", 0, "detail", "", "Chín trên mười lỗi được phát hiện theo cách này."],
  ]),
  text("p7-234", `
Marisol Vega (9:15 A.M.) Good morning, team. The packaging for the new headphones has arrived. The boxes look great, but the headphones don't fit.

Patrick Nolan (9:17 A.M.) What do you mean, they don't fit?

Marisol Vega (9:18 A.M.) The case is about half a centimeter too thick. I think the supplier used the measurements from the first version.

Yuki Tanabe (9:20 A.M.) That's possible. We changed the case in June. Did anyone send them the new drawings?

Patrick Nolan (9:22 A.M.) I thought Yuki had done that.

Yuki Tanabe (9:23 A.M.) I sent them to you for approval, Patrick. On June 14.

Patrick Nolan (9:26 A.M.) You're right. I've just found your e-mail. I'm afraid this one's on me.

Marisol Vega (9:28 A.M.) Let's look forward. How many boxes do we need for the launch on the twentieth?

Patrick Nolan (9:29 A.M.) Two thousand. The rest can wait. I'll call the supplier now and ask whether they can produce that many by the fifteenth.

Yuki Tanabe (9:31 A.M.) And I'll send them the right drawings this minute.`, [
    ["What is the problem with the boxes?", "They have the wrong color. | They arrived after the launch. | They are too small. | They were damaged on the way.", 2, "main_idea", "", "Hộp tai nghe dày hơn nửa phân nên không vừa."],
    ["What most likely caused the problem?", "Some drawings were never sent to the supplier. | The supplier forgot about an order. | A machine was not set up correctly. | The launch was moved to an earlier date without notice.", 0, "inference", "", "Bản vẽ mới nằm trong email chờ ông Nolan duyệt."],
    ["At 9:26 A.M., what does Mr. Nolan mean when he writes, \"this one's on me\"?", "He will pay for the new boxes. | He has one of the boxes on his desk. | He would like to approve the drawings. | He accepts responsibility for an error.", 3, "speaker_intent", "", "Ông nhận lỗi vì bỏ sót email ngày 14 tháng 6."],
    ["What will Mr. Nolan do next?", "Postpone the launch | Speak to the supplier | Send some new drawings | Order two thousand headphones", 1, "detail", "", "\"I'll call the supplier now.\""],
  ]),
  text("p7-235", `
THE MOST EXPENSIVE HOUR OF THE WEEK

Every Thursday at two o'clock, the machines at Dalby Textiles in Huddersfield stop. --[1]-- For one hour, the 86 employees sit down with a cup of tea and talk about what went wrong during the week. Nobody writes down who said what, and managers are asked to listen.

The idea was born out of necessity. In 2017, one out of every nine rolls of cloth that left the factory was sent back by customers. --[2]-- Director Graham Dalby hired a consultant, who spent three months writing a report. It was 140 pages long, and it recommended new machines worth two million pounds.

"We did not have two million pounds," says Mr. Dalby. "But we did have people who had stood at those machines for twenty years. So I asked them." At the first meeting, nobody spoke for eleven minutes. Then a machine operator named Shirin Qureshi said that the cloth was being stored too close to the heating pipes. --[3]--

Moving the shelves cost nothing. Within a month, the number of returns had fallen by a third. Other suggestions followed: a brighter lamp here, a longer break there. Today, fewer than one in a hundred rolls comes back.

Stopping the machines for an hour costs the company about 90,000 pounds a year in lost production. --[4]-- Mr. Dalby has done the calculation many times. "It is the cheapest thing that we do," he says.`, [
    ["What happens at Dalby Textiles on Thursday afternoons?", "The machines are repaired. | Customers visit the factory. | Employees discuss problems. | New workers are trained.", 2, "main_idea", "", "Dừng máy một tiếng để nói về những gì chưa ổn trong tuần."],
    ["What did the consultant recommend?", "Buying new equipment | Moving some shelves away from the pipes | Hiring more managers | Giving the employees longer breaks", 0, "detail", "", "Mua máy mới trị giá hai triệu bảng."],
    ["What does Mr. Dalby suggest about the weekly hour?", "It should be shortened to save money. | It is unpopular with the managers. | It was suggested by a customer. | It is well worth the cost.", 3, "inference", "", "\"It is the cheapest thing that we do.\"", 2],
    ["In which of the positions marked [1], [2], [3] and [4] does the following sentence best belong? \"The company was close to bankruptcy.\"", "[1] | [2] | [3] | [4]", 1, "sentence_insertion", "", "Hậu quả của việc hàng bị trả lại nhiều, trước khi thuê tư vấn.", 2],
  ]),
  // ---------- Part 7: bài đôi ----------
  text("p7-236", `
[Text 1: Web page]
CENTRAL HUB: OFFICES BY THE DAY OR MONTH

Desk in a shared office: $25 a day, $350 a month
Private office for up to 4 people: $90 a day, $1,400 a month
Meeting room for up to 10 people: $45 an hour

All prices include Internet access, coffee and use of the printers (up to 100 pages a month).
Open Monday to Friday, 7 A.M. to 9 P.M. Customers who pay by the month can also enter on weekends with their own key card.
New customers: rent a private office for three months, and pay for only two and a half.

[Text 2: E-mail]
To: info@centralhub.example
From: Adaeze Obi
Date: April 14
Subject: Office from May

Hello,

I run a small translation agency, and our lease ends on April 30. Our new premises will not be ready until the beginning of August, so we need a place to work for three months.

There are three of us, and we would like a private office, if possible on a quiet side of the building. We often work on Saturdays, because many of our clients are in Asia and send us texts on Friday evenings. I hope that this can be arranged.

We would also need the meeting room for two hours on May 6, for a presentation to eight people.

Could I come by and have a look around on Thursday afternoon?

Kind regards,
Adaeze Obi`, [
    ["What is included in the price of a desk in a shared office?", "Use of the meeting room | A telephone line | Internet access | A private printer", 2, "detail", "", "\"All prices include Internet access, coffee and use of the printers.\""],
    ["How much will Ms. Obi's agency most likely pay for the private office?", "$1,050 | $2,800 | $4,200 | $3,500", 3, "cross_reference", "", "Khách mới thuê ba tháng trả hai tháng rưỡi: 2,5 × 1.400 = 3.500 đô la.", 3],
    ["Why does Ms. Obi need an office for a limited time?", "Her new premises are not ready yet. | Her agency is going to close in August. | She will be traveling in Asia. | She would like to test a new business idea.", 0, "detail", "", "Chỗ mới đến đầu tháng 8 mới xong."],
    ["What can be concluded about working on Saturdays?", "It will cost Ms. Obi $90 a day. | It is possible only in the meeting room. | It will be possible for Ms. Obi's team. | It must be approved by the clients.", 2, "cross_reference", "", "Khách trả theo tháng có thẻ vào cửa cuối tuần.", 3],
    ["How much will the meeting room cost on May 6?", "$45 | $90 | $180 | $360", 1, "cross_reference", "", "Hai giờ × 45 = 90 đô la.", 2],
  ]),
  text("p7-237", `
[Text 1: Travel plan]
TRAVEL PLAN FOR: Ingmar Olsson, Regional Sales Manager
Prepared by: Corporate Travel, Valdemar Group

Monday, September 15
9:40 A.M. Flight VG 331, Oslo to Frankfurt (arrives 11:45 A.M.)
2:00 P.M. Meeting at Kranz Logistics
Overnight: Hotel Main Plaza

Tuesday, September 16
10:00 A.M. Visit to the Becker factory in Mannheim (by rental car, one hour)
4:00 P.M. Return of rental car, Frankfurt main station
6:15 P.M. Train to Basel (arrives 9:08 P.M.)
Overnight: Hotel Rheinblick

Wednesday, September 17
9:00 A.M. to 1:00 P.M. Supplier conference
5:20 P.M. Flight VG 614, Basel to Oslo

[Text 2: E-mail]
To: Corporate Travel
From: Ingmar Olsson
Date: September 10
Subject: Changes to my trip

Hello,

Thank you for the travel plan. I'm afraid that I need a few changes.

Ms. Kranz has asked whether we could meet over lunch at half past twelve instead of in the afternoon. With the flight that you have booked, I would hardly make it to her office in time. Is there an earlier one?

On Tuesday, the factory has invited me to stay for dinner. I would therefore like to take a later train, if there is one. Please extend the rental car by a few hours as well.

Finally, the conference has added a workshop on Wednesday that ends at six in the evening. Please book me on the first flight on Thursday instead, and keep the room in Basel for another night.

I'm sorry for the extra work. I'll bring you some Swiss chocolate.

Ingmar Olsson`, [
    ["What is the purpose of Mr. Olsson's trip?", "To take a vacation | To meet business partners | To look for a new job | To train his employees", 1, "inference", "", "Gặp khách, thăm nhà máy, dự hội nghị nhà cung cấp."],
    ["What part of the plan does not fit Ms. Kranz's request?", "The hotel in Frankfurt | The train to Basel | Flight VG 331 | The rental car", 2, "cross_reference", "", "Bay tới lúc 11:45 thì khó kịp bữa trưa 12:30.", 2],
    ["Who has invited Mr. Olsson to dinner?", "Ms. Kranz | The organizers of a conference | Corporate Travel | A company in Mannheim", 3, "cross_reference", "", "Nhà máy ông thăm hôm thứ Ba ở Mannheim.", 2],
    ["If all the changes are made, how many nights will Mr. Olsson stay at the Hotel Rheinblick?", "Two | One | Three | Four", 0, "cross_reference", "", "Đêm thứ Ba theo kế hoạch và thêm đêm thứ Tư.", 3],
    ["What does Mr. Olsson say about the conference?", "It has been moved to Thursday. | It will last longer than planned. | It will take place in Oslo. | It has too many workshops.", 1, "detail", "", "Thêm một buổi hội thảo kết thúc lúc sáu giờ tối."],
  ]),
  // ---------- Part 7: bài ba ----------
  text("p7-238", `
[Text 1: Job advertisement]
CUSTOMER SUPPORT MANAGER
Brightline Software, Rotterdam

You will lead a team of twelve who answer questions from customers in nine countries.

What we expect:
• at least five years of experience in customer service, two of them in a leading position
• fluent English and one other language
• willingness to work one weekend a month

What we offer:
• a salary of between $58,000 and $66,000, depending on experience
• 28 days of vacation
• the possibility of working from home two days a week

Please send your application to jobs@brightline.example by May 9. Interviews will be held from Monday, May 19, to Friday, May 23.

[Text 2: E-mail]
To: jobs@brightline.example
From: Teodora Ilić
Date: May 2
Subject: Customer Support Manager

Dear Sir or Madam,

I would like to apply for the position of Customer Support Manager. For the past seven years, I have worked in customer service at Novatel, and since 2021, I have led a team of eight.

When I took over the team, callers waited for an average of six minutes. Today, it is less than two. We achieved this without hiring anyone, mainly by putting better answers to common questions on our Web site.

I speak English, German and Serbian. Weekend work is not a problem for me.

I will be on a business trip to Vienna from May 19 to May 21, but I am available on the other days of that week.

Yours faithfully,
Teodora Ilić

[Text 3: E-mail]
To: Teodora Ilić
From: Maarten de Groot, Brightline Software
Date: May 13
Subject: Your interview

Dear Ms. Ilić,

Thank you for your application. We were particularly interested in how you reduced the waiting time at Novatel, and we would like to hear more about it.

We would like to invite you to an interview on the last day of our interview week at 10 A.M. You will meet our head of operations, Ms. Verbeek, and two members of the team. Please allow two hours. In the second part, you will listen to three recorded calls and tell us what you would have done differently.

Please bring the names of two people who can tell us about your work.

Kind regards,
Maarten de Groot`, [
    ["What is stated about the position?", "It is a part-time job. | It involves some work on weekends. | It requires frequent travel to nine countries. | It must be done from home.", 1, "detail", "", "\"Willingness to work one weekend a month.\""],
    ["What is suggested about Ms. Ilić?", "She does not have enough experience. | She sent her application too late. | She meets the language requirements. | She would like to work in Vienna.", 2, "cross_reference", "", "Cần tiếng Anh và một ngôn ngữ khác; cô nói ba thứ tiếng.", 2],
    ["How did Ms. Ilić reduce the waiting time?", "By improving information on the Internet | By hiring more employees for her team | By working on weekends | By recording all of the telephone calls", 0, "detail", "", "Đưa câu trả lời tốt hơn lên trang web."],
    ["On what date will the interview take place?", "May 13 | May 19 | May 21 | May 23", 3, "cross_reference", "", "Ngày cuối của tuần phỏng vấn: thứ Sáu, 23 tháng 5.", 2],
    ["What will Ms. Ilić be asked to do in the second part of the interview?", "Write answers for a Web site | Telephone three customers | Comment on some calls | Introduce two colleagues", 2, "detail", "", "Nghe ba cuộc gọi ghi âm và nói mình sẽ làm khác thế nào."],
  ]),
  text("p7-239", `
[Text 1: Catalog page]
NORDHAVEN OFFICE CHAIRS

Model A, Basic: fixed armrests, black. $120
Model B, Comfort: adjustable armrests, black or gray. $185
Model C, Comfort Plus: adjustable armrests and headrest, black, gray or blue. $240
Model D, Executive: leather, headrest, brown or black. $390

Orders of 10 chairs or more: 10 percent discount
Orders of 25 chairs or more: 15 percent discount
Delivery within two weeks. We put the chairs together for you on request: $8 a chair

[Text 2: E-mail]
To: sales@nordhaven.example
From: Hyun-woo Seo, Office Manager, Lindgren Architects
Date: October 2
Subject: Order for our new office

Hello,

We are moving to a larger office at the end of the month and need 20 new chairs. After trying several models in your showroom, we have decided on the one with adjustable armrests but without a headrest. Please send us twelve in gray and eight in black.

We would also like you to put the chairs together, as our team will be busy with the move.

The address is 40 Harbor Street, third floor. The chairs should arrive on October 24, not earlier, because the floors are being polished that week.

Thank you,
Hyun-woo Seo

[Text 3: E-mail]
To: Hyun-woo Seo
From: Nordhaven Customer Service
Date: October 20
Subject: Your delivery

Dear Mr. Seo,

Your order will be delivered on the date that you requested, between 8 A.M. and noon. Two of our employees will put the chairs together in your office.

Unfortunately, only nine of the gray chairs are available at the moment. The remaining three will be sent on November 3. If you would prefer not to wait, we can give you three blue chairs with a headrest for the same price as the model that you ordered.

Please let us know by tomorrow which solution suits you better.

Best regards,
Fiona Adair
Nordhaven Customer Service`, [
    ["Which model did Mr. Seo order?", "Model A | Model B | Model C | Model D", 1, "cross_reference", "", "Tay vịn chỉnh được, không có tựa đầu: mẫu B.", 2],
    ["What discount will Lindgren Architects most likely receive?", "15 percent | 8 percent | 25 percent | 10 percent", 3, "cross_reference", "", "Hai mươi ghế, từ 10 ghế trở lên được giảm 10%.", 2],
    ["Why should the chairs not arrive before October 24?", "Work is being done on the floors. | The office is still being used by another company. | Nobody will be there to sign for them. | The showroom is closed until then.", 0, "detail", "", "\"The floors are being polished that week.\""],
    ["If Mr. Seo decides to wait, how many chairs will be delivered on October 24?", "Nine | Twelve | Seventeen | Twenty", 2, "cross_reference", "", "Tám ghế đen + chín ghế xám = mười bảy.", 3],
    ["What does Ms. Adair offer as an alternative?", "A lower price for all of the chairs | A better model at no extra cost | A free delivery in November | A visit to the showroom", 1, "cross_reference", "", "Ba ghế xanh có tựa đầu là mẫu C, 240 đô la, nhưng tính bằng giá mẫu B.", 3],
  ]),
  text("p7-240", `
[Text 1: Memo]
To: All employees, Halvorsen Shipping
From: Birgitte Moen, Facilities
Date: March 4
Subject: Our cafeteria

As many of you know, the contract with our present caterer ends on June 30. Three companies have applied to run the cafeteria from July 1. Each of them will cook for us for one week, so that you can compare them:

March 17 to 21: Green Fork
March 24 to 28: Nielsen Catering
March 31 to April 4: The Daily Plate

During these weeks, all main dishes will cost $7. Please rate each company on the cards that you will find on the tables. The result will be announced on April 15.

[Text 2: Survey results]
CAFETERIA SURVEY
(average points, 5 = very good)

Green Fork: taste 4.6, choice 3.1, speed of service 3.9
Nielsen Catering: taste 3.8, choice 4.4, speed of service 4.5
The Daily Plate: taste 4.3, choice 4.2, speed of service 2.2

I would eat there at least three times a week:
Green Fork 58%, Nielsen Catering 71%, The Daily Plate 49%

[Text 3: E-mail]
To: Birgitte Moen
From: Oskar Lindahl, Night Shift
Date: April 16
Subject: The new caterer

Dear Birgitte,

I was pleased to read that the company from the second week has been chosen. The fish soup on that Wednesday was the best thing that has happened to our cafeteria in years.

I have one request. The cafeteria closes at 7 P.M., and the forty of us on the night shift start at ten. During the test weeks, one of the companies left sandwiches and salads in the refrigerator for us, and we paid by putting money in a box. It was the one where people complained about the long lines at lunch. Could the new caterer offer something similar?

Thank you for organizing all this,
Oskar Lindahl`, [
    ["What is the purpose of the memo?", "To announce a rise in prices | To introduce a new cook | To explain how a caterer will be chosen | To invite employees to a special dinner", 2, "main_idea", "", "Ba công ty nấu thử, nhân viên chấm điểm."],
    ["In what category was Green Fork rated best of the three?", "Taste | Choice | Speed of service | Price", 0, "detail", "", "Mùi vị 4,6, cao nhất trong ba công ty."],
    ["Which company will run the cafeteria from July 1?", "Green Fork | The present caterer | The Daily Plate | Nielsen Catering", 3, "cross_reference", "", "Công ty của tuần thứ hai: 24 đến 28 tháng 3.", 2],
    ["When did Mr. Lindahl eat the fish soup?", "On March 19 | On March 26 | On April 2 | On April 16", 1, "cross_reference", "", "Thứ Tư của tuần 24 đến 28 tháng 3 là ngày 26.", 3],
    ["Which company provided food for the night shift during the test weeks?", "Green Fork | Nielsen Catering | The Daily Plate | The present caterer", 2, "cross_reference", "", "Công ty bị phàn nàn vì hàng dài: tốc độ phục vụ chỉ 2,2 điểm.", 3],
  ]),
];
