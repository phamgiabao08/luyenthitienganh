import Link from "next/link";
import { ExamCards } from "@/components/exam-cards";
import { FeatureHighlights } from "@/components/feature-highlights";
import { HeroMindmap } from "@/components/hero-mindmap";
import { Photo } from "@/components/photo";
import { Roadmap } from "@/components/roadmap";
import { SKILL, SKILL_NAMES, SkillIcon } from "@/components/skill";
import { StatsBar } from "@/components/stats-bar";

export default function Home() {
  return (
    <>
      <section className="relative mb-5 overflow-hidden rounded-3xl bg-hero text-white">
        <div className="relative px-6 py-9 sm:px-10 sm:py-14 lg:w-[56%]">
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
        <HeroMindmap className="mx-auto h-72 w-full max-w-lg px-4 pb-8 sm:h-80 lg:absolute lg:inset-y-0 lg:right-6 lg:h-full lg:w-[41%] lg:px-0 lg:py-12" />
      </section>
      <StatsBar />
      <section className="py-14">
        <h2 className="text-2xl font-bold">Vào thi thử</h2>
        <p className="mt-1 mb-5 max-w-prose text-muted">Bấm giờ như phòng thi, có ước lượng điểm và chỉ ra phần cần luyện thêm. Cần tài khoản để lưu bài.</p>
        <ExamCards />
      </section>
      <section className="band py-14">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-x-6">
          <h2 className="text-2xl font-bold">Bạn muốn luyện kỹ năng nào?</h2>
          <Link href="/cau-truc-de-thi" className="py-2 text-brand underline underline-offset-4">Cấu trúc đề thi hiện hành</Link>
        </div>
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
      <section className="py-14">
        <h2 className="text-2xl font-bold">Lộ trình theo chặng điểm</h2>
        <p className="mt-1 mb-5 max-w-prose text-muted">Chọn chặng gần với điểm hiện tại của bạn. Mốc điểm chỉ để gợi ý nơi bắt đầu. <Link href="/lo-trinh" className="font-medium text-brand underline underline-offset-4">Lập lộ trình theo ngày thi của bạn</Link></p>
        <Roadmap />
      </section>
      <FeatureHighlights />
    </>
  );
}
