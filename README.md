# Luyện thi tiếng Anh: TOEIC 4 kỹ năng

Next.js, TypeScript, Tailwind, Postgres (Drizzle), đăng nhập bằng Better Auth.

## Chạy trên máy

Cần Node.js 22 trở lên.

```bash
npm install
```

```bash
npm run dev
```

Mở http://localhost:3000. Lần đầu chạy, một database cục bộ và 39 câu mẫu được tạo sẵn trong `.data/pg`.

## Tạo quản trị viên

Đăng ký tài khoản trên website, giữ `npm run dev` đang chạy, rồi ở cửa sổ lệnh khác:

```bash
npm run make-admin -- email-cua-ban@example.com
```

Tải lại trang, mục **Quản trị** sẽ xuất hiện.

## Đưa lên mạng

1. Tạo database Postgres (ví dụ Supabase) và điền các biến trong `.env.example`.
2. Đặt `DATABASE_URL` trong `.env.local` rồi chạy `npm run db:migrate` để tạo bảng. Câu mẫu không được chép lên.
3. Đặt cùng các biến đó ở nơi chạy web (ví dụ Vercel) rồi triển khai.

Trước khi mở cho người dùng thật cần thêm: xác minh email và quên mật khẩu (cần dịch vụ gửi email), chính sách quyền riêng tư.

## Bật chấm bài viết bằng AI

Phần Writing dùng Claude API, tính phí theo lượng dùng. Chọn một trong hai cách đăng nhập trên máy của bạn:

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

Hoặc tạo key tại https://platform.claude.com rồi tạo file `.env.local` với dòng `ANTHROPIC_API_KEY=...`, sau đó chạy lại `npm run dev`. Trên máy chủ thật luôn dùng key, đặt trong phần biến môi trường. File `.env.local` không bị đưa lên GitHub.

Thử chất lượng chấm trên 4 bài có sẵn (gọi AI thật 4 lần, có tính phí):

```bash
npm run check-grading
```

Mỗi người được chấm 3 bài một ngày, cả website 100 lần một ngày. Đổi bằng `WRITING_DAILY_LIMIT` và `WRITING_DAILY_TOTAL`. Nên đặt thêm hạn mức chi tiêu trong trang quản lý của Claude.

Nơi chạy web phải cho phép yêu cầu kéo dài tới 300 giây, vì việc chấm chạy nền sau khi nộp bài.

## Audio Part 2

Audio mẫu trong `public/audio` là giọng máy, tạo bằng `scripts/make-audio.py`. Sửa lời thoại thì phải tạo lại audio.

## Mã nguồn

- `src/lib/taxonomy.ts`: dạng bài, nhãn kiến thức, trạng thái. Thêm nhãn ở đây.
- `src/lib/question-input.ts`: quy tắc kiểm tra câu hỏi trước khi duyệt hoặc hiển thị.
- `src/lib/public-question.ts`: phần câu hỏi được phép gửi cho người học (không có đáp án).
- `src/lib/attempts.ts`: chọn câu, nộp bài, chấm điểm, sổ lỗi sai.
- `src/lib/writing-prompt.ts`: tiêu chí và lời nhắc chấm bài viết. Sửa thì tăng `RUBRIC_VERSION`.
- `src/lib/submissions.ts`: nộp bài viết, giới hạn lượt, chấm nền.
- `src/db/schema.ts`: cấu trúc database. Sửa xong chạy `npm run db:generate`.
- `src/lib/site.ts`: tên website.

Kiểm tra: `npm test`, `npm run typecheck`, `npm run lint`.
