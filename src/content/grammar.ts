import { DEEPER } from "./grammar-deeper";
import { NEW_LESSONS } from "./grammar-new";

/**
 * Bài ngữ pháp, xếp theo thứ tự nên học. Nội dung tự soạn.
 * 16 bài đầu tiên nằm ở file này, phần bổ sung ở grammar-deeper.ts, 16 bài thêm sau ở grammar-new.ts.
 * Không đổi `slug` đã phát hành: tiến độ của người học được lưu theo slug.
 */
type Example = [english: string, vietnamese: string];
export type Section = {
  heading: string;
  text?: string;
  table?: { head: string[]; rows: string[][] };
  examples?: Example[];
};
export type Quiz = { q: string; options: string[]; answer: number; why: string };
export type Lesson = {
  slug: string;
  title: string;
  goal: string;
  /** Nhãn Part 5 tương ứng, để luyện tiếp bằng câu dạng đề thi. */
  tag?: string;
  sections: Section[];
  mistakes: { wrong: string; right: string; why: string }[];
  /** Năm câu tính điểm để qua bài. */
  quiz: Quiz[];
  /** Câu kiểu Part 5 để luyện thêm, không tính điểm. */
  extra: Quiz[];
};

const FIRST_LESSONS: Omit<Lesson, "extra">[] = [
  {
    slug: "cau-co-ban",
    title: "Câu tiếng Anh cơ bản",
    goal: "Viết được câu đơn đúng thứ tự và biết khi nào dùng am, is, are.",
    sections: [
      {
        heading: "Câu nào cũng cần chủ ngữ và động từ",
        text: "Tiếng Việt có thể nói \"Đẹp quá!\" hay \"Trời lạnh\". Tiếng Anh thì luôn cần chủ ngữ (ai, cái gì) và một động từ. Thứ tự là: chủ ngữ, động từ, rồi đến phần còn lại.",
        examples: [["She works here.", "Cô ấy làm việc ở đây."], ["We sell books.", "Chúng tôi bán sách."]],
      },
      {
        heading: "Động từ to be: am, is, are",
        text: "Dùng to be khi nói ai đó là gì, như thế nào hoặc ở đâu. Tiếng Việt thường bỏ từ \"là\", tiếng Anh thì không được bỏ.",
        table: { head: ["Chủ ngữ", "To be", "Viết tắt"], rows: [["I", "am", "I'm"], ["He, She, It", "is", "He's, She's, It's"], ["You, We, They", "are", "You're, We're, They're"]] },
        examples: [["The room is clean.", "Căn phòng sạch sẽ."], ["They are at the office.", "Họ ở văn phòng."]],
      },
      {
        heading: "Câu phủ định và câu hỏi",
        text: "Với to be: thêm not phía sau, hoặc đưa to be lên đầu để hỏi. Với động từ thường: mượn do hoặc does, và động từ chính trở về dạng gốc.",
        table: { head: ["", "To be", "Động từ thường"], rows: [["Khẳng định", "She is busy.", "She works."], ["Phủ định", "She is not busy.", "She does not work."], ["Câu hỏi", "Is she busy?", "Does she work?"]] },
      },
    ],
    mistakes: [
      { wrong: "She very busy.", right: "She is very busy.", why: "Trước tính từ cần có to be." },
      { wrong: "He is work here.", right: "He works here.", why: "Không dùng to be cùng động từ thường ở dạng gốc." },
    ],
    quiz: [
      { q: "The manager ------- in a meeting now.", options: ["am", "is", "are"], answer: 1, why: "The manager là một người (he hoặc she) nên dùng is." },
      { q: "They ------- from Japan.", options: ["is", "am", "are"], answer: 2, why: "They đi với are." },
      { q: "------- you need a bag?", options: ["Do", "Are", "Does"], answer: 0, why: "Need là động từ thường, chủ ngữ là you nên mượn do." },
      { q: "He does not ------- coffee.", options: ["drinks", "drink", "drinking"], answer: 1, why: "Sau does not, động từ về dạng gốc." },
      { q: "Câu nào đúng?", options: ["The box heavy.", "The box is heavy.", "Is heavy the box."], answer: 1, why: "Chủ ngữ, rồi to be, rồi tính từ." },
    ],
  },
  {
    slug: "tu-loai",
    title: "Từ loại: danh, động, tính, trạng",
    goal: "Nhìn vị trí trong câu là biết cần loại từ nào. Đây là dạng gặp nhiều ở Part 5.",
    tag: "word_form",
    sections: [
      {
        heading: "Bốn loại từ chính",
        table: { head: ["Loại từ", "Dùng để", "Ví dụ"], rows: [["Danh từ", "gọi tên người, vật, việc", "decision, manager"], ["Động từ", "chỉ hành động", "decide, manage"], ["Tính từ", "mô tả danh từ", "careful, final"], ["Trạng từ", "mô tả động từ, tính từ hoặc cả câu", "carefully, finally"]] },
      },
      {
        heading: "Vị trí quyết định loại từ",
        table: { head: ["Vị trí", "Cần", "Ví dụ"], rows: [["sau a, the, my", "danh từ", "the decision"], ["trước danh từ", "tính từ", "a careful plan"], ["sau to be", "tính từ", "The plan is careful."], ["trước hoặc sau động từ thường", "trạng từ", "She works carefully."], ["giữa trợ động từ và động từ", "trạng từ", "has recently moved"]] },
        examples: [["Please read the instructions carefully.", "Vui lòng đọc kỹ hướng dẫn."], ["It was a careful decision.", "Đó là một quyết định thận trọng."]],
      },
      {
        heading: "Đuôi từ thường gặp",
        text: "Đuôi từ giúp bạn đoán loại từ, kể cả khi chưa biết nghĩa.",
        table: { head: ["Loại từ", "Đuôi"], rows: [["Danh từ", "-tion, -ment, -ness, -ity, -ance, -er"], ["Tính từ", "-ful, -able, -ive, -al, -ous"], ["Trạng từ", "thường là tính từ + -ly"], ["Động từ", "-ize, -ify, -en"]] },
      },
    ],
    mistakes: [
      { wrong: "He drives careful.", right: "He drives carefully.", why: "Mô tả động từ drives nên cần trạng từ." },
      { wrong: "The service is well.", right: "The service is good.", why: "Sau to be cần tính từ good; well là trạng từ." },
    ],
    quiz: [
      { q: "The ------- of the new store was a success.", options: ["open", "opening", "openly"], answer: 1, why: "Giữa the và of cần danh từ: opening (lễ khai trương)." },
      { q: "Prices rose ------- last year.", options: ["quick", "quickness", "quickly"], answer: 2, why: "Mô tả động từ rose nên cần trạng từ." },
      { q: "We need a ------- answer.", options: ["finally", "final", "finalize"], answer: 1, why: "Đứng trước danh từ answer nên cần tính từ." },
      { q: "The staff were very -------.", options: ["helpful", "help", "helpfully"], answer: 0, why: "Sau were cần tính từ." },
      { q: "Từ nào nhiều khả năng là danh từ?", options: ["payable", "payment", "paid"], answer: 1, why: "Đuôi -ment là đuôi danh từ." },
    ],
  },
  {
    slug: "danh-tu-mao-tu",
    title: "Danh từ, a, an, the và từ chỉ số lượng",
    goal: "Phân biệt đếm được, không đếm được và chọn đúng từ đứng trước danh từ.",
    tag: "determiner",
    sections: [
      {
        heading: "Đếm được và không đếm được",
        text: "Danh từ đếm được có dạng số nhiều, thường thêm -s: one ticket, two tickets. Danh từ không đếm được không có số nhiều: information, equipment, furniture, luggage, advice, money.",
        examples: [["We bought new equipment.", "Chúng tôi đã mua thiết bị mới."], ["We bought two new machines.", "Chúng tôi đã mua hai máy mới."]],
      },
      {
        heading: "A, an, the",
        table: { head: ["Từ", "Khi nào dùng"], rows: [["a", "một vật bất kỳ, trước phụ âm: a ticket"], ["an", "như a, trước âm nguyên âm: an invoice, an hour"], ["the", "vật cả hai người đều biết là cái nào: the invoice you sent"], ["không dùng gì", "nói chung chung với số nhiều hoặc không đếm được: Tickets are cheap."]] },
      },
      {
        heading: "Từ chỉ số lượng",
        table: { head: ["Đi với số ít", "Đi với số nhiều", "Đi với không đếm được"], rows: [["each, every, another", "many, several, few, both", "much, little"], ["", "all, some, most, other", "all, some, most, other"]] },
        examples: [["Every employee has a card.", "Mỗi nhân viên có một thẻ."], ["Several employees are late.", "Vài nhân viên đến muộn."]],
      },
    ],
    mistakes: [
      { wrong: "many informations", right: "much information", why: "Information không đếm được: không có -s và đi với much." },
      { wrong: "every employees", right: "every employee", why: "Every luôn đi với danh từ số ít." },
    ],
    quiz: [
      { q: "She waited for ------- hour.", options: ["a", "an", "some"], answer: 1, why: "Hour bắt đầu bằng âm nguyên âm (h câm) nên dùng an." },
      { q: "------- customers have complained this week.", options: ["Every", "Much", "Several"], answer: 2, why: "Customers là số nhiều nên dùng several." },
      { q: "There isn't ------- time left.", options: ["much", "many", "few"], answer: 0, why: "Time không đếm được nên dùng much." },
      { q: "We ordered new office -------.", options: ["furnitures", "furniture", "a furniture"], answer: 1, why: "Furniture không đếm được: không thêm -s, không dùng a." },
      { q: "Please return ------- book you borrowed from me.", options: ["a", "an", "the"], answer: 2, why: "Cả hai đều biết là cuốn nào nên dùng the." },
    ],
  },
  {
    slug: "dai-tu",
    title: "Đại từ: I, me, my, mine, myself",
    goal: "Chọn đúng dạng đại từ theo vị trí trong câu.",
    tag: "pronoun",
    sections: [
      {
        heading: "Năm dạng của đại từ",
        table: { head: ["Chủ ngữ", "Tân ngữ", "Trước danh từ", "Đứng một mình", "Tự mình"], rows: [["I", "me", "my", "mine", "myself"], ["you", "you", "your", "yours", "yourself"], ["he", "him", "his", "his", "himself"], ["she", "her", "her", "hers", "herself"], ["it", "it", "its", "", "itself"], ["we", "us", "our", "ours", "ourselves"], ["they", "them", "their", "theirs", "themselves"]] },
      },
      {
        heading: "Chọn theo vị trí",
        text: "Trước động từ dùng dạng chủ ngữ. Sau động từ hoặc giới từ dùng dạng tân ngữ. Trước danh từ dùng my, your, their. Nếu danh từ đã được nhắc và bỏ đi thì dùng mine, yours, theirs.",
        examples: [["They sent us their report.", "Họ gửi cho chúng tôi báo cáo của họ."], ["This desk is mine.", "Cái bàn này là của tôi."], ["She fixed it herself.", "Cô ấy tự sửa nó."]],
      },
    ],
    mistakes: [
      { wrong: "Please call I.", right: "Please call me.", why: "Sau động từ call cần dạng tân ngữ." },
      { wrong: "The company changed it's name.", right: "The company changed its name.", why: "It's là viết tắt của it is; sở hữu là its." },
    ],
    quiz: [
      { q: "Mr. Chen will bring ------- laptop.", options: ["he", "his", "him"], answer: 1, why: "Đứng trước danh từ laptop nên cần his." },
      { q: "Please send the file to -------.", options: ["we", "our", "us"], answer: 2, why: "Sau giới từ to cần tân ngữ us." },
      { q: "My office is upstairs. ------- is downstairs.", options: ["Her", "Hers", "She"], answer: 1, why: "Thay cho her office nên dùng hers." },
      { q: "The interns organized the event -------.", options: ["themselves", "them", "their"], answer: 0, why: "Nhấn mạnh họ tự làm: themselves." },
      { q: "------- are ready to order.", options: ["Us", "Our", "We"], answer: 2, why: "Trước động từ are cần chủ ngữ we." },
    ],
  },
  {
    slug: "thi-hien-tai",
    title: "Hiện tại đơn và hiện tại tiếp diễn",
    goal: "Phân biệt việc lặp lại đều đặn với việc đang diễn ra.",
    tag: "tense",
    sections: [
      {
        heading: "Hiện tại đơn: thói quen, lịch trình, sự thật",
        text: "Với he, she, it và danh từ số ít, động từ thêm -s hoặc -es.",
        table: { head: ["Chủ ngữ", "Động từ"], rows: [["I, you, we, they", "work"], ["he, she, it", "works"]] },
        examples: [["The store opens at nine every day.", "Cửa hàng mở cửa lúc chín giờ mỗi ngày."], ["He doesn't drive to work.", "Anh ấy không lái xe đi làm."]],
      },
      {
        heading: "Hiện tại tiếp diễn: đang xảy ra hoặc tạm thời",
        text: "Công thức: am, is, are + động từ thêm -ing. Cũng dùng cho kế hoạch đã sắp xếp.",
        examples: [["She is talking to a client right now.", "Ngay lúc này cô ấy đang nói chuyện với khách."], ["We are meeting them on Friday.", "Thứ Sáu chúng tôi gặp họ."]],
      },
      {
        heading: "Từ báo hiệu",
        table: { head: ["Hiện tại đơn", "Hiện tại tiếp diễn"], rows: [["every day, usually, always, often", "now, right now, currently"], ["on Mondays, once a week", "at the moment, this week"]] },
        text: "Know, want, need, like, own, belong chỉ trạng thái nên thường không dùng dạng -ing.",
      },
    ],
    mistakes: [
      { wrong: "She work in Hanoi.", right: "She works in Hanoi.", why: "Chủ ngữ she nên động từ thêm -s." },
      { wrong: "I am knowing the answer.", right: "I know the answer.", why: "Know chỉ trạng thái, không dùng tiếp diễn." },
    ],
    quiz: [
      { q: "Ms. Diaz usually ------- lunch at noon.", options: ["is having", "has", "have"], answer: 1, why: "Usually chỉ thói quen, chủ ngữ số ít: has." },
      { q: "The technician ------- the copier right now.", options: ["repairs", "repair", "is repairing"], answer: 2, why: "Right now báo hiệu việc đang diễn ra." },
      { q: "The train ------- every thirty minutes.", options: ["leaves", "is leaving", "leave"], answer: 0, why: "Lịch trình lặp lại dùng hiện tại đơn." },
      { q: "They ------- a new system at the moment.", options: ["test", "are testing", "tests"], answer: 1, why: "At the moment báo hiệu hiện tại tiếp diễn." },
      { q: "We ------- more information.", options: ["are needing", "needs", "need"], answer: 2, why: "Need chỉ trạng thái, chủ ngữ we: need." },
    ],
  },
  {
    slug: "thi-qua-khu",
    title: "Quá khứ đơn và hiện tại hoàn thành",
    goal: "Biết khi nào dùng went, khi nào dùng have gone.",
    tag: "tense",
    sections: [
      {
        heading: "Quá khứ đơn: đã xong, có mốc thời gian",
        text: "Động từ có quy tắc thêm -ed. Động từ bất quy tắc phải học thuộc: go, went; send, sent; buy, bought. Phủ định và câu hỏi dùng did với động từ gốc.",
        examples: [["We sent the invoice yesterday.", "Hôm qua chúng tôi đã gửi hóa đơn."], ["Did you call the client?", "Bạn đã gọi cho khách chưa?"]],
      },
      {
        heading: "Hiện tại hoàn thành: quá khứ còn liên quan đến hiện tại",
        text: "Công thức: have hoặc has + quá khứ phân từ. Dùng cho việc kéo dài đến nay, vừa xảy ra, hoặc không nói rõ lúc nào.",
        examples: [["She has worked here since 2020.", "Cô ấy làm ở đây từ năm 2020 đến nay."], ["I have just finished the report.", "Tôi vừa xong báo cáo."]],
      },
      {
        heading: "Từ báo hiệu",
        table: { head: ["Quá khứ đơn", "Hiện tại hoàn thành"], rows: [["yesterday, last week", "since 2020, for three years (đến nay)"], ["two days ago, in 2019", "just, already, yet, recently, so far"]] },
      },
    ],
    mistakes: [
      { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", why: "Có mốc yesterday thì dùng quá khứ đơn." },
      { wrong: "Did you went there?", right: "Did you go there?", why: "Sau did, động từ về dạng gốc." },
    ],
    quiz: [
      { q: "The company ------- two years ago.", options: ["has opened", "opened", "opens"], answer: 1, why: "Two years ago là mốc quá khứ đã xong." },
      { q: "Mr. Ito ------- here since March.", options: ["works", "worked", "has worked"], answer: 2, why: "Since March kéo dài đến nay: hiện tại hoàn thành." },
      { q: "We have not received the package -------.", options: ["yet", "ago", "last week"], answer: 0, why: "Yet đi với phủ định của hiện tại hoàn thành." },
      { q: "She did not ------- the meeting.", options: ["attended", "attend", "attends"], answer: 1, why: "Sau did not dùng động từ gốc." },
      { q: "Sales ------- last quarter.", options: ["increase", "have increased", "increased"], answer: 2, why: "Last quarter là khoảng thời gian đã kết thúc." },
    ],
  },
  {
    slug: "thi-tuong-lai",
    title: "Nói về tương lai",
    goal: "Dùng đúng will, be going to và thì sau when, as soon as.",
    tag: "tense",
    sections: [
      {
        heading: "Will và be going to",
        table: { head: ["Cách nói", "Khi nào dùng", "Ví dụ"], rows: [["will + động từ gốc", "dự đoán, hứa, quyết định ngay", "I will call you back."], ["am, is, are going to + động từ gốc", "dự định có sẵn", "We are going to move in May."]] },
      },
      {
        heading: "Sau when, as soon as, before, after, until, if",
        text: "Trong mệnh đề chỉ thời gian hoặc điều kiện, dùng hiện tại đơn dù nghĩa là tương lai. Mệnh đề còn lại vẫn dùng will. Đây là bẫy quen thuộc ở Part 5.",
        examples: [["I will call you when I arrive.", "Tôi sẽ gọi bạn khi tôi đến."], ["The doors will open as soon as the staff are ready.", "Cửa sẽ mở ngay khi nhân viên sẵn sàng."]],
      },
      {
        heading: "Từ báo hiệu",
        text: "tomorrow, next week, soon, later, in two days, by the end of the month",
      },
    ],
    mistakes: [
      { wrong: "I will call you when I will arrive.", right: "I will call you when I arrive.", why: "Sau when dùng hiện tại đơn." },
      { wrong: "She will goes.", right: "She will go.", why: "Sau will luôn là động từ gốc." },
    ],
    quiz: [
      { q: "The results ------- available next Monday.", options: ["were", "will be", "are being"], answer: 1, why: "Next Monday là tương lai." },
      { q: "Please wait until the manager -------.", options: ["returns", "will return", "returned"], answer: 0, why: "Sau until dùng hiện tại đơn cho nghĩa tương lai." },
      { q: "They are going to ------- a new office.", options: ["renting", "rents", "rent"], answer: 2, why: "Sau going to dùng động từ gốc." },
      { q: "If it rains, the event ------- indoors.", options: ["moves", "will move", "moved"], answer: 1, why: "Mệnh đề chính của câu điều kiện có thật dùng will." },
      { q: "We will send the order as soon as we ------- your payment.", options: ["receive", "will receive", "received"], answer: 0, why: "Sau as soon as dùng hiện tại đơn." },
    ],
  },
  {
    slug: "hoa-hop-chu-vi",
    title: "Chủ ngữ và động từ khớp nhau",
    goal: "Tìm đúng chủ ngữ thật để chia động từ, kể cả khi câu dài.",
    tag: "agreement",
    sections: [
      {
        heading: "Tìm chủ ngữ thật",
        text: "Cụm bắt đầu bằng of, in, with, for... đứng sau chủ ngữ không quyết định động từ. Hãy tạm bỏ cụm đó đi rồi chia.",
        examples: [["The list of names is on the desk.", "Danh sách tên ở trên bàn."], ["The boxes in the hall are empty.", "Những cái hộp trong sảnh trống rỗng."]],
      },
      {
        heading: "Những chủ ngữ dễ nhầm",
        table: { head: ["Chủ ngữ", "Động từ"], rows: [["each, every, everyone, someone, nobody", "số ít"], ["the number of + số nhiều", "số ít"], ["a number of + số nhiều", "số nhiều"], ["A and B", "số nhiều"], ["either A or B, neither A nor B", "theo từ gần động từ nhất"], ["danh từ không đếm được", "số ít"]] },
      },
    ],
    mistakes: [
      { wrong: "The price of these shoes are high.", right: "The price of these shoes is high.", why: "Chủ ngữ thật là the price." },
      { wrong: "Everyone are here.", right: "Everyone is here.", why: "Everyone tính là số ít." },
    ],
    quiz: [
      { q: "The quality of the products ------- excellent.", options: ["are", "is", "were"], answer: 1, why: "Chủ ngữ là the quality, số ít." },
      { q: "A number of guests ------- early.", options: ["has arrived", "arrives", "have arrived"], answer: 2, why: "A number of nghĩa là nhiều, đi với số nhiều." },
      { q: "Each room ------- a desk.", options: ["has", "have", "are having"], answer: 0, why: "Each đi với số ít." },
      { q: "The equipment ------- very old.", options: ["are", "is", "were"], answer: 1, why: "Equipment không đếm được, chia số ít." },
      { q: "Neither the clerks nor the manager ------- the answer.", options: ["know", "knows", "are knowing"], answer: 1, why: "Chia theo từ gần nhất: the manager." },
    ],
  },
  {
    slug: "gioi-tu",
    title: "Giới từ thời gian, nơi chốn",
    goal: "Dùng đúng in, on, at và vài cặp hay nhầm như by, until.",
    tag: "preposition",
    sections: [
      {
        heading: "In, on, at",
        table: { head: ["Giới từ", "Thời gian", "Nơi chốn"], rows: [["in", "tháng, năm, buổi: in May, in 2026, in the morning", "không gian lớn, bên trong: in Hanoi, in the box"], ["on", "ngày: on Monday, on May 5", "bề mặt, đường, tầng: on the desk, on Main Street"], ["at", "giờ: at 9 A.M., at noon", "điểm cụ thể: at the station, at the door"]] },
      },
      {
        heading: "Những cặp hay nhầm",
        table: { head: ["Từ", "Nghĩa", "Ví dụ"], rows: [["by", "chậm nhất là, trước hạn", "Send it by Friday."], ["until", "kéo dài cho đến", "We are open until 8 P.M."], ["for", "trong khoảng (độ dài)", "for three days"], ["during", "trong suốt (một sự kiện)", "during the meeting"], ["between", "giữa hai", "between A and B"], ["among", "giữa nhiều", "among the staff"]] },
      },
    ],
    mistakes: [
      { wrong: "in Monday", right: "on Monday", why: "Ngày trong tuần đi với on." },
      { wrong: "Finish this until Friday.", right: "Finish this by Friday.", why: "Hạn chót dùng by." },
    ],
    quiz: [
      { q: "The meeting starts ------- 10 A.M.", options: ["in", "on", "at"], answer: 2, why: "Giờ cụ thể đi với at." },
      { q: "The office will be closed ------- July 4.", options: ["on", "in", "at"], answer: 0, why: "Ngày cụ thể đi với on." },
      { q: "Please reply ------- the end of the day.", options: ["until", "by", "during"], answer: 1, why: "Hạn chót dùng by." },
      { q: "Phones must be off ------- the performance.", options: ["for", "during", "while"], answer: 1, why: "Trước một danh từ chỉ sự kiện dùng during." },
      { q: "The hotel is ------- Park Avenue.", options: ["at", "in", "on"], answer: 2, why: "Tên đường đi với on." },
    ],
  },
  {
    slug: "so-sanh",
    title: "So sánh",
    goal: "So sánh hơn, nhất và bằng nhau.",
    tag: "comparison",
    sections: [
      {
        heading: "Ba kiểu so sánh",
        table: { head: ["Kiểu", "Từ ngắn", "Từ dài"], rows: [["Hơn", "cheaper than", "more expensive than"], ["Nhất", "the cheapest", "the most expensive"], ["Bằng", "as cheap as", "as expensive as"]] },
        examples: [["This room is larger than that one.", "Phòng này rộng hơn phòng kia."], ["It is the most popular tour.", "Đó là chuyến du lịch được ưa chuộng nhất."]],
      },
      {
        heading: "Dạng đặc biệt",
        table: { head: ["Gốc", "Hơn", "Nhất"], rows: [["good, well", "better", "the best"], ["bad", "worse", "the worst"], ["many, much", "more", "the most"], ["little", "less", "the least"]] },
      },
      {
        heading: "Nhấn mạnh",
        text: "Muốn nói \"hơn nhiều\", dùng much, far hoặc even trước dạng so sánh hơn. Không dùng very.",
        examples: [["The new model is much faster.", "Mẫu mới nhanh hơn nhiều."]],
      },
    ],
    mistakes: [
      { wrong: "more cheaper", right: "cheaper", why: "Chỉ dùng một dấu hiệu so sánh." },
      { wrong: "very better", right: "much better", why: "Trước so sánh hơn dùng much, không dùng very." },
    ],
    quiz: [
      { q: "The bus is ------- than the train.", options: ["slow", "slower", "slowest"], answer: 1, why: "Than báo hiệu so sánh hơn." },
      { q: "This is the ------- restaurant in town.", options: ["better", "good", "best"], answer: 2, why: "The và in town báo hiệu so sánh nhất." },
      { q: "The second test was as ------- as the first.", options: ["difficult", "more difficult", "most difficult"], answer: 0, why: "Giữa as và as dùng dạng gốc." },
      { q: "Their prices are ------- lower than ours.", options: ["very", "much", "more"], answer: 1, why: "Nhấn mạnh so sánh hơn bằng much." },
      { q: "Online tickets are ------- expensive than tickets at the door.", options: ["less", "least", "little"], answer: 0, why: "Có than nên dùng less: ít đắt hơn." },
    ],
  },
  {
    slug: "bi-dong",
    title: "Câu bị động",
    goal: "Nhận ra khi chủ ngữ là người, vật chịu tác động.",
    tag: "voice",
    sections: [
      {
        heading: "Chủ động và bị động",
        text: "Chủ động: chủ ngữ làm hành động. Bị động: chủ ngữ được hoặc bị tác động. Công thức bị động: to be + quá khứ phân từ. Thì của câu nằm ở to be.",
        examples: [["The chef prepares the meals.", "Bếp trưởng chuẩn bị các bữa ăn."], ["The meals are prepared by the chef.", "Các bữa ăn được bếp trưởng chuẩn bị."]],
      },
      {
        heading: "Bị động theo thì",
        table: { head: ["Thì", "Ví dụ"], rows: [["Hiện tại đơn", "Orders are shipped daily."], ["Quá khứ đơn", "The order was shipped yesterday."], ["Tương lai", "The order will be shipped tomorrow."], ["Hiện tại hoàn thành", "The order has been shipped."], ["Tiếp diễn", "The order is being shipped now."], ["Sau can, must, should", "Orders must be shipped today."]] },
      },
      {
        heading: "Mẹo làm bài",
        text: "Nếu sau chỗ trống không có tân ngữ và chủ ngữ là đồ vật, rất có thể cần bị động. Những động từ như arrive, happen, occur, rise không có dạng bị động.",
      },
    ],
    mistakes: [
      { wrong: "The report was send.", right: "The report was sent.", why: "Sau was cần quá khứ phân từ." },
      { wrong: "The accident was happened.", right: "The accident happened.", why: "Happen không có bị động." },
    ],
    quiz: [
      { q: "The documents ------- yesterday.", options: ["signed", "were signed", "are signed"], answer: 1, why: "Tài liệu được ký, trong quá khứ." },
      { q: "All visitors must ------- by a guide.", options: ["accompany", "accompanied", "be accompanied"], answer: 2, why: "Sau must dùng be + quá khứ phân từ." },
      { q: "The company ------- three new products last year.", options: ["launched", "was launched", "is launched"], answer: 0, why: "Có tân ngữ three new products nên là chủ động." },
      { q: "The elevator is ------- repaired now.", options: ["been", "being", "be"], answer: 1, why: "Bị động tiếp diễn: is being repaired." },
      { q: "Your package ------- tomorrow morning.", options: ["will deliver", "will be delivered", "delivered"], answer: 1, why: "Gói hàng được giao, trong tương lai." },
    ],
  },
  {
    slug: "ving-to-v",
    title: "V-ing hay to V?",
    goal: "Biết động từ nào đi với -ing, động từ nào đi với to.",
    tag: "gerund_infinitive",
    sections: [
      {
        heading: "Theo sau động từ",
        table: { head: ["Đi với to + động từ", "Đi với động từ thêm -ing"], rows: [["want, need, plan, decide", "enjoy, finish, avoid"], ["hope, agree, expect, offer", "consider, suggest, recommend"], ["would like, refuse, fail", "mind, postpone, keep"]] },
        examples: [["We plan to open a branch.", "Chúng tôi dự định mở một chi nhánh."], ["She suggested taking a taxi.", "Cô ấy gợi ý đi taxi."]],
      },
      {
        heading: "Những vị trí khác",
        table: { head: ["Vị trí", "Dạng", "Ví dụ"], rows: [["sau giới từ", "-ing", "Thank you for coming."], ["làm chủ ngữ", "-ing", "Parking here is free."], ["chỉ mục đích", "to + động từ", "Call us to book a table."], ["sau tính từ", "to + động từ", "It is easy to use."]] },
      },
      {
        heading: "Chú ý chữ to là giới từ",
        text: "Trong look forward to, be used to, be committed to, chữ to là giới từ nên theo sau là -ing.",
        examples: [["I look forward to meeting you.", "Tôi mong được gặp bạn."]],
      },
    ],
    mistakes: [
      { wrong: "I look forward to hear from you.", right: "I look forward to hearing from you.", why: "To ở đây là giới từ. Lỗi này rất hay gặp khi viết email." },
      { wrong: "She enjoys to cook.", right: "She enjoys cooking.", why: "Enjoy đi với -ing." },
    ],
    quiz: [
      { q: "They decided ------- the trip.", options: ["canceling", "to cancel", "cancel"], answer: 1, why: "Decide đi với to + động từ." },
      { q: "Please avoid ------- the red button.", options: ["pressing", "to press", "press"], answer: 0, why: "Avoid đi với -ing." },
      { q: "Thank you for ------- so quickly.", options: ["reply", "to reply", "replying"], answer: 2, why: "Sau giới từ for dùng -ing." },
      { q: "We look forward to ------- with you.", options: ["work", "working", "worked"], answer: 1, why: "Look forward to đi với -ing." },
      { q: "Use this form ------- a refund.", options: ["to request", "requesting", "request"], answer: 0, why: "Chỉ mục đích dùng to + động từ." },
    ],
  },
  {
    slug: "lien-tu",
    title: "Liên từ: because hay because of?",
    goal: "Nối ý đúng và phân biệt liên từ với giới từ cùng nghĩa.",
    tag: "conjunction",
    sections: [
      {
        heading: "Theo sau là mệnh đề hay danh từ?",
        text: "Mệnh đề có chủ ngữ và động từ. Hãy nhìn phần sau chỗ trống trước khi chọn.",
        table: { head: ["Nghĩa", "+ mệnh đề", "+ danh từ hoặc -ing"], rows: [["bởi vì", "because, since, as", "because of, due to"], ["mặc dù", "although, even though", "despite, in spite of"], ["trong khi", "while", "during"], ["trước, sau", "before, after", "before, after"], ["trừ khi", "unless", "without"]] },
        examples: [["Although it rained, many people came.", "Dù trời mưa, nhiều người vẫn đến."], ["Despite the rain, many people came.", "Bất chấp cơn mưa, nhiều người vẫn đến."]],
      },
      {
        heading: "Cặp từ đi cùng nhau",
        table: { head: ["Cặp", "Nghĩa"], rows: [["both A and B", "cả A và B"], ["either A or B", "A hoặc B"], ["neither A nor B", "không A cũng không B"], ["not only A but also B", "không chỉ A mà còn B"]] },
      },
      {
        heading: "Từ nối giữa hai câu",
        text: "However (tuy nhiên), therefore (vì vậy), in addition (thêm vào đó) là trạng từ. Chúng thường đứng đầu câu mới, theo sau là dấu phẩy. Part 6 hay hỏi loại này.",
        examples: [["The price is high. However, the quality is excellent.", "Giá cao. Tuy nhiên, chất lượng rất tốt."]],
      },
    ],
    mistakes: [
      { wrong: "Although it rained, but we went out.", right: "Although it rained, we went out.", why: "Tiếng Việt nói \"mặc dù... nhưng...\", tiếng Anh chỉ dùng một từ." },
      { wrong: "because the bad weather", right: "because of the bad weather", why: "Theo sau là cụm danh từ nên dùng because of." },
    ],
    quiz: [
      { q: "The game was canceled ------- the storm.", options: ["because", "because of", "although"], answer: 1, why: "The storm là danh từ nên dùng because of." },
      { q: "------- the store was busy, the staff were friendly.", options: ["Despite", "Although", "Because of"], answer: 1, why: "Sau chỗ trống là mệnh đề, hai ý tương phản." },
      { q: "You can pay either by card ------- in cash.", options: ["and", "nor", "or"], answer: 2, why: "Either đi với or." },
      { q: "Do not enter ------- you have a badge.", options: ["unless", "without", "despite"], answer: 0, why: "Trừ khi, theo sau là mệnh đề." },
      { q: "Sales fell. -------, the company cut its costs.", options: ["Because", "Therefore", "Although"], answer: 1, why: "Nối hai câu theo quan hệ kết quả: therefore." },
    ],
  },
  {
    slug: "menh-de-quan-he",
    title: "Mệnh đề quan hệ: who, which, that",
    goal: "Bổ sung thông tin cho danh từ mà không tách thành hai câu.",
    tag: "relative_clause",
    sections: [
      {
        heading: "Chọn đại từ quan hệ",
        table: { head: ["Từ", "Thay cho", "Ví dụ"], rows: [["who", "người, làm chủ ngữ", "the woman who called"], ["whom", "người, làm tân ngữ", "the client whom we met"], ["which", "vật", "the car which he bought"], ["that", "người hoặc vật, không có dấu phẩy", "the book that I need"], ["whose", "sở hữu, theo sau là danh từ", "a man whose car broke down"], ["where", "nơi chốn, theo sau là câu đủ ý", "the hotel where we stayed"]] },
      },
      {
        heading: "Cách làm",
        text: "Nhìn danh từ phía trước là người hay vật. Rồi nhìn phía sau: thiếu chủ ngữ, thiếu tân ngữ hay đã đủ? Nếu sau chỗ trống là động từ, bạn cần who, which hoặc that.",
        examples: [["Employees who arrive early can park here.", "Nhân viên nào đến sớm có thể đỗ xe ở đây."], ["The report, which is 40 pages long, is online.", "Bản báo cáo, dài 40 trang, có trên mạng."]],
      },
    ],
    mistakes: [
      { wrong: "The man which called is my boss.", right: "The man who called is my boss.", why: "The man là người nên dùng who." },
      { wrong: "The hotel where I booked it is full.", right: "The hotel that I booked is full.", why: "Booked thiếu tân ngữ nên dùng that, và không lặp lại it." },
    ],
    quiz: [
      { q: "The engineer ------- designed the bridge is retired.", options: ["which", "who", "whose"], answer: 1, why: "Người, làm chủ ngữ của designed." },
      { q: "We need a printer ------- can print in color.", options: ["who", "where", "that"], answer: 2, why: "Printer là vật, làm chủ ngữ của can print." },
      { q: "Customers ------- orders are late will get a discount.", options: ["whose", "who", "which"], answer: 0, why: "Theo sau là danh từ orders, chỉ sở hữu." },
      { q: "This is the room ------- the interviews will take place.", options: ["which", "where", "who"], answer: 1, why: "Sau chỗ trống là câu đủ ý, nói về nơi chốn." },
      { q: "The museum, ------- opened in May, is free.", options: ["that", "which", "where"], answer: 1, why: "Sau dấu phẩy dùng which, không dùng that." },
    ],
  },
  {
    slug: "cau-dieu-kien",
    title: "Câu điều kiện với if",
    goal: "Ghép đúng thì ở hai vế của câu if.",
    tag: "conditional",
    sections: [
      {
        heading: "Ba loại thường gặp",
        table: { head: ["Tình huống", "Vế if", "Vế chính"], rows: [["Có thể xảy ra", "hiện tại đơn", "will + động từ gốc"], ["Không có thật ở hiện tại", "quá khứ đơn (were)", "would + động từ gốc"], ["Đã qua, không thể đổi", "had + quá khứ phân từ", "would have + quá khứ phân từ"]] },
        examples: [["If you register today, you will save $20.", "Nếu đăng ký hôm nay, bạn sẽ tiết kiệm 20 đô la."], ["If I were you, I would accept the offer.", "Nếu là bạn, tôi sẽ nhận lời đề nghị."], ["If we had left earlier, we would have caught the train.", "Nếu đi sớm hơn, chúng tôi đã kịp tàu."]],
      },
      {
        heading: "Dạng yêu cầu lịch sự",
        text: "Trong email và thông báo, vế chính thường là câu đề nghị: If you have any questions, please contact us. Dạng trang trọng hơn đổi if thành should: Should you have any questions, please contact us.",
      },
    ],
    mistakes: [
      { wrong: "If it will rain, we will stay.", right: "If it rains, we will stay.", why: "Vế if không dùng will." },
      { wrong: "If I had time, I will go.", right: "If I had time, I would go.", why: "Tình huống không có thật: quá khứ đơn với would." },
    ],
    quiz: [
      { q: "If the client agrees, we ------- the contract tomorrow.", options: ["sign", "will sign", "signed"], answer: 1, why: "Có thể xảy ra: vế chính dùng will." },
      { q: "If I ------- more time, I would learn Japanese.", options: ["have", "will have", "had"], answer: 2, why: "Vế chính có would nên vế if dùng quá khứ đơn." },
      { q: "If you ------- any questions, please call us.", options: ["have", "will have", "had had"], answer: 0, why: "Vế if dùng hiện tại đơn." },
      { q: "------- you need help, please contact the front desk.", options: ["Should", "Would", "Had"], answer: 0, why: "Should đứng đầu thay cho if, dạng trang trọng." },
      { q: "If they had checked the address, the package ------- on time.", options: ["arrives", "will arrive", "would have arrived"], answer: 2, why: "Vế if là had checked nên vế chính là would have + quá khứ phân từ." },
    ],
  },
  {
    slug: "phan-tu",
    title: "Phân từ: interested hay interesting?",
    goal: "Phân biệt -ed và -ing khi làm tính từ và khi rút gọn câu.",
    tag: "participle",
    sections: [
      {
        heading: "Tính từ đuôi -ed và -ing",
        text: "Đuôi -ing mô tả thứ gây ra cảm xúc. Đuôi -ed mô tả người có cảm xúc.",
        table: { head: ["-ing (gây ra)", "-ed (cảm thấy)"], rows: [["an interesting book", "interested readers"], ["a confusing map", "confused visitors"], ["a tiring day", "tired workers"]] },
      },
      {
        heading: "Rút gọn mệnh đề quan hệ",
        text: "Bỏ who, which, that và to be. Nếu danh từ tự làm hành động thì dùng -ing; nếu được, bị tác động thì dùng quá khứ phân từ.",
        examples: [["The man standing at the door is our guide.", "Người đàn ông đang đứng ở cửa là hướng dẫn viên của chúng tôi."], ["The products made in this factory are exported.", "Sản phẩm được làm ở nhà máy này được xuất khẩu."]],
      },
    ],
    mistakes: [
      { wrong: "I am interesting in this job.", right: "I am interested in this job.", why: "Người có cảm xúc dùng -ed." },
      { wrong: "the documents attaching to this e-mail", right: "the documents attached to this e-mail", why: "Tài liệu được đính kèm nên dùng quá khứ phân từ." },
    ],
    quiz: [
      { q: "The instructions were -------.", options: ["confused", "confusing", "confuse"], answer: 1, why: "Hướng dẫn gây khó hiểu: -ing." },
      { q: "We are ------- with the results.", options: ["satisfied", "satisfying", "satisfy"], answer: 0, why: "Người cảm thấy hài lòng: -ed." },
      { q: "The woman ------- the presentation is our director.", options: ["gives", "given", "giving"], answer: 2, why: "Người phụ nữ tự làm hành động: giving." },
      { q: "Items ------- online will arrive in two days.", options: ["ordered", "ordering", "order"], answer: 0, why: "Hàng được đặt nên dùng quá khứ phân từ." },
      { q: "It was a ------- journey.", options: ["tired", "tiring", "tire"], answer: 1, why: "Chuyến đi gây mệt: tiring." },
    ],
  },
];

export type LessonGroup = { title: string; about: string; slugs: string[] };

/** Thứ tự học. Hai chặng đầu là nền tảng. */
export const LESSON_GROUPS: LessonGroup[] = [
  { title: "Chặng 1: Các mảnh ghép của câu", about: "Câu gồm những gì, từ nào đứng ở đâu.", slugs: ["cau-co-ban", "cau-hoi", "there-is-it-is", "tu-loai", "danh-tu-mao-tu", "danh-tu-ghep", "dai-tu", "luong-tu"] },
  { title: "Chặng 2: Động từ và thời gian", about: "Chọn đúng thì, đúng dạng và chia đúng chủ ngữ.", slugs: ["thi-hien-tai", "thi-qua-khu", "thi-tuong-lai", "hoa-hop-chu-vi", "dong-tu-khuyet-thieu", "thi-hoan-thanh", "bi-dong", "ving-to-v", "nho-nguoi-khac", "dong-tu-tan-ngu"] },
  { title: "Chặng 3: Diễn đạt rõ hơn", about: "Bổ nghĩa, so sánh, giới từ và nối ý.", slugs: ["tinh-tu-trang-tu", "so-sanh", "gioi-tu", "gioi-tu-ket-hop", "lien-tu", "menh-de-thoi-gian-muc-dich", "tu-noi"] },
  { title: "Chặng 4: Câu dài và nâng cao", about: "Mệnh đề, rút gọn, điều kiện và câu trang trọng.", slugs: ["menh-de-quan-he", "menh-de-danh-ngu", "cau-dieu-kien", "phan-tu", "rut-gon-cau", "de-nghi-that", "dao-ngu"] },
];

/** Số bài dành cho người mới: hết phần ba thì cơ bản. */
export const BEGINNER_LESSONS = 12;

const written = new Map<string, Lesson>([
  ...FIRST_LESSONS.map((l): [string, Lesson] => {
    const more = DEEPER[l.slug];
    return [l.slug, { ...l, sections: [...l.sections, ...more.sections], mistakes: [...l.mistakes, ...(more.mistakes ?? [])], extra: more.extra }];
  }),
  ...NEW_LESSONS.map((l): [string, Lesson] => [l.slug, l]),
]);

/** Xếp lại lựa chọn theo một thứ tự cố định suy từ chính câu hỏi, để đáp án không dồn vào một vị trí. */
function mix(item: Quiz): Quiz {
  let seed = 7;
  for (const c of item.q + item.why) seed = (seed * 31 + c.charCodeAt(0)) % 2147483647;
  const order = item.options.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    seed = (seed * 48271) % 2147483647;
    const j = seed % (i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  return { ...item, options: order.map((i) => item.options[i]), answer: order.indexOf(item.answer) };
}

export const LESSONS: Lesson[] = LESSON_GROUPS.flatMap((g) => g.slugs).map((slug) => {
  const lesson = written.get(slug);
  if (!lesson) throw new Error(`Thiếu bài ngữ pháp: ${slug}`);
  return { ...lesson, quiz: lesson.quiz.map(mix), extra: lesson.extra.map(mix) };
});
