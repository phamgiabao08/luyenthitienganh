import Link from "next/link";
import { PartList } from "@/components/part-list";
import { getUser } from "@/lib/session";

export default async function Home() {
  const user = await getUser();
  return (
    <>
      <section className="grid gap-10 pb-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-balance sm:text-5xl sm:leading-tight">
            Luyện TOEIC đủ Nghe, Nói, Đọc, Viết
          </h1>
          <p className="mt-4 max-w-prose text-lg text-muted">
            Chọn đúng dạng bài bạn còn yếu, đặt điểm mục tiêu và ngày thi, rồi luyện từng phần trên điện thoại
            hoặc máy tính.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/luyen-tap" className="btn">Xem bài luyện tập</Link>
            {!user && <Link href="/dang-nhap?che-do=dang-ky" className="btn-quiet">Tạo tài khoản</Link>}
          </div>
        </div>
        <figure className="rounded-xl bg-ink p-6 text-white sm:p-8">
          <figcaption className="text-sm text-white/75">Ví dụ Reading Part 5</figcaption>
          <p lang="en" className="mt-3 text-lg leading-relaxed">
            The warehouse team must inspect every pallet{" "}
            <mark className="rounded bg-mark px-1.5 font-semibold text-ink">carefully</mark> before it is loaded onto
            the truck.
          </p>
          <p className="mt-4 border-t border-white/25 pt-4 text-white/90">
            Cần một trạng từ bổ nghĩa cho động từ <span lang="en">“inspect”</span>, nên chọn{" "}
            <span lang="en">“carefully”</span> thay vì <span lang="en">“careful”</span>.
          </p>
        </figure>
      </section>
      <section>
        <h2 className="mb-4 text-2xl font-bold">Các dạng bài</h2>
        <PartList />
      </section>
    </>
  );
}
