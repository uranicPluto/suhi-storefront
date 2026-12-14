import React from "react";
import Link from "next/link";
import {
  FEATURED_REVIEWS,
  getProductsForCollection,
  getSquadProducts,
} from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { HeroEditorial } from "@/components/home/HeroEditorial";
import { CategoryEditSection } from "@/components/home/CategoryEditSection";
import { ProductRailSection } from "@/components/home/ProductRailSection";
import { AttitudeCampaignSection } from "@/components/home/AttitudeCampaignSection";
import { MadeWithLoveSection } from "@/components/home/MadeWithLoveSection";
import { SuhiSquadSection } from "@/components/home/SuhiSquadSection";
import { ReviewsEditorialSection } from "@/components/home/ReviewsEditorialSection";

export default function HomePage() {
  const bestsellers = getProductsForCollection("bestseller").slice(0, 8);
  const newArrivals = getProductsForCollection("new-in").slice(0, 4);
  const stealDeals = getProductsForCollection("discounted").slice(0, 4);
  const squadProducts = getSquadProducts();
  const reviews = FEATURED_REVIEWS.filter((r) => r.body.length > 45).slice(0, 6);

  return (
    <div>
      <HeroEditorial />

      <CategoryEditSection />

      <ProductRailSection
        title="Bestsellers made in small batches"
        subtitle="Soft-boned corsets, Kantha padded dresses, and Bagru block prints."
        ctaLabel="Shop bestsellers"
        ctaHref="/collections/bestseller"
        products={bestsellers}
      />

      <AttitudeCampaignSection />

      <ProductRailSection
        title="Fresh from our Jaipur tailors"
        subtitle="New cotton silhouettes stitched to order for brunch, birthdays, and travel."
        ctaLabel="Explore new in"
        ctaHref="/collections/new-in"
        products={newArrivals}
      />

      <MadeWithLoveSection />

      <section className="cv-auto border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
        <div className="mx-auto max-w-[var(--container)] px-3.5 sm:px-6 lg:px-16">
          <div className="mb-8 flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display font-semibold tracking-[var(--tracking-display)] text-ink text-3xl sm:text-[length:var(--text-section)]">
                Steal deals under ₹999
              </h2>
              <p className="mt-2 max-w-[48ch] text-sm text-ink-2 sm:text-base">
                Final pieces and everyday tops crafted from our studio block prints.
              </p>
            </div>
            <Link
              href="/collections/discounted"
              className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent sm:self-auto"
            >
              Shop steal deals
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {stealDeals.map((product) => (
              <ProductCard key={product.id} product={product} priority />
            ))}
          </div>
        </div>
      </section>

      <SuhiSquadSection squadProducts={squadProducts} />

      <ReviewsEditorialSection reviews={reviews} />
    </div>
  );
}
