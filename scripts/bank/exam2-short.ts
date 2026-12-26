import { p2 } from "./base";
import { photo } from "./part1";

/** Đề thứ hai: Part 1 và Part 2. Tự soạn, chưa qua giáo viên duyệt. */
export const exam2Part1 = [
  photo("11", "12", "Crew", "Desks_in_an_open_office_space_(Unsplash).jpg",
    ["He is closing a cabinet.", "He is typing on a laptop.", "He is watering a plant.", "He is moving a desk."], 1, "one_person", 1,
    "Người đàn ông đội mũ len đang gõ máy tính xách tay. Có cây ở góc ảnh nhưng không ai tưới cây."),
  photo("12", "13", "Artificial Photography", "Hangers_in_a_clothes_store_(Unsplash).jpg",
    ["Some shoes are lined up on a shelf.", "A shopper is trying on a coat.", "Clothes are being folded.", "Clothes are hanging on a rack."], 3, "things", 1,
    "Quần áo treo trên giá. Không có ai đang gấp đồ, và trong ảnh không có giày."),
  photo("13", "14", "Steven Hille", "Round_clock_brick_building_(Unsplash).jpg",
    ["A clock is attached to a building.", "A window is being painted.", "A man is repairing a clock.", "Bricks are piled on the ground."], 0, "things", 2,
    "Chiếc đồng hồ gắn trên tường nhà. Có cửa sổ và tường gạch, nhưng không ai sơn cửa hay sửa đồng hồ."),
  photo("14", "15", "Breather", "Large_meeting_room_(Unsplash).jpg",
    ["People are entering a conference room.", "The chairs have been stacked in a corner.", "Chairs have been placed around long tables.", "A screen is being lowered from the ceiling."], 2, "things", 2,
    "Ghế đặt quanh những chiếc bàn dài, phòng không có người. Ghế không bị xếp chồng."),
  photo("15", "16", "Joe Gardner", "Moniker_Warehouse,_San_Diego,_United_States_(Unsplash).jpg",
    ["A man is loading a truck.", "A man is seated on a motorbike.", "A man is closing a garage door.", "A man is climbing a tree."], 1, "one_person", 1,
    "Người đàn ông ngồi trên xe máy nhỏ, phía ngoài cửa lớn. Có xe tải và cây ở xa nhưng anh không làm gì với chúng."),
  photo("16", "17", "Alejandro Escamilla", "Two_people_meeting_with_iphone_and_ipad_(Unsplash).jpg",
    ["Someone is pouring a cup of coffee.", "A bag is hanging from a chair.", "Some glasses are being washed.", "Someone is writing in a notebook."], 3, "people_things", 2,
    "Một người đang cầm bút viết vào sổ. Chiếc túi nằm trên bàn, không treo trên ghế."),
];

export const exam2Part2 = [
  p2("p2-26", "Who left this umbrella by the door?", ["It might be Karen's.", "Yes, it's raining.", "Next to the elevator."], 0, ["wh_who"],
    "Hỏi của ai. (B) chỉ liên quan đến ô, (C) trả lời cho nơi chốn."),
  p2("p2-27", "When does the new store open?", ["On Baker Street.", "Not until October.", "I already closed it."], 1, ["wh_when"],
    "\"Not until October\" nghĩa là đến tháng Mười mới mở. (A) trả lời cho \"where\"."),
  p2("p2-28", "Where did you have your car repaired?", ["About two hundred dollars.", "Because the brakes were worn.", "At a garage near my office."], 2, ["wh_where"],
    "Hỏi nơi sửa xe. (A) trả lời giá tiền, (B) trả lời lý do."),
  p2("p2-29", "Would you like some help with those boxes?", ["A box of paper clips.", "Thanks, they're quite heavy.", "He was very helpful."], 1, ["request_offer"],
    "Lời đề nghị giúp. (B) nhận lời và nói lý do. (A) và (C) chỉ lặp lại từ."),
  p2("p2-30", "Why is the cafeteria closed today?", ["They're replacing the floor.", "A chicken sandwich.", "It's quite close to here."], 0, ["wh_why"],
    "Lý do: đang thay sàn. (C) dùng \"close\" với nghĩa \"gần\"."),
  p2("p2-31", "How long will the software update take?", ["Every Friday afternoon at three.", "On your computer, not mine.", "Less than an hour."], 2, ["wh_how"],
    "\"How long\" hỏi khoảng thời gian. (A) trả lời cho \"how often\"."),
  p2("p2-32", "You're not driving to the conference, are you?", ["The driver was twenty minutes late.", "No, I'm taking the train.", "It was a good conference."], 1, ["tag_question"],
    "Câu hỏi đuôi: \"No\" nghĩa là không lái xe, rồi nói cách đi khác."),
  p2("p2-33", "What should I wear to the awards dinner?", ["The invitation says formal.", "At the Grand Hotel.", "I'll have the fish, please."], 0, ["wh_what", "indirect_answer"],
    "Đáp gián tiếp: thiệp mời ghi trang phục trang trọng."),
  p2("p2-34", "Has the plumber been here yet?", ["He's coming at three.", "You'll need a pair of pliers.", "Yes, I hear it every morning, too."], 0, ["yes_no", "indirect_answer"],
    "\"Ba giờ anh ấy đến\" tức là chưa đến. (C) dùng \"hear\" đồng âm với \"here\"."),
  p2("p2-35", "Should I send the invoice by mail or e-mail?", ["Yes, you should.", "For three hundred dollars.", "E-mail is faster."], 2, ["choice_question"],
    "Câu hỏi chọn giữa hai cách nên không trả lời Yes/No."),
  p2("p2-36", "The copier isn't working again.", ["Two copies, please.", "Let's use the one upstairs.", "I work on weekends."], 1, ["statement"],
    "Câu trần thuật nêu sự cố, đáp án hợp lý là một giải pháp."),
  p2("p2-37", "Which train goes to the airport?", ["The one on platform nine.", "It's raining at the airport.", "By four thirty."], 0, ["wh_what"],
    "\"Which train\" hỏi chọn tàu nào, nên \"the one on platform nine\"."),
  p2("p2-38", "Didn't Marcus sign the lease yesterday?", ["At least twice a week, as far as I know.", "There's a sign by the gate.", "No, he wanted to read it again."], 2, ["negative_question"],
    "\"No\" kèm lý do chưa ký. (A) dùng \"least\" gần âm với \"lease\"."),
  p2("p2-39", "How many people signed up for the workshop?", ["In room twelve, on the second floor.", "Let me check the list.", "It lasts about two hours in total."], 1, ["wh_how", "indirect_answer"],
    "Người đáp chưa biết con số nên xem danh sách."),
  p2("p2-40", "Could you turn down the music?", ["Sorry, I didn't realize it was so loud.", "Turn left at the bank.", "She plays the piano."], 0, ["request_offer"],
    "Lời xin lỗi ngụ ý sẽ vặn nhỏ. (B) dùng \"turn\" với nghĩa rẽ."),
  p2("p2-41", "Who's going to replace Ms. Lund when she retires?", ["The tires were replaced.", "At the end of the year, I think.", "They haven't decided yet."], 2, ["wh_who", "indirect_answer"],
    "Chưa quyết định cũng là câu trả lời cho \"who\". (A) dùng \"tires\" gần âm với \"retires\"."),
  p2("p2-42", "Is there a pharmacy near here?", ["He's studying farming.", "Yes, just past the post office.", "I feel much better."], 1, ["yes_no"],
    "Chỉ đường đến nhà thuốc. (A) dùng \"farming\" gần âm với \"pharmacy\"."),
  p2("p2-43", "When did you last see the client?", ["She's an architect.", "At their head office.", "About a month ago."], 2, ["wh_when"],
    "Hỏi thời điểm. (B) trả lời cho nơi chốn."),
  p2("p2-44", "Why don't you take a break?", ["I just need to finish this page.", "It was broken last week.", "Take the second exit."], 0, ["request_offer", "indirect_answer"],
    "Từ chối khéo: còn phải làm xong trang này. (B) dùng \"broken\" gần âm với \"break\"."),
  p2("p2-45", "I'd like to change my appointment, please.", ["Here's your change, and have a nice day.", "A dental clinic.", "Sure, what day works for you?"], 2, ["statement"],
    "Nhân viên hỏi lại ngày mới. (A) dùng \"change\" với nghĩa tiền thừa."),
  p2("p2-46", "Do you want to eat outside or in here?", ["No, I didn't.", "It's a little cold, isn't it?", "The meal was delicious."], 1, ["choice_question", "indirect_answer"],
    "\"Hơi lạnh\" ngụ ý muốn ngồi trong nhà."),
  p2("p2-47", "Where can I hang my coat?", ["It's made of wool.", "There are hooks behind the door.", "Yes, it looks great on you."], 1, ["wh_where"],
    "Hỏi chỗ treo áo: móc ở sau cửa. (A) và (C) chỉ nói về chiếc áo."),
  p2("p2-48", "The marketing report is due on Thursday, isn't it?", ["He does, too.", "Yes, by noon.", "At the supermarket."], 1, ["tag_question"],
    "Xác nhận và thêm giờ. (C) dùng \"supermarket\" gần âm với \"marketing\"."),
  p2("p2-49", "What did you think of the apartment?", ["The kitchen was too small for us.", "On the fifth floor.", "She moved to another department."], 0, ["wh_what"],
    "Hỏi nhận xét. (C) dùng \"department\" gần âm với \"apartment\"."),
  p2("p2-50", "Haven't we met before?", ["We'll meet after lunch.", "Before nine o'clock.", "Yes, at the trade show in Milan."], 2, ["negative_question"],
    "Nhớ ra nơi từng gặp. (A) và (B) lặp lại \"meet\", \"before\" với ý khác."),
];

/** Nhãn bẫy; cách ghi giống scripts/bank/traps.ts. */
export const exam2ShortTraps = `
p1-11 a-aa
p1-12 oaa-
p1-13 -aao
p1-14 od-o
p1-15 a-aa
p1-16 ada-
p2-26 -lt
p2-27 t-s
p2-28 tt-
p2-29 r-s
p2-30 -lr
p2-31 tt-
p2-32 s-r
p2-33 -tl
p2-34 -ls
p2-35 yt-
p2-36 s-r
p2-37 -rt
p2-38 sr-
p2-39 t-t
p2-40 -rl
p2-41 st-
p2-42 s-l
p2-43 tt-
p2-44 -sr
p2-45 rl-
p2-46 y-l
p2-47 l-l
p2-48 s-s
p2-49 -ts
p2-50 rr-
`;
