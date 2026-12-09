import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ALL_PRODUCTS,
  getProductByHandle,
  getRelatedProducts,
  getSiblingColorways,
} from "@/lib/catalog";
import { ProductDetailView } from "@/components/ProductDetailView";

export function generateStaticParams() {
  return ALL_PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) return { title: "Product" };
  return {
    title: product.title,
    description: `${product.title} — ${product.details.material ?? "Handcrafted in Jaipur"}. ${product.details.fitDetail ?? ""}`.slice(0, 155),
    openGraph: {
      title: `${product.title} | SUHI`,
      images: product.images[0]?.src ? [product.images[0].src] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const product = getProductByHandle(handle);
  if (!product) {
    notFound();
  }

  const siblingColorways = getSiblingColorways(product);
  const relatedProducts = getRelatedProducts(product, 4);

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    image: product.images.map((i) => i.src),
    description: product.details.fitDetail || product.details.material || product.title,
    brand: {
      "@type": "Brand",
      name: "SUHI",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: product.isAvailable
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
    },
    ...(product.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: product.rating,
            reviewCount: Math.max(1, product.reviewCount),
          },
        }
      : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <ProductDetailView
        product={product}
        siblingColorways={siblingColorways}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
