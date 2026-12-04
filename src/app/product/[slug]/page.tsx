import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductPageClient } from "@/components/ProductPageClient";
import {
  DEPOII_PRODUCTS,
  getProductBySlug,
} from "@/lib/products-data";
import {
  buildBreadcrumbListJsonLd,
  buildFaqPageJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
  buildWebPageJsonLd,
  composeJsonLdGraph,
} from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return DEPOII_PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return {};

  return buildPageMetadata({
    title: product.seoTitle,
    description: product.seoDescription,
    path: product.href,
    absoluteTitle: true,
  });
}

export default async function ProductSlugPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    notFound();
  }

  const breadcrumbId = `https://www.depoii.com${product.href}#breadcrumb`;
  const jsonLd = composeJsonLdGraph([
    buildWebPageJsonLd({
      path: product.href,
      title: product.seoTitle,
      description: product.seoDescription,
      breadcrumbId,
    }),
    buildServiceJsonLd({
      path: product.href,
      name: `Depoii — ${product.name}`,
      description: product.seoDescription,
      serviceType: "Commercial Roofing Territory Intelligence",
      areaServed: "Dallas-Fort Worth, North Texas",
    }),
    buildBreadcrumbListJsonLd(
      [
        { name: "Home", path: "/" },
        { name: product.name, path: product.href },
      ],
      product.href
    ),
    buildFaqPageJsonLd(product.faqs, product.href),
  ]);

  return <ProductPageClient product={product} jsonLd={jsonLd} />;
}
