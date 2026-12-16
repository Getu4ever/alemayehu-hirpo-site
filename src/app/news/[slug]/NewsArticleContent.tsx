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
        <div className="relative mb-10 aspect-[16/9] overflow-hidden border border-border">
          <Image src={article.coverImage} alt={title} fill sizes="800px" className="object-cover" priority />
        </div>
        <div className={`prose-invert space-y-4 whitespace-pre-line leading-relaxed text-cream/85 ${locale === "am" ? "amharic" : ""}`}>
          {bilingual(article.body)}
        </div>
      </Container>
    </article>
  );
}
