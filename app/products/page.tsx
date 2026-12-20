// /products — EN products index (server component).
import type { Metadata } from "next";
import Link from "next/link";
import { products, siteInfo } from "../../lib/site-data";
import JsonLd from "../../components/JsonLd";
import PageShell from "../../components/PageShell";

export const metadata: Metadata = {
  title: "Products & Projects — Mehrdad Seifi",
  description:
    "Products and selected projects: Jahane Emrooz e-commerce, Sarraff DEX, KRNT, response smart support, RailSync and corporate/artist websites.",
  alternates: {
    canonical: "/products",
    languages: { en: "/products", fa: "/fa/products", "x-default": "/products" },
  },
  openGraph: {
    title: "Products & Projects — Mehrdad Seifi",
    description: "E-commerce, DeFi, Web3 platforms, smart support and Chrome extensions — built and live.",
    url: `${siteInfo.url}/products`,
    type: "website",
  },
};

export default function ProductsPage() {
  const itemListLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Products & Projects — Mehrdad Seifi",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title.en,
      url: `${siteInfo.url}/products/${p.slug}`,
    })),
  };

  return (
    <PageShell lang="en" langHref="/fa/products">
      <section className="section wrap products-page">
        <JsonLd data={itemListLd} />
        <div className="eyebrow">Products</div>
        <h1>Products & Projects</h1>
        <p className="lead">
          Live products and selected work across e-commerce, DeFi, Web3,
          smart support and the web.
        </p>

        <div className="products-list">
          {products.map((p) => (
            <article className="card" key={p.slug}>
              <small>{p.type.en}</small>
              <h3>
                <Link href={`/products/${p.slug}`}>{p.title.en}</Link>
              </h3>
              <p>{p.summary.en}</p>
              <Link className="text-link" href={`/products/${p.slug}`}>
                View product →
              </Link>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
