// /articles/fa — FA articles index (server component).
// Live FA pattern: /articles/fa/<slug>. admin-key-web3-security has no FA
// version yet, so it is listed with a link to the EN article until the
// proposed FA translation ships.
import type { Metadata } from "next";
import Link from "next/link";
import { articleIndex } from "../../../lib/articles";
import { siteInfo } from "../../../lib/site-data";
import JsonLd from "../../../components/JsonLd";
import PageShell from "../../../components/PageShell";

export const metadata: Metadata = {
  title: "مقالات — مهرداد سیفی",
  description:
    "مقالات کاربردی دربارهٔ ساخت فروشگاه اینترنتی با Medusa، ساخت DEX روی BSC، پاسخگوی هوشمند، امنیت Web3 و اقتصاد ایجنت‌ها.",
  alternates: {
    canonical: "/articles/fa",
    languages: { en: "/articles", fa: "/articles/fa", "x-default": "/articles" },
  },
  openGraph: {
    title: "مقالات — مهرداد سیفی",
    description: "مقالات کاربردی از دل پروژه‌های واقعی: فروشگاه Medusa، DEX روی BSC، پاسخگوی هوشمند response و RailSync.",
    url: `${siteInfo.url}/articles/fa`,
    type: "website",
    locale: "fa_IR",
  },
};

export default function ArticlesFaPage() {
  const itemListLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "مقالات — مهرداد سیفی",
    itemListElement: articleIndex
      .filter((a) => a.hasFa)
      .map((a, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: a.title.fa,
        url: `${siteInfo.url}/articles/fa/${a.slug}`,
      })),
  };

  return (
    <PageShell lang="fa" langHref="/articles">
      <section className="section wrap articles-page">
        <JsonLd data={itemListLd} />
        <div className="eyebrow">مقالات</div>
        <h1>مقالات</h1>
        <p className="lead">
          نوشته‌های کاربردی از دل پروژه‌های واقعی؛ هزینه، مراحل و ملاحظات صادقانه، نه تئوری.
        </p>

        <div className="articles-list">
          {articleIndex.map((a) => {
            const href = a.hasFa ? `/articles/fa/${a.slug}` : `/articles/${a.slug}`;
            return (
              <article className="card" key={a.slug}>
                {a.isNew ? <span className="badge-new">جدید</span> : null}
                <h3>
                  <Link href={href}>{a.title.fa}</Link>
                </h3>
                {a.description ? <p>{a.description.fa}</p> : null}
                {!a.hasFa ? <p>نسخهٔ فارسی این مقاله در راه است؛ فعلاً نسخهٔ انگلیسی را بخوانید.</p> : null}
                <Link className="text-link" href={href}>
                  خواندن مقاله ←
                </Link>
              </article>
            );
          })}
        </div>
      </section>
    </PageShell>
  );
}
