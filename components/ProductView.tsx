// ProductView — product detail (EN or FA): enriched description, who it's
// for, capabilities, commercial note, per-product FAQ (FAQPage JSON-LD),
// Product/SoftwareApplication JSON-LD where apt, CTA to service request
// (دریافت خدمت) + external live link.
import Link from "next/link";
import type { Lang, Product } from "../lib/site-data";
import { siteInfo } from "../lib/site-data";
import FaqBlock from "./FaqBlock";
import JsonLd from "./JsonLd";
import { localizeServiceHref } from "./ArticleView";

const SOFTWARE_SLUGS = new Set(["jahane-emrooz", "sarraff", "krnt", "railsync", "response"]);
const PRODUCT_SLUGS = new Set(["krnt-token", "krnt-smart-contract"]);

function productJsonLd(product: Product, lang: Lang): Record<string, unknown> {
  const url = `${siteInfo.url}${lang === "fa" ? "/fa" : ""}/products/${product.slug}`;
  const base: Record<string, unknown> = {
    "@context": "https://schema.org",
    name: product.title[lang],
    description: product.summary[lang],
    url,
    inLanguage: lang === "fa" ? "fa" : "en",
  };

  if (SOFTWARE_SLUGS.has(product.slug)) {
    const ld: Record<string, unknown> = {
      ...base,
      "@type": "SoftwareApplication",
      applicationCategory: "BusinessApplication",
      operatingSystem: product.slug === "railsync" ? "Chrome" : "Web",
      author: { "@type": "Person", name: siteInfo.name.en, url: siteInfo.url },
    };
    if (product.slug === "response") {
      ld.offers = [
        { "@type": "Offer", name: "Source", price: "149", priceCurrency: "USD" },
        { "@type": "Offer", name: "Plan B (source + installation)", price: "249", priceCurrency: "USD" },
        { "@type": "Offer", name: "Plan C (source + installation + 1yr support)", price: "399", priceCurrency: "USD" },
      ];
    }
    return ld;
  }

  if (PRODUCT_SLUGS.has(product.slug)) {
    return {
      ...base,
      "@type": "Product",
      brand: { "@type": "Brand", name: "KRNT" },
      manufacturer: { "@type": "Person", name: siteInfo.name.en, url: siteInfo.url },
    };
  }

  // Portfolio websites (Electroniro, Akahareb, Akatizz, Amin Auto, Omid Damghani)
  return {
    ...base,
    "@type": "CreativeWork",
    creator: { "@type": "Person", name: siteInfo.name.en, url: siteInfo.url },
    sameAs: product.link,
  };
}

export default function ProductView({ product, lang }: { product: Product; lang: Lang }) {
  const fa = lang === "fa";
  const serviceHref = localizeServiceHref(
    `/service-request?service=product:${product.slug}`,
    lang,
  );

  const breadcrumbLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: fa ? "خانه" : "Home", item: fa ? `${siteInfo.url}/fa` : siteInfo.url },
      { "@type": "ListItem", position: 2, name: fa ? "محصولات" : "Products", item: `${siteInfo.url}${fa ? "/fa/products" : "/products"}` },
      { "@type": "ListItem", position: 3, name: product.title[lang], item: `${siteInfo.url}${fa ? "/fa" : ""}/products/${product.slug}` },
    ],
  };

  return (
    <article className="section wrap product-page">
      <JsonLd data={productJsonLd(product, lang)} />
      <JsonLd data={breadcrumbLd} />

      <div className="eyebrow">{product.type[lang]}</div>
      <h1>{product.title[lang]}</h1>
      <p className="lead">{product.summary[lang]}</p>
      <p className="tech-line">{product.tech.join(" / ")}</p>

      <div className="actions">
        <Link className="btn primary" href={serviceHref}>
          {fa ? "دریافت خدمت" : "Request This Service"}
        </Link>
        <a className="btn ghost" href={product.link} target="_blank" rel="noopener noreferrer">
          {fa ? "مشاهدهٔ نسخهٔ زنده" : "View Live"}
        </a>
      </div>

      <div className="product-grid-2">
        <section className="card">
          <h2>{fa ? "این محصول چیست؟" : "What It Is"}</h2>
          <p>{product.whatItIs[lang]}</p>
        </section>
        <section className="card">
          <h2>{fa ? "برای چه کسانی است؟" : "Who It's For"}</h2>
          <p>{product.whoFor[lang]}</p>
        </section>
      </div>

      <section className="capabilities">
        <h2>{fa ? "قابلیت‌های کلیدی" : "Key Capabilities"}</h2>
        <ul>
          {product.capabilities.map((c, i) => (
            <li key={i}>{c[lang]}</li>
          ))}
        </ul>
      </section>

      {product.commercialNote ? (
        <section className="glass commercial-note">
          <h2>{fa ? "شرایط عرضه" : "Availability & Pricing"}</h2>
          <p>{product.commercialNote[lang]}</p>
        </section>
      ) : null}

      <FaqBlock faqs={product.faqs} lang={lang} />

      <div className="glass cta-block">
        <p>
          {fa
            ? "برای سفارش، خرید یا مشاوره دربارهٔ این محصول، درخواست خدمت ثبت کنید."
            : "To order, buy or get advice about this product, submit a service request."}
        </p>
        <div className="actions">
          <Link className="btn primary" href={serviceHref}>
            {fa ? "دریافت خدمت" : "Request a Service"}
          </Link>
          <a className="btn ghost" href={product.link} target="_blank" rel="noopener noreferrer">
            {product.link.replace("https://", "")}
          </a>
        </div>
      </div>
    </article>
  );
}
