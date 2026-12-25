import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1 className="text-3xl font-bold">Không tìm thấy trang</h1>
      <p className="my-4 text-muted">Địa chỉ có thể đã thay đổi, hoặc bạn không có quyền xem trang này.</p>
      <Link href="/luyen-tap" className="btn">Đến trang luyện tập</Link>
    </>
  );
}
