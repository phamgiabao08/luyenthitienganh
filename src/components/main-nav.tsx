"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export type NavItem = { href: string; label: string; also?: string[] };

/** Menu chính, tô màu mục đang mở. `also` là những đường dẫn thuộc cùng mục. */
export function MainNav({ items }: { items: NavItem[] }) {
  const path = usePathname();
  const inside = (base: string) => path === base || path.startsWith(`${base}/`);
  return items.map((item) => (
    <Link key={item.href} href={item.href} aria-current={[item.href, ...(item.also ?? [])].some(inside) ? "page" : undefined}
      className="inline-flex min-h-11 items-center rounded-md px-1.5 font-medium hover:bg-select hover:text-brand aria-[current=page]:bg-select aria-[current=page]:text-brand sm:px-2.5">
      {item.label}
    </Link>
  ));
}
