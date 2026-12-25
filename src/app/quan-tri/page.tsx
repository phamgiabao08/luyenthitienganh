import type { Metadata } from "next";
import Form from "next/form";
import Link from "next/link";
import { adminQuestions, PAGE_SIZE } from "@/lib/questions";
import { requireAdmin } from "@/lib/session";
import { PART_IDS, PARTS, STATUS_LABEL, STATUSES, tagLabel } from "@/lib/taxonomy";

export const metadata: Metadata = { title: "Ngân hàng câu hỏi" };

export default async function AdminPage({ searchParams }: PageProps<"/quan-tri">) {
  await requireAdmin();
  const params = await searchParams;
  const one = (key: string) => (typeof params[key] === "string" ? params[key].trim() : "");
  const part = PART_IDS.find((id) => id === one("part"));
  const status = STATUSES.find((s) => s === one("status"));
  const q = one("q").slice(0, 200);
  const page = Math.min(Math.max(1, Math.trunc(Number(one("trang"))) || 1), 10_000);
  const { rows, total } = await adminQuestions({ part, status, q, page });
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const pageHref = (n: number) =>
    `/quan-tri?${new URLSearchParams({ part: part ?? "", status: status ?? "", q, trang: String(n) })}`;

  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Ngân hàng câu hỏi</h1>
        <Link href="/quan-tri/moi" className="btn">Thêm câu hỏi</Link>
      </div>
      {one("da-luu") && <p role="status" className="mb-6 rounded-lg bg-wash px-4 py-3">Đã lưu câu hỏi.</p>}
      <Form action="/quan-tri" key={`${part}|${status}|${q}`} className="mb-6 grid gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
        <select className="field" name="part" aria-label="Dạng bài" defaultValue={part ?? ""}>
          <option value="">Mọi dạng bài</option>
          {PART_IDS.map((id) => <option key={id} value={id}>{PARTS[id].skill} {PARTS[id].name}</option>)}
        </select>
        <select className="field" name="status" aria-label="Trạng thái" defaultValue={status ?? ""}>
          <option value="">Mọi trạng thái</option>
          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
        </select>
        <input className="field" type="search" name="q" aria-label="Tìm theo nội dung" placeholder="Tìm theo nội dung" defaultValue={q} />
        <button className="btn-quiet">Lọc</button>
      </Form>
      <p className="mb-2 text-sm text-muted">{total} câu hỏi</p>
      {rows.length === 0 && <p className="rounded-lg bg-wash px-4 py-6">Không có câu hỏi nào khớp. Hãy bỏ bớt điều kiện lọc.</p>}
      <ul className="divide-y divide-line rounded-2xl border border-line bg-paper px-5">
        {rows.map((row) => (
          <li key={row.id}>
            <Link href={`/quan-tri/${row.id}`}
              className="grid gap-x-6 gap-y-1 px-2 py-4 hover:bg-wash sm:grid-cols-[1fr_8rem]">
              <span className="min-w-0">
                <span lang="en" className="line-clamp-2 font-medium wrap-anywhere">{row.prompt}</span>
                <span className="text-sm text-muted">
                  {[PARTS[row.part].skill, PARTS[row.part].name, ...row.tags.map((t) => tagLabel(row.part, t))].join(", ")}
                </span>
              </span>
              <span className={`text-sm sm:text-right ${row.status === "published" ? "font-semibold text-brand" : "text-muted"}`}>
                {STATUS_LABEL[row.status]}
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav aria-label="Phân trang" className="mt-6 flex items-center gap-4">
          {page > 1 && <Link className="btn-quiet" href={pageHref(page - 1)}>Trang trước</Link>}
          <span>Trang {page}/{pages}</span>
          {page < pages && <Link className="btn-quiet" href={pageHref(page + 1)}>Trang sau</Link>}
        </nav>
      )}
    </>
  );
}
