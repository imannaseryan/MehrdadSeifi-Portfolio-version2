// /service-request — EN service-request page (server wrapper).
// The form itself is a client component with a FA/EN toggle; the FA twin
// lives at /fa/service-request. Works with static export: the form posts
// to NEXT_PUBLIC_SERVICE_API_URL and reads ?service= on the client.
import type { Metadata } from "next";
import { siteInfo } from "../../lib/site-data";
import PageShell from "../../components/PageShell";
import ServiceRequestForm from "../../components/ServiceRequestForm";

export const metadata: Metadata = {
  title: "Request a Service — Mehrdad Seifi",
  description:
    "Request web development, blockchain, e-commerce or AI automation services. Describe your project and receive a transparent estimate and timeline.",
  alternates: {
    canonical: "/service-request",
    languages: { en: "/service-request", fa: "/fa/service-request", "x-default": "/service-request" },
  },
  openGraph: {
    title: "Request a Service — Mehrdad Seifi",
    description: "Describe your project and receive a transparent estimate and timeline.",
    url: `${siteInfo.url}/service-request`,
    type: "website",
  },
};

export default function ServiceRequestPage() {
  return (
    <PageShell lang="en" langHref="/fa/service-request">
      <section className="section wrap service-request-page">
        <div className="eyebrow">Service Request</div>
        <h1>Request a Service</h1>
        <p className="lead">
          Tell me about your project — a store, a DEX, a website, or support
          automation. After review you receive a transparent estimate,
          timeline and next steps.
        </p>
        <ServiceRequestForm initialLang="en" />
      </section>
    </PageShell>
  );
}
