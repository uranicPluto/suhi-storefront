import React from "react";
import type { Metadata } from "next";
import { getProductsForCollection } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Skirts & Skorts",
  description: "Shop Suhi Skirts & Skorts — block printed cotton skorts with built-in shorts.",
};

export default function SkirtsPage() {
  return (
    <CatalogBrowser
      title="Skirts & Skorts"
      eyebrow="PLAYFUL MOVEMENT"
      description="Hand block printed cotton skorts with tie-up panels and hidden shorts inside so you can twirl freely."
      products={getProductsForCollection("skirts")}
      showCategoryTabs={false}
      activeRoute="/collections/skirts"
    />
  );
}
