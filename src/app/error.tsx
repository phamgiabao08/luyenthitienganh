"use client";

export default function ErrorPage() {
  return (
    <>
      <h1 className="text-3xl font-bold">Trang chưa tải được</h1>
      <p className="my-4 text-muted">Hệ thống gặp sự cố. Hãy tải lại trang sau ít phút.</p>
      <button className="btn" onClick={() => location.reload()}>Tải lại</button>
    </>
  );
}
