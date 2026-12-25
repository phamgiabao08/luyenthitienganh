import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { groupById } from "@/lib/questions";
import { requireAdmin } from "@/lib/session";
import { saveGroup } from "../../actions";

export const metadata: Metadata = { title: "Sửa bài đọc, bài nghe" };

export default async function EditGroupPage({ params }: PageProps<"/quan-tri/bai/[id]">) {
  await requireAdmin();
  const { id } = await params;
  const group = z.uuid().safeParse(id).success ? await groupById(id) : undefined;
  if (!group) notFound();
  return (
    <form action={saveGroup.bind(null, group.id)} className="max-w-2xl space-y-5">
      <h1 className="text-3xl font-bold">{group.audioUrl ? "Sửa lời thoại" : "Sửa bài đọc"}</h1>
      {group.audioUrl && <p className="text-muted">Sửa chữ ở đây không làm thay đổi audio. Hai phần phải khớp nhau.</p>}
      <div>
        <label className="label" htmlFor="passage">Nội dung</label>
        <textarea className="field" id="passage" name="passage" rows={20} required defaultValue={group.passage} />
        {group.part === "reading_6" && <p className="mt-1.5 text-sm text-muted">Chỗ trống viết dạng ---(1)---</p>}
      </div>
      {group.audioUrl && (
        <div>
          <label className="label" htmlFor="graphic">Bảng biểu in kèm (không bắt buộc)</label>
          <textarea className="field" id="graphic" name="graphic" rows={6} defaultValue={group.graphic ?? ""} />
        </div>
      )}
      <div className="flex gap-3">
        <button className="btn">Lưu</button>
        <Link href="/quan-tri" className="btn-quiet">Quay lại</Link>
      </div>
    </form>
  );
}
