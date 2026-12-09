import React from "react";
import type { Metadata } from "next";
import { getProductsForCollection } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Dresses",
  description: "Shop Suhi Dresses — padded Kantha minis, Bagru prints & flared silhouettes.",
};

export default function DressesPage() {
  return (
    <CatalogBrowser
      title="Dresses"
      eyebrow="OCCASION & EVERYDAY DRESSES"
      description="Breathable double-lined cotton dresses with soft built-in padding, pockets, and complimentary custom length on prepaid orders."
      products={getProductsForCollection("dresses")}
      showCategoryTabs={false}
      activeRoute="/collections/dresses"
    />
  );
}
