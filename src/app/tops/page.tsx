import React from "react";
import type { Metadata } from "next";
import { getProductsForCollection } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Tops",
  description: "Shop Suhi Tops — corsets, backless halter crops & kurta tops starting ₹890.",
};

export default function TopsPage() {
  return (
    <CatalogBrowser
      title="The Tops Edit"
      eyebrow="CORSETS, HALTERS & CROPS"
      description="Soft-boned shifli & Kantha corsets, Bagru kurta halters, and hand-dyed Y2K tie-ups starting ₹890."
      products={getProductsForCollection("tops")}
      showCategoryTabs={false}
      activeRoute="/collections/tops"
    />
  );
}
