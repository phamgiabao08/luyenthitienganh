import type { Metadata } from "next";
import Link from "next/link";
import { ExamCards } from "@/components/exam-cards";
import { ExamSetList } from "@/components/exam-set-list";
import { addRanges, EXAM_INFO, scoreRange } from "@/lib/exam";
import { examName } from "@/lib/exam-sets";
import { examHistory, unfinishedExam } from "@/lib/exams";
import { getUser } from "@/lib/session";
import { PART_IDS, PARTS } from "@/lib/taxonomy";

export const metadata: Metadata = {
  title: "Thi thử TOEIC", description: "Thi thử TOEIC Listening và Reading 200 câu, bấm giờ như thi thật, có ước lượng điểm.",
};

const dateFormat = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" });

export default async function ExamLobbyPage({ searchParams }: PageProps<"/thi-thu">) {
  const user = await getUser();
  const { thieu } = await searchParams;
  const missing = PART_IDS.find((p) => p === thieu);
  const [current, history] = user ? await Promise.all([unfinishedExam(user.id), examHistory(user.id)]) : [null, []];
  const range = (e: (typeof history)[number]) => {
    const { low, high } = addRanges(e.scores.map((s) => scoreRange(s.section, s.right, s.total)));
    return `${low} – ${high}`;
  };
  // Lịch sử xếp từ mới đến cũ, nên đảo lại để lần gần nhất ghi đè.
  const latest = new Map([...history].reverse().flatMap((e): [number, string][] => (e.number && e.kind === "full" ? [[e.number, range(e)]] : [])));
  return (
    <div className="mx-auto max-w-5xl">
      <h1 className="text-3xl font-bold">Thi thử TOEIC</h1>
      <p className="mt-2 max-w-prose text-lg text-muted">Bài trọn bộ có đúng số câu và thứ tự các phần của đề thật. Làm xong bạn biết điểm ước lượng và phần nào đang kéo điểm xuống.</p>
      {missing && (
        <p role="alert" className="mt-5 rounded-lg bg-danger-wash px-4 py-3">Ngân hàng câu hỏi chưa đủ câu {PARTS[missing].skill} {PARTS[missing].name} để ghép thành một đề. Hãy thử lựa chọn khác.</p>
      )}
      {current && (
        <section className="mt-6 rounded-xl border-2 border-brand p-5">
          <h2 className="text-lg font-bold">Bạn đang có một bài thi dở: {examName(EXAM_INFO[current.examKind].label, current.examNumber)}</h2>
          <p className="mt-1 text-muted">
            {current.readingStartedAt ? "Đồng hồ Reading vẫn đang chạy." : "Bạn sẽ tiếp tục từ bài nghe kế tiếp."} Bắt đầu bài mới bên dưới sẽ bỏ bài này.
          </p>
          <Link href={`/thi-thu/${current.id}`} className="btn mt-4">Thi tiếp</Link>
        </section>
      )}
      {!user && (
        <section className="mt-6 rounded-2xl bg-select p-5 sm:p-6">
          <h2 className="text-lg font-bold">Bài thi dài nên cần tài khoản để lưu bài giữa chừng</h2>
          <div className="mt-3 flex flex-wrap gap-3">
            <Link href="/dang-nhap?che-do=dang-ky&tiep=thi-thu" className="btn">Tạo tài khoản miễn phí</Link>
            <Link href="/dang-nhap?tiep=thi-thu" className="btn-quiet">Đăng nhập</Link>
          </div>
          <p className="mt-4">Chưa muốn tạo tài khoản? <Link href="/luyen-tap/reading-part-5" className="font-medium text-brand underline underline-offset-4">Làm thử 5 câu Part 5</Link></p>
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-xl font-bold">Trước khi thi</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>Đeo tai nghe và chọn nơi yên tĩnh. Mỗi bài nghe chỉ phát một lần, tự chuyển sang bài kế.</li>
          <li>Phần nghe có hai cách làm. “Thi như thật” dài khoảng 45 phút, có lời hướng dẫn, giọng đọc từng câu hỏi và khoảng nghỉ như đề mẫu của ETS. “Luyện nhanh” dài khoảng 30 phút, chỉ có bài nghe, trả lời xong thì bấm sang bài kế.</li>
          <li>Khi đã sang Reading thì không quay lại Listening được.</li>
          <li>Hết giờ Reading, bài tự nộp. Câu bỏ trống tính là sai, nên hãy chọn đại nếu không kịp.</li>
          <li>Lỡ mất mạng hoặc tắt trang, câu đã chọn vẫn được giữ, nhưng đồng hồ Reading vẫn chạy.</li>
        </ul>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold">Bộ đề đánh số</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">Mỗi đề có câu cố định, không trùng giữa các đề. Làm lại một đề để so điểm với lần trước.</p>
        <ExamSetList best={latest} />
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-bold">Đề trộn</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">Website ghép câu từ mọi đề, ưu tiên câu bạn chưa làm.</p>
        <ExamCards lobby />
      </section>
      {history.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold">Các lần đã thi</h2>
          <ul className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
            {history.slice(0, 20).map((e) => (
              <li key={e.id}>
                <Link href={`/thi-thu/${e.id}/ket-qua`} className="flex flex-wrap items-baseline justify-between gap-x-6 px-5 py-3.5 hover:bg-wash">
                  <span><span className="font-semibold">{examName(EXAM_INFO[e.kind].label, e.number)}</span> <span className="text-muted">{dateFormat.format(e.submittedAt)}</span></span>
                  <span className="font-semibold tabular-nums">{range(e)}</span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-2 text-sm text-muted">Điểm là khoảng ước lượng, không phải điểm thi chính thức.</p>
        </section>
      )}
    </div>
  );
}
