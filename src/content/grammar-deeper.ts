import type { Lesson, Quiz, Section } from "./grammar";
import { q } from "./grammar-new";

/** Phần bổ sung cho 16 bài ban đầu: kiến thức còn thiếu, lỗi hay gặp và bài luyện kiểu Part 5. Tự soạn, chưa qua giáo viên duyệt. */
export const DEEPER: Record<string, { sections: Section[]; mistakes?: Lesson["mistakes"]; extra: Quiz[] }> = {
  "cau-co-ban": {
    sections: [
      { heading: "Năm kiểu câu cơ bản", text: "Gần như mọi câu, dù dài đến đâu, đều là một trong năm kiểu này cộng thêm phần phụ. Khi đọc câu dài, hãy tìm chủ ngữ và động từ trước.", table: { head: ["Kiểu", "Ví dụ"], rows: [["chủ ngữ + động từ", "The bus arrived."], ["chủ ngữ + động từ + tân ngữ", "She signed the form."], ["chủ ngữ + to be + tính từ hoặc danh từ", "The rooms are large."], ["chủ ngữ + động từ + người + vật", "He sent me a ticket."], ["chủ ngữ + động từ + tân ngữ + tính từ", "The news made us happy."]] } },
      { heading: "Mỗi mệnh đề chỉ có một động từ chính", text: "Nếu câu đã có động từ chia thì mà vẫn còn chỗ trống cho một động từ khác, chỗ đó cần dạng to, -ing hoặc quá khứ phân từ, trừ khi có liên từ nối hai mệnh đề. Đây là cách loại đáp án nhanh nhất ở Part 5.", examples: [["The woman sitting near the door is my boss.", "Người phụ nữ ngồi gần cửa là sếp tôi. Động từ chính là is."]] },
    ],
    extra: [
      q("The new branch ------- on Main Street.", "location|locate|is located|locating", 2, "Câu chưa có động từ chính."),
      q("Ms. Adams ------- the monthly report every Friday.", "prepares|preparing|to prepare|preparation", 0, "Cần một động từ chia thì."),
      q("The tickets ------- not refundable.", "is|are|do|be", 1, "Tickets là số nhiều, theo sau là tính từ."),
      q("------- your office have a parking area?", "Is|Do|Does|Has", 2, "Your office là số ít, have là động từ thường."),
    ],
  },
  "tu-loai": {
    sections: [
      { heading: "Danh từ và động từ có dạng giống nhau", text: "Nhiều từ vừa là danh từ vừa là động từ: increase, change, plan, offer, order, request, review, visit, cost. Phải nhìn vị trí, không nhìn từ.", examples: [["We request a reply.", "Chúng tôi đề nghị phản hồi. Request là động từ."], ["We received your request.", "Chúng tôi đã nhận yêu cầu của bạn. Request là danh từ."]] },
      { heading: "Các vị trí hay ra thi khác", table: { head: ["Vị trí", "Cần", "Ví dụ"], rows: [["sau giới từ", "danh từ hoặc -ing", "for approval, for approving it"], ["trước tính từ", "trạng từ", "a highly skilled worker"], ["giữa a và tính từ", "trạng từ", "a surprisingly low price"], ["sau become, seem, remain", "tính từ", "It became popular."], ["câu đã đủ ý", "trạng từ", "Sales rose sharply."], ["giữa hai danh từ có and", "danh từ", "speed and accuracy"]] } },
    ],
    extra: [
      q("The hotel is known for its ------- service.", "exception|exceptional|exceptionally|except", 1, "Trước danh từ service cần tính từ."),
      q("Mr. Yoon spoke ------- about the benefits of the plan.", "persuasive|persuade|persuasion|persuasively", 3, "Bổ nghĩa cho spoke."),
      q("The software is ------- easy to install.", "surprise|surprising|surprisingly|surprised", 2, "Trước tính từ easy cần trạng từ."),
      q("The mayor praised the volunteers for their -------.", "dedicate|dedicated|dedicating|dedication", 3, "Sau their cần danh từ."),
    ],
  },
  "danh-tu-mao-tu": {
    sections: [
      { heading: "Số nhiều của danh từ", table: { head: ["Quy tắc", "Ví dụ"], rows: [["thêm -s", "desk, desks"], ["-s, -x, -ch, -sh thêm -es", "box, boxes; branch, branches"], ["phụ âm + y đổi thành -ies", "company, companies"], ["-f, -fe đổi thành -ves", "shelf, shelves"], ["bất quy tắc", "person, people; child, children; man, men"], ["không đổi", "series, means, species"]] } },
      { heading: "Danh từ không đếm được hay ra thi", text: "Information, advice, equipment, furniture, luggage, baggage, merchandise, machinery, research, software, news, money, traffic, work, knowledge, access, permission. Muốn đếm thì dùng a piece of, an item of.", examples: [["We need a piece of advice.", "Chúng tôi cần một lời khuyên."]] },
      { heading: "Những cụm cố định với the và không có the", table: { head: ["Có the", "Không có the"], rows: [["the same, the first, the only", "by bus, by e-mail"], ["the best, the most", "at work, at home"], ["in the morning", "at night, at noon"], ["the Internet, the airport", "breakfast, lunch, dinner"]] } },
    ],
    mistakes: [{ wrong: "She is teacher.", right: "She is a teacher.", why: "Nói nghề nghiệp cần a hoặc an." }],
    extra: [
      q("All ------- must be stored in the warehouse.", "merchandise|merchandises|a merchandise|merchandiser", 0, "Merchandise không đếm được."),
      q("Mr. Osman is ------- only employee who speaks Arabic.", "a|an|the|some", 2, "Trước only dùng the."),
      q("The company plans to open two new -------.", "facility|facilities|facilitate|facility's", 1, "Two đi với số nhiều."),
      q("Visitors need ------- to enter the storage room.", "permit|permitted|permission|permissions to", 2, "Permission không đếm được nên không cần a; permit thì phải có a."),
    ],
  },
  "dai-tu": {
    sections: [
      { heading: "By oneself và on one's own", text: "Cả hai đều nghĩa là một mình, tự làm. By đi với myself, còn on đi với my own.", examples: [["She finished it by herself.", "Cô ấy tự làm xong."], ["She finished it on her own.", "Cô ấy tự làm xong."]] },
      { heading: "Ba cách dùng myself, yourself", table: { head: ["Cách dùng", "Ví dụ", "Bỏ đi được không"], rows: [["tân ngữ trùng chủ ngữ", "He introduced himself.", "không"], ["nhấn mạnh", "I wrote it myself.", "được"], ["sau by", "They work by themselves.", "không"]] }, text: "Mẹo Part 5: nếu câu đã đủ ý mà vẫn có chỗ trống, và bốn lựa chọn là đại từ, hãy chọn dạng -self." },
      { heading: "Đại từ chỉ chung", text: "Everyone, someone, anyone, no one, everything, something, nothing đều chia số ít. Tính từ đứng sau chúng, không đứng trước.", examples: [["Is there anything new?", "Có gì mới không?"]] },
      { heading: "One, ones, it", text: "It chỉ đúng vật đã nhắc. One chỉ một vật khác cùng loại, ones là số nhiều.", examples: [["My phone is old. I need a new one.", "Điện thoại tôi cũ rồi. Tôi cần một cái mới."]] },
    ],
    extra: [
      q("Ms. Klein prefers to check all invoices -------.", "she|her|hers|herself", 3, "Câu đã đủ ý, dùng dạng nhấn mạnh."),
      q("Please return the keys to Mr. Omar or -------.", "I|me|my|mine", 1, "Sau giới từ to cần tân ngữ."),
      q("The interns completed the project on ------- own.", "they|them|their|themselves", 2, "Cụm on their own."),
      q("Our proposal was accepted, but ------- was rejected.", "their|theirs|them|they", 1, "Thay cho their proposal."),
    ],
  },
  "thi-hien-tai": {
    sections: [
      { heading: "Cách thêm -s và -ing", table: { head: ["Đuôi", "Với he, she, it", "Thêm -ing"], rows: [["đa số", "work, works", "working"], ["-s, -x, -ch, -sh, -o", "watch, watches; go, goes", "watching, going"], ["phụ âm + y", "carry, carries", "carrying"], ["-e câm", "use, uses", "using"], ["một nguyên âm + một phụ âm", "stop, stops", "stopping"]] } },
      { heading: "Vị trí trạng từ chỉ tần suất", text: "Always, usually, often, sometimes, rarely, never đứng trước động từ thường, sau to be. Every day, once a week đứng cuối câu.", examples: [["He usually arrives early.", "Anh ấy thường đến sớm."], ["The café is always busy.", "Quán cà phê lúc nào cũng đông."]] },
      { heading: "Lịch trình trong tương lai", text: "Lịch tàu xe, giờ mở cửa, chương trình đã in sẵn thì dùng hiện tại đơn dù nói về tương lai.", examples: [["The flight leaves at six tomorrow.", "Chuyến bay cất cánh lúc sáu giờ sáng mai."]] },
    ],
    extra: [
      q("Mr. Sato rarely ------- meetings on Mondays.", "schedule|schedules|scheduling|is scheduled", 1, "Thói quen, chủ ngữ số ít."),
      q("The marketing team is currently ------- a new logo.", "design|designs|designed|designing", 3, "Currently với is + -ing."),
      q("This card ------- to one of our guests.", "belongs|is belonging|belong|belonging", 0, "Belong chỉ trạng thái, chủ ngữ số ít."),
      q("The factory ------- more than 500 cars a day.", "produce|is produce|produces|producing", 2, "Sự thật, chủ ngữ số ít."),
    ],
  },
  "thi-qua-khu": {
    sections: [
      { heading: "Động từ bất quy tắc hay gặp", table: { head: ["Gốc", "Quá khứ", "Quá khứ phân từ"], rows: [["be", "was, were", "been"], ["begin", "began", "begun"], ["bring", "brought", "brought"], ["choose", "chose", "chosen"], ["give", "gave", "given"], ["go", "went", "gone"], ["grow", "grew", "grown"], ["hold", "held", "held"], ["leave", "left", "left"], ["make", "made", "made"], ["pay", "paid", "paid"], ["rise", "rose", "risen"], ["see", "saw", "seen"], ["send", "sent", "sent"], ["speak", "spoke", "spoken"], ["take", "took", "taken"], ["write", "wrote", "written"], ["cut, put, cost", "không đổi", "không đổi"]] } },
      { heading: "For, since, ago, in", table: { head: ["Từ", "Theo sau", "Ví dụ"], rows: [["for", "khoảng thời gian", "for six months"], ["since", "mốc bắt đầu", "since May"], ["ago", "đứng sau khoảng thời gian, với quá khứ đơn", "six months ago"], ["over the past, in the last", "khoảng thời gian đến nay, với hiện tại hoàn thành", "over the past year"]] } },
      { heading: "Been to và gone to", examples: [["She has been to Seoul.", "Cô ấy từng đến Seoul và đã về."], ["She has gone to Seoul.", "Cô ấy đã đi Seoul, hiện chưa về."]] },
    ],
    extra: [
      q("Over the past five years, the number of visitors -------.", "doubles|has doubled|double|will double", 1, "Over the past five years đi với hiện tại hoàn thành."),
      q("The board ------- the proposal at yesterday's meeting.", "approves|has approved|approved|approving", 2, "Có mốc yesterday."),
      q("Ms. Haddad has ------- been promoted to regional manager.", "recently|soon|ago|yet", 0, "Recently đi với hiện tại hoàn thành, ý khẳng định."),
      q("The clinic has been open ------- 1998.", "for|in|since|during", 2, "Mốc bắt đầu."),
    ],
  },
  "thi-tuong-lai": {
    sections: [
      { heading: "Tương lai tiếp diễn", text: "Công thức: will be + -ing. Nói việc sẽ đang diễn ra vào một lúc nào đó, hoặc hỏi kế hoạch một cách lịch sự. Rất hay gặp trong thông báo.", examples: [["I will be waiting at the entrance.", "Tôi sẽ đứng đợi ở lối vào."], ["We will be closing in ten minutes.", "Chúng tôi sẽ đóng cửa sau mười phút nữa."]] },
      { heading: "Những cách khác để nói về tương lai", table: { head: ["Cấu trúc", "Nghĩa", "Ví dụ"], rows: [["be about to", "sắp sửa", "The show is about to start."], ["be scheduled to", "được xếp lịch", "The train is scheduled to leave at 8."], ["be expected to", "dự kiến", "Sales are expected to rise."], ["be likely to", "có khả năng", "It is likely to rain."], ["be due to, be due", "đến hạn", "The rent is due on Friday."], ["plan to, intend to", "dự định", "We plan to hire two people."]] } },
    ],
    extra: [
      q("The new bridge is ------- to open in early spring.", "schedule|scheduling|scheduled|schedules", 2, "Be scheduled to."),
      q("Ms. Park ------- the keynote speech at next month's conference.", "gave|will be giving|has given|was giving", 1, "Next month là tương lai."),
      q("We will ship your order once it -------.", "will be packed|is packed|packed|packs", 1, "Sau once không dùng will; đơn hàng được đóng gói."),
      q("Fuel prices are ------- to rise again this winter.", "likely|probably|maybe|perhaps", 0, "Be likely to."),
    ],
  },
  "hoa-hop-chu-vi": {
    sections: [
      { heading: "Phần chen giữa không tính", text: "Bỏ qua mọi thứ nằm giữa chủ ngữ và động từ: cụm giới từ, mệnh đề quan hệ, cụm có dấu phẩy, và các cụm as well as, along with, together with, in addition to.", examples: [["The manager, along with two assistants, is traveling.", "Người quản lý cùng hai trợ lý đang đi công tác."], ["The books that she ordered have arrived.", "Những cuốn sách cô ấy đặt đã về."]] },
      { heading: "Thêm vài chủ ngữ dễ nhầm", table: { head: ["Chủ ngữ", "Chia", "Ví dụ"], rows: [["one of + số nhiều", "số ít", "One of the lights is broken."], ["most, all, some, half of + danh từ", "theo danh từ sau of", "Most of the work is done. Most of the rooms are full."], ["-ing hoặc to làm chủ ngữ", "số ít", "Parking here is free."], ["số tiền, thời gian, khoảng cách", "số ít", "Two hours is enough."], ["news, economics, tên công ty", "số ít", "The news is good."], ["police, people", "số nhiều", "People are waiting."]] } },
      { heading: "Động từ sau who, which, that", text: "Chia theo danh từ đứng ngay trước đại từ quan hệ.", examples: [["Employees who work late get a free meal.", "Nhân viên làm muộn được ăn miễn phí."]] },
    ],
    extra: [
      q("One of the conference rooms ------- being painted.", "are|is|have|were", 1, "Chủ ngữ là one."),
      q("The president, together with several board members, ------- the plant tomorrow.", "visit|are visiting|is visiting|have visited", 2, "Chủ ngữ là the president."),
      q("Most of the information on the site ------- outdated.", "is|are|were|have been", 0, "Theo information, không đếm được."),
      q("Customers who ------- before noon will receive their items today.", "orders|order|ordering|has ordered", 1, "Who thay cho customers, số nhiều."),
    ],
  },
  "gioi-tu": {
    sections: [
      { heading: "Khi nào không dùng giới từ", text: "Trước last, next, this, every, tomorrow, yesterday không có in, on, at.", examples: [["We met last Monday.", "Chúng tôi gặp nhau thứ Hai tuần trước."], ["See you next week.", "Hẹn gặp tuần sau."]] },
      { heading: "Giới từ chỉ vị trí cho Part 1", table: { head: ["Từ", "Nghĩa"], rows: [["next to, beside, by", "bên cạnh"], ["in front of, behind", "phía trước, phía sau"], ["across from, opposite", "đối diện"], ["above, over", "phía trên"], ["under, below", "phía dưới"], ["against", "dựa vào, sát vào"], ["between, among", "ở giữa hai, giữa nhiều"], ["around", "xung quanh"], ["in the corner of", "trong góc"]] }, examples: [["A ladder is leaning against the wall.", "Một cái thang đang dựa vào tường."]] },
      { heading: "Các cụm thời gian khác", table: { head: ["Cụm", "Nghĩa"], rows: [["in two weeks", "hai tuần nữa"], ["within two weeks", "trong vòng hai tuần"], ["on time", "đúng giờ"], ["in time", "kịp lúc"], ["in advance", "trước, sớm"], ["at the end of", "vào cuối"], ["from Monday to Friday", "từ thứ Hai đến thứ Sáu"]] } },
    ],
    extra: [
      q("Please confirm your seat at least one day ------- advance.", "on|in|at|by", 1, "In advance: trước."),
      q("The bank is directly across ------- the post office.", "to|of|from|with", 2, "Across from: đối diện."),
      q("The next workshop will be held ------- two weeks.", "at|on|since|in", 3, "In two weeks: hai tuần nữa."),
      q("Several chairs are placed ------- the table.", "around|during|among|until", 0, "Xung quanh bàn."),
    ],
  },
  "so-sanh": {
    sections: [
      { heading: "Cách thêm đuôi", table: { head: ["Loại", "Hơn", "Nhất"], rows: [["ngắn", "low, lower", "lowest"], ["nguyên âm + phụ âm", "big, bigger", "biggest"], ["phụ âm + y", "busy, busier", "busiest"], ["dài", "more careful", "most careful"], ["trạng từ -ly", "more quickly", "most quickly"], ["fast, hard, early, late", "faster, harder, earlier, later", "fastest, hardest, earliest, latest"]] } },
      { heading: "So sánh bằng với số lượng", table: { head: ["Cấu trúc", "Ví dụ"], rows: [["as many + số nhiều + as", "as many seats as last year"], ["as much + không đếm được + as", "as much time as you need"], ["twice, three times as ... as", "twice as large as the old one"], ["the same ... as", "the same size as mine"]] } },
      { heading: "Càng... càng", text: "The + so sánh hơn, the + so sánh hơn.", examples: [["The earlier you book, the less you pay.", "Đặt càng sớm, trả càng ít."]] },
      { heading: "Dấu hiệu của so sánh nhất", text: "The, of all, in + nơi chốn, ever, one of the. One of the + so sánh nhất + danh từ số nhiều. Khi so sánh đúng hai thứ, dùng the + so sánh hơn.", examples: [["It is one of the oldest hotels in the city.", "Đó là một trong những khách sạn lâu đời nhất thành phố."], ["Take the larger of the two boxes.", "Lấy cái hộp lớn hơn trong hai cái."]] },
      { heading: "Cụm cố định", text: "No later than (không muộn hơn), more than (hơn), less than (dưới), rather than (thay vì), other than (ngoài), as soon as possible (càng sớm càng tốt)." },
    ],
    extra: [
      q("Forms must be received no ------- than June 30.", "late|later|latest|lately", 1, "No later than."),
      q("This is one of the ------- museums in the region.", "large|larger|largest|largely", 2, "One of the + so sánh nhất."),
      q("The new printer uses half as ------- ink as the old one.", "many|much|more|most", 1, "Ink không đếm được."),
      q("The more carefully you plan, the ------- problems you will have.", "few|fewer|fewest|less", 1, "Càng... càng; problems đếm được nên dùng fewer."),
    ],
  },
  "bi-dong": {
    sections: [
      { heading: "Giới từ không phải by", table: { head: ["Cụm", "Nghĩa"], rows: [["be located in, on, at", "nằm ở"], ["be equipped with", "được trang bị"], ["be interested in", "quan tâm đến"], ["be satisfied with, be pleased with", "hài lòng với"], ["be involved in", "tham gia vào"], ["be covered with", "được phủ bởi"], ["be known for, be known as", "nổi tiếng vì, được biết là"], ["be based on, be based in", "dựa trên, có trụ sở ở"], ["be concerned about", "lo lắng về"], ["be dedicated to + -ing", "tận tâm với"]] } },
      { heading: "Động từ có hai tân ngữ", text: "Give, offer, send, award có hai cách chuyển bị động. Vì vậy, sau dạng bị động vẫn có thể còn một tân ngữ.", examples: [["She was given a prize.", "Cô ấy được trao một giải."], ["A prize was given to her.", "Một giải được trao cho cô ấy."]] },
      { heading: "Need với đồ vật", text: "Hai cách nói cùng nghĩa: need + -ing, hoặc need to be + quá khứ phân từ.", examples: [["The windows need cleaning.", "Cửa sổ cần được lau."], ["The windows need to be cleaned.", "Cửa sổ cần được lau."]] },
      { heading: "Bị động trong tranh Part 1", text: "Is being + quá khứ phân từ nghĩa là có người đang làm. Has been hoặc is + quá khứ phân từ chỉ nói kết quả. Trong ảnh không có người thì gần như không chọn is being.", examples: [["The table is being set.", "Có người đang dọn bàn."], ["The table has been set.", "Bàn đã được dọn sẵn."]] },
    ],
    extra: [
      q("Each guest room is equipped ------- a coffee maker.", "by|with|for|of", 1, "Be equipped with."),
      q("Ms. Duarte was ------- a prize for her design.", "award|awarding|awarded|awards", 2, "Cô ấy được trao giải."),
      q("The old carpet needs -------.", "replace|replaced|to replace|to be replaced", 3, "Thảm cần được thay."),
      q("The results of the survey have not yet been -------.", "release|releasing|released|releases", 2, "Have been + quá khứ phân từ."),
    ],
  },
  "ving-to-v": {
    sections: [
      { heading: "Đi được cả hai nhưng khác nghĩa", table: { head: ["Động từ", "+ to + động từ", "+ -ing"], rows: [["stop", "dừng lại để làm việc khác", "ngừng hẳn việc đang làm"], ["remember", "nhớ là phải làm", "nhớ là đã làm"], ["forget", "quên phải làm", "quên là đã làm"], ["try", "cố gắng", "thử xem sao"], ["regret", "lấy làm tiếc phải báo", "hối hận đã làm"]] }, examples: [["Remember to lock the door.", "Nhớ khóa cửa nhé."], ["I remember locking the door.", "Tôi nhớ là đã khóa cửa."]] },
      { heading: "Danh từ + to + động từ", text: "Ability, opportunity, plan, decision, effort, attempt, right, way, time, chance, failure.", examples: [["It is a good opportunity to learn.", "Đó là cơ hội tốt để học."]] },
      { heading: "Cụm cố định + -ing", table: { head: ["Cụm", "Nghĩa"], rows: [["be busy -ing", "bận làm gì"], ["spend time, money -ing", "dành thời gian, tiền"], ["have difficulty -ing", "gặp khó khăn khi"], ["be worth -ing", "đáng để"], ["cannot help -ing", "không thể không"], ["in addition to -ing", "ngoài việc"], ["instead of -ing", "thay vì"], ["by -ing", "bằng cách"]] } },
      { heading: "-ing hay danh từ sau giới từ", text: "Nếu sau chỗ trống có tân ngữ đi thẳng thì chọn -ing; nếu có of hoặc không có gì thì thường chọn danh từ.", examples: [["for reducing costs", "để giảm chi phí"], ["for the reduction of costs", "cho việc giảm chi phí"]] },
    ],
    extra: [
      q("Customers can save money by ------- online.", "order|orders|ordering|to order", 2, "By + -ing."),
      q("We regret ------- you that the event is canceled.", "inform|informing|to inform|informed", 2, "Lấy làm tiếc phải báo: regret to."),
      q("The team is busy ------- for the trade show.", "prepare|preparing|to prepare|prepared", 1, "Be busy + -ing."),
      q("Interns will have the opportunity ------- with senior designers.", "work|working|to work|worked", 2, "Opportunity + to + động từ."),
    ],
  },
  "lien-tu": {
    sections: [
      { heading: "Bảy liên từ nối ngang hàng", text: "And, but, or, so, yet, nor, for nối hai phần cùng loại. Hai bên phải cùng dạng: danh từ với danh từ, -ing với -ing. Đây gọi là cấu trúc song song và hay ra ở Part 5.", examples: [["The job includes answering calls and scheduling meetings.", "Công việc gồm trả lời điện thoại và xếp lịch họp."]] },
      { heading: "Các cách khác để nói \"bởi vì\" và \"mặc dù\"", table: { head: ["Từ", "Theo sau"], rows: [["owing to, on account of, thanks to", "danh từ"], ["given, considering", "danh từ"], ["now that", "mệnh đề"], ["even though, though", "mệnh đề"], ["notwithstanding", "danh từ"], ["regardless of", "danh từ"]] } },
      { heading: "As có nhiều nghĩa", table: { head: ["Nghĩa", "Ví dụ"], rows: [["vì", "As it was late, we left."], ["khi, trong lúc", "As I entered, the phone rang."], ["như", "As you know, we are moving."], ["với vai trò là (giới từ)", "She works as a designer."]] } },
    ],
    extra: [
      q("The position requires both patience ------- attention to detail.", "or|nor|and|but", 2, "Both... and."),
      q("The software is easy to use ------- quite affordable.", "and|so that|because|despite", 0, "Nối hai tính từ cùng chiều."),
      q("------- its small size, the restaurant serves 300 people a day.", "Although|Despite|Even|While", 1, "Theo sau là cụm danh từ."),
      q("Neither the invoice ------- the receipt was in the envelope.", "or|and|nor|but", 2, "Neither... nor."),
    ],
  },
  "menh-de-quan-he": {
    sections: [
      { heading: "Khi nào bỏ được đại từ quan hệ", text: "Bỏ được khi nó là tân ngữ và trước nó không có dấu phẩy hay giới từ. Dấu hiệu: hai danh từ đứng cạnh nhau, theo sau là động từ.", examples: [["The hotel (that) we chose was perfect.", "Khách sạn chúng tôi chọn rất tuyệt."]] },
      { heading: "Giới từ + which, whom", text: "Sau giới từ chỉ dùng which cho vật và whom cho người, không dùng that hoặc who.", examples: [["The room in which we met was small.", "Căn phòng chúng tôi gặp nhau khá nhỏ."], ["The person to whom you spoke is my boss.", "Người bạn nói chuyện là sếp tôi."]] },
      { heading: "Số lượng + of which, of whom", examples: [["We have 50 employees, most of whom work part-time.", "Chúng tôi có 50 nhân viên, phần lớn làm bán thời gian."], ["He wrote six books, two of which became films.", "Ông viết sáu cuốn sách, hai cuốn thành phim."]] },
      { heading: "When, why và whoever, whatever", table: { head: ["Từ", "Dùng khi", "Ví dụ"], rows: [["when", "danh từ chỉ thời gian", "the day when we opened"], ["why", "sau the reason", "the reason why he left"], ["whoever", "bất cứ ai", "Whoever arrives first gets the seat."], ["whatever", "bất cứ điều gì", "Order whatever you like."], ["whichever", "bất cứ cái nào trong nhóm", "Take whichever bus comes first."]] } },
    ],
    extra: [
      q("The architect with ------- we met has won several awards.", "who|that|whom|which", 2, "Sau giới từ, chỉ người: whom."),
      q("The store sells 200 products, half of ------- are made locally.", "them|which|that|what", 1, "Nối hai mệnh đề nên dùng of which."),
      q("The software ------- last month has already been updated.", "we installed it|we installed|installed we|which installed", 1, "Bỏ được đại từ quan hệ làm tân ngữ."),
      q("Prizes will be given to ------- finishes the course first.", "who|whom|whoever|whose", 2, "Bất cứ ai: whoever."),
    ],
  },
  "cau-dieu-kien": {
    sections: [
      { heading: "Sự thật hiển nhiên", text: "Hai vế đều dùng hiện tại đơn khi nói quy luật hoặc quy định.", examples: [["If you heat ice, it melts.", "Đun nóng đá thì nó tan."], ["If the light is red, the door is locked.", "Đèn đỏ nghĩa là cửa đang khóa."]] },
      { heading: "Vế chính không nhất thiết là will", text: "Có thể dùng can, may, should, must, hoặc câu mệnh lệnh.", examples: [["If you see an error, report it.", "Nếu thấy lỗi, hãy báo lại."], ["If you book now, you can save ten percent.", "Đặt ngay bây giờ, bạn có thể tiết kiệm mười phần trăm."]] },
      { heading: "Điều kiện trộn", text: "Quá khứ khác đi thì hiện tại cũng khác: vế if dùng had + quá khứ phân từ, vế chính dùng would + động từ gốc.", examples: [["If I had taken that job, I would live in Paris now.", "Nếu hồi đó nhận việc ấy thì giờ tôi sống ở Paris."]] },
      { heading: "Wish: ước điều không có thật", table: { head: ["Ước về", "Cấu trúc", "Ví dụ"], rows: [["hiện tại", "wish + quá khứ đơn", "I wish I had more time."], ["quá khứ", "wish + had + quá khứ phân từ", "I wish I had called."], ["muốn ai đó thay đổi", "wish + would", "I wish it would stop raining."]] } },
      { heading: "Những từ thay cho if", text: "Unless (trừ khi), provided that, as long as (miễn là), otherwise (nếu không thì), without, but for (nếu không có)." },
    ],
    extra: [
      q("If you wish to cancel, please ------- us by noon.", "notifying|to notify|notify|will notify", 2, "Vế chính là câu mệnh lệnh."),
      q("The refund will be denied ------- you show your receipt.", "if|unless|provided|when", 1, "Trừ khi bạn đưa hóa đơn."),
      q("If the venue were larger, we ------- more guests.", "invite|will invite|would invite|had invited", 2, "Vế if dùng were nên vế chính dùng would."),
      q("I wish we ------- a larger office.", "have|had|will have|having", 1, "Ước điều không có thật ở hiện tại."),
    ],
  },
  "phan-tu": {
    sections: [
      { heading: "Cặp -ing và -ed hay gặp", table: { head: ["-ing: gây ra", "-ed: cảm thấy", "Nghĩa"], rows: [["disappointing", "disappointed", "thất vọng"], ["satisfying", "satisfied", "hài lòng"], ["impressive", "impressed", "ấn tượng"], ["surprising", "surprised", "ngạc nhiên"], ["exciting", "excited", "hào hứng"], ["encouraging", "encouraged", "khích lệ"], ["overwhelming", "overwhelmed", "quá tải, choáng ngợp"]] } },
      { heading: "Phân từ đứng trước danh từ thành cụm cố định", text: "Nên học thuộc, vì không phải lúc nào cũng suy ra được.", table: { head: ["-ing", "Quá khứ phân từ"], rows: [["existing customers: khách hiện có", "attached file: tệp đính kèm"], ["leading company: công ty hàng đầu", "experienced staff: nhân viên giàu kinh nghiệm"], ["rising costs: chi phí tăng", "limited time: thời gian có hạn"], ["remaining balance: số dư còn lại", "detailed plan: kế hoạch chi tiết"], ["upcoming event: sự kiện sắp tới", "damaged goods: hàng hỏng"], ["lasting impression: ấn tượng lâu dài", "designated area: khu vực chỉ định"]] } },
      { heading: "Cách phân biệt nhanh", text: "Sau chỗ trống có tân ngữ đi thẳng thì thường chọn -ing. Sau chỗ trống là giới từ như by, in, at, for thì thường chọn quá khứ phân từ.", examples: [["the company providing the service", "công ty cung cấp dịch vụ"], ["the service provided by the company", "dịch vụ do công ty cung cấp"]] },
    ],
    extra: [
      q("The ------- balance must be paid within ten days.", "remain|remained|remaining|remains", 2, "Cụm remaining balance."),
      q("We are looking for an ------- accountant to join our team.", "experience|experiencing|experienced|experiences", 2, "Người có kinh nghiệm: experienced."),
      q("The turnout at the event was -------.", "disappoint|disappointed|disappointing|disappointment to", 2, "Lượng người đến gây thất vọng: -ing."),
      q("Anyone ------- to volunteer should contact Ms. Reyes.", "wishes|wishing|wished|wish", 1, "Người đó tự muốn: wishing, rút gọn của who wishes."),
    ],
  },
};
