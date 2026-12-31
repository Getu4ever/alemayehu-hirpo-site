"use client";

import type { NewsArticle } from "@/data/news";
import { useLanguage } from "@/i18n/LanguageProvider";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArticleCard } from "@/components/news/ArticleCard";
import Link from "next/link";

export function NewsPageContent({ articles }: { articles: NewsArticle[] }) {
  const { t, bilingual } = useLanguage();

  if (!articles.length) {
    return <EmptyState message={t.noNews} />;
  }

  const [featured, ...rest] = articles;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {[featured, ...rest].filter((article): article is NewsArticle => Boolean(article)).map((article) => (
        article.mediaUrl ? (
          <article key={article.id} className="border border-border bg-surface/30">
            <div className="mx-auto h-[591px] w-full max-w-[380px] overflow-hidden bg-forest/20">
              <iframe
                src={`https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(`${article.mediaUrl}/`)}&show_text=true&width=380&t=0`}
                title={article.title.en}
                className="h-full w-full"
                scrolling="no"
                frameBorder="0"
                style={{ border: "none", overflow: "hidden" }}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <Link href={`/news/${article.slug}`} className="group block p-5">
              <p className="mb-2 text-[0.65rem] uppercase tracking-[0.2em] text-gold">{article.category}</p>
              <h3 className="mb-2 font-display text-xl text-ivory transition-colors group-hover:text-gold">
                {bilingual(article.title)}
              </h3>
              <p className="text-sm text-muted">{bilingual(article.excerpt)}</p>
            </Link>
          </article>
        ) : (
          <ArticleCard key={article.id} article={article} />
        )
      ))}
    </div>
  );
}
