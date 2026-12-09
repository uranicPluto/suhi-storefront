import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ALL_PRODUCTS } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Shop All",
  description:
    "Explore the complete SUHI catalogue — handcrafted Jaipur tops, dresses, skorts, and co-ord sets starting ₹890.",
};

async function ShopContent({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const resolved = await searchParams;
  return (
    <CatalogBrowser
      title="Shop All Suhi"
      eyebrow="THE COMPLETE JAIPUR ARCHIVE"
      description="Contemporary Indian silhouettes handcrafted in small batches — breathable block prints, Kantha embroidery, soft-boned corsets, and one-of-a-kind hand tie-dye."
      products={ALL_PRODUCTS}
      initialQuery={resolved?.q ?? ""}
      activeRoute="/shop"
    />
  );
}

export default function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-[#6B4036]">
          Loading Suhi catalogue...
        </div>
      }
    >
      <ShopContent searchParams={searchParams} />
    </Suspense>
  );
}
