/**
 * Lời người dẫn trong phòng thi nghe: hướng dẫn từng Part, số câu, lời giới thiệu bài nghe.
 * Tự soạn theo trình tự của đề mẫu ETS và hướng dẫn thi trên máy của IIG (nguồn ở trang /nguon), không chép lời của họ.
 * Đổi lời nào thì xóa file mp3 tương ứng rồi tạo lại audio.
 */
/** Người dẫn dùng giọng riêng, không trùng giọng nào trong bài nghe. */
export const NARRATOR = "am_fenrir";

export type DirectedPart = "listening_1" | "listening_2" | "listening_3" | "listening_4";
type Direction = { say: { text: string; pause: number; voice?: string }[]; en: string; vi: string };

const say = (text: string, pause = 0.6) => ({ text, pause });

export const EXAMPLE = {
  image: "/images/chu-de/hang-ngay.webp",
  options: ["Some coffee is being poured.", "A cup is sitting on a saucer.", "A computer is being repaired.", "Some cups are stacked on a shelf."],
  answer: 1,
};

export const DIRECTION_SCRIPT: Record<DirectedPart, Direction> = {
  listening_1: {
    en: "You will see a picture and hear four short statements about it. The statements are not shown on the screen, and you will hear them only once. Choose the statement that describes the picture best.",
    vi: "Bạn nhìn một bức ảnh và nghe bốn câu ngắn về ảnh đó. Các câu không hiện trên màn hình và chỉ đọc một lần. Chọn câu tả đúng ảnh nhất.",
    say: [
      say("This is the listening test. It shows how well you understand spoken English.", 0.5),
      say("There are four parts, and you will hear directions before each part. The recording moves on by itself, so choose each answer on the screen before the next question begins.", 1.2),
      say("Part one. Directions.", 0.7),
      say("For each question in this part, you will see a picture on the screen and hear four short statements about it.", 0.5),
      say("The statements are not shown on the screen, and you will hear them only once. Choose the statement that describes the picture best.", 0.8),
      say("Look at the example on the screen.", 3),
      say("Now listen to the four statements.", 0.8),
      ...EXAMPLE.options.map((option, i) => ({ text: `${"ABCD"[i]}. ${option}`, pause: 0.7, voice: "af_heart" })),
      say("Statement B, a cup is sitting on a saucer, describes the picture best, so you should choose answer B.", 1),
      say("Now part one will begin.", 1.5),
    ],
  },
  listening_2: {
    en: "You will hear a question or a statement, and then three responses. They are not shown on the screen, and you will hear them only once. Choose the best response.",
    vi: "Bạn nghe một câu hỏi hoặc câu nói, rồi ba câu đáp. Tất cả không hiện trên màn hình và chỉ đọc một lần. Chọn câu đáp hợp nhất.",
    say: [
      say("Part two. Directions.", 0.7),
      say("You will hear a question or a statement, and then three responses, all spoken in English.", 0.5),
      say("They are not shown on the screen, and you will hear them only once. Choose the best response: A, B, or C.", 1),
      say("Now let us begin with question number seven.", 1.5),
    ],
  },
  listening_3: {
    en: "You will hear conversations between two or more people, and then answer three questions about each one. The conversations are not shown on the screen, and you will hear them only once.",
    vi: "Bạn nghe các đoạn hội thoại giữa hai người trở lên, rồi trả lời ba câu hỏi cho mỗi đoạn. Lời thoại không hiện trên màn hình và chỉ phát một lần.",
    say: [
      say("Part three. Directions.", 0.7),
      say("You will hear some conversations between two or more people. After each conversation, you will answer three questions about what the speakers say.", 0.5),
      say("Choose the best answer to each question: A, B, C, or D. You will have a short time to read the questions first.", 0.5),
      say("The conversations are not shown on the screen, and you will hear them only once.", 1.5),
    ],
  },
  listening_4: {
    en: "You will hear talks given by one speaker, and then answer three questions about each one. The talks are not shown on the screen, and you will hear them only once.",
    vi: "Bạn nghe các bài nói của một người, rồi trả lời ba câu hỏi cho mỗi bài. Lời bài nói không hiện trên màn hình và chỉ phát một lần.",
    say: [
      say("Part four. Directions.", 0.7),
      say("You will hear some talks given by one speaker. After each talk, you will answer three questions about what the speaker says.", 0.5),
      say("Choose the best answer to each question: A, B, C, or D. You will have a short time to read the questions first.", 0.5),
      say("The talks are not shown on the screen, and you will hear them only once.", 1.5),
    ],
  },
};
export const END_SCRIPT = "This is the end of the listening test.";
export const SOUND_CHECK = "This is a sound check. If you can hear this voice clearly, you are ready to begin.";

/** Loại bài nói ở Part 4, theo số bài. */
const TALKS: Record<string, number[]> = {
  "announcement": [1, 6, 11, 17, 24, 28, 31, 40, 42, 51, 59, 60, 67, 70, 86, 91, 101, 106, 111, 118, 124, 129, 133, 136, 143, 144, 152, 159, 163, 169, 172, 179, 182, 192, 200, 202, 210, 212, 218, 220, 222],
  "telephone message": [2, 12, 22, 30, 32, 41, 52, 62, 68, 72, 78, 84, 92, 105, 112, 120, 121, 131, 141, 151, 161, 171, 181, 191, 201, 211, 221],
  "excerpt from a meeting": [3, 8, 15, 26, 34, 46, 54, 66, 74, 80, 82, 90, 96, 100, 104, 110, 115, 130, 134, 140, 147, 150, 156, 160, 166, 170, 174, 180, 184, 189, 194, 199, 204, 209, 214, 219, 224, 229],
  "speech": [5, 18, 29, 38, 55, 71, 76, 88, 98, 108, 128, 138, 146, 148, 153, 167, 188, 198, 208, 228],
  "broadcast": [7, 16, 23, 35, 37, 50, 57, 75, 102, 114, 132, 142],
  "advertisement": [9, 27, 43, 53, 63, 73, 87, 97, 107, 116, 125, 135, 145, 155, 165, 173, 183, 193, 203, 213, 223],
  "talk": [10, 13, 20, 21, 33, 36, 39, 44, 48, 49, 58, 61, 64, 69, 77, 79, 83, 89, 93, 94, 99, 109, 113, 117, 119, 123, 126, 137, 139, 149, 154, 157, 164, 168, 175, 177, 185, 187, 190, 195, 197, 205, 207, 215, 217, 225, 227, 230],
  "news report": [14, 45, 65, 85, 95, 127, 162, 176, 186, 196, 206, 216, 226],
  "recorded message": [4, 19, 25, 47, 56, 81, 103],
  "podcast": [122, 178],
  "introduction": [158],
};
/** Loại bảng biểu đi kèm bài nghe. */
const GRAPHICS: Record<string, string[]> = {
  "schedule": ["p3-09", "p3-18", "p3-51", "p3-63", "p3-77", "p3-78", "p3-104", "p3-115", "p3-129", "p3-141", "p3-142", "p3-153", "p3-181", "p3-192", "p3-194", "p3-207", "p3-259", "p4-06", "p4-17", "p4-40", "p4-60", "p4-89", "p4-129", "p4-159", "p4-169", "p4-179", "p3-11", "p4-01", "p3-20", "p3-29"],
  "directory": ["p3-12", "p3-102", "p3-127", "p3-155", "p3-219", "p3-246", "p3-298", "p4-109", "p4-11"],
  "seating chart": ["p3-24", "p3-52"],
  "price list": ["p3-36", "p3-50", "p3-103", "p3-114", "p3-140", "p3-154", "p3-167", "p3-168", "p3-180", "p3-193", "p3-232", "p3-233", "p3-247", "p3-258", "p3-273", "p3-284", "p3-285", "p3-297", "p3-299", "p4-50", "p4-120"],
  "list": ["p3-62", "p3-64", "p3-76", "p3-89", "p3-101", "p3-116", "p3-156", "p3-166", "p3-169", "p3-195", "p3-206", "p3-208", "p3-234", "p3-245", "p3-260", "p3-271", "p4-39", "p4-49", "p4-59", "p4-70", "p4-79", "p4-99", "p4-119", "p4-139", "p4-149", "p4-190", "p4-200", "p4-210", "p4-220", "p3-32", "p4-25"],
  "menu": ["p3-88", "p3-128"],
  "survey": ["p3-90"],
  "invoice": ["p3-117", "p3-130", "p3-220"],
  "map": ["p3-143", "p3-182", "p3-221", "p4-69", "p4-230"],
  "sign": ["p3-179"],
  "chart": ["p3-272", "p4-26", "p4-80", "p4-90", "p4-100", "p4-110", "p4-130", "p4-140", "p4-150", "p4-160", "p4-170", "p4-180", "p4-189", "p4-199", "p4-209", "p4-219", "p4-229"],
  "weather forecast": ["p3-286"],
};
const invert = <T extends string | number>(lists: Record<string, T[]>) => new Map(Object.entries(lists).flatMap(([kind, keys]) => keys.map((key) => [key, kind] as const)));
const talkOf = invert(TALKS);
const graphicOf = invert(GRAPHICS);
/** Hội thoại ba người. */
const THREE_SPEAKERS = new Set([8, 17, 26, 33, 39, 47, 60, 73, 86, 98, 112, 125, 137, 150, 162, 175, 188, 202, 215, 229, 241, 254, 267, 280, 293]);

/** Cách người dẫn gọi tên một bài nghe, ví dụ "conversation and schedule". `key` là mã bài như p3-09. */
export function passageKind(key: string) {
  const [part, number] = [key.slice(0, 2), Number(key.slice(3))];
  const kind = part === "p3" ? (THREE_SPEAKERS.has(number) ? "conversation with three speakers" : "conversation") : talkOf.get(number) ?? "talk";
  const graphic = graphicOf.get(key);
  return graphic ? `${kind} and ${graphic}` : kind;
}

const DIR = "/audio/dan";
export const directionAudio = (part: DirectedPart) => `${DIR}/${part.replace("listening_", "part-")}.mp3`;
export const endAudio = `${DIR}/het-bai.mp3`;
export const soundCheckAudio = `${DIR}/thu-loa.mp3`;
export const numberAudio = (number: number) => `${DIR}/so-${number}.mp3`;
export const pictureNumberAudio = (number: number) => `${DIR}/anh-${number}.mp3`;
export const introAudio = (first: number, kind: string) => `${DIR}/bai-${first}-${kind.replaceAll(" ", "-")}.mp3`;
/** Câu hỏi thứ `index` (từ 0) của một bài nghe Part 3, 4. */
export const spokenQuestionAudio = (key: string, index: number) => `/audio/cau-hoi/${key}-${index + 1}.mp3`;
