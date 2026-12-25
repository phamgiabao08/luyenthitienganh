import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { googleEnabled } from "@/lib/auth";
import { emailEnabled } from "@/lib/email";
import { getUser } from "@/lib/session";
import { AuthForm } from "./auth-form";

export const metadata: Metadata = { title: "Đăng nhập" };

export default async function SignInPage({ searchParams }: PageProps<"/dang-nhap">) {
  if (await getUser()) redirect("/bang-dieu-khien");
  const signUp = (await searchParams)["che-do"] === "dang-ky";
  return <AuthForm key={String(signUp)} signUp={signUp} googleEnabled={googleEnabled} emailEnabled={emailEnabled} />;
}
