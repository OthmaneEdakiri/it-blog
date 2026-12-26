import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ArticleCard, type Article } from "./_components/article-card";
import { CoverArt } from "./_components/cover-art";
import { SiteFooter } from "./_components/site-footer";
import { SiteHeader } from "./_components/site-header";

const featured = {
  category: "Databases",
  readingTime: "9 min read",
  date: "Dec 20, 2026",
  title: "Zero-Downtime Schema Migrations on Multi-Terabyte PostgreSQL",
  excerpt:
    "A practical field guide to expand-and-contract rollouts, concurrent index builds, and lock-timeout guards for high-throughput Next.js and Prisma workloads.",
  author: "Othmane El-Mansouri",
  role: "Staff Database Architect",
  initials: "OE",
  href: "/blog/zero-downtime-schema-migrations",
};

const articles: Article[] = [
  {
    category: "Search & Indexing",
    readingTime: "7 min read",
    title: "Bilingual Full-Text Search with PostgreSQL GIN Indexes",
    excerpt:
      "Combining hand-written SQL tsvector migrations with Arabic and English text-search configurations—without an external search cluster.",
    author: "Nadia Haddad",
    date: "Dec 18, 2026",
    cover: "index",
    href: "/blog/bilingual-full-text-search-postgresql-gin",
  },
  {
    category: "Next.js Architecture",
    readingTime: "6 min read",
    title: "Deterministic Cache Revalidation on Editorial Publish",
    excerpt:
      "Coordinating transactional status updates with on-demand revalidation across home, category, tag, and RSS routes in Next.js App Router.",
    author: "Othmane El-Mansouri",
    date: "Dec 15, 2026",
    cover: "cache",
    href: "/blog/deterministic-cache-revalidation-editorial-publish",
  },
  {
    category: "Security & Media",
    readingTime: "5 min read",
    title: "Verifying Real MIME Types After Direct S3 Signed Uploads",
    excerpt:
      "Why serverless request limits require signed object-storage URLs, and how we strip EXIF metadata and reject spoofed extensions before registration.",
    author: "Tariq Benali",
    date: "Dec 14, 2026",
    cover: "note",
    href: "/blog/verifying-real-mime-types-s3-signed-uploads",
  },
  {
    category: "Authentication",
    readingTime: "8 min read",
    title: "Instant Session Revocation with Auth.js and PostgreSQL",
    excerpt:
      "Replacing stateless JWT claims with database-backed session checks so deactivated staff accounts lose access on their very next request.",
    author: "Nadia Haddad",
    date: "Dec 11, 2026",
    cover: "architecture",
    href: "/blog/instant-session-revocation-authjs-postgresql",
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto grid w-full max-w-[1152px] grid-cols-1 items-center gap-10 px-6 pt-16 pb-[68px] lg:grid-cols-[minmax(0,624px)_minmax(0,432px)] lg:gap-12">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded-full bg-[#99efe5] px-3 py-1 text-[11px] font-medium text-[#004d46]">
                {featured.category}
              </span>
              <span className="text-[0.8125rem] text-muted-foreground">
                · {featured.readingTime} · {featured.date}
              </span>
            </div>
            <h1 className="mt-9 font-heading text-[2.75rem] font-bold leading-[1.1] tracking-tight text-foreground sm:text-[3rem]">
              <Link href={featured.href} className="transition-colors hover:text-primary">
                {featured.title}
              </Link>
            </h1>
            <p className="mt-5 max-w-[600px] text-[0.9375rem] leading-[1.75] text-muted-foreground">
              {featured.excerpt}
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <span className="flex size-11 items-center justify-center rounded-full bg-primary font-heading text-sm font-bold text-primary-foreground">
                  {featured.initials}
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">{featured.author}</p>
                  <p className="text-xs text-muted-foreground">{featured.role}</p>
                </div>
              </div>
              <Link
                href={featured.href}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Read article <ArrowRight className="size-4" />
              </Link>
            </div>
          </div>
          <Link
            href={featured.href}
            className="block aspect-[16/9] w-full overflow-hidden rounded-xl"
            aria-label={`Read ${featured.title}`}
          >
            <CoverArt variant="hero" />
          </Link>
        </section>

        <section className="bg-[#fff0f0] pt-[68px] pb-16">
          <div className="mx-auto w-full max-w-[1152px] px-6">
            <div className="mb-10 flex flex-wrap items-start justify-between gap-4">
              <div>
                <h2 className="font-heading text-[2rem] font-bold leading-tight tracking-tight text-foreground">
                  Latest Articles
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Recent engineering notes, postmortems, and implementation guides.
                </p>
              </div>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-primary hover:underline"
              >
                View all articles <ArrowRight className="size-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-[26px] md:grid-cols-2">
              {articles.map((article) => (
                <ArticleCard key={article.href} article={article} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
