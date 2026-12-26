import "server-only";
import { headers } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { auth } from "./auth";
import type { NextPage } from "./next-page";

export const getUser = cache(async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  return session?.user ?? null;
});

export async function requireUser(next?: NextPage) {
  return (await getUser()) ?? redirect(next ? `/dang-nhap?tiep=${next}` : "/dang-nhap");
}

/** Gọi trong MỌI trang và action quản trị; layout không đủ để bảo vệ. */
export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "admin") notFound();
  return user;
}
