import type { Metadata } from "next";
import Link from "next/link";
import { PartList } from "@/components/part-list";

export const metadata: Metadata = { title: "Luyện tập" };
export const dynamic = "force-dynamic";

export default function PracticePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Luyện đề TOEIC</h1>
      <p className="mt-2 mb-6">
        <Link href="/cau-truc-de-thi" className="text-brand underline underline-offset-4">Xem số câu và thời gian của từng phần trong đề thật</Link>
      </p>
      <section className="mb-8 rounded-xl bg-wash p-5 sm:p-6">
        <h2 className="text-xl font-bold">Thi thử trọn bộ</h2>
        <p className="mt-1 mb-4 max-w-prose text-muted">200 câu Listening và Reading, bấm giờ như thi thật, có ước lượng điểm trên thang 990.</p>
        <Link href="/thi-thu" className="btn">Vào phòng thi thử</Link>
      </section>
      <h2 className="mb-4 text-xl font-bold">Luyện từng phần</h2>
      <PartList />
    </>
  );
}
