import Link from "next/link";
import { MainNav } from "@/components/main-nav";
import { signOut } from "@/app/actions";
import { getUser } from "@/lib/session";
import { SITE_NAME } from "@/lib/site";

const link = "inline-flex min-h-11 items-center rounded-md px-2 font-medium hover:bg-select hover:text-brand sm:px-2.5";

export async function SiteHeader() {
  const user = await getUser();
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-2 px-4 py-2 text-sm sm:text-base">
        <Link href="/" className="mr-auto inline-flex min-h-11 items-center text-xl font-bold text-brand">{SITE_NAME}</Link>
        {/* Trên điện thoại, menu nằm riêng một hàng dưới tên website. */}
        <nav aria-label="Chính" className="order-last -mx-1.5 flex w-full flex-wrap items-center sm:order-none sm:mx-0 sm:w-auto">
          <MainNav items={[
            { href: "/tu-vung", label: "Từ vựng", also: ["/on-tu"] },
            { href: "/nen-tang", label: "Ngữ pháp", also: ["/ngu-phap"] },
            { href: "/luyen-tap", label: "Luyện đề", also: ["/lam-bai", "/ket-qua", "/chien-thuat", "/viet-bai", "/noi", "/chep-chinh-ta"] },
            { href: "/thi-thu", label: "Thi thử" },
            ...(user ? [{ href: "/so-loi-sai", label: "Lỗi sai" }] : []),
            ...(user?.role === "admin" ? [{ href: "/quan-tri", label: "Quản trị" }] : []),
          ]} />
        </nav>
        {user && <MainNav items={[{ href: "/bang-dieu-khien", label: "Của tôi", also: ["/lo-trinh", "/lich-su", "/tai-khoan"] }]} />}
        {user
          ? <form action={signOut}><button className={link}>Đăng xuất</button></form>
          : <Link href="/dang-nhap" className={link}>Đăng nhập</Link>}
      </div>
    </header>
  );
}
