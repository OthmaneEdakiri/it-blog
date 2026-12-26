import Link from "next/link";
import { Search } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/blog", label: "Articles" },
  { href: "/categories", label: "Categories" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex h-16 w-full max-w-[1152px] items-center justify-between px-6">
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-2.5" aria-label="IT Blog home">
            <span className="flex h-8 w-6 items-center justify-center rounded-sm bg-primary font-heading text-sm font-bold text-primary-foreground">
              IT
            </span>
            <span className="font-heading text-[1.35rem] font-bold tracking-tight text-foreground">
              IT Blog
            </span>
          </Link>
          <nav aria-label="Main navigation" className="flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={
                  link.href === "/"
                    ? "text-sm font-medium text-foreground"
                    : "text-sm text-muted-foreground transition-colors hover:text-primary"
                }
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <button
          type="button"
          aria-label="Search articles"
          className="flex size-10 items-center justify-center text-foreground transition-colors hover:text-primary"
        >
          <Search className="size-5" strokeWidth={1.75} />
        </button>
      </div>
    </header>
  );
}
