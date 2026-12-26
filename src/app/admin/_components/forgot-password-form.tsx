"use client";

import Link from "next/link";
import { ArrowLeft, AtSign } from "lucide-react";

export function ForgotPasswordForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()} className="mt-7">
      <div>
        <label htmlFor="reset-email" className="block text-[0.8125rem] font-medium text-foreground">
          Work email
        </label>
        <div className="relative mt-1.5">
          <AtSign className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-[#847071]" />
          <input
            id="reset-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="author@itblog.dev"
            className="h-12 w-full rounded-[10px] border border-[#f1dedf] bg-white pr-4 pl-11 text-sm text-foreground placeholder:text-[#847071] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
        <p className="mt-2 text-[0.75rem] text-muted-foreground">
          Reset links expire after 30 minutes and can only be used once.
        </p>
      </div>
      <button
        type="submit"
        className="mt-6 h-10 w-full rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Send reset link
      </button>
      <Link
        href="/admin/login"
        className="mt-5 inline-flex items-center gap-1.5 text-[0.8125rem] font-medium text-primary hover:underline"
      >
        <ArrowLeft className="size-3.5" />
        Back to staff sign in
      </Link>
    </form>
  );
}
