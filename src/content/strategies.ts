import type { PartId } from "@/lib/taxonomy";

/** Cách làm từng Part. Tự soạn; một phần dựa trên tài liệu tự soạn do chủ dự án cung cấp. Chưa qua giáo viên duyệt. */
export type Strategy = { part: PartId; steps: string[]; traps: string[]; example?: { en: string; vi: string } };

export const STRATEGIES: Strategy[] = [
  {
    part: "listening_1",
    steps: ["Nhìn ảnh trước khi nghe: có ai, đang làm gì, có vật gì, ở đâu.", "Nghe từng câu và loại ngay câu có một chi tiết sai, dù phần còn lại đúng.", "Còn hai câu phân vân thì so động từ, vì sai thường nằm ở hành động."],
    traps: ["Đúng đồ vật nhưng sai hành động.", "Nhắc tới vật không có trong ảnh.", "Nhầm is wearing (đang mặc sẵn) với is putting on (đang mặc vào)."],
    example: { en: "The man is putting on a coat. / The man is wearing a coat.", vi: "Người đã mặc áo sẵn thì chỉ câu thứ hai đúng." },
  },
  {
    part: "listening_2",
    steps: ["Bắt từ đầu tiên của câu hỏi: who, when, where, why, how.", "Câu hỏi bắt đầu bằng từ để hỏi thì loại đáp án Yes hoặc No.", "Chấp nhận câu đáp gián tiếp, như “Để tôi kiểm tra lại”."],
    traps: ["Từ nghe giống nhau, như contract và contact.", "Lặp lại một từ trong câu hỏi nhưng không trả lời.", "Hỏi khi nào mà đáp nơi chốn."],
    example: { en: "When does the shipment leave? – It hasn't been scheduled yet.", vi: "Không nêu giờ, nhưng vẫn là câu đáp hợp lý." },
  },
  {
    part: "listening_3",
    steps: ["Đọc trước cả ba câu hỏi và ghi nhớ từ khóa.", "Nghe theo thứ tự câu hỏi, vì đáp án thường xuất hiện theo thứ tự đó.", "Câu hỏi về việc sắp làm: chú ý I'll, let me, I'm going to ở cuối bài.", "Câu có bảng biểu: ghép lời nói với bảng, đừng chờ nghe thẳng đáp án."],
    traps: ["Lấy việc của người nam làm đáp án cho người nữ.", "Thông tin được sửa lại ở câu sau.", "Từ có trong bài nhưng dùng cho ý khác."],
    example: { en: "move the meeting → reschedule an appointment", vi: "Đáp án đúng thường nói lại bằng từ khác." },
  },
  {
    part: "listening_4",
    steps: ["Đọc trước ba câu hỏi như Part 3.", "Câu đầu tiên thường cho biết ai nói, nói với ai và về việc gì.", "Nghe kỹ số điện thoại, giờ giấc và lời đề nghị ở cuối bài."],
    traps: ["Nhiều con số trong một bài, chỉ một số trả lời đúng câu hỏi.", "Hiểu từng chữ ở câu hỏi về ý người nói, thay vì hiểu theo tình huống."],
  },
  {
    part: "reading_5",
    steps: ["Nhìn bốn lựa chọn trước để biết câu hỏi gì.", "Cùng gốc từ: xét vị trí rồi chọn từ loại.", "Cùng một động từ: xét chủ ngữ, thì, chủ động hay bị động.", "Bốn nghĩa khác nhau: đọc cả câu và để ý từ đi kèm.", "Mỗi câu khoảng 20 giây, quá lâu thì chọn đại rồi đi tiếp."],
    traps: ["Tính từ có đuôi -ly như friendly, costly, timely.", "Danh từ có đuôi -al như proposal, approval.", "Although đi với mệnh đề, còn despite đi với danh từ."],
    example: { en: "Submit the form by Friday. / The office is open until six.", vi: "By là hạn chót, until là kéo dài đến." },
  },
  {
    part: "reading_6",
    steps: ["Đọc cả đoạn, không chỉ câu có chỗ trống.", "Chọn thì theo mạch thời gian của cả bài.", "Câu điền cả câu: thử đọc liền với câu trước và câu sau."],
    traps: ["Đáp án đúng ngữ pháp trong câu nhưng sai với đoạn văn.", "Bỏ qua từ nối và đại từ như this, they, however."],
  },
  {
    part: "reading_7",
    steps: ["Đọc tiêu đề, người gửi và ngày tháng trước.", "Đọc câu hỏi, tìm từ khóa hoặc cách nói khác của nó trong bài.", "Câu hỏi điều gì đúng hoặc không được nhắc tới: đối chiếu từng lựa chọn, làm sau cùng.", "Bài nhiều văn bản: tìm chi tiết chung giữa các bài, như ngày trong email và giá trong bảng.", "Trung bình khoảng một phút mỗi câu."],
    traps: ["Lựa chọn lặp lại từ trong bài nhưng sai ý.", "Từ đồng nghĩa: chọn nghĩa quen nhất thay vì nghĩa hợp với câu.", "Chỉ đọc một văn bản khi câu hỏi cần hai."],
  },
];
