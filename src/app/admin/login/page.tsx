import type { Metadata } from "next";
import { AuthFootnote, AuthShell } from "../_components/auth-shell";
import { LoginForm } from "../_components/login-form";

export const metadata: Metadata = {
  title: "Staff Sign In — IT Blog",
  description: "Sign in with your editorial team credentials to access drafts, reviews, and publishing tools.",
};

export default function AdminLoginPage() {
  return (
    <AuthShell>
      <h1 className="font-heading text-[1.875rem] font-bold leading-tight tracking-tight text-foreground">
        Staff Sign In
      </h1>
      <p className="mt-2.5 text-[0.875rem] leading-[1.55] text-muted-foreground">
        Sign in with your editorial team credentials to access drafts, reviews, and publishing tools.
      </p>
      <LoginForm />
      <AuthFootnote />
    </AuthShell>
  );
}
