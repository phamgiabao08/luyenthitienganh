import Link from "next/link";
import { ExamCards } from "@/components/exam-cards";
import { FeatureHighlights } from "@/components/feature-highlights";
import { PartList } from "@/components/part-list";
import { Photo } from "@/components/photo";
import { Roadmap } from "@/components/roadmap";
import { SKILL, SKILL_NAMES, SkillIcon } from "@/components/skill";
import { StatsBar } from "@/components/stats-bar";

export default function Home() {
  return (
    <>
      <section className="relative mb-5 overflow-hidden rounded-3xl bg-hero text-white">
        {/* Bản máy tính có mép trái hòa vào khung xanh; bản điện thoại nằm trên chữ nên nền sáng đều. */}
        <picture>
          <source media="(min-width: 48rem)" srcSet="/images/giao-dien/trang-chu.webp" />
          <Photo eager src="/images/giao-dien/trang-chu-dien-thoai.webp" className="h-72 w-full object-[50%_85%] sm:h-80 md:absolute md:inset-y-0 md:right-0 md:h-full md:w-[46%] md:object-bottom" />
        </picture>
        <div className="relative px-6 py-9 sm:px-10 sm:py-14 md:w-[56%]">
          <p className="mb-3 inline-block rounded-md bg-accent px-2.5 py-1 text-sm font-bold text-navy">Miễn phí</p>
          <h1 className="text-white text-3xl leading-tight font-bold text-balance sm:text-5xl sm:leading-tight">Luyện TOEIC đủ Nghe, Nói, Đọc, Viết</h1>
          <p className="mt-4 max-w-prose text-lg text-white">
            Bắt đầu từ con số không cũng được: học từ vựng và ngữ pháp cốt lõi, luyện từng phần của đề, rồi sửa đúng những chỗ bạn còn sai.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/thi-thu" className="btn-cta">Thi thử ngay</Link>
            <Link href="/on-tu" className="inline-flex min-h-12 items-center rounded-lg border border-white/50 px-5 font-semibold hover:bg-white/10">Học 10 từ đầu tiên</Link>
          </div>
        </div>
      </section>
      <StatsBar />
      <section className="pb-14">
        <h2 className="text-2xl font-bold">Vào thi thử</h2>
        <p className="mt-1 mb-5 max-w-prose text-muted">Bấm giờ như phòng thi, có ước lượng điểm và chỉ ra phần cần luyện thêm. Cần tài khoản để lưu bài.</p>
        <ExamCards />
      </section>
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
        <h2 className="text-2xl font-bold">Lộ trình theo chặng điểm</h2>
        <p className="mt-1 mb-5 max-w-prose text-muted">Chọn chặng gần với điểm hiện tại của bạn. Mốc điểm chỉ để gợi ý nơi bắt đầu.</p>
        <Roadmap />
      </section>
      <FeatureHighlights />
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
