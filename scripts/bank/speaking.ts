import { type NewQuestion, sourceNote } from "./base";

/** Ảnh nằm ở public/images. Audio đọc bài mẫu tạo bằng scripts/make-audio.py. */
const picture = (
  n: string, tag: string, difficulty: number, photo: { by: string; file: string }, sampleAnswer: string, explanation: string,
): NewQuestion => ({
  key: `sp-${n}`, part: "speaking_picture", status: "published",
  prompt: "Describe the picture in as much detail as you can.",
  imageUrl: `/images/mo-ta-${n}.jpg`, audioUrl: `/audio/sp-${n}.mp3`,
  tags: [tag], difficulty, sampleAnswer, explanation,
  sourceNote: `${sourceNote}. Ảnh: ${photo.by}, giấy phép CC0, https://commons.wikimedia.org/wiki/File:${photo.file}. Audio: giọng máy Kokoro (Apache 2.0)`,
});

export const speakingQuestions = [
  picture("02", "dining", 1, { by: "Jazmin Quaynor", file: "Two_men_at_coffee_shop_counter_(Unsplash).jpg" },
    "This picture was taken inside a coffee shop. There are two men behind the counter. The man on the right has a beard and is looking toward the camera, while the other man is looking down at something. Above them, there are two menu boards and a sign that says coffee. In the foreground, I can see some empty red chairs. It looks like a quiet time of day.",
    "Mở đầu bằng nơi chốn, tả hai người và vị trí của họ, rồi đến bảng thực đơn, ghế trống, và kết bằng một nhận xét."),
  picture("03", "shopping", 1, { by: "Clem Onojeghuo", file: "Guy_at_the_Market_(Unsplash).jpg" },
    "This is a picture of a man shopping for books. He is wearing a red hat, glasses, a scarf and a dark jacket, so it is probably cold. He is holding one book in his hand and reaching for another one. In front of him, there is a long table covered with many used books. I think this is an outdoor market, and he seems very interested in the books.",
    "Tả quần áo, hai hành động đang diễn ra (holding, reaching for), rồi suy đoán bằng probably, I think, seems."),
  picture("04", "travel", 2, { by: "Ryan Tang", file: "Train_to_catch_(Unsplash).jpg" },
    "This picture was taken at a train station. In the middle, a man in orange robes is walking along the platform. He is carrying some bags, and we can only see his back. On the right side, there is a long train with yellow and dark red stripes. In the background, there is a large curved window with yellow glass. The floor is shiny, and sunlight is coming into the station.",
    "Dùng cụm chỉ vị trí để tả lần lượt: in the middle, on the right side, in the background."),
  picture("05", "dining", 2, { by: "Tim Gouw", file: "Busy_people_at_a_coffee_shop_(Unsplash).jpg" },
    "This picture shows a coffee bar from above. Through the window, I can see three people sitting at a long wooden counter. The man on the left is writing something, and there are papers and a cup of coffee near him. The man on the right is typing on a laptop. Between them, a woman in a striped shirt is sitting back in her chair. Outside, the ground is covered with red bricks.",
    "Tả từng người từ trái sang phải với một hành động cho mỗi người, sau đó tả khung cảnh bên ngoài."),
  picture("06", "dining", 3, { by: "Nick Hillier", file: "Chatting_in_a_coffee_shop_(Unsplash).jpg" },
    "This is a busy restaurant with brick walls and large windows. In the foreground, several customers are sitting at tables and talking. One man is wearing a baseball cap. In the background, two men are standing near the window, and they might work here. A woman in a dark coat is standing with her back to us. Big round lamps are hanging from the ceiling. It looks like lunchtime.",
    "Ảnh đông người: nêu khung cảnh chung trước, rồi chọn ba, bốn chi tiết nổi bật thay vì cố tả tất cả."),
  picture("07", "travel", 2, { by: "Amos Bar-Zeev", file: "Waiting_For_The_Train_(Unsplash).jpg" },
    "In this picture, a man is standing on a train platform. He has short dark hair and is wearing a black coat. We can see him from behind, and he is looking to the left. In front of him, a train is moving very fast, so it looks blurry. I can see some lights inside the train. I think he is waiting for the train to stop because he wants to go to work.",
    "Ảnh ít chi tiết: tả kỹ người (tóc, áo, hướng nhìn), đoàn tàu, rồi thêm suy đoán có lý do với because."),
];
