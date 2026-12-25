import Link from "next/link";
import { LESSONS } from "@/content/grammar";
import { WORDS } from "@/content/vocabulary";
import { PartList } from "@/components/part-list";
import { getUser } from "@/lib/session";

const STEPS = [
  { title: "Nắm nền tảng", text: `Học ${WORDS.length.toLocaleString("vi-VN")} từ hay gặp qua tám dạng bài, từ nhận mặt đến nghe và tự gõ. Kèm ${LESSONS.length} bài ngữ pháp bằng tiếng Việt.`, href: "/tu-vung", action: "Bắt đầu với từ vựng" },
  { title: "Luyện từng phần", text: "Làm câu dạng đề thi. Xem lời giải và biết mình yếu dạng nào ngay sau khi nộp.", href: "/luyen-tap", action: "Chọn phần để luyện" },
  { title: "Sửa lỗi sai", text: "Câu sai được gom lại để làm lại đến khi đúng. Khi đã quen, hãy thi thử trọn bộ 200 câu để biết mình đang ở mức nào.", href: "/so-loi-sai", action: "Mở sổ lỗi sai" },
];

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
            Bắt đầu từ con số không cũng được: học ngữ pháp và từ vựng cốt lõi, luyện từng phần của đề, rồi sửa đúng
            những chỗ bạn còn sai.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/on-tu" className="btn">Học 10 từ đầu tiên</Link>
            <Link href="/luyen-tap" className="btn-quiet">Luyện đề ngay</Link>
            
          </div>
        </div>
        <figure className="rounded-xl bg-navy p-6 text-white sm:p-8">
          <figcaption className="text-sm text-white/75">Ví dụ Reading Part 5</figcaption>
          <p lang="en" className="mt-3 text-lg leading-relaxed">
            The warehouse team must inspect every pallet{" "}
            <mark className="rounded bg-mark px-1.5 font-semibold text-navy">carefully</mark> before it is loaded onto
            the truck.
          </p>
          <p className="mt-4 border-t border-white/25 pt-4 text-white/90">
            Cần một trạng từ bổ nghĩa cho động từ <span lang="en">“inspect”</span>, nên chọn{" "}
            <span lang="en">“carefully”</span> thay vì <span lang="en">“careful”</span>.
          </p>
        </figure>
      </section>
      <section className="pb-14">
        <h2 className="mb-5 text-2xl font-bold">Học theo ba bước</h2>
        <ol className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <li key={step.href} className="border-t-2 border-ink pt-4">
              <h3 className="text-lg font-bold">{i + 1}. {step.title}</h3>
              <p className="mt-1 text-muted">{step.text}</p>
              <Link href={!user && step.href === "/so-loi-sai" ? "/dang-nhap?che-do=dang-ky" : step.href}
                className="inline-block py-2 font-medium text-brand underline underline-offset-4">
                {!user && step.href === "/so-loi-sai" ? "Tạo tài khoản để lưu lỗi sai" : step.action}
              </Link>
            </li>
          ))}
        </ol>
      </section>
      <section>
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 className="text-2xl font-bold">Các phần của đề</h2>
          <Link href="/cau-truc-de-thi" className="py-2 text-brand underline underline-offset-4">Cấu trúc đề thi hiện hành</Link>
        </div>
        <PartList />
      </section>
    </>
  );
}
