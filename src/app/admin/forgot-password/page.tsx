import type { Metadata } from "next";
import { AuthFootnote, AuthShell } from "../_components/auth-shell";
import { ForgotPasswordForm } from "../_components/forgot-password-form";

export const metadata: Metadata = {
  title: "Reset Password — IT Blog",
  description: "Request a password reset link for your IT Blog staff account.",
};

export default function AdminForgotPasswordPage() {
  return (
    <AuthShell>
      <h1 className="font-heading text-[1.875rem] font-bold leading-tight tracking-tight text-foreground">
        Reset your password
      </h1>
      <p className="mt-2.5 text-[0.875rem] leading-[1.55] text-muted-foreground">
        Enter your staff email address and we&apos;ll send a secure link to choose a new password.
      </p>
      <ForgotPasswordForm />
      <AuthFootnote />
    </AuthShell>
  );
}
