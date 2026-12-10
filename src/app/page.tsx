import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
import { StarBurst } from "@/components/Motifs";

export default function HomePage() {
  const bestsellers = getProductsForCollection("bestseller").slice(0, 8);
  const newArrivals = getProductsForCollection("new-in").slice(0, 4);
  const stealDeals = getProductsForCollection("discounted").slice(0, 4);
  const squadProducts = getSquadProducts();
  const reviews = FEATURED_REVIEWS.filter((r) => r.body.length > 45).slice(0, 6);

  return (
    <div>
      {/* 1. Full-Screen Editorial Hero Campaign */}
      <HeroEditorial />

      {/* 2. Playful Jaipur Attitude Marquee */}
      <div className="overflow-hidden border-b border-[#6B4036]/12 bg-[#F2C9D0]/45 py-3">
        <div className="animate-suhi-marquee items-center gap-8 text-xs font-semibold uppercase tracking-[0.22em] text-[#3B221C]">
          {Array.from({ length: 2 }).map((_, loopIdx) => (
            <div key={loopIdx} className="flex shrink-0 items-center gap-8 pr-8">
              <span className="inline-flex items-center gap-2">
                <StarBurst className="h-3 w-3 text-[#9B243D]" /> MADAM UN-SANSKARI
              </span>
              <span>♡ LOG KYA KAHENGE?</span>
              <span className="inline-flex items-center gap-2">
                <StarBurst className="h-3 w-3 text-[#9B243D]" /> HANDCRAFTED IN JAIPUR
              </span>
              <span>♡ BAGRU BLOCK PRINTS</span>
              <span className="inline-flex items-center gap-2">
                <StarBurst className="h-3 w-3 text-[#9B243D]" /> MADE TO ORDER
              </span>
              <span>♡ THE DESI BADDIE EDIT</span>
              <span className="inline-flex items-center gap-2">
                <StarBurst className="h-3 w-3 text-[#9B243D]" /> STARTING AT ₹890
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 3. The Suhi Edit — Shop by Category */}
      <CategoryEditSection />

      {/* 4. Your Suhi Favourites ♡ — Bestsellers */}
      <ProductRailSection
        eyebrow="YOUR SUHI FAVOURITES ♡"
        title="The pieces everyone keeps adding to bag."
        subtitle="Soft-boned corsets, Kantha padded dresses, and Bagru block prints loved for their all-day comfort and playful silhouettes."
        ctaLabel="Shop Bestsellers"
        ctaHref="/collections/bestseller"
        products={bestsellers}
        accentTag="Most Loved"
      />

      {/* 5. Campaign Storytelling — Attitude & Craft Capsules */}
      <AttitudeCampaignSection />

      {/* 6. New Arrivals */}
      <ProductRailSection
        eyebrow="JUST DROPPED"
        title="New In from our Jaipur tailors."
        subtitle="Freshly stitched silhouettes designed for brunch dates, concerts, birthdays, and suitcase-ready getaways."
        ctaLabel="Explore New In"
        ctaHref="/collections/new-in"
        products={newArrivals}
        accentTag="Fresh Drops"
      />

      {/* 7. Made With Love — Founder Story & Jaipur Craftsmanship */}
      <MadeWithLoveSection />

      {/* 8. Steal Deals Highlight Band */}
      <section className="cv-auto mx-auto max-w-7xl px-3.5 pb-12 sm:px-6 sm:pb-16 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 rounded-3xl border border-[#6B4036]/15 bg-[#E9C96C]/35 px-5 py-6 sm:mb-8 sm:flex-row sm:items-center sm:px-10 sm:py-7">
          <div>
            <p className="editorial-label text-[#9B243D]">STEAL DEALS UNDER ₹999</p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#3B221C] sm:text-4xl">
              Big personality. Pocket-friendly prices.
            </h2>
          </div>
          <Link
            href="/collections/discounted"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 self-start rounded-full bg-[#3B221C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition-colors hover:bg-[#9B243D] sm:self-auto"
          >
            Shop All Steal Deals <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {stealDeals.map((product) => (
            <ProductCard key={product.id} product={product} priority />
          ))}
        </div>
      </section>

      {/* 9. The Girls of Suhi — Interactive #SUHISQUAD Reels & Lookbook */}
      <SuhiSquadSection squadProducts={squadProducts} />

      {/* 10. Verified Love Notes */}
      <ReviewsEditorialSection reviews={reviews} />
    </div>
  );
}
