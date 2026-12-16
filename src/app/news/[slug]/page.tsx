import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { seedNewsArticles } from "@/data/news";
import { getArticleBySlug } from "@/lib/news-store";
import { createPageMetadata } from "@/lib/metadata";
import { NewsArticleContent } from "./NewsArticleContent";

export function generateStaticParams() {
  // Seed slugs for build; admin-published posts resolve at request time.
  if (seedNewsArticles.length === 0) return [{ slug: "_" }];
  return seedNewsArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  await connection();
  const article = await getArticleBySlug(slug);
  if (!article) return {};
  return createPageMetadata({
    title: article.title.en,
    description: article.excerpt.en,
    path: `/news/${article.slug}`,
  });
}

async function ArticleBody({ slug }: { slug: string }) {
  await connection();
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  return <NewsArticleContent article={article} />;
}

export default async function NewsArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <Suspense fallback={null}>
      <ArticleBody slug={slug} />
    </Suspense>
  );
}
