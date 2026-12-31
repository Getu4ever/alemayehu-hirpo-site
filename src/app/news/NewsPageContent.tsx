"use client";

import type { NewsArticle } from "@/data/news";
import { useLanguage } from "@/i18n/LanguageProvider";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArticleCard } from "@/components/news/ArticleCard";
import { NewsMediaCard } from "@/components/news/NewsMediaCard";

export function NewsPageContent({ articles }: { articles: NewsArticle[] }) {
  const { t } = useLanguage();

  if (!articles.length) {
    return <EmptyState message={t.noNews} />;
  }

  const [featured, ...rest] = articles;

  return (
    <div className="grid gap-6 md:grid-cols-2">
      {[featured, ...rest]
        .filter((article): article is NewsArticle => Boolean(article))
        .map((article) =>
          article.mediaUrl ? (
            <NewsMediaCard key={article.id} article={article} />
          ) : (
            <ArticleCard key={article.id} article={article} />
          ),
        )}
    </div>
  );
}
