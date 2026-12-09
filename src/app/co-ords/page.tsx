import React from "react";
import type { Metadata } from "next";
import { getProductsForCollection } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Co-ords",
  description: "Shop Suhi Co-ords — hand block printed matching sets tailored in Jaipur.",
};

export default function CoordsPage() {
  return (
    <CatalogBrowser
      title="Co-ords"
      eyebrow="MATCHING TWO-PIECE SETS"
      description="Statement elephant-motif block printed cotton co-ord sets with corset waists and soft cotton lining."
      products={getProductsForCollection("co-ords")}
      showCategoryTabs={false}
      activeRoute="/collections/co-ords"
    />
  );
}
