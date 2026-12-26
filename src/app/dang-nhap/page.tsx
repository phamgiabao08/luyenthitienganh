import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { googleEnabled } from "@/lib/auth";
import { emailEnabled } from "@/lib/email";
import { getUser } from "@/lib/session";
import { nextPage } from "@/lib/next-page";
import { AuthForm } from "./auth-form";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function SignInPage({ searchParams }: PageProps<"/dang-nhap">) {
  const query = await searchParams;
  const next = nextPage(query.tiep);
  if (await getUser()) redirect(next?.href ?? "/bang-dieu-khien");
  const signUp = query["che-do"] === "dang-ky";
  return <AuthForm key={String(signUp)} signUp={signUp} googleEnabled={googleEnabled} emailEnabled={emailEnabled} next={next} />;
}
