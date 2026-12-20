// /articles/fa/<slug> — FA article page for the 3 NEW articles
// (live FA pattern). Same merge rule as the EN route: only new slugs are
// emitted; live FA articles keep their existing pages.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNewArticle, newArticles } from "../../../../lib/articles";
import { siteInfo } from "../../../../lib/site-data";
import ArticleView from "../../../../components/ArticleView";
import PageShell from "../../../../components/PageShell";

export function generateStaticParams() {
  return newArticles.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getNewArticle(params.slug);
  if (!article) return {};
  return {
    title: `${article.title.fa} — مهرداد سیفی`,
    description: article.description.fa,
    alternates: {
      canonical: `/articles/fa/${article.slug}`,
      languages: {
        en: `/articles/${article.slug}`,
        fa: `/articles/fa/${article.slug}`,
        "x-default": `/articles/${article.slug}`,
      },
    },
    openGraph: {
      title: article.title.fa,
      description: article.description.fa,
      url: `${siteInfo.url}/articles/fa/${article.slug}`,
      type: "article",
      publishedTime: article.datePublished,
      locale: "fa_IR",
    },
  };
}

export default function ArticleFaPage({ params }: { params: { slug: string } }) {
  const article = getNewArticle(params.slug);
  if (!article) notFound();
  return (
    <PageShell lang="fa" langHref={`/articles/${article.slug}`}>
      <ArticleView article={article} lang="fa" />
    </PageShell>
  );
}
