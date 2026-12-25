import Link from "next/link";
import { LESSONS } from "@/content/grammar";
import { WORDS } from "@/content/vocabulary";
import { PartList } from "@/components/part-list";
import { Photo } from "@/components/photo";
import { SKILL, SKILL_NAMES, SkillIcon } from "@/components/skill";
import { StatsBar } from "@/components/stats-bar";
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
      <section className="relative mb-5 overflow-hidden rounded-3xl bg-navy text-white">
        <Photo eager src="/images/giao-dien/trang-chu.webp" className="h-52 w-full sm:h-64 md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[46%]" />
        <div className="relative px-6 py-9 sm:px-10 sm:py-14 md:w-[56%]">
          <h1 className="text-3xl leading-tight font-bold text-balance sm:text-5xl sm:leading-tight">Luyện TOEIC đủ Nghe, Nói, Đọc, Viết</h1>
          <p className="mt-4 max-w-prose text-lg text-white/85">
            Bắt đầu từ con số không cũng được: học từ vựng và ngữ pháp cốt lõi, luyện từng phần của đề, rồi sửa đúng những chỗ bạn còn sai.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/on-tu" className="inline-flex min-h-12 items-center rounded-lg bg-mark px-5 font-semibold text-navy hover:bg-white">Học 10 từ đầu tiên</Link>
            <Link href="/thi-thu" className="inline-flex min-h-12 items-center rounded-lg border border-white/50 px-5 font-semibold hover:bg-white/10">Thi thử 200 câu</Link>
          </div>
        </div>
      </section>
      <StatsBar />
      <section className="pb-14">
        <h2 className="mb-5 text-2xl font-bold">Bạn muốn luyện kỹ năng nào?</h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {SKILL_NAMES.map((name) => (
            <li key={name}>
              <Link href={`/luyen-tap#${name.toLowerCase()}`} className="card flex h-full flex-col">
                <Photo src={SKILL[name].photo} className="aspect-4/3 w-full" />
                <span className="p-4">
                  <span className={`flex items-center gap-2 text-lg font-bold ${SKILL[name].text}`}><SkillIcon skill={name} />{SKILL[name].vi}</span>
                  <span className="mt-1 block text-sm text-muted">{SKILL[name].about}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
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
