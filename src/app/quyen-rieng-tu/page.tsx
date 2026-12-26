import type { Metadata } from "next";
import Link from "next/link";
import { googleEnabled } from "@/lib/auth";
import { emailEnabled } from "@/lib/email";
import { SITE_NAME } from "@/lib/site";
import { AUDIO_DAYS } from "@/lib/speaking-rubric";
import { gradingReady } from "@/lib/submissions";

export const metadata: Metadata = { title: "Quyền riêng tư", description: `${SITE_NAME} lưu dữ liệu gì, gửi cho ai và cách xóa.` };
export const dynamic = "force-dynamic";

// Trang này mô tả đúng những gì mã nguồn đang làm. Thêm nơi nhận dữ liệu hoặc loại dữ liệu mới thì phải sửa ở đây.
export default function PrivacyPage() {
  const grading = gradingReady("writing");
  const contact = process.env.CONTACT_EMAIL;
  return (
    <div className="mx-auto max-w-2xl space-y-8 [&_h2]:mb-2 [&_h2]:text-xl [&_h2]:font-bold [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-5">
      <header>
        <h1 className="text-3xl font-bold">Quyền riêng tư</h1>
        <p className="mt-2 text-lg text-muted">Website lưu gì về bạn, gửi cho ai, và bạn xóa bằng cách nào.</p>
      </header>
      <section>
        <h2>Dữ liệu được lưu</h2>
        <ul>
          <li>Tên, email và mật khẩu đã mã hóa một chiều.{googleEnabled && " Nếu đăng nhập bằng Google: tên, email và mã số tài khoản Google, không có mật khẩu hay ảnh của bạn."}</li>
          <li>Địa chỉ mạng (IP) và loại trình duyệt của các lần đăng nhập, để giữ đăng nhập và chặn dò mật khẩu.</li>
          <li>Mục tiêu điểm, ngày thi, câu trả lời, kết quả và tiến độ học của bạn.</li>
          {grading ? (
            <>
              <li>Bài viết, nội dung bài nói và nhận xét của AI.</li>
              <li>File ghi âm bài nói, chỉ giữ {AUDIO_DAYS} ngày. Sau đó bạn không nghe lại được nữa và file bị xóa ở lần dọn dẹp kế tiếp.</li>
            </>
          ) : <li>Bài nói và bài viết luyện tập chỉ nằm trên thiết bị của bạn, website không nhận được.</li>}
        </ul>
        <p className="mt-3">Làm bài khi chưa đăng nhập thì câu trả lời được lưu mà không gắn với tên hay email.</p>
      </section>
      <section>
        <h2>Dữ liệu được gửi cho bên khác</h2>
        <ul>
          {grading && (
            <>
              <li><strong>Anthropic (Claude)</strong> nhận bài viết, hoặc nội dung bài nói đã chuyển thành chữ, để chấm điểm.</li>
              <li><strong>Microsoft Azure</strong> nhận file ghi âm để chuyển thành chữ và đo phát âm.</li>
            </>
          )}
          <li><strong>Nơi đặt website và database</strong> xử lý mọi dữ liệu để website hoạt động. Máy chủ có thể ở ngoài Việt Nam.</li>
          {googleEnabled && <li><strong>Google</strong> biết bạn đăng nhập vào website này nếu bạn chọn Tiếp tục với Google. Kết quả học không được gửi cho Google.</li>}
          {emailEnabled && <li><strong>Resend</strong> nhận email của bạn khi bạn yêu cầu đặt lại mật khẩu.</li>}
        </ul>
        <p className="mt-3">{grading && "Tên và email không được gửi kèm khi chấm bài. Bài viết và bài nói thì được gửi nguyên văn, nên đừng đưa thông tin riêng tư vào đó. "}Website không bán dữ liệu và không gắn quảng cáo hay công cụ theo dõi.</p>
      </section>
      <section>
        <h2>Lưu trên thiết bị của bạn</h2>
        <p>Một cookie để giữ đăng nhập, một cookie nhớ bài làm khi chưa đăng nhập (7 ngày) để chuyển vào tài khoản của bạn, cùng các lựa chọn của bạn (màu nền, giọng đọc), câu trả lời đang làm dở và bản nháp bài viết.</p>
      </section>
      <section>
        <h2>Xóa dữ liệu</h2>
        <p>Vào <Link href="/tai-khoan" className="font-medium text-brand underline underline-offset-4">Tài khoản</Link> và chọn Xóa tài khoản. Mọi dữ liệu gắn với tài khoản bị xóa ngay khỏi database của website. Bản sao lưu của nơi đặt database, nếu có, sẽ hết hạn sau.</p>
      </section>
      {contact && (
        <section>
          <h2>Liên hệ</h2>
          <p>Cần xem, sửa hoặc hỏi về dữ liệu của bạn, hãy viết đến <a href={`mailto:${contact}`} className="font-medium wrap-anywhere text-brand underline underline-offset-4">{contact}</a>.</p>
        </section>
      )}
    </div>
  );
}
