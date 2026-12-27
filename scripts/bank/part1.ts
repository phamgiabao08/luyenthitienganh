import { PHOTO_CREDITS } from "../../src/content/photo-credits";
import { type NewQuestion, sourceNote } from "./base";

/** Bốn câu tả tranh chỉ được đọc lên. Đáp án và lời đọc hiện sau khi nộp bài. */
export const photo = (
  n: string, image: string, by: string, file: string, options: string[], correctIndex: number, tag: string, difficulty: number, explanation: string,
): NewQuestion => ({
  key: `p1-${n}`, part: "listening_1", status: "published",
  prompt: "Select the statement that best describes the picture.",
  options, correctIndex, tags: [tag], difficulty, explanation,
  imageUrl: `/images/mo-ta-${image}.jpg`, audioUrl: `/audio/p1-${n}.mp3`,
  sourceNote: `${sourceNote}. Ảnh: ${by}, giấy phép CC0, https://commons.wikimedia.org/wiki/File:${file}. Audio: giọng máy, nguồn ghi ở trang /nguon`,
});

/** Ảnh CC BY 2.0: tác giả lấy từ src/content/photo-credits.ts. */
export const creditedPhoto = (n: string, image: string, options: string[], correctIndex: number, tag: string, difficulty: number, explanation: string): NewQuestion => {
  const [author, , url] = PHOTO_CREDITS[image];
  return {
    ...photo(n, image, author, "", options, correctIndex, tag, difficulty, explanation),
    sourceNote: `${sourceNote}. Ảnh: ${author}, giấy phép CC BY 2.0, đã cắt và thu nhỏ, ${url}. Audio: giọng máy, nguồn ghi ở trang /nguon`,
  };
};

export const part1Questions = [
  photo("01", "03", "Clem Onojeghuo", "Guy_at_the_Market_(Unsplash).jpg",
    ["He is paying for a newspaper.", "He is taking off his scarf.", "He is holding a book.", "He is putting books into a bag."], 2, "one_person", 1,
    "Người đàn ông đang cầm một cuốn sách. Trong ảnh không có báo, túi, và khăn vẫn quàng trên cổ."),
  photo("02", "04", "Ryan Tang", "Train_to_catch_(Unsplash).jpg",
    ["A man is walking beside a train.", "A man is boarding a train.", "Some passengers are sitting on their luggage.", "A train is crossing a bridge."], 0, "one_person", 1,
    "Người đàn ông đi dọc sân ga, cạnh đoàn tàu. Ông không bước lên tàu (boarding)."),
  photo("03", "07", "Amos Bar-Zeev", "Waiting_For_The_Train_(Unsplash).jpg",
    ["He is opening a train door.", "He is looking at his phone.", "He is hanging up his coat.", "He is standing near a moving train."], 3, "one_person", 1,
    "Người đàn ông đứng, đoàn tàu phía trước đang chạy nên bị nhòe. Ông đang mặc áo khoác, không phải treo áo."),
  photo("04", "02", "Jazmin Quaynor", "Two_men_at_coffee_shop_counter_(Unsplash).jpg",
    ["They are shaking hands.", "Menu boards are hanging above the counter.", "All of the seats are occupied.", "One of the men is sweeping the floor."], 1, "people_things", 2,
    "Hai bảng thực đơn treo phía trên quầy. Các ghế phía trước đều trống, nên \"occupied\" (có người ngồi) là sai."),
  photo("05", "05", "Tim Gouw", "Busy_people_at_a_coffee_shop_(Unsplash).jpg",
    ["A man is working on a laptop computer.", "A waiter is carrying a tray.", "They are standing in line.", "Some people are washing the windows."], 0, "people_things", 1,
    "Người đàn ông bên phải đang gõ máy tính xách tay. Không có ai xếp hàng hay lau cửa sổ."),
  photo("06", "06", "Nick Hillier", "Chatting_in_a_coffee_shop_(Unsplash).jpg",
    ["The lights have been placed on the tables.", "The restaurant is empty.", "Customers are seated at tables.", "A cook is preparing a meal in the kitchen."], 2, "people_things", 1,
    "Khách đang ngồi ở các bàn. Đèn treo từ trần nhà, không đặt trên bàn."),
  photo("07", "08", "Camila Damásio", "Train_station_crowd_in_black_and_white_(Unsplash).jpg",
    ["People are getting out of a taxi.", "A woman is holding a child's hand.", "A child is sitting on a bench.", "The platform is being cleaned."], 1, "people_things", 1,
    "Người phụ nữ ở giữa dắt tay một đứa trẻ. Đứa trẻ đang đi, không ngồi."),
  photo("08", "09", "Alice Young", "Yellow_Gram_In_Dong_Ba_Market_(Unsplash).jpg",
    ["Fruit is being cut into pieces.", "Some bananas are hanging from a tree.", "A basket has been filled with vegetables.", "Some fruit has been placed on newspaper."], 3, "things", 2,
    "Chuối và xoài đặt trên giấy báo. \"Is being cut\" nghĩa là đang có người cắt, nhưng trong ảnh không có ai."),
  photo("09", "10", "Clem Onojeghuo", "Outside_Old_Spitalfields_Market_(Unsplash).jpg",
    ["Some people have gathered outside a building.", "A sign is being taken down.", "The windows are covered with curtains.", "Shoppers are pushing carts through an aisle."], 0, "people_things", 2,
    "Nhiều người ngồi và đứng bên ngoài tòa nhà có tường kính. Biển hiệu vẫn ở nguyên chỗ, không ai tháo xuống."),
  photo("10", "11", "Athena Lam", "Nighttime_Railroad_Station_(Unsplash).jpg",
    ["Passengers are waiting on a platform.", "A train is stopping at the station.", "Several railroad tracks run side by side.", "Workers are repairing a road."], 2, "things", 3,
    "Ảnh chỉ có nhiều đường ray chạy song song, không có hành khách, công nhân hay đoàn tàu đang dừng."),
];
