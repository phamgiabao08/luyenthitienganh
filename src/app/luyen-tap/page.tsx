import type { Metadata } from "next";
import Link from "next/link";
import { PartList } from "@/components/part-list";
import { Photo } from "@/components/photo";

export const metadata: Metadata = { title: "Luyện tập" };
export const dynamic = "force-dynamic";

export default function PracticePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Luyện đề TOEIC</h1>
      <p className="mt-2 mb-6">
        <Link href="/cau-truc-de-thi" className="text-brand underline underline-offset-4">Xem số câu và thời gian của từng phần trong đề thật</Link>
      </p>
      <section className="mb-10 overflow-hidden rounded-2xl bg-navy text-white sm:flex sm:items-stretch">
        <Photo eager src="/images/giao-dien/thi-thu.webp" className="h-44 w-full sm:h-auto sm:w-2/5" />
        <div className="p-6 sm:p-8">
        <h2 className="text-2xl font-bold">Thi thử trọn bộ</h2>
        <p className="mt-1 mb-5 max-w-prose text-white/85">200 câu Listening và Reading, bấm giờ như thi thật, có ước lượng điểm trên thang 990.</p>
        <Link href="/thi-thu" className="inline-flex min-h-12 items-center rounded-lg bg-mark px-5 font-semibold text-navy hover:bg-white">Vào phòng thi thử</Link>
        </div>
      </section>
      <h2 className="mb-4 text-xl font-bold">Luyện từng phần</h2>
      <PartList />
    </>
  );
}
