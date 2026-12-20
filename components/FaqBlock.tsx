// FaqBlock — accessible FAQ accordion (native <details>) + FAQPage JSON-LD.
// Used by /faq, product pages and article pages. The JSON-LD shape here is
// the same one to merge into the 4 live articles (see lib/articles.ts
// existingArticleExtensions).
import type { FaqItem, Lang } from "../lib/site-data";
import JsonLd from "./JsonLd";

export function faqPageJsonLd(faqs: FaqItem[], lang: Lang): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question[lang],
      acceptedAnswer: { "@type": "Answer", text: f.answer[lang] },
    })),
  };
}

export default function FaqBlock({
  faqs,
  lang,
  heading,
}: {
  faqs: FaqItem[];
  lang: Lang;
  heading?: string;
}) {
  const fa = lang === "fa";
  return (
    <section className="faq-block" aria-label={heading ?? (fa ? "سوالات متداول" : "Frequently asked questions")}>
      <JsonLd data={faqPageJsonLd(faqs, lang)} />
      <h2>{heading ?? (fa ? "سوالات متداول" : "Frequently Asked Questions")}</h2>
      <div className="faq-list">
        {faqs.map((f, i) => (
          <details className="faq-item glass" key={i} open={i === 0}>
            <summary>{f.question[lang]}</summary>
            <p>{f.answer[lang]}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
