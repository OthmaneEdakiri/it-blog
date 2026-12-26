import Link from "next/link";

const footerLinks = [
  { href: "/blog", label: "Articles" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms" },
  { href: "/feed.xml", label: "RSS Feed" },
  { href: "/admin/login", label: "Staff login" },
];

export function SiteFooter() {
  return (
    <footer className="bg-background">
      <div className="mx-auto flex w-full max-w-[1152px] flex-col gap-8 px-6 py-10 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5" aria-label="IT Blog home">
            <span className="flex h-6 w-5 items-center justify-center rounded-sm bg-primary font-heading text-xs font-bold text-primary-foreground">
              IT
            </span>
            <span className="font-heading text-[1.15rem] font-bold tracking-tight text-foreground">
              IT Blog
            </span>
          </Link>
          <p className="mt-3.5 text-sm text-muted-foreground">
            Multi-author technology blog built on Next.js, TypeScript, and PostgreSQL.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3 md:pt-1">
          {footerLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.8125rem] text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
