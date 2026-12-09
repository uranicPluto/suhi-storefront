import React from "react";
import type { Metadata } from "next";
import { getProductsForCollection } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "New In",
  description: "Latest small-batch drops handcrafted by Suhi tailors in Jaipur.",
};

export default function NewInPage() {
  return (
    <CatalogBrowser
      title="New In"
      eyebrow="LATEST JAIPUR DROPS"
      description="Discover our newest silhouettes designed for birthdays, brunch dates, concerts, and warm-weather getaways."
      products={getProductsForCollection("new-in")}
      activeRoute="/collections/new-in"
    />
  );
}
