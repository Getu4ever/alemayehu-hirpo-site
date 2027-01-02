"use client";

import Image from "next/image";
import Link from "next/link";
import type { NewsArticle } from "@/data/news";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";

export function NewsArticleContent({ article }: { article: NewsArticle }) {
  const { bilingual, locale } = useLanguage();
  const title = bilingual(article.title);

  return (
    <article className="pt-32 pb-20">
      <Container narrow>
        <Link href="/news" className="mb-8 inline-block text-sm text-gold hover:text-gold-soft">
          {locale === "am" ? "← ዜና" : "← News"}
        </Link>
        <p className="mb-4 text-xs uppercase tracking-[0.22em] text-gold">
          {article.category}{article.publishedAt ? ` · ${article.publishedAt}` : ""}
        </p>
        <h1 className="mb-8 font-display text-4xl text-ivory md:text-5xl">{title}</h1>
        {!article.mediaUrl ? (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden border border-border">
            <Image src={article.coverImage} alt={title} fill sizes="800px" className="object-cover" priority />
          </div>
        ) : null}
        {article.mediaUrl ? (
          <div className="mb-10">
            <div className="mx-auto h-[591px] w-full max-w-[380px] overflow-hidden border border-border bg-surface">
              <iframe
                suppressHydrationWarning
                src={`https://www.facebook.com/plugins/video.php?height=476&href=${encodeURIComponent(`${article.mediaUrl}/`)}&show_text=true&width=380&t=0`}
                title={locale === "am" ? "የአዲስ ዓመት ዋዜማ ዝግጅት ሪል" : "New Year’s Eve event reel"}
                className="h-full w-full"
                scrolling="no"
                frameBorder="0"
                style={{ border: "none", overflow: "hidden" }}
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <a
              href={article.mediaUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-block text-sm text-gold underline underline-offset-4 hover:text-gold-soft"
            >
              {locale === "am" ? "ፖስተሩን በFacebook ይመልከቱ ↗" : "View the event poster on Facebook ↗"}
            </a>
          </div>
        ) : null}
        <div className={`prose-invert space-y-4 whitespace-pre-line leading-relaxed text-cream/85 ${locale === "am" ? "amharic" : ""}`}>
          {bilingual(article.body)}
        </div>
      </Container>
    </article>
  );
}
