// /fa/products — FA products index (server component).
import type { Metadata } from "next";
import Link from "next/link";
import { products, siteInfo } from "../../../lib/site-data";
import JsonLd from "../../../components/JsonLd";
import PageShell from "../../../components/PageShell";

export const metadata: Metadata = {
  title: "محصولات و پروژه‌ها — مهرداد سیفی",
  description:
    "محصولات و پروژه‌های منتخب: فروشگاه جهان امروز، صرافی غیرمتمرکز صراف، KRNT، پاسخگوی هوشمند response، RailSync و وب‌سایت‌های شرکتی و هنری.",
  alternates: {
    canonical: "/fa/products",
    languages: { en: "/products", fa: "/fa/products", "x-default": "/products" },
  },
  openGraph: {
    title: "محصولات و پروژه‌ها — مهرداد سیفی",
    description: "فروشگاه اینترنتی، DeFi، پلتفرم Web3، پاسخگوی هوشمند و افزونهٔ کروم؛ ساخته‌شده و زنده.",
    url: `${siteInfo.url}/fa/products`,
    type: "website",
    locale: "fa_IR",
  },
};

export default function ProductsFaPage() {
  const itemListLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "محصولات و پروژه‌ها — مهرداد سیفی",
    itemListElement: products.map((p, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: p.title.fa,
      url: `${siteInfo.url}/fa/products/${p.slug}`,
    })),
  };

  return (
    <PageShell lang="fa" langHref="/products">
      <section className="section wrap products-page">
        <JsonLd data={itemListLd} />
        <div className="eyebrow">محصولات</div>
        <h1>محصولات و پروژه‌ها</h1>
        <p className="lead">
          محصولات زنده و پروژه‌های منتخب در فروشگاه اینترنتی، DeFi، Web3، پاسخگوی هوشمند و وب.
        </p>

        <div className="products-list">
          {products.map((p) => (
            <article className="card" key={p.slug}>
              <small>{p.type.fa}</small>
              <h3>
                <Link href={`/fa/products/${p.slug}`}>{p.title.fa}</Link>
              </h3>
              <p>{p.summary.fa}</p>
              <Link className="text-link" href={`/fa/products/${p.slug}`}>
                مشاهدهٔ محصول ←
              </Link>
            </article>
          ))}
        </div>
      </section>
    </PageShell>
  );
}
