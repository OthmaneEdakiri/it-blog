import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#fff8f7] px-4 py-12">
      <div className="w-full max-w-[447px]">
        <div className="mb-[26px] flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label="IT Blog home">
            <span className="flex h-[30px] w-[30px] items-center justify-center rounded-[5px] bg-primary font-heading text-[15px] font-bold text-primary-foreground">
              IT
            </span>
            <span className="font-heading text-[1.35rem] font-bold tracking-tight text-foreground">
              IT Blog
            </span>
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[0.8125rem] text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-3.5" />
            Public site
          </Link>
        </div>
        <div className="rounded-2xl border border-[#f1dedf] bg-white p-[26px]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function AuthFootnote() {
  return (
    <div className="mt-11 flex items-start gap-3">
      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full border border-[#f1dedf] font-heading text-[9px] font-bold text-primary">
        IT
      </span>
      <p className="text-[0.75rem] leading-relaxed text-muted-foreground">
        Author, Editor, and Admin access only. Protected by database sessions.
      </p>
    </div>
  );
}
