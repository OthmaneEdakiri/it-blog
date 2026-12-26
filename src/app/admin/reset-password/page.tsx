import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { AuthFootnote, AuthShell } from "../_components/auth-shell";
import { ResetPasswordForm } from "../_components/reset-password-form";

export const metadata: Metadata = {
  title: "Choose a New Password — IT Blog",
  description: "Set a new password for your IT Blog staff account.",
};

export default function AdminResetPasswordPage() {
  return (
    <AuthShell>
      <h1 className="font-heading text-[1.875rem] font-bold leading-tight tracking-tight text-foreground">
        Choose a new password
      </h1>
      <p className="mt-2.5 text-[0.875rem] leading-[1.55] text-muted-foreground">
        Use a unique password of at least 12 characters to protect the editorial studio.
      </p>
      <ResetPasswordForm />
      <Link
        href="/admin/login"
        className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-3.5" />
        Back to staff sign in
      </Link>
      <AuthFootnote />
    </AuthShell>
  );
}
