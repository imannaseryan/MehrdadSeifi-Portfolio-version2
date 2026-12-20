// /articles/<slug> — EN article page for the 3 NEW articles.
// The 4 already-live articles keep their live pages; this route must not
// shadow them. generateStaticParams only emits the new slugs, and unknown
// slugs 404 — on merge, keep the live article routes/files as they are and
// add these new slugs (see LAYOUT-PATCH.md §5).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNewArticle, newArticles } from "../../../lib/articles";
import { siteInfo } from "../../../lib/site-data";
import ArticleView from "../../../components/ArticleView";
import PageShell from "../../../components/PageShell";

export function generateStaticParams() {
  return newArticles.map((a) => ({ slug: a.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const article = getNewArticle(params.slug);
  if (!article) return {};
  return {
    title: `${article.title.en} — Mehrdad Seifi`,
    description: article.description.en,
    alternates: {
      canonical: `/articles/${article.slug}`,
      languages: {
        en: `/articles/${article.slug}`,
        fa: `/articles/fa/${article.slug}`,
        "x-default": `/articles/${article.slug}`,
      },
    },
    openGraph: {
      title: article.title.en,
      description: article.description.en,
      url: `${siteInfo.url}/articles/${article.slug}`,
      type: "article",
      publishedTime: article.datePublished,
    },
  };
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = getNewArticle(params.slug);
  if (!article) notFound();
  return (
    <PageShell lang="en" langHref={`/articles/fa/${article.slug}`}>
      <ArticleView article={article} lang="en" />
    </PageShell>
  );
}
