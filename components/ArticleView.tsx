// ArticleView — renders one new article (EN or FA) with Article +
// BreadcrumbList JSON-LD, answer-first summary, sections, FAQ block,
// CTA and internal links (related product + service request).
import Link from "next/link";
import type { Article } from "../lib/articles";
import { newArticles } from "../lib/articles";
import type { Lang } from "../lib/site-data";
import { getProduct, siteInfo } from "../lib/site-data";
import FaqBlock from "./FaqBlock";
import JsonLd from "./JsonLd";

export function articleUrl(slug: string, lang: Lang): string {
  return lang === "fa" ? `/articles/fa/${slug}` : `/articles/${slug}`;
}

export function localizeServiceHref(href: string, lang: Lang): string {
  if (lang === "fa" && href.startsWith("/service-request")) {
    return href.replace("/service-request", "/fa/service-request");
  }
  return href;
}

export default function ArticleView({ article, lang }: { article: Article; lang: Lang }) {
  const fa = lang === "fa";
  const url = `${siteInfo.url}${articleUrl(article.slug, lang)}`;
  const product = article.relatedProductSlug ? getProduct(article.relatedProductSlug) : undefined;
  const productHref = product ? `${fa ? "/fa" : ""}/products/${product.slug}` : null;
  const others = newArticles.filter((a) => a.slug !== article.slug);

  const articleLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title[lang],
    description: article.description[lang],
    inLanguage: fa ? "fa" : "en",
    datePublished: article.datePublished,
    author: { "@type": "Person", name: siteInfo.name.en, url: siteInfo.url },
    publisher: { "@type": "Organization", name: siteInfo.name.en, url: siteInfo.url },
    mainEntityOfPage: url,
  };

  const breadcrumbLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: fa ? "خانه" : "Home", item: fa ? `${siteInfo.url}/fa` : siteInfo.url },
      { "@type": "ListItem", position: 2, name: fa ? "مقالات" : "Articles", item: `${siteInfo.url}${fa ? "/articles/fa" : "/articles"}` },
      { "@type": "ListItem", position: 3, name: article.title[lang], item: url },
    ],
  };

  return (
    <article className="section wrap article-page">
      <JsonLd data={articleLd} />
      <JsonLd data={breadcrumbLd} />

      <div className="eyebrow">{fa ? "مقاله" : "Article"}</div>
      <h1>{article.title[lang]}</h1>
      <p className="article-meta">
        {siteInfo.name[lang]} · {article.datePublished} ·{" "}
        {fa ? `${article.readingMinutes} دقیقه مطالعه` : `${article.readingMinutes} min read`}
      </p>

      <div className="glass article-summary">
        <p>{article.summary[lang]}</p>
      </div>

      <div className="article-body">
        {article.sections.map((section, i) => (
          <section key={i}>
            <h2>{section.heading[lang]}</h2>
            {section.paragraphs.map((p, j) => (
              <p key={j}>{p[lang]}</p>
            ))}
          </section>
        ))}
      </div>

      <FaqBlock faqs={article.faqs} lang={lang} />

      <div className="glass cta-block">
        <p>{article.cta.text[lang]}</p>
        <div className="actions">
          <Link className="btn primary" href={localizeServiceHref(article.cta.href, lang)}>
            {fa ? "دریافت خدمت" : "Request a Service"}
          </Link>
          {product && productHref ? (
            <Link className="btn ghost" href={productHref}>
              {product.title[lang]}
            </Link>
          ) : null}
        </div>
      </div>

      <nav className="related-links" aria-label={fa ? "مقالات مرتبط" : "Related articles"}>
        <h2>{fa ? "مقالات مرتبط" : "Related Articles"}</h2>
        <ul>
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={articleUrl(a.slug, lang)}>{a.title[lang]}</Link>
            </li>
          ))}
          <li>
            <Link href={fa ? "/articles/fa/medusa-nextjs-ecommerce" : "/articles/medusa-nextjs-ecommerce"}>
              {fa ? "ساخت فروشگاه اینترنتی با Medusa و Next.js" : "Building E-Commerce with Medusa and Next.js"}
            </Link>
          </li>
        </ul>
      </nav>
    </article>
  );
}
