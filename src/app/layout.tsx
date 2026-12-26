import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import Link from "next/link";
import { ThemeSwitch } from "@/components/theme-switch";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME } from "@/lib/site";
import "./globals.css";

const font = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: { default: `${SITE_NAME}: luyện thi TOEIC Nghe, Nói, Đọc, Viết`, template: `%s | ${SITE_NAME}` },
  description: "Luyện thi TOEIC bốn kỹ năng theo từng dạng bài, bằng tiếng Việt.",
};

const FOOTER: { title: string; links: [href: string, label: string][] }[] = [
  { title: "Học", links: [["/tu-vung", "Từ vựng"], ["/nen-tang", "Ngữ pháp"], ["/chien-thuat", "Chiến thuật từng Part"], ["/tu-vung/de-nham", "Cặp từ dễ nhầm"]] },
  { title: "Luyện thi", links: [["/luyen-tap", "Luyện từng phần"], ["/thi-thu", "Thi thử"], ["/chep-chinh-ta", "Chép chính tả"], ["/cau-truc-de-thi", "Cấu trúc đề thi"], ["/nguon", "Nguồn và giấy phép"], ["/quyen-rieng-tu", "Quyền riêng tư"]] },
];

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" suppressHydrationWarning className={`${font.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        {/* Chạy trước khi vẽ trang, để người chọn nền tối không bị lóe trắng. */}
        <script dangerouslySetInnerHTML={{ __html: `try{var t=localStorage.getItem("giao-dien");if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch(e){}` }} />
        <SiteHeader />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:py-12">{children}</main>
        <footer className="border-t border-line bg-paper">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 sm:grid-cols-[1.4fr_1fr_1fr]">
            <div className="col-span-2 sm:col-span-1">
              <p className="text-xl font-bold text-brand">{SITE_NAME}</p>
              <p className="mt-2 mb-5 max-w-xs text-muted">Luyện TOEIC bằng tiếng Việt, từ con số không đến khi làm trọn đề.</p>
              <ThemeSwitch />
            </div>
            {FOOTER.map((group) => (
              <nav key={group.title} aria-label={group.title}>
                <p className="mb-1 font-bold">{group.title}</p>
                <ul>{group.links.map(([href, label]) => <li key={href}><Link href={href} className="inline-flex min-h-10 items-center text-muted underline-offset-4 hover:text-brand hover:underline">{label}</Link></li>)}</ul>
              </nav>
            ))}
          </div>
          <p className="mx-auto max-w-6xl border-t border-line px-4 py-5 text-sm text-muted">
            TOEIC là nhãn hiệu đã đăng ký của ETS. {SITE_NAME} là website độc lập, không liên kết với ETS và không được ETS bảo trợ.
          </p>
        </footer>
      </body>
    </html>
  );
}
