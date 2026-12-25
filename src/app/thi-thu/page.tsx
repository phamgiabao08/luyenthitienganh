import type { Metadata } from "next";
import Link from "next/link";
import { StartButton } from "@/components/start-button";
import { addRanges, EXAM_INFO, EXAM_KINDS, scoreRange } from "@/lib/exam";
import { examHistory, unfinishedExam } from "@/lib/exams";
import { getUser } from "@/lib/session";
import { PART_IDS, PARTS } from "@/lib/taxonomy";
import { beginExam } from "./actions";

export const metadata: Metadata = {
  title: "Thi thử TOEIC", description: "Thi thử TOEIC Listening và Reading 200 câu, bấm giờ như thi thật, có ước lượng điểm.",
};

const dateFormat = new Intl.DateTimeFormat("vi-VN", { timeZone: "Asia/Ho_Chi_Minh", day: "2-digit", month: "2-digit", year: "numeric" });

export default async function ExamLobbyPage({ searchParams }: PageProps<"/thi-thu">) {
  const user = await getUser();
  const { thieu } = await searchParams;
  const missing = PART_IDS.find((p) => p === thieu);
  const [current, history] = user ? await Promise.all([unfinishedExam(user.id), examHistory(user.id)]) : [null, []];
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-3xl font-bold">Thi thử TOEIC</h1>
      <p className="mt-2 max-w-prose text-lg text-muted">Đúng số câu và thứ tự các phần của đề thật. Làm xong bạn biết điểm ước lượng và phần nào đang kéo điểm xuống.</p>
      {missing && (
        <p role="alert" className="mt-5 rounded-lg bg-danger-wash px-4 py-3">Ngân hàng câu hỏi chưa đủ câu {PARTS[missing].skill} {PARTS[missing].name} để ghép thành một đề. Hãy thử lựa chọn khác.</p>
      )}
      {current && (
        <section className="mt-6 rounded-xl border-2 border-brand p-5">
          <h2 className="text-lg font-bold">Bạn đang có một bài thi dở: {EXAM_INFO[current.examKind].label}</h2>
          <p className="mt-1 text-muted">
            {current.readingStartedAt ? "Đồng hồ Reading vẫn đang chạy." : "Bạn sẽ tiếp tục từ bài nghe kế tiếp."} Bắt đầu bài mới bên dưới sẽ bỏ bài này.
          </p>
          <Link href={`/thi-thu/${current.id}`} className="btn mt-4">Thi tiếp</Link>
        </section>
      )}
      <section className="mt-8">
        <h2 className="text-xl font-bold">Trước khi thi</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5">
          <li>Đeo tai nghe và chọn nơi yên tĩnh. Mỗi bài nghe chỉ phát một lần, tự chuyển sang bài kế.</li>
          <li>Listening ở đây ngắn hơn 45 phút của đề thật, vì bỏ phần đọc hướng dẫn. Số câu và thời gian trả lời vẫn như đề thật.</li>
          <li>Khi đã sang Reading thì không quay lại Listening được.</li>
          <li>Hết giờ Reading, bài tự nộp. Câu bỏ trống tính là sai, nên hãy chọn đại nếu không kịp.</li>
          <li>Lỡ mất mạng hoặc tắt trang, câu đã chọn vẫn được giữ, nhưng đồng hồ Reading vẫn chạy.</li>
        </ul>
      </section>
      {user ? (
        <ul className="mt-6 divide-y divide-line border-y border-line">
          {EXAM_KINDS.map((kind) => (
            <li key={kind} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-5">
              <div><h3 className="text-lg font-bold">{EXAM_INFO[kind].label}</h3><p className="text-muted">{EXAM_INFO[kind].detail}</p></div>
              <form action={beginExam}><input type="hidden" name="kind" value={kind} /><StartButton quiet={kind !== "full"}>Bắt đầu thi</StartButton></form>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-6 rounded-xl bg-wash p-5">Bài thi dài nên cần tài khoản để lưu bài giữa chừng.<br /><Link href="/dang-nhap" className="btn mt-3">Đăng nhập để thi</Link></p>
      )}
      {history.length > 0 && (
        <section className="mt-10">
          <h2 className="mb-3 text-xl font-bold">Các lần đã thi</h2>
          <ul className="divide-y divide-line border-y border-line">
            {history.map((e) => {
              const { low, high } = addRanges(e.scores.map((s) => scoreRange(s.section, s.right, s.total)));
              return (
                <li key={e.id}>
                  <Link href={`/thi-thu/${e.id}/ket-qua`} className="flex flex-wrap items-baseline justify-between gap-x-6 px-2 py-3.5 hover:bg-wash">
                    <span><span className="font-semibold">{EXAM_INFO[e.kind].label}</span> <span className="text-muted">{dateFormat.format(e.submittedAt)}</span></span>
                    <span className="font-semibold tabular-nums">{low} – {high}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-2 text-sm text-muted">Điểm là khoảng ước lượng, không phải điểm thi chính thức.</p>
        </section>
      )}
    </div>
  );
}
