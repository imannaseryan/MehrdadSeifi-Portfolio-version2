// /fa/products/<slug> — FA product detail (server component).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products, siteInfo } from "../../../../lib/site-data";
import PageShell from "../../../../components/PageShell";
import ProductView from "../../../../components/ProductView";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  return {
    title: `${product.title.fa} — مهرداد سیفی`,
    description: product.summary.fa,
    alternates: {
      canonical: `/fa/products/${product.slug}`,
      languages: {
        en: `/products/${product.slug}`,
        fa: `/fa/products/${product.slug}`,
        "x-default": `/products/${product.slug}`,
      },
    },
    openGraph: {
      title: product.title.fa,
      description: product.summary.fa,
      url: `${siteInfo.url}/fa/products/${product.slug}`,
      type: "website",
      locale: "fa_IR",
      images: [{ url: `${siteInfo.url}${product.image}` }],
    },
  };
}

export default function ProductFaPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  return (
    <PageShell lang="fa" langHref={`/products/${product.slug}`}>
      <ProductView product={product} lang="fa" />
    </PageShell>
  );
}
