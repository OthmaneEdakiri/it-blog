"use client";

import { useState } from "react";
import { Eye, EyeOff, Lock } from "lucide-react";

function PasswordField({
  id,
  label,
  placeholder,
  autoComplete,
}: {
  id: string;
  label: string;
  placeholder: string;
  autoComplete: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div>
      <label htmlFor={id} className="block text-[0.8125rem] font-medium text-foreground">
        {label}
      </label>
      <div className="relative mt-1.5">
        <Lock className="pointer-events-none absolute top-1/2 left-5 size-4 -translate-y-1/2 text-[#847071]" />
        <input
          id={id}
          name={id}
          type={visible ? "text" : "password"}
          autoComplete={autoComplete}
          minLength={12}
          required
          placeholder={placeholder}
          className="h-12 w-full rounded-[10px] border border-[#f1dedf] bg-white pr-11 pl-11 text-sm text-foreground placeholder:text-[#847071] focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/15"
        />
        <button
          type="button"
          onClick={() => setVisible((current) => !current)}
          aria-label={visible ? `Hide ${label}` : `Show ${label}`}
          className="absolute top-1/2 right-4 -translate-y-1/2 text-[#847071] transition-colors hover:text-foreground"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>
    </div>
  );
}

export function ResetPasswordForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()} className="mt-7">
      <PasswordField
        id="new-password"
        label="New password"
        placeholder="Minimum 12 characters"
        autoComplete="new-password"
      />
      <p className="mt-2 text-[0.75rem] text-muted-foreground">
        Staff accounts require at least 12 characters.
      </p>
      <div className="mt-5">
        <PasswordField
          id="confirm-password"
          label="Confirm new password"
          placeholder="Re-enter your new password"
          autoComplete="new-password"
        />
      </div>
      <button
        type="submit"
        className="mt-6 h-10 w-full rounded-lg bg-primary text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
      >
        Update password
      </button>
    </form>
  );
}
