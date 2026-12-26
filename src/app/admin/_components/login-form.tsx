"use client";

import { useState } from "react";
import Link from "next/link";
import { AtSign, Eye, EyeOff, Lock } from "lucide-react";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={(event) => event.preventDefault()} className="mt-7">
      <div>
        <label htmlFor="work-email" className="block text-[0.8125rem] font-medium text-foreground">
          Work email
        </label>
        <div className="relative mt-1.5">
          <AtSign className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-[#847071]" />
          <input
            id="work-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="author@itblog.dev"
            className="h-12 w-full rounded-[10px] border border-[#f1dedf] bg-white pr-4 pl-11 text-sm text-foreground placeholder:text-[#847071] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
        </div>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between gap-3">
          <label htmlFor="staff-password" className="block text-[0.8125rem] font-medium text-foreground">
            Password
          </label>
          <Link
            href="/admin/forgot-password"
            className="text-[0.75rem] font-medium text-primary hover:underline"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative mt-2">
          <Lock className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-[#847071]" />
          <input
            id="staff-password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            minLength={12}
            required
            placeholder="Minimum 12 characters"
            className="h-12 w-full rounded-[10px] border border-[#f1dedf] bg-white pr-11 pl-11 text-sm text-foreground placeholder:text-[#847071] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
          />
          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute top-1/2 right-4 -translate-y-1/2 text-[#847071] transition-colors hover:text-foreground"
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
        <p className="mt-2 text-[0.75rem] text-muted-foreground">
          Staff accounts require at least 12 characters.
        </p>
      </div>

      <button
        type="submit"
        className="mt-5 h-10 w-full rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Sign in to studio
      </button>
    </form>
  );
}
