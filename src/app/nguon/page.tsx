import type { Metadata } from "next";
import { PHOTO_CREDITS } from "@/content/photo-credits";

export const metadata: Metadata = { title: "Nguồn và giấy phép", description: "Giọng đọc, ảnh và danh sách từ mà website sử dụng." };

const link = "font-medium text-brand underline underline-offset-4";

export default function SourcesPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
      <header>
        <h1 className="text-3xl font-bold">Nguồn và giấy phép</h1>
        <p className="mt-2 text-lg text-muted">Câu hỏi, lời giải, bản dịch và bài học do website tự soạn, chưa qua giáo viên duyệt. Dưới đây là những thứ do người khác làm và cho phép dùng.</p>
      </header>
      <section>
        <h2>Giọng đọc</h2>
        <p className="mb-3">Toàn bộ audio do máy tạo, không phải bản thu của đề thi.</p>
        <ul>
          <li><strong>Giọng Mỹ và Anh:</strong> <a className={link} href="https://github.com/hexgrad/kokoro">Kokoro</a>, giấy phép Apache 2.0.</li>
          <li>
            <strong>Giọng Canada và nam Úc:</strong> mô hình <a className={link} href="https://github.com/jaywalnut310/vits">VITS</a> (MIT), học từ bộ dữ liệu{" "}
            <a className={link} href="https://datashare.ed.ac.uk/handle/10283/3443">CSTR VCTK Corpus</a> của Đại học Edinburgh (Yamagishi, Veaux, MacDonald), giấy phép{" "}
            <a className={link} href="https://creativecommons.org/licenses/by/4.0/deed.vi">CC BY 4.0</a>. Website dùng mô hình này để đọc câu mới, không dùng lại bản thu gốc.
          </li>
        </ul>
      </section>
      <section>
        <h2>Nhịp của phần nghe</h2>
        <p>“Thi như thật” theo trình tự và khoảng nghỉ 5, 8, 12 giây trong <a className={link} href="https://www.ets.org/pdfs/toeic/toeic-listening-reading-sample-test.pdf">đề mẫu của ETS</a>, cùng <a className={link} href="https://iigvietnam.com/cms-media/aeaec5d0-huong-dan-du-thi-toeic-tren-may-update-2026.pdf">hướng dẫn thi trên máy 2026 của IIG Việt Nam</a>. IIG không nêu số giây đọc trước câu hỏi, nên khoảng này do website tự chọn. Lời dẫn tiếng Anh do website tự viết.</p>
      </section>
      <section>
        <h2>Ảnh</h2>
        <p>Ảnh trong bài tập và chủ đề từ vựng lấy từ <a className={link} href="https://commons.wikimedia.org">Wikimedia Commons</a>, giấy phép CC0. Ảnh người ở trang chủ do chủ website cung cấp.</p>
        <p className="mt-3 mb-2">Các ảnh Part 1 sau theo giấy phép <a className={link} href="https://creativecommons.org/licenses/by/2.0/deed.vi">CC BY 2.0</a>, đã cắt và thu nhỏ:</p>
        <ul>
          {Object.values(PHOTO_CREDITS).map(([author, title, url]) => <li key={url}><a className={link} href={url}>{title}</a>, {author}</li>)}
        </ul>
      </section>
      <section>
        <h2>Danh sách từ</h2>
        <p>Từ cơ bản, trọng tâm và thông dụng chọn theo New General Service List, TOEIC Service List, Business Service List và New Academic Word List của Browne, Culligan và Phillips, giấy phép <a className={link} href="https://creativecommons.org/licenses/by-sa/4.0/deed.vi">CC BY-SA 4.0</a>. Phiên âm của bộ thông dụng chuyển từ từ điển <a className={link} href="https://github.com/hexgrad/misaki">Misaki</a>, giấy phép Apache 2.0. Bộ từ mở rộng do chủ website cung cấp.</p>
      </section>
      <p className="text-muted">TOEIC là nhãn hiệu đã đăng ký của ETS. Website không liên kết với ETS và không dùng câu hỏi, audio hay hình ảnh của ETS.</p>
    </div>
  );
}
