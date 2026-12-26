import Link from "next/link";
import { partLevel } from "@/lib/part-level";

const SAMPLE_PARTS = [["Part 2: Hỏi và đáp", 21, 25], ["Part 5: Hoàn thành câu", 24, 30], ["Part 6: Hoàn thành đoạn văn", 10, 16], ["Part 7: Đọc hiểu", 24, 54]] as const;

/** Hai công cụ chính, minh họa bằng ví dụ dựng đúng như trang kết quả. */
export function FeatureHighlights() {
  return (
    <section className="band -mb-8 space-y-16 py-16 sm:-mb-12" aria-label="Công cụ hỗ trợ">
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
        <div>
          <h2 className="text-2xl font-bold text-balance">Biết vì sao sai, ngay sau khi nộp</h2>
          <p className="mt-2 text-lg text-muted">Mỗi câu có lời giải bằng tiếng Việt. Bài nghe hiện cả lời thoại, bài nghe và bài đọc đều có bản dịch để bật khi cần.</p>
          <Link href="/luyen-tap/listening-part-3" className="btn-quiet mt-4">Làm thử một bài nghe</Link>
        </div>
        <figure className="rounded-2xl border border-line bg-page p-5 shadow-sm">
          <figcaption className="mb-3 text-sm text-muted">Ví dụ phần xem lại bài</figcaption>
          <div lang="en" className="rounded-lg bg-wash p-4"><p><strong>Woman:</strong> The copier on our floor is out of paper again.</p><p className="mt-1"><strong>Man:</strong> I&apos;ll bring a box up after lunch.</p></div>
          <p lang="en" className="mt-4 font-semibold">What will the man do?</p>
          <ul lang="en" className="mt-2 space-y-1.5">
            <li className="rounded-md bg-danger-wash px-3 py-2">A. Repair a machine <span lang="vi" className="font-semibold text-danger">Bạn chọn</span></li>
            <li className="rounded-md bg-success-wash px-3 py-2">B. Deliver some supplies <span lang="vi" className="font-semibold text-success">Đáp án đúng</span></li>
          </ul>
          <p className="mt-3 text-muted">Người nam nói sẽ mang một thùng giấy lên. “Supplies” là cách nói khác của “a box of paper”. Máy chỉ hết giấy, không hỏng.</p>
        </figure>
      </div>
      <div className="grid items-center gap-6 md:grid-cols-2 md:gap-12">
        <div className="md:order-2">
          <h2 className="text-2xl font-bold text-balance">Thấy rõ phần nào đang kéo điểm xuống</h2>
          <p className="mt-2 text-lg text-muted">Sau mỗi bài thi thử, bạn có tỷ lệ đúng từng Part và danh sách dạng câu nên luyện trước. Câu sai tự vào sổ lỗi sai.</p>
          <Link href="/thi-thu" className="btn-quiet mt-4">Thi thử để xem phân tích</Link>
        </div>
        <figure className="rounded-2xl border border-line bg-page p-5 shadow-sm">
          <figcaption className="mb-4 text-sm text-muted">Ví dụ phân tích sau một bài thi</figcaption>
          <ul className="space-y-4">
            {SAMPLE_PARTS.map(([name, right, total]) => {
              const level = partLevel(right, total);
              return (
                <li key={name}>
                  <p className="flex justify-between gap-3"><span className="font-medium">{name}</span><span className={`shrink-0 font-semibold tabular-nums ${level.text}`}>{level.percent}%, {level.label}</span></p>
                  <div aria-hidden className="mt-1.5 h-2.5 rounded-full bg-line"><div className={`grow h-full rounded-full ${level.bar}`} style={{ width: `${level.percent}%` }} /></div>
                </li>
              );
            })}
          </ul>
        </figure>
      </div>
    </section>
  );
}
