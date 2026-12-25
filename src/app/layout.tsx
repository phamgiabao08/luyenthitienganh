import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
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

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${font.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:py-12">{children}</main>
        <footer className="border-t border-line">
          <p className="mx-auto max-w-5xl px-4 py-6 text-sm text-muted">
            TOEIC là nhãn hiệu đã đăng ký của ETS. {SITE_NAME} là website độc lập, không liên kết với ETS và
            không được ETS bảo trợ.
          </p>
        </footer>
      </body>
    </html>
  );
}
