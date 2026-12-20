// /products/<slug> — EN product detail (server component).
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products, siteInfo } from "../../../lib/site-data";
import PageShell from "../../../components/PageShell";
import ProductView from "../../../components/ProductView";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const product = getProduct(params.slug);
  if (!product) return {};
  return {
    title: `${product.title.en} — Mehrdad Seifi`,
    description: product.summary.en,
    alternates: {
      canonical: `/products/${product.slug}`,
      languages: {
        en: `/products/${product.slug}`,
        fa: `/fa/products/${product.slug}`,
        "x-default": `/products/${product.slug}`,
      },
    },
    openGraph: {
      title: product.title.en,
      description: product.summary.en,
      url: `${siteInfo.url}/products/${product.slug}`,
      type: "website",
      images: [{ url: `${siteInfo.url}${product.image}` }],
    },
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();
  return (
    <PageShell lang="en" langHref={`/fa/products/${product.slug}`}>
      <ProductView product={product} lang="en" />
    </PageShell>
  );
}
