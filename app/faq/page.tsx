// /faq — EN site FAQ (server component, FAQPage JSON-LD via FaqBlock).
import type { Metadata } from "next";
import Link from "next/link";
import { siteFaqs, siteInfo } from "../../lib/site-data";
import FaqBlock from "../../components/FaqBlock";
import PageShell from "../../components/PageShell";

export const metadata: Metadata = {
  title: "FAQ — Mehrdad Seifi",
  description:
    "Frequently asked questions about web development, blockchain, e-commerce and AI automation services: process, timelines, pricing and how to start.",
  alternates: {
    canonical: "/faq",
    languages: { en: "/faq", fa: "/fa/faq", "x-default": "/faq" },
  },
  openGraph: {
    title: "FAQ — Mehrdad Seifi",
    description: "Services, process, timelines and pricing — answered.",
    url: `${siteInfo.url}/faq`,
    type: "website",
  },
};

export default function FaqPage() {
  return (
    <PageShell lang="en" langHref="/fa/faq">
      <section className="section wrap faq-page">
        <div className="eyebrow">FAQ</div>
        <h1>Frequently Asked Questions</h1>
        <p className="lead">
          Services, process, timelines and pricing — the questions clients ask
          most, answered plainly.
        </p>

        <FaqBlock faqs={siteFaqs} lang="en" heading="Questions & Answers" />

        <div className="glass cta-block">
          <p>Still have a question, or ready to start?</p>
          <div className="actions">
            <Link className="btn primary" href="/service-request">
              Request a Service
            </Link>
            <a className="btn ghost" href={siteInfo.telegram} target="_blank" rel="noopener noreferrer">
              Telegram {siteInfo.telegramHandle}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
