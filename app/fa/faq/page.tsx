// /fa/faq — FA site FAQ (server component, FAQPage JSON-LD via FaqBlock).
import type { Metadata } from "next";
import Link from "next/link";
import { siteFaqs, siteInfo } from "../../../lib/site-data";
import FaqBlock from "../../../components/FaqBlock";
import PageShell from "../../../components/PageShell";

export const metadata: Metadata = {
  title: "سوالات متداول — مهرداد سیفی",
  description:
    "پاسخ پرسش‌های متداول دربارهٔ خدمات توسعهٔ وب، بلاکچین، فروشگاه اینترنتی و اتوماسیون هوش مصنوعی: فرایند، زمان‌بندی، هزینه و نحوهٔ شروع همکاری.",
  alternates: {
    canonical: "/fa/faq",
    languages: { en: "/faq", fa: "/fa/faq", "x-default": "/faq" },
  },
  openGraph: {
    title: "سوالات متداول — مهرداد سیفی",
    description: "خدمات، فرایند، زمان‌بندی و هزینه — پاسخ شفاف.",
    url: `${siteInfo.url}/fa/faq`,
    type: "website",
    locale: "fa_IR",
  },
};

export default function FaqFaPage() {
  return (
    <PageShell lang="fa" langHref="/faq">
      <section className="section wrap faq-page">
        <div className="eyebrow">سوالات متداول</div>
        <h1>سوالات متداول</h1>
        <p className="lead">
          خدمات، فرایند، زمان‌بندی و هزینه؛ پرسش‌هایی که مشتریان بیشتر می‌پرسند، با پاسخ شفاف.
        </p>

        <FaqBlock faqs={siteFaqs} lang="fa" heading="پرسش و پاسخ" />

        <div className="glass cta-block">
          <p>هنوز پرسشی دارید یا آمادهٔ شروع هستید؟</p>
          <div className="actions">
            <Link className="btn primary" href="/fa/service-request">
              دریافت خدمت
            </Link>
            <a className="btn ghost" href={siteInfo.telegram} target="_blank" rel="noopener noreferrer">
              تلگرام {siteInfo.telegramHandle}
            </a>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
