import { type PartId, PARTS } from "./taxonomy";

/**
 * Nhận xét cho từng dạng câu làm chưa tốt: vì sao hay sai, sửa thế nào, học bài nào.
 * Soạn sẵn theo nhãn câu hỏi, không dùng AI. Chưa qua giáo viên duyệt.
 */
export type Advice = { why: string; fix: string; lessons?: string[]; links?: { href: string; label: string }[] };

const DICTATION = (part: 3 | 4) => ({ href: `/chep-chinh-ta#part-${part}`, label: "Chép chính tả" });
const WORDS = { href: "/tu-vung", label: "Học từ vựng" };

const WORD_FORM: Advice = {
  why: "Chọn theo nghĩa mà chưa xét chỗ trống cần danh từ, động từ, tính từ hay trạng từ.",
  fix: "Nhìn từ đứng ngay trước và ngay sau chỗ trống trước khi dịch. Sau a, the là danh từ; trước danh từ là tính từ; bổ nghĩa cho động từ là trạng từ.",
  lessons: ["tu-loai", "tinh-tu-trang-tu"],
};
const TENSE: Advice = {
  why: "Bỏ qua mốc thời gian, hoặc nhầm quá khứ đơn với hiện tại hoàn thành.",
  fix: "Tìm dấu hiệu thời gian trước, như every week, last month, since, by the time, rồi mới chọn thì.",
  lessons: ["thi-qua-khu", "thi-hoan-thanh"],
};
const VOICE: Advice = {
  why: "Chưa xét chủ ngữ tự làm việc đó hay được người khác làm.",
  fix: "Hỏi: chủ ngữ có tự làm hành động này không? Không thì dùng be + quá khứ phân từ. Sau chỗ trống có tân ngữ thì thường là chủ động.",
  lessons: ["bi-dong"],
};
const QUESTION_WORD = (word: string, expect: string): Advice => ({
  why: `Nghe lỡ từ để hỏi ở đầu câu nên chọn sai loại thông tin.`,
  fix: `Bắt cho được từ đầu tiên. Nghe ${word} thì chờ ${expect}, và loại ngay câu Yes hoặc No.`,
  lessons: ["cau-hoi"],
});

/** Lời khuyên dùng chung cho cả bài nghe và bài đọc hiểu. */
const LISTEN_LONG = (part: 3 | 4): Record<string, Advice> => ({
  main_idea: {
    why: "Chờ một câu nói thẳng chủ đề, trong khi bài thường chỉ cho biết qua hai câu đầu.",
    fix: "Dồn sức nghe hai câu đầu, rồi chọn ý bao trùm cả bài. Lựa chọn chỉ đúng với một chi tiết nhỏ là sai.",
    links: [DICTATION(part)],
  },
  detail: {
    why: "Chưa kịp đọc câu hỏi nên không biết phải đợi thông tin gì, hoặc chọn theo từ nghe quen.",
    fix: "Đọc cả ba câu hỏi trước khi bài bắt đầu và gạch từ khóa. Đáp án thường nói lại bằng từ khác, nên nghe ý thay vì nghe từ.",
    links: [DICTATION(part)],
  },
  inference: {
    why: "Chọn điều nghe hợp lý nhưng trong bài không có bằng chứng.",
    fix: "Với mỗi lựa chọn, tự hỏi câu nào trong bài cho biết điều đó. Không chỉ ra được thì loại.",
    links: [DICTATION(part)],
  },
  speaker_intent: {
    why: "Dịch từng chữ của câu được trích, thay vì hiểu theo tình huống.",
    fix: "Nghe câu ngay trước câu được trích, vì người nói đang phản ứng với câu đó. Lựa chọn dịch sát từng chữ thường là bẫy.",
    links: [DICTATION(part)],
  },
  place_role: {
    why: "Đoán nơi chốn hay nghề nghiệp từ một từ duy nhất.",
    fix: "Gom ít nhất hai từ cùng chủ đề rồi mới chọn. Ví dụ prescription và pharmacist cho biết đó là nhà thuốc.",
    links: [WORDS],
  },
  next_action: {
    why: "Mất tập trung ở cuối bài, đúng chỗ người nói nêu đề nghị hoặc việc sắp làm.",
    fix: "Giữ sức cho câu cuối. Chú ý I'll, let me, could you, why don't we: đáp án thường đến ngay sau đó.",
    links: [{ href: "/ngu-phap/thi-tuong-lai", label: "Bài học: Nói về tương lai" }, DICTATION(part)],
  },
  graphic: {
    why: "Chờ nghe thẳng đáp án, trong khi bài nghe chỉ cho một nửa thông tin.",
    fix: "Xem bảng trước khi nghe. Các lựa chọn là một cột trong bảng, vậy bài nghe sẽ nhắc đến cột còn lại.",
  },
});

const ADVICE: Partial<Record<PartId, Record<string, Advice>>> = {
  listening_1: {
    one_person: {
      why: "Nghe đúng tên đồ vật rồi chọn luôn mà chưa kiểm tra hành động.",
      fix: "Nghe kỹ động từ. Phân biệt is wearing (đang mặc sẵn) với is putting on (đang mặc vào).",
      lessons: ["thi-hien-tai"],
    },
    people_things: {
      why: "Ảnh có nhiều thứ nên dễ chọn câu nhắc đúng vật nhưng sai người hoặc sai việc.",
      fix: "Trước khi nghe, đếm nhanh có ai, đang làm gì, vật gì ở đâu. Một chi tiết sai là loại cả câu.",
      lessons: ["thi-hien-tai", "gioi-tu"],
    },
    things: {
      why: "Nhầm has been placed (đã đặt sẵn) với is being placed (đang có người đặt).",
      fix: "Ảnh không có người thì loại các câu có is being, trừ is being displayed. Để ý giới từ chỉ vị trí.",
      lessons: ["bi-dong", "gioi-tu"],
    },
  },
  listening_2: {
    wh_who: QUESTION_WORD("who", "tên người, chức vụ hoặc phòng ban"),
    wh_what: QUESTION_WORD("what hoặc which", "đúng loại thông tin theo danh từ đi ngay sau nó"),
    wh_when: QUESTION_WORD("when", "thời điểm"),
    wh_where: QUESTION_WORD("where", "nơi chốn, đôi khi là tên người đang giữ món đồ"),
    wh_why: QUESTION_WORD("why", "lý do; câu đáp không nhất thiết có because"),
    wh_how: QUESTION_WORD("how", "cách làm; how much, how long, how often thì chờ con số"),
    yes_no: {
      why: "Chỉ đợi Yes hoặc No, nên bỏ qua câu trả lời thẳng vào ý.",
      fix: "Nghe động từ chính của câu hỏi. Câu bắt đầu bằng Yes vẫn sai nếu phần sau không liên quan.",
      lessons: ["cau-hoi"],
    },
    tag_question: {
      why: "Bị phần đuôi như isn't it, didn't they làm rối.",
      fix: "Bỏ qua phần đuôi và coi như câu hỏi Yes/No bình thường: việc đó có thì Yes, không thì No.",
      lessons: ["cau-hoi"],
    },
    negative_question: {
      why: "Dịch Didn't you… theo kiểu tiếng Việt nên trả lời ngược.",
      fix: "Bỏ chữ not đi rồi trả lời: việc đó có xảy ra thì Yes, không xảy ra thì No.",
      lessons: ["cau-hoi"],
    },
    choice_question: {
      why: "Nghe được một trong hai lựa chọn rồi chọn câu lặp lại từ đó.",
      fix: "Nhớ cả hai vế quanh chữ or. Đáp án có thể là một trong hai, cả hai, hoặc không cái nào. Yes và No thường sai.",
      lessons: ["cau-hoi"],
    },
    request_offer: {
      why: "Nghĩ câu đáp phải có Yes, trong khi nhận lời hay từ chối có nhiều cách nói.",
      fix: "Học thuộc cụm hay gặp: Sure, I'd be glad to, No problem, I'm afraid… Hỏi lại một chi tiết cũng là cách nhận lời.",
      lessons: ["dong-tu-khuyet-thieu"],
    },
    statement: {
      why: "Câu không phải câu hỏi nên không biết phải chờ gì.",
      fix: "Hỏi: người nói muốn gì, than phiền, báo tin hay nhờ giúp? Chọn câu đáp lại đúng ý đó.",
    },
    indirect_answer: {
      why: "Loại nhầm câu đúng vì nó không trả lời thẳng.",
      fix: "Chấp nhận câu như Let me check, Ask Maria, It hasn't been decided. Nên loại hai câu chắc chắn sai trước.",
    },
  },
  listening_3: LISTEN_LONG(3),
  listening_4: LISTEN_LONG(4),
  reading_5: {
    word_form: WORD_FORM, tense: TENSE, voice: VOICE,
    agreement: {
      why: "Chia động từ theo danh từ đứng gần nhất, không phải theo chủ ngữ thật.",
      fix: "Gạch bỏ cụm nằm giữa, như of the reports, along with…, rồi mới tìm chủ ngữ chính.",
      lessons: ["hoa-hop-chu-vi"],
    },
    gerund_infinitive: {
      why: "Chưa nhớ động từ nào đi với V-ing, động từ nào đi với to V.",
      fix: "Học theo nhóm: enjoy, avoid, consider + V-ing; plan, decide, hope + to V. Sau giới từ luôn là V-ing.",
      lessons: ["ving-to-v", "nho-nguoi-khac"],
    },
    participle: {
      why: "Lẫn đuôi -ing với đuôi -ed.",
      fix: "Vật gây ra cảm giác hoặc tự làm: -ing. Người cảm thấy hoặc vật bị tác động: -ed.",
      lessons: ["phan-tu", "rut-gon-cau"],
    },
    preposition: {
      why: "Đoán giới từ theo cách nói tiếng Việt.",
      fix: "Học cả cụm chứ không học từng từ, như responsible for, in charge of. Nhớ by là hạn chót, until là kéo dài đến.",
      lessons: ["gioi-tu", "gioi-tu-ket-hop"], links: [{ href: "/tu-vung#cum-tu", label: "Học cụm từ hay gặp" }],
    },
    conjunction: {
      why: "Chọn đúng nghĩa nhưng sai cấu trúc phía sau.",
      fix: "Sau chỗ trống có chủ ngữ và động từ: because, although, while. Chỉ có cụm danh từ: because of, despite, during.",
      lessons: ["lien-tu", "menh-de-thoi-gian-muc-dich"],
    },
    relative_clause: {
      why: "Chưa xác định từ đứng trước là người hay vật, và chỗ trống làm chủ ngữ hay sở hữu.",
      fix: "Người dùng who, vật dùng which, sở hữu dùng whose. Sau dấu phẩy không dùng that.",
      lessons: ["menh-de-quan-he"],
    },
    pronoun: {
      why: "Lẫn các dạng như they, them, their, theirs, themselves.",
      fix: "Xét vị trí: trước động từ dùng they, sau động từ dùng them, trước danh từ dùng their, đứng một mình dùng theirs.",
      lessons: ["dai-tu"],
    },
    comparison: {
      why: "Bỏ sót dấu hiệu so sánh trong câu.",
      fix: "Thấy than thì dùng so sánh hơn; thấy the và phạm vi như of all, in the city thì dùng so sánh nhất; giữa as … as là dạng gốc.",
      lessons: ["so-sanh"],
    },
    conditional: {
      why: "Hai vế của câu if không khớp thì.",
      fix: "Nhớ ba cặp: hiện tại đi với will; quá khứ đơn đi với would; had + quá khứ phân từ đi với would have.",
      lessons: ["cau-dieu-kien", "dao-ngu"],
    },
    determiner: {
      why: "Chưa xét danh từ phía sau là số ít, số nhiều hay không đếm được.",
      fix: "Each, every đi với số ít; many, several đi với số nhiều; much, little đi với danh từ không đếm được.",
      lessons: ["danh-tu-mao-tu", "luong-tu"],
    },
    vocabulary: {
      why: "Bốn lựa chọn đều đúng ngữ pháp, nên phải biết nghĩa và từ hay đi kèm.",
      fix: "Học mỗi ngày 10 từ kèm cụm, như meet a deadline, place an order. Ghi lại từ vừa sai cùng cả câu.",
      links: [WORDS, { href: "/tu-vung/de-nham", label: "Các cặp từ dễ nhầm" }],
    },
  },
  reading_6: {
    word_form: WORD_FORM, voice: VOICE,
    tense: { ...TENSE, why: "Chỉ xem câu có chỗ trống, trong khi mốc thời gian nằm ở câu khác.", fix: "Xem ngày tháng của bài và thì của các câu xung quanh rồi mới chọn." },
    vocabulary: {
      why: "Từ được chọn hợp với một câu nhưng không hợp với cả đoạn.",
      fix: "Đọc thêm câu trước và câu sau, tìm từ cùng chủ đề đã xuất hiện trong đoạn.",
      links: [WORDS],
    },
    linking: {
      why: "Chưa xác định hai câu nối nhau theo quan hệ gì.",
      fix: "Che từ nối đi, tự hỏi câu sau là kết quả, trái ngược hay bổ sung. Rồi mới chọn therefore, however hay in addition.",
      lessons: ["tu-noi"],
    },
    sentence_choice: {
      why: "Chọn câu cùng chủ đề nhưng không ăn khớp với câu liền trước và liền sau.",
      fix: "Để ý this, these, it, they: chúng phải chỉ được vào một thứ vừa nhắc. Đọc liền ba câu để thử.",
    },
  },
  reading_7: {
    main_idea: {
      why: "Chọn một chi tiết có thật trong bài nhưng không phải mục đích của cả bài.",
      fix: "Đọc tiêu đề, dòng Subject và đoạn đầu. Chọn ý bao trùm được mọi đoạn.",
    },
    detail: {
      why: "Thấy từ giống trong bài là chọn, chưa đọc hết câu chứa nó.",
      fix: "Tìm từ khóa của câu hỏi trong bài, đọc trọn câu đó, rồi chọn lựa chọn cùng ý. Đáp án đúng thường dùng từ khác.",
    },
    inference: {
      why: "Suy đoán theo kinh nghiệm thay vì theo bài.",
      fix: "Tìm một câu làm bằng chứng cho lựa chọn của bạn. Không tìm được thì đổi lựa chọn.",
    },
    speaker_intent: {
      why: "Dịch từng chữ câu nhắn tin được trích.",
      fix: "Đọc tin nhắn ngay trước đó để biết người viết đang đáp lại điều gì.",
    },
    not_true: {
      why: "Dừng lại ở lựa chọn đầu tiên trông có vẻ đúng, chưa đối chiếu đủ bốn.",
      fix: "Đối chiếu từng lựa chọn với bài và đánh dấu câu đã tìm thấy. Dạng này tốn thời gian, nên làm sau cùng.",
    },
    vocabulary: {
      why: "Chọn nghĩa quen nhất của từ.",
      fix: "Thay từng lựa chọn vào đúng câu trong bài. Câu nào giữ nguyên ý thì chọn.",
      links: [WORDS],
    },
    sentence_insertion: {
      why: "Chưa để ý các từ nối câu mới với câu trước nó.",
      fix: "Tìm this, it, they, however, also trong câu cần chèn. Vị trí đúng là ngay sau thứ mà các từ đó nhắc đến.",
    },
    cross_reference: {
      why: "Chỉ đọc một văn bản, trong khi đáp án phải ghép từ hai văn bản.",
      fix: "Tìm chi tiết chung giữa các bài, như ngày trong email và giá trong bảng. Thấy câu hỏi về giá, ngày hay tên thì kiểm tra cả hai bài.",
    },
  },
};

/** Lời khuyên cho một nhãn, hoặc null nếu chưa soạn. */
export const adviceFor = (part: PartId, tag: string): Advice | null => ADVICE[part]?.[tag] ?? null;

/** Trang cách làm của phần đó. */
export const strategyHref = (part: PartId) => `/chien-thuat#part-${part.at(-1)}`;

export type Step = { title: string; detail: string; href: string; button: string };
type Weakness = { part: PartId; tag: string; right: number; total: number };

/** Ba việc nên làm ngay sau bài thi, việc đáng làm nhất trước. */
export function nextSteps({ weakest, parts, blank, wrong, lessonTitle }: {
  weakest: Weakness[]; parts: { id: PartId; right: number; total: number }[];
  /** Số câu bỏ trống và số câu chưa đúng, kể cả câu bỏ trống. */ blank: number; wrong: number;
  lessonTitle: (slug: string) => string | undefined;
}): Step[] {
  if (!wrong) return [];
  const steps: Step[] = [];
  const total = parts.reduce((n, p) => n + p.total, 0);
  const lost = [...parts].sort((a, b) => (b.total - b.right) - (a.total - a.right))[0];
  if (blank >= total / 10) {
    const part = parts.at(-1)!.id;
    steps.push({ title: "Đừng để trống câu nào", detail: `Bài này có ${blank} câu chưa chọn. TOEIC không trừ điểm câu sai, nên hết giờ thì cứ chọn đại. Xem cách chia thời gian cho từng phần.`, href: strategyHref(part), button: "Xem cách làm" });
  }
  for (const w of weakest) {
    const slug = adviceFor(w.part, w.tag)?.lessons?.[0];
    const title = slug && lessonTitle(slug);
    if (!title) continue;
    steps.push({ title: `Học bài “${title}”`, detail: `Bạn đúng ${w.right} trên ${w.total} câu dạng ${PARTS[w.part].tags[w.tag]}. Học bài này trước rồi hãy luyện thêm câu.`, href: `/ngu-phap/${slug}`, button: "Mở bài học" });
    break;
  }
  steps.push({ title: `Luyện ${PARTS[lost.id].name}`, detail: `Đây là phần bạn mất nhiều câu nhất: ${lost.total - lost.right} trên ${lost.total} câu.`, href: `/luyen-tap/${PARTS[lost.id].slug}`, button: "Vào luyện" });
  steps.push({ title: "Làm lại các câu vừa sai", detail: `${wrong} câu chưa đúng đã nằm trong sổ lỗi sai. Làm đúng lại câu nào, câu đó tự ra khỏi sổ.`, href: "/so-loi-sai", button: "Mở sổ lỗi sai" });
  return steps.slice(0, 3);
}
