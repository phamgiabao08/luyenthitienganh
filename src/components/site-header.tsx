import Link from "next/link";
import { signOut } from "@/app/actions";
import { getUser } from "@/lib/session";
import { SITE_NAME } from "@/lib/site";

const link = "inline-flex min-h-11 items-center rounded-md px-2 font-medium hover:bg-select hover:text-brand sm:px-2.5";

export async function SiteHeader() {
  const user = await getUser();
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-2 px-4 py-2 text-sm sm:text-base">
        <Link href="/" className="mr-auto inline-flex min-h-11 items-center text-xl font-bold text-brand">{SITE_NAME}</Link>
        {/* Trên điện thoại, menu nằm riêng một hàng dưới tên website. */}
        <nav aria-label="Chính" className="order-last -mx-2 flex w-full flex-wrap items-center sm:order-none sm:mx-0 sm:w-auto">
          <Link href="/tu-vung" className={link}>Từ vựng</Link>
          <Link href="/nen-tang" className={link}>Ngữ pháp</Link>
          <Link href="/luyen-tap" className={link}>Luyện đề</Link>
          {user && (
            <>
              <Link href="/so-loi-sai" className={link}>Lỗi sai</Link>
              {user.role === "admin" && <Link href="/quan-tri" className={link}>Quản trị</Link>}
            </>
          )}
        </nav>
        {user && <Link href="/bang-dieu-khien" className={link}>Của tôi</Link>}
        {user
          ? <form action={signOut}><button className={link}>Đăng xuất</button></form>
          : <Link href="/dang-nhap" className={link}>Đăng nhập</Link>}
      </div>
    </header>
  );
}
