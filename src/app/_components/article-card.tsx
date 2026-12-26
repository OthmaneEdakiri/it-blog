import Link from "next/link";
import { CoverArt, type CoverVariant } from "./cover-art";

export type Article = {
  category: string;
  readingTime: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  cover: CoverVariant;
  href: string;
};

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-sm">
      <Link href={article.href} className="block aspect-[16/9] w-full overflow-hidden border-b border-[#edd6d7]">
        <CoverArt variant={article.cover} />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center rounded-full bg-[#99efe5] px-3 py-1 text-[11px] font-medium text-[#004d46]">
            {article.category}
          </span>
          <span className="text-[11px] text-muted-foreground">{article.readingTime}</span>
        </div>
        <h3 className="mt-5 font-heading text-[1.5rem] font-bold leading-[1.18] tracking-tight text-foreground">
          <Link href={article.href} className="transition-colors hover:text-primary">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3.5 line-clamp-3 text-[0.875rem] leading-relaxed text-muted-foreground">
          {article.excerpt}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 border-t border-[#edd6d7] pt-4 text-[0.75rem]">
          <span className="font-medium text-foreground">{article.author}</span>
          <time className="text-muted-foreground">{article.date}</time>
        </div>
      </div>
    </article>
  );
}
