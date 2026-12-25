import type { Metadata } from "next";
import Link from "next/link";
import { PartList } from "@/components/part-list";

export const metadata: Metadata = { title: "Luyện tập" };
export const dynamic = "force-dynamic";

export default function PracticePage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Luyện từng phần của đề</h1>
      <p className="mt-2 mb-6">
        <Link href="/cau-truc-de-thi" className="text-brand underline underline-offset-4">Xem số câu và thời gian của từng phần trong đề thật</Link>
      </p>
      <PartList />
    </>
  );
}
