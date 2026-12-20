// /fa/service-request — FA «دریافت خدمت» page (server wrapper).
// Persian-first; the form includes an EN toggle consistent with the site.
import type { Metadata } from "next";
import { siteInfo } from "../../../lib/site-data";
import PageShell from "../../../components/PageShell";
import ServiceRequestForm from "../../../components/ServiceRequestForm";

export const metadata: Metadata = {
  title: "دریافت خدمت — مهرداد سیفی",
  description:
    "ثبت درخواست توسعهٔ وب، بلاکچین، فروشگاه اینترنتی یا اتوماسیون هوش مصنوعی. پروژه‌تان را توضیح دهید و برآورد شفاف هزینه و زمان دریافت کنید.",
  alternates: {
    canonical: "/fa/service-request",
    languages: { en: "/service-request", fa: "/fa/service-request", "x-default": "/service-request" },
  },
  openGraph: {
    title: "دریافت خدمت — مهرداد سیفی",
    description: "پروژه‌تان را توضیح دهید و برآورد شفاف هزینه و زمان دریافت کنید.",
    url: `${siteInfo.url}/fa/service-request`,
    type: "website",
    locale: "fa_IR",
  },
};

export default function ServiceRequestFaPage() {
  return (
    <PageShell lang="fa" langHref="/service-request">
      <section className="section wrap service-request-page">
        <div className="eyebrow">دریافت خدمت</div>
        <h1>دریافت خدمت</h1>
        <p className="lead">
          پروژه‌تان را توضیح دهید — فروشگاه، DEX، وب‌سایت یا پاسخگوی هوشمند. پس از بررسی،
          برآورد شفاف هزینه، زمان‌بندی و مراحل بعدی را دریافت می‌کنید.
        </p>
        <ServiceRequestForm initialLang="fa" />
      </section>
    </PageShell>
  );
}
