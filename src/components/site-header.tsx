import Link from "next/link";
import { signOut } from "@/app/actions";
import { getUser } from "@/lib/session";
import { SITE_NAME } from "@/lib/site";

const link = "inline-flex min-h-11 items-center rounded-md px-2.5 font-medium hover:bg-wash";

export async function SiteHeader() {
  const user = await getUser();
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-4 px-4 py-2">
        <Link href="/" className="mr-auto inline-flex min-h-11 items-center text-lg font-bold">{SITE_NAME}</Link>
        <nav aria-label="Chính" className="-mx-2.5 flex flex-wrap items-center text-sm sm:text-base">
          <Link href="/luyen-tap" className={link}>Luyện tập</Link>
          {user ? (
            <>
              <Link href="/so-loi-sai" className={link}>Lỗi sai</Link>
              <Link href="/bang-dieu-khien" className={link}>Của tôi</Link>
              {user.role === "admin" && <Link href="/quan-tri" className={link}>Quản trị</Link>}
              <form action={signOut}><button className={link}>Đăng xuất</button></form>
            </>
          ) : (
            <Link href="/dang-nhap" className={link}>Đăng nhập</Link>
          )}
        </nav>
      </div>
    </header>
  );
}
