/** Trang được phép quay lại sau khi đăng nhập. Chỉ nhận các mã này, nên không ai dẫn người học sang website khác được. */
const NEXT_PAGES = {
  "thi-thu": { href: "/thi-thu", reason: "Bài thi thử dài nên cần tài khoản để lưu bài giữa chừng." },
  "lo-trinh": { href: "/lo-trinh", reason: "Lộ trình dựa trên bài bạn đã làm, nên cần tài khoản để lưu." },
} as const;

export type NextPage = keyof typeof NEXT_PAGES;

export function nextPage(value: unknown) {
  return typeof value === "string" && Object.hasOwn(NEXT_PAGES, value) ? { id: value as NextPage, ...NEXT_PAGES[value as NextPage] } : null;
}
