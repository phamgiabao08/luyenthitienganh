import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { emailEnabled } from "@/lib/email";
import { ForgotForm } from "./forgot-form";

export const metadata: Metadata = { title: "Quên mật khẩu" };
export const dynamic = "force-dynamic";

export default function ForgotPasswordPage() {
  if (!emailEnabled) notFound();
  return <ForgotForm />;
}
