import type { Metadata } from "next";
import { PartList } from "@/components/part-list";

export const metadata: Metadata = { title: "Luyện tập" };
export const dynamic = "force-dynamic";

export default function PracticePage() {
  return (
    <>
      <h1 className="mb-6 text-3xl font-bold">Luyện tập theo dạng bài</h1>
      <PartList />
    </>
  );
}
