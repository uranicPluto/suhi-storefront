"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { SlidersHorizontal, Search, X } from "lucide-react";
import type { CategoryName, SuhiProduct } from "@/types/store";
import { ALL_COLOR_FILTERS, ALL_SIZES } from "@/lib/catalog";
import { ProductCard } from "@/components/ProductCard";
import { StarBurst } from "@/components/Motifs";

const QUICK_EDITS = [
  { label: "All Styles", href: "/shop" },
  { label: "Tops", href: "/collections/tops" },
  { label: "Dresses", href: "/collections/dresses" },
  { label: "Co-ords", href: "/collections/co-ords" },
  { label: "Skirts", href: "/collections/skirts" },
  { label: "New In", href: "/collections/new-in" },
  { label: "Bestsellers", href: "/collections/bestseller" },
  { label: "Madam Un-Sanskari", href: "/collections/madam-unsanskari" },
  { label: "Tattva", href: "/collections/tattva-2-1" },
  { label: "Tropical Ties", href: "/collections/tropical-ties" },
  { label: "Steal Deals", href: "/collections/discounted" },
];

const PRICE_RANGES = [
  { id: "all", label: "All Prices" },
  { id: "under-1000", label: "Under ₹1,000" },
  { id: "1000-1500", label: "₹1,000 – ₹1,500" },
  { id: "1500-2000", label: "₹1,500 – ₹2,000" },
  { id: "above-2000", label: "Above ₹2,000" },
] as const;

type PriceRangeId = (typeof PRICE_RANGES)[number]["id"];
type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

export function CatalogBrowser({
  title,
  eyebrow = "SUHI COLLECTION",
  description,
  products,
  initialQuery = "",
  showCategoryTabs = true,
  activeRoute = "/shop",
}: {
  title: string;
  eyebrow?: string;
  description?: string;
  products: SuhiProduct[];
  initialQuery?: string;
  showCategoryTabs?: boolean;
  activeRoute?: string;
}) {
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<"All" | CategoryName>("All");
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<PriceRangeId>("all");
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const availableColors = useMemo(() => {
    const names = new Set(products.map((p) => p.color.name));
    return ALL_COLOR_FILTERS.filter((c) => names.has(c.name));
  }, [products]);

  const toggleSize = (sz: string) => {
    setSelectedSizes((prev) =>
      prev.includes(sz) ? prev.filter((s) => s !== sz) : [...prev, sz]
    );
  };

  const toggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName)
        ? prev.filter((c) => c !== colorName)
        : [...prev, colorName]
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceRange("all");
    setOnlyAvailable(false);
    setSortBy("featured");
  };

  const activeFilterCount =
    (selectedCategory !== "All" ? 1 : 0) +
    selectedSizes.length +
    selectedColors.length +
    (priceRange !== "all" ? 1 : 0) +
    (onlyAvailable ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      if (selectedCategory !== "All" && p.category !== selectedCategory) return false;
      if (onlyAvailable && !p.isAvailable) return false;
      if (selectedColors.length > 0 && !selectedColors.includes(p.color.name)) {
        return false;
      }
      if (selectedSizes.length > 0) {
        const hasAnySize = selectedSizes.some((sz) =>
          p.variants.some((v) => v.option1 === sz && v.available)
        );
        if (!hasAnySize) return false;
      }
      if (priceRange === "under-1000" && p.price >= 1000) return false;
      if (priceRange === "1000-1500" && (p.price < 1000 || p.price > 1500)) return false;
      if (priceRange === "1500-2000" && (p.price < 1500 || p.price > 2000)) return false;
      if (priceRange === "above-2000" && p.price <= 2000) return false;

      if (q) {
        const hay = [
          p.title,
          p.category,
          p.color.name,
          p.details.material ?? "",
          p.details.print ?? "",
          ...p.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === "rating") {
      return [...list].sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    }
    return list;
  }, [
    products,
    searchQuery,
    selectedCategory,
    selectedSizes,
    selectedColors,
    priceRange,
    onlyAvailable,
    sortBy,
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      {/* Editorial Header */}
      <div className="rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] p-6 sm:p-10 suhi-card-shadow">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
              <StarBurst className="h-3.5 w-3.5" />
              <span className="editorial-label">{eyebrow}</span>
            </div>
            <h1 className="font-editorial text-4xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 text-sm leading-relaxed text-[#6B4036] sm:text-base">
                {description}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#6B4036]/15 bg-[#F8F1E8] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-[#3B221C]">
              {filteredProducts.length} {filteredProducts.length === 1 ? "Piece" : "Pieces"}
            </span>
          </div>
        </div>

        {/* Collection Switcher Pills */}
        <div className="mt-6 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {QUICK_EDITS.map((item) => {
            const isActive = activeRoute === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition ${
                  isActive
                    ? "bg-[#9B243D] text-[#F8F1E8]"
                    : "border border-[#6B4036]/18 bg-[#F8F1E8] text-[#3B221C] hover:border-[#9B243D] hover:text-[#9B243D]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Controls & Search Bar */}
      <div className="mt-8 flex flex-col gap-4 border-b border-[#6B4036]/12 pb-5 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setFiltersOpen((o) => !o)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.15em] transition ${
              filtersOpen || activeFilterCount > 0
                ? "border-[#9B243D] bg-[#F2C9D0]/45 text-[#3B221C]"
                : "border-[#6B4036]/20 bg-[#FDF9F4] text-[#3B221C] hover:border-[#9B243D]"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#9B243D]" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          {showCategoryTabs && (
            <div className="flex flex-wrap gap-1.5">
              {(["All", "Tops", "Dresses", "Co-ords", "Skirts"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-2 text-xs font-medium transition ${
                    selectedCategory === cat
                      ? "bg-[#3B221C] text-[#F8F1E8]"
                      : "bg-[#FDF9F4] text-[#6B4036] hover:bg-[#F2C9D0]/40"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 sm:w-64 sm:flex-initial">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#6B4036]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prints, corsets..."
              aria-label="Filter catalogue by keyword"
              className="w-full rounded-full border border-[#6B4036]/20 bg-[#FDF9F4] py-2 pr-8 pl-9 text-xs text-[#3B221C] placeholder-[#6B4036]/55 focus:border-[#9B243D] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-2.5 -translate-y-1/2 text-[#6B4036]/60 hover:text-[#9B243D]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="rounded-full border border-[#6B4036]/20 bg-[#FDF9F4] px-4 py-2 text-xs font-medium text-[#3B221C] focus:border-[#9B243D] focus:outline-none"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>
        </div>
      </div>

      {/* Expandable Filter Panel */}
      <AnimatePresence>
        {filtersOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden border-b border-[#6B4036]/12"
          >
            <div className="grid grid-cols-1 gap-6 bg-[#FDF9F4]/80 p-6 md:grid-cols-12">
              {/* Size Filter */}
              <div className="md:col-span-4">
                <p className="editorial-label mb-2.5 text-[#9B243D]">Size</p>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_SIZES.map((sz) => {
                    const active = selectedSizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => toggleSize(sz)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                          active
                            ? "bg-[#9B243D] text-white"
                            : "border border-[#6B4036]/18 bg-[#F8F1E8] text-[#3B221C] hover:border-[#9B243D]"
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price Filter */}
              <div className="md:col-span-4">
                <p className="editorial-label mb-2.5 text-[#9B243D]">Price Range</p>
                <div className="flex flex-wrap gap-1.5">
                  {PRICE_RANGES.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setPriceRange(r.id)}
                      className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                        priceRange === r.id
                          ? "bg-[#3B221C] text-[#F8F1E8]"
                          : "border border-[#6B4036]/18 bg-[#F8F1E8] text-[#3B221C] hover:border-[#9B243D]"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="md:col-span-4">
                <p className="editorial-label mb-2.5 text-[#9B243D]">Colour</p>
                <div className="flex flex-wrap gap-2">
                  {availableColors.map((c) => {
                    const active = selectedColors.includes(c.name);
                    return (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => toggleColor(c.name)}
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition ${
                          active
                            ? "border-[#9B243D] bg-[#F2C9D0]/45 font-semibold text-[#3B221C]"
                            : "border-[#6B4036]/18 bg-[#F8F1E8] text-[#6B4036] hover:border-[#9B243D]"
                        }`}
                      >
                        <span
                          className="h-3 w-3 rounded-full border border-[#6B4036]/25"
                          style={{ backgroundColor: c.hex }}
                        />
                        {c.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#6B4036]/10 pt-4 md:col-span-12">
                <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#3B221C]">
                  <input
                    type="checkbox"
                    checked={onlyAvailable}
                    onChange={(e) => setOnlyAvailable(e.target.checked)}
                    className="h-4 w-4 rounded accent-[#9B243D]"
                  />
                  Hide sold-out items
                </label>

                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9B243D] hover:underline"
                  >
                    Reset All Filters
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-16 flex flex-col items-center justify-center rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] px-6 py-16 text-center">
          <p className="font-editorial text-3xl font-semibold text-[#3B221C]">
            No Suhi silhouettes match those exact filters.
          </p>
          <p className="mt-2 max-w-md text-sm text-[#6B4036]">
            Try clearing a colour or size filter to see all pieces in this edit.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 rounded-full bg-[#9B243D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] hover:bg-[#7B1A2F]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 4}
            />
          ))}
        </div>
      )}
    </div>
  );
}
