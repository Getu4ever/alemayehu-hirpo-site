"use client";

import Link from "next/link";
import type { NewsArticle } from "@/data/news";
import { useLanguage } from "@/i18n/LanguageProvider";
import { formatDate } from "@/lib/utils";

export function NewsMediaCard({ article }: { article: NewsArticle }) {
  const { bilingual, locale } = useLanguage();
  if (!article.mediaUrl) return null;

  return (
    <article className="border border-border bg-surface/30">
      <div className="mx-auto h-[591px] w-full max-w-[380px] overflow-hidden bg-forest/20">
        <iframe
          suppressHydrationWarning
          src={`https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(`${article.mediaUrl}/`)}&show_text=true&width=380&t=0`}
          title={bilingual(article.title)}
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
        <p className="mb-2 text-[0.65rem] uppercase tracking-[0.2em] text-gold">
          {article.category}
          {article.publishedAt ? ` · ${formatDate(article.publishedAt, locale)}` : ""}
        </p>
        <h3 className="mb-2 font-display text-xl text-ivory transition-colors group-hover:text-gold">
          {bilingual(article.title)}
        </h3>
        <p className="text-sm text-muted">{bilingual(article.excerpt)}</p>
      </Link>
    </article>
  );
}
