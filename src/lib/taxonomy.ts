/**
 * Phân loại câu hỏi: dạng bài (part), nhãn kiến thức, trạng thái duyệt.
 * Thêm nhãn mới: thêm một dòng vào `tags`, không cần đổi database.
 * Không đổi mã nhãn đã dùng, vì mã được lưu trong từng câu hỏi.
 */
export const PART_IDS = [
  "listening_1", "listening_2", "listening_3", "listening_4", "reading_5", "reading_6", "reading_7",
  "speaking_read", "speaking_picture", "speaking_questions", "speaking_information", "speaking_opinion",
  "writing_sentence", "writing_email", "writing_essay",
] as const;
export type PartId = (typeof PART_IDS)[number];
export type SpeakingPart = Extract<PartId, `speaking_${string}`>;
export type WritingPart = Extract<PartId, `writing_${string}`>;
export const isSpeaking = (part: PartId): part is SpeakingPart => part.startsWith("speaking_");
export const isWriting = (part: PartId): part is WritingPart => part.startsWith("writing_");

export const STATUSES = ["draft", "reviewed", "published", "hidden"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  draft: "Bản nháp",
  reviewed: "Đã duyệt",
  published: "Đang hiển thị",
  hidden: "Đã ẩn",
};

export const DIFFICULTY_LABEL: Record<number, string> = { 1: "Dễ", 2: "Trung bình", 3: "Khó" };

type Part = {
  slug: string;
  skill: string;
  name: string;
  summary: string;
  /** Số đáp án của câu trắc nghiệm; 0 nghĩa là bài nói hoặc viết. */
  optionCount: number;
  /** Số câu hỏi được đọc lên trong một bài nói; các câu này lưu ở `options`. */
  questionCount?: number;
  /** Nhiều câu hỏi chung một bài đọc hoặc bài nghe. */
  grouped?: boolean;
  promptLabel: string;
  promptHint: string;
  tags: Record<string, string>;
};

const COMPREHENSION_TAGS = {
  main_idea: "Ý chính, mục đích",
  detail: "Thông tin chi tiết",
  inference: "Suy luận",
  speaker_intent: "Ý người nói, người viết",
};
const LISTENING_TAGS = {
  ...COMPREHENSION_TAGS,
  place_role: "Địa điểm, nghề nghiệp",
  next_action: "Đề nghị, việc sẽ làm tiếp",
  graphic: "Kết hợp bảng biểu",
};

export const PARTS: Record<PartId, Part> = {
  listening_1: {
    slug: "listening-part-1",
    skill: "Listening",
    name: "Part 1: Mô tả tranh",
    summary: "Xem một bức ảnh, nghe bốn câu và chọn câu tả đúng nhất.",
    optionCount: 4,
    promptLabel: "Yêu cầu",
    promptHint: "Người học chỉ thấy ảnh. Bốn câu tả tranh chỉ được đọc lên trong audio.",
    tags: {
      one_person: "Tranh một người",
      people_things: "Tranh người và vật",
      things: "Tranh vật, cảnh",
    },
  },
  listening_2: {
    slug: "listening-part-2",
    skill: "Listening",
    name: "Part 2: Hỏi và đáp",
    summary: "Nghe một câu hỏi và chọn câu đáp phù hợp trong ba lựa chọn.",
    optionCount: 3,
    promptLabel: "Lời thoại câu hỏi",
    promptHint: "Người học không nhìn thấy lời thoại, chỉ nghe audio.",
    tags: {
      wh_who: "Who",
      wh_what: "What / Which",
      wh_when: "When",
      wh_where: "Where",
      wh_why: "Why",
      wh_how: "How",
      yes_no: "Câu hỏi Yes/No",
      tag_question: "Câu hỏi đuôi",
      negative_question: "Câu hỏi phủ định",
      choice_question: "Câu hỏi lựa chọn",
      request_offer: "Yêu cầu, đề nghị",
      statement: "Câu trần thuật",
      indirect_answer: "Đáp án gián tiếp",
    },
  },
  listening_3: {
    slug: "listening-part-3",
    skill: "Listening",
    name: "Part 3: Hội thoại",
    summary: "Nghe một đoạn hội thoại rồi trả lời ba câu hỏi in sẵn.",
    optionCount: 4,
    grouped: true,
    promptLabel: "Câu hỏi",
    promptHint: "Người học nhìn thấy câu hỏi và đáp án, nhưng không thấy lời thoại.",
    tags: LISTENING_TAGS,
  },
  listening_4: {
    slug: "listening-part-4",
    skill: "Listening",
    name: "Part 4: Bài nói ngắn",
    summary: "Nghe một người nói (thông báo, tin nhắn, bài phát biểu) rồi trả lời ba câu hỏi.",
    optionCount: 4,
    grouped: true,
    promptLabel: "Câu hỏi",
    promptHint: "Người học nhìn thấy câu hỏi và đáp án, nhưng không thấy lời bài nói.",
    tags: LISTENING_TAGS,
  },
  reading_5: {
    slug: "reading-part-5",
    skill: "Reading",
    name: "Part 5: Hoàn thành câu",
    summary: "Chọn từ hoặc cụm từ đúng để điền vào chỗ trống trong câu.",
    optionCount: 4,
    promptLabel: "Câu hỏi",
    promptHint: "Dùng ------- để đánh dấu chỗ trống.",
    tags: {
      word_form: "Từ loại",
      tense: "Thì của động từ",
      voice: "Chủ động, bị động",
      agreement: "Hòa hợp chủ ngữ, động từ",
      gerund_infinitive: "Danh động từ, động từ nguyên mẫu",
      participle: "Phân từ",
      preposition: "Giới từ",
      conjunction: "Liên từ",
      relative_clause: "Mệnh đề quan hệ",
      pronoun: "Đại từ",
      comparison: "So sánh",
      conditional: "Câu điều kiện",
      determiner: "Từ hạn định",
      vocabulary: "Từ vựng theo ngữ cảnh",
    },
  },
  reading_6: {
    slug: "reading-part-6",
    skill: "Reading",
    name: "Part 6: Hoàn thành đoạn văn",
    summary: "Điền từ, cụm từ hoặc cả câu vào bốn chỗ trống của một đoạn văn.",
    optionCount: 4,
    grouped: true,
    promptLabel: "Chỗ trống",
    promptHint: "Ghi số chỗ trống đúng như trong bài đọc, ví dụ: Chỗ trống (1).",
    tags: {
      word_form: "Từ loại, dạng từ",
      tense: "Thì của động từ",
      voice: "Chủ động, bị động",
      vocabulary: "Từ vựng theo ngữ cảnh",
      linking: "Từ nối ý",
      sentence_choice: "Chọn câu phù hợp",
    },
  },
  reading_7: {
    slug: "reading-part-7",
    skill: "Reading",
    name: "Part 7: Đọc hiểu",
    summary: "Đọc quảng cáo, email, tin nhắn, bài báo rồi trả lời câu hỏi.",
    optionCount: 4,
    grouped: true,
    promptLabel: "Câu hỏi",
    promptHint: "Câu hỏi về bài đọc bên trên.",
    tags: {
      ...COMPREHENSION_TAGS,
      not_true: "Đúng, sai, không được nhắc đến",
      vocabulary: "Nghĩa của từ trong bài",
      sentence_insertion: "Chèn câu vào bài",
      cross_reference: "Nối thông tin nhiều bài",
    },
  },
  speaking_read: {
    slug: "speaking-doc-to",
    skill: "Speaking",
    name: "Đọc to đoạn văn",
    summary: "Chuẩn bị 45 giây rồi đọc to một đoạn ngắn trong 45 giây. Chấm phát âm và ngữ điệu.",
    optionCount: 0,
    promptLabel: "Đoạn văn cần đọc",
    promptHint: "Khoảng 50 đến 65 từ, đủ đọc trong 45 giây.",
    tags: { announcement: "Thông báo", advertisement: "Quảng cáo", message: "Lời nhắn tự động", news: "Tin tức", introduction: "Giới thiệu người", tour: "Hướng dẫn tham quan" },
  },
  speaking_picture: {
    slug: "speaking-mo-ta-tranh",
    skill: "Speaking",
    name: "Mô tả tranh",
    summary: "Quan sát một bức ảnh rồi mô tả bằng lời trong thời gian quy định.",
    optionCount: 0,
    promptLabel: "Yêu cầu",
    promptHint: "Câu lệnh hiển thị cùng bức ảnh.",
    tags: {
      office: "Văn phòng",
      travel: "Du lịch, di chuyển",
      shopping: "Mua sắm",
      dining: "Ăn uống",
      outdoor: "Ngoài trời",
      worksite: "Nơi sản xuất, công trường",
    },
  },
  speaking_questions: {
    slug: "speaking-tra-loi-cau-hoi",
    skill: "Speaking",
    name: "Trả lời câu hỏi",
    summary: "Nghe ba câu hỏi về một chủ đề quen thuộc, trả lời ngay trong 15, 15 và 30 giây.",
    optionCount: 0,
    questionCount: 3,
    promptLabel: "Tình huống",
    promptHint: "Ví dụ: Imagine that a marketing firm is doing research about...",
    tags: { daily_life: "Đời sống", travel: "Du lịch", work_study: "Học tập, công việc", shopping: "Mua sắm" },
  },
  speaking_information: {
    slug: "speaking-dua-vao-thong-tin",
    skill: "Speaking",
    name: "Trả lời dựa trên thông tin",
    summary: "Đọc một lịch trình hoặc bảng thông tin trong 45 giây, rồi trả lời ba câu hỏi của người gọi.",
    optionCount: 0,
    questionCount: 3,
    promptLabel: "Bảng thông tin",
    promptHint: "Lịch trình, chương trình hoặc bảng giá; mỗi mục một dòng.",
    tags: { schedule: "Lịch sự kiện", itinerary: "Lịch công tác", course: "Lớp học, giá" },
  },
  speaking_opinion: {
    slug: "speaking-neu-y-kien",
    skill: "Speaking",
    name: "Nêu ý kiến",
    summary: "Chuẩn bị 45 giây rồi nói 60 giây về ý kiến của bạn, kèm lý do và ví dụ.",
    optionCount: 0,
    promptLabel: "Câu hỏi",
    promptHint: "Kết thúc bằng: Give reasons or examples to support your opinion.",
    tags: { work: "Công việc", education: "Giáo dục", technology: "Công nghệ", community: "Cộng đồng", travel: "Du lịch" },
  },
  writing_sentence: {
    slug: "writing-viet-cau-theo-tranh",
    skill: "Writing",
    name: "Viết câu theo tranh",
    summary: "Viết một câu tả bức tranh, dùng cả hai từ cho sẵn.",
    optionCount: 0,
    promptLabel: "Hai từ cho sẵn",
    promptHint: "Ngăn bằng dấu gạch chéo, ví dụ: walk / platform",
    tags: { verb_noun: "Động từ và danh từ", preposition: "Có giới từ", conjunction: "Có liên từ" },
  },
  writing_email: {
    slug: "writing-tra-loi-email",
    skill: "Writing",
    name: "Trả lời email",
    summary: "Đọc một email và viết thư trả lời đúng các yêu cầu của đề.",
    optionCount: 0,
    promptLabel: "Email và yêu cầu",
    promptHint: "Gồm nội dung email và phần Directions.",
    tags: {
      ask_information: "Hỏi thông tin",
      give_information: "Cung cấp thông tin",
      complaint: "Khiếu nại, xử lý sự cố",
      suggestion: "Đề xuất",
      scheduling: "Sắp xếp lịch",
    },
  },
  writing_essay: {
    slug: "writing-bai-luan",
    skill: "Writing",
    name: "Viết bài luận",
    summary: "Viết bài nêu ý kiến trong 30 phút, thường từ 300 từ trở lên.",
    optionCount: 0,
    promptLabel: "Câu hỏi",
    promptHint: "Kết thúc bằng: Give reasons or examples to support your opinion.",
    tags: { work: "Công việc", education: "Giáo dục", technology: "Công nghệ", community: "Cộng đồng", life: "Đời sống" },
  },
};

/** Dạng bài mà câu hỏi và đáp án chỉ được đọc lên, không in ra. */
export const isAudioOnly = (part: PartId) => part === "listening_1" || part === "listening_2";
/** Dạng bài có ảnh đề bài. */
export const hasPicture = (part: PartId) => part === "listening_1" || part === "speaking_picture" || part === "writing_sentence";

export function partFromSlug(slug: string): PartId | undefined {
  return PART_IDS.find((id) => PARTS[id].slug === slug);
}

export function tagLabel(part: PartId, tag: string) {
  return PARTS[part].tags[tag] ?? tag;
}
