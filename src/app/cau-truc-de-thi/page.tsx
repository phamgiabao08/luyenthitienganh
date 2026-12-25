import type { Metadata } from "next";
import Link from "next/link";
import { partFromSlug, PARTS } from "@/lib/taxonomy";

export const metadata: Metadata = {
  title: "Cấu trúc đề thi TOEIC",
  description: "Số câu, thời gian và cách chấm của đề TOEIC Listening, Reading, Speaking, Writing, theo ETS và IIG Việt Nam.",
};

type Row = { name: string; task: string; amount: string; slug?: string };

const TESTS: { title: string; note: string; rows: Row[] }[] = [
  {
    title: "Listening", note: "100 câu, 45 phút, 5 đến 495 điểm",
    rows: [
      { name: "Part 1", task: "Mô tả tranh", amount: "6 câu", slug: "listening-part-1" },
      { name: "Part 2", task: "Hỏi và đáp", amount: "25 câu", slug: "listening-part-2" },
      { name: "Part 3", task: "Hội thoại ngắn", amount: "39 câu, 13 đoạn", slug: "listening-part-3" },
      { name: "Part 4", task: "Bài nói ngắn", amount: "30 câu, 10 đoạn", slug: "listening-part-4" },
    ],
  },
  {
    title: "Reading", note: "100 câu, 75 phút, 5 đến 495 điểm",
    rows: [
      { name: "Part 5", task: "Hoàn thành câu", amount: "30 câu", slug: "reading-part-5" },
      { name: "Part 6", task: "Hoàn thành đoạn văn", amount: "16 câu, 4 đoạn", slug: "reading-part-6" },
      { name: "Part 7", task: "Đọc hiểu một đoạn", amount: "29 câu, 10 bài", slug: "reading-part-7" },
      { name: "Part 7", task: "Đọc hiểu nhiều đoạn", amount: "25 câu, 5 nhóm", slug: "reading-part-7" },
    ],
  },
  {
    title: "Speaking", note: "11 câu, khoảng 20 phút, 0 đến 200 điểm",
    rows: [
      { name: "Câu 1 và 2", task: "Đọc to một đoạn văn", amount: "45 giây chuẩn bị, 45 giây đọc", slug: "speaking-doc-to" },
      { name: "Câu 3 và 4", task: "Mô tả tranh", amount: "45 giây chuẩn bị, 30 giây nói", slug: "speaking-mo-ta-tranh" },
      { name: "Câu 5 đến 7", task: "Trả lời câu hỏi", amount: "15, 15 và 30 giây nói", slug: "speaking-tra-loi-cau-hoi" },
      { name: "Câu 8 đến 10", task: "Trả lời dựa trên thông tin cho sẵn", amount: "45 giây đọc, rồi 15, 15 và 30 giây nói", slug: "speaking-dua-vao-thong-tin" },
      { name: "Câu 11", task: "Nêu ý kiến", amount: "45 giây chuẩn bị, 60 giây nói", slug: "speaking-neu-y-kien" },
    ],
  },
  {
    title: "Writing", note: "8 câu, khoảng 60 phút, 0 đến 200 điểm",
    rows: [
      { name: "Câu 1 đến 5", task: "Viết câu dựa vào tranh", amount: "8 phút cho cả năm câu", slug: "writing-viet-cau-theo-tranh" },
      { name: "Câu 6 và 7", task: "Trả lời email", amount: "10 phút mỗi câu", slug: "writing-tra-loi-email" },
      { name: "Câu 8", task: "Viết bài luận nêu ý kiến", amount: "30 phút", slug: "writing-bai-luan" },
    ],
  },
];

const SOURCES = [
  { name: "IIG Việt Nam: Hướng dẫn dự thi TOEIC Listening và Reading (cập nhật 2026)", href: "https://iigvietnam.com/wp-content/uploads/2026/05/Huong-dan-du-thi-TOEIC-tren-giay-update-2026.pdf" },
  { name: "ETS: Examinee Handbook, Listening and Reading", href: "https://www.ets.org/content/dam/ets-org/pdfs/toeic/toeic-listening-reading-test-examinee-handbook.pdf" },
  { name: "ETS: Examinee Handbook, Speaking and Writing", href: "https://www.ets.org/content/dam/ets-org/pdfs/toeic/toeic-speaking-writing-examinee-handbook.pdf" },
];

export default function TestFormatPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Cấu trúc đề thi TOEIC</h1>
      <p className="mt-2 max-w-prose text-lg text-muted">
        TOEIC bốn kỹ năng gồm hai bài thi riêng: Listening và Reading (tổng 10 đến 990 điểm), Speaking và Writing (mỗi phần tối đa 200 điểm).
      </p>
      <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-2">
        {TESTS.map((test) => (
          <section key={test.title}>
            <h2 className="text-2xl font-bold">{test.title}</h2>
            <p className="mt-1 mb-3 text-muted">{test.note}</p>
            <ul className="divide-y divide-line rounded-2xl border border-line bg-paper px-5">
              {test.rows.map((row) => {
                const id = row.slug ? partFromSlug(row.slug) : undefined;
                return (
                  <li key={row.name + row.task} className="py-3">
                    <p><span className="font-semibold">{row.name}:</span> {row.task}</p>
                    <p className="flex flex-wrap justify-between gap-x-4 text-muted">
                      {row.amount}
                      {id && <Link href={`/luyen-tap/${PARTS[id].slug}`} className="text-brand underline underline-offset-4">Luyện phần này</Link>}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <section className="mt-12 max-w-prose">
        <h2 className="mb-2 text-xl font-bold">Nguồn</h2>
        <ul className="list-disc space-y-1 pl-5">
          {SOURCES.map((s) => <li key={s.href}><a href={s.href} className="text-brand underline underline-offset-4">{s.name}</a></li>)}
        </ul>
        <p className="mt-3 text-sm text-muted">
          Đối chiếu ngày 25/12/2026. Hãy xem lại thông báo của đơn vị tổ chức thi trước ngày thi của bạn. Câu hỏi luyện tập trên website do chúng tôi tự soạn, không lấy từ đề thi thật.
        </p>
      </section>
    </>
  );
}
