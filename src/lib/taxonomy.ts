/**
 * Phân loại câu hỏi: dạng bài (part), nhãn kiến thức, trạng thái duyệt.
 * Thêm nhãn mới: thêm một dòng vào `tags`, không cần đổi database.
 * Không đổi mã nhãn đã dùng, vì mã được lưu trong từng câu hỏi.
 */
export const PART_IDS = ["listening_2", "reading_5", "speaking_picture", "writing_email"] as const;
export type PartId = (typeof PART_IDS)[number];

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
  promptLabel: string;
  promptHint: string;
  tags: Record<string, string>;
};

export const PARTS: Record<PartId, Part> = {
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
};

export function partFromSlug(slug: string): PartId | undefined {
  return PART_IDS.find((id) => PARTS[id].slug === slug);
}

export function tagLabel(part: PartId, tag: string) {
  return PARTS[part].tags[tag] ?? tag;
}
