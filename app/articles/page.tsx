// /articles — EN articles index (server component).
// Lists the 3 new articles + the 4 already-live articles. On the live site
// this replaces/extends the existing index data source (same URL).
import type { Metadata } from "next";
import Link from "next/link";
import { articleIndex } from "../../lib/articles";
import { siteInfo } from "../../lib/site-data";
import JsonLd from "../../components/JsonLd";
import PageShell from "../../components/PageShell";

export const metadata: Metadata = {
  title: "Articles — Mehrdad Seifi",
  description:
    "Buyer-intent articles on e-commerce with Medusa, building a DEX on BSC, AI support automation, Web3 security and the agent economy.",
  alternates: {
    canonical: "/articles",
    languages: { en: "/articles", fa: "/articles/fa", "x-default": "/articles" },
  },
  openGraph: {
    title: "Articles — Mehrdad Seifi",
    description: "Practical articles from real product work: Medusa e-commerce, DEX on BSC, response smart support, RailSync, Web3 security.",
    url: `${siteInfo.url}/articles`,
    type: "website",
  },
};

export default function ArticlesPage() {
  const itemListLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Articles — Mehrdad Seifi",
    itemListElement: articleIndex.map((a, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: a.title.en,
      url: `${siteInfo.url}/articles/${a.slug}`,
    })),
  };

  return (
    <PageShell lang="en" langHref="/articles/fa">
      <section className="section wrap articles-page">
        <JsonLd data={itemListLd} />
        <div className="eyebrow">Articles</div>
        <h1>Articles</h1>
        <p className="lead">
          Practical, buyer-intent writing from real product work — costs, steps
          and honest trade-offs, not theory.
        </p>

        <div className="articles-list">
          {articleIndex.map((a) => (
            <article className="card" key={a.slug}>
              {a.isNew ? <span className="badge-new">New</span> : null}
              <h3>
                <Link href={`/articles/${a.slug}`}>{a.title.en}</Link>
              </h3>
              {a.description ? <p>{a.description.en}</p> : null}
              <Link className="text-link" href={`/articles/${a.slug}`}>
                Read article →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
