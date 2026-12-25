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

Mở http://localhost:3000. Lần đầu chạy, một database cục bộ và 244 câu luyện tập được tạo sẵn trong `.data/pg`.

## Tạo quản trị viên

Đăng ký tài khoản trên website, giữ `npm run dev` đang chạy, rồi ở cửa sổ lệnh khác:

```bash
npm run make-admin -- email-cua-ban@example.com
```

Tải lại trang, mục **Quản trị** sẽ xuất hiện.

## Đưa lên mạng (Vercel và Supabase)

1. **Tạo project.** Vào https://vercel.com, đăng nhập và liên kết GitHub, chọn **Add New > Project** rồi chọn repo này. Thêm các biến môi trường rồi bấm **Deploy**:

| Biến | Giá trị |
|---|---|
| `BETTER_AUTH_SECRET` | một chuỗi ngẫu nhiên từ 32 ký tự, ví dụ kết quả của `openssl rand -base64 32` |
| `PUBLISH_CONTENT` | `1` để câu hỏi hiển thị ngay; bỏ trống nếu muốn duyệt trước |
| `CONTACT_EMAIL` | email liên hệ, hiện công khai ở trang Quyền riêng tư |

   Lần đầu sẽ báo `CHƯA TRIỂN KHAI ĐƯỢC: Chưa có database`. Đó là bình thường.

2. **Tạo database.** Trong project vừa tạo, mở **Storage**, tạo **Supabase** ở vùng Singapore và nối với project. Vercel tự đặt biến `POSTGRES_URL`. Nếu đã có sẵn database khác thì đặt chuỗi kết nối của nó vào `DATABASE_URL` (với Supabase: chuỗi **Transaction pooler**, cổng 6543); biến này được ưu tiên.
3. **Triển khai lại.** Vào **Deployments**, bấm **Redeploy**. Mỗi lần triển khai, `scripts/deploy-db.ts` tự tạo hoặc cập nhật bảng và nạp câu hỏi mới. Bản xem thử (preview) không đụng tới việc này. Nếu lỗi, mở nhật ký Build và tìm dòng `CHƯA TRIỂN KHAI ĐƯỢC`: dòng đó nói sai gì và sửa ở đâu.
4. **Tạo quản trị viên.** Đăng ký tài khoản trên website, rồi mở **SQL Editor** của Supabase và chạy lệnh sau với email của bạn:

```sql
update "user" set role = 'admin' where email = 'email-cua-ban@example.com';
```

Từ đó, mỗi lần đẩy mã lên `main` là website tự cập nhật. Các biến còn lại trong `.env.example` là tùy chọn: thêm ở Vercel rồi bấm Redeploy.

- **Quên mật khẩu:** cần tên miền riêng đã xác minh ở https://resend.com, rồi đặt `RESEND_API_KEY` và `EMAIL_FROM`. Chưa đặt thì liên kết "Quên mật khẩu" ẩn đi.
- **Tên miền riêng:** thêm ở Vercel, rồi đặt `BETTER_AUTH_URL` bằng địa chỉ mới.
- **Hiển thị các câu đang là bản nháp** sau khi đã duyệt: `update questions set status = 'published' where status = 'draft';`
- **Đừng đặt `DATABASE_URL` hay `POSTGRES_URL` của website thật vào `.env.local`**, vì khi đó `npm run dev` sẽ sửa thẳng vào dữ liệu thật.
- Gói Hobby của Vercel chỉ dành cho mục đích cá nhân, phi thương mại. Nếu thu phí hoặc đặt quảng cáo thì cần gói trả tiền.

Email chưa được xác minh khi đăng ký. Trang `/quyen-rieng-tu` mô tả những gì mã nguồn đang làm, chưa qua người có chuyên môn pháp lý xem xét.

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

## Bật chấm bài nói

Cần cả Claude (mục trên) và Azure Speech để nhận dạng lời nói, đo phát âm:

1. Vào https://portal.azure.com, tạo tài nguyên **Speech**, chọn vùng gần Việt Nam như `southeastasia`.
2. Mở mục Keys and Endpoint, chép một khóa và tên vùng vào `.env.local`: `AZURE_SPEECH_KEY=...` và `AZURE_SPEECH_REGION=southeastasia`.
3. Chạy lại `npm run dev`.

Thử với một bài nói có sẵn (gọi Azure và Claude thật, có tính phí):

```bash
npm run check-speaking
```

Trình duyệt chỉ cho dùng micro ở `localhost` hoặc địa chỉ `https://`. File ghi âm nằm trong database, sau 3 ngày thì không nghe lại được và bị xóa ở lần dọn kế tiếp; mỗi người 3 bài một ngày, cả website 50 lần một ngày (`SPEAKING_DAILY_LIMIT`, `SPEAKING_DAILY_TOTAL`).

## Nội dung

- `src/content/grammar.ts`: 16 bài ngữ pháp. `src/content/vocabulary.ts`: 410 từ trọng tâm theo 15 chủ đề (chi tiết từng từ ở `vocabulary-details.ts`, câu kiểu Part 5 ở `vocabulary-questions.ts`, cặp dễ nhầm ở `confused-words.ts`).
- `src/content/vocabulary-extra.ts`: 1.672 từ mở rộng theo 12 chủ đề, nhập từ gói dữ liệu do chủ dự án cung cấp (gói 2.000 từ, bỏ 328 từ đã có). Chưa có họ từ, từ dễ nhầm và câu kiểu Part 5.
- `scripts/bank/`: câu hỏi luyện tập. Mỗi câu có mã `key` riêng; thêm câu mới với mã mới, lần chạy `npm run dev` sau sẽ tự nạp. Sửa câu đã nạp thì sửa ở trang quản trị.
- Audio là giọng máy. Tạo audio còn thiếu: xem đầu file `scripts/make-audio.py`.

Ảnh trong `public/images` có giấy phép CC0 (trừ ảnh đầu trang chủ, xem `public/images/NGUON.md`), nguồn từng ảnh ghi trong `scripts/bank/speaking.ts` và `scripts/bank/part1.ts`.
Câu hỏi do dự án tự soạn, chưa qua giáo viên duyệt. Không chép câu hỏi từ đề thi thật, sách hoặc website khác.
Cấu trúc đề đối chiếu với sổ tay thí sinh của ETS và tài liệu 2026 của IIG Việt Nam (liên kết ở trang `/cau-truc-de-thi`).
Danh sách từ chọn dựa trên New General Service List và TOEIC Service List (Browne, Culligan, Phillips), giấy phép CC BY-SA 4.0; `src/content/vocabulary.ts` được chia sẻ theo cùng giấy phép. Giấy phép này không áp dụng cho `vocabulary-extra.ts`, vốn ghi là nội dung tự soạn của chủ dự án.

## Mã nguồn

- `src/lib/taxonomy.ts`: dạng bài, nhãn kiến thức, trạng thái. Thêm nhãn ở đây.
- `src/lib/question-input.ts`: quy tắc kiểm tra câu hỏi trước khi duyệt hoặc hiển thị.
- `src/lib/public-question.ts`: phần câu hỏi được phép gửi cho người học (không có đáp án).
- `src/lib/attempts.ts`: chọn câu, nộp bài, chấm điểm, sổ lỗi sai.
- `src/lib/vocab.ts`: tám dạng bài từ vựng, chọn đáp án nhiễu, tạo phiên học. `src/lib/memory.ts`: lịch ôn FSRS (thư viện ts-fsrs, MIT). `src/lib/vocab-progress.ts`: tiến độ, sổ từ sai.
- `src/lib/learning.ts`: tiến độ ngữ pháp và gợi ý học mỗi ngày.
- `src/lib/assess-speech.ts`, `src/lib/speaking-prompt.ts`: đo phát âm và chấm bài nói.
- `src/lib/exam.ts`, `src/lib/exams.ts`: thi thử (cấu trúc đề, ghép đề, đồng hồ, điểm ước lượng). Bảng điểm ước lượng là gần đúng, vì ETS không công bố bảng quy đổi.
- `src/lib/writing-prompt.ts`: tiêu chí và lời nhắc chấm bài viết. Sửa thì tăng `RUBRIC_VERSION`.
- `src/lib/submissions.ts`: nộp bài viết, giới hạn lượt, chấm nền.
- `src/db/schema.ts`: cấu trúc database. Sửa xong chạy `npm run db:generate`.
- `src/lib/site.ts`: tên website.

Kiểm tra: `npm test`, `npm run typecheck`, `npm run lint`.
