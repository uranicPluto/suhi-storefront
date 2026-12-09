import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ALL_COLLECTIONS,
  getCollectionByHandle,
  getProductsForCollection,
} from "@/lib/catalog";
import { CatalogBrowser } from "@/components/CatalogBrowser";

const EDITORIAL_DESCRIPTIONS: Record<string, { eyebrow: string; description: string }> = {
  tops: {
    eyebrow: "THE TOPS EDIT",
    description:
      "From soft-boned shifli & Kantha corsets to backless Bagru halter crops and hand-dyed Y2K tie-ups.",
  },
  dresses: {
    eyebrow: "THE DRESSES EDIT",
    description:
      "Double-lined cotton dresses with pockets, soft built-in padding, and custom length on prepaid orders.",
  },
  skirts: {
    eyebrow: "SKIRTS & SKORTS",
    description:
      "Elephant-motif block printed skorts with tie-up front panels and built-in shorts for effortless movement.",
  },
  "co-ords": {
    eyebrow: "MATCHING SETS",
    description:
      "Craft-first co-ordinated two-piece sets tailored in Jaipur for instant put-together vacay & brunch energy.",
  },
  "madam-unsanskari": {
    eyebrow: "LOG KYA KAHENGE?",
    description:
      "Unapologetically feminine silhouettes made for women who dress for themselves.",
  },
};

export function generateStaticParams() {
  return ALL_COLLECTIONS.map((col) => ({ slug: col.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollectionByHandle(slug);
  if (!collection) return { title: "Collection" };
  return {
    title: collection.title,
    description:
      collection.description ||
      EDITORIAL_DESCRIPTIONS[slug]?.description ||
      `Shop ${collection.title} from SUHI Jaipur.`,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const collection = getCollectionByHandle(slug);
  if (!collection) {
    notFound();
  }

  const products = getProductsForCollection(slug);
  const editorial = EDITORIAL_DESCRIPTIONS[slug];
  const hideCategoryTabs = ["tops", "dresses", "skirts", "co-ords"].includes(slug);

  return (
    <CatalogBrowser
      title={collection.title}
      eyebrow={editorial?.eyebrow ?? "CURATED EDIT"}
      description={
        collection.description ||
        editorial?.description ||
        "Handcrafted, made-to-order pieces from our Jaipur studio."
      }
      products={products}
      showCategoryTabs={!hideCategoryTabs}
      activeRoute={`/collections/${slug}`}
    />
  );
}
