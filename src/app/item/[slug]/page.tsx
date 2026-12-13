import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, bySlug } from "@/data/products";
import { ProductView } from "@/views/product";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) return {};
  return {
    title: `${p.name} · ${p.code}`,
    description: `${p.name} — ${p.type}. Институт фальшивых лиц.`,
    alternates: { canonical: `/item/${p.slug}/` },
  };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = bySlug(slug);
  if (!p) notFound();
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.code,
    category: p.type,
    brand: { "@type": "Brand", name: "Институт фальшивых лиц" },
    offers: { "@type": "Offer", priceCurrency: "RUB", price: p.price, availability: "https://schema.org/InStock" },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductView slug={slug} />
    </>
  );
}
