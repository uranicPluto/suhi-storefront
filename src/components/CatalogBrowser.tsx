"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { Check, ChevronDown, SlidersHorizontal, Search, X } from "lucide-react";
import type { CategoryName, SuhiProduct } from "@/types/store";
import { ALL_SIZES } from "@/lib/format";
import { ProductCard } from "@/components/ProductCard";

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
  { id: "all", label: "All prices" },
  { id: "under-1000", label: "Under ₹1,000" },
  { id: "1000-1500", label: "₹1,000 to ₹1,500" },
  { id: "1500-2000", label: "₹1,500 to ₹2,000" },
  { id: "above-2000", label: "Above ₹2,000" },
] as const;

type PriceRangeId = (typeof PRICE_RANGES)[number]["id"];
type SortOption = "featured" | "price-asc" | "price-desc" | "rating";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "featured", label: "Sort: Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Highest Rated" },
];

export function CatalogBrowser({
  title,
  eyebrow = "Edit",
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
  const [desktopSortOpen, setDesktopSortOpen] = useState(false);
  const desktopSortRef = useRef<HTMLDivElement>(null);
  const [desktopFiltersOpen, setDesktopFiltersOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useEffect(() => {
    if (!desktopSortOpen) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        desktopSortRef.current &&
        !desktopSortRef.current.contains(e.target as Node)
      ) {
        setDesktopSortOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDesktopSortOpen(false);
    };
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [desktopSortOpen]);

  const availableColors = useMemo(() => {
    return Array.from(
      new Map(products.map((p) => [p.color.name, p.color])).values()
    );
  }, [products]);

  // Body scroll lock & Escape key for mobile filter drawer
  useEffect(() => {
    if (!mobileDrawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileDrawerOpen]);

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

  const filterControlsBody = (
    <>
      {showCategoryTabs && (
        <div className="md:hidden">
          <p className="mb-2.5 text-sm font-medium text-accent">Category</p>
          <div className="flex flex-wrap gap-2">
            {(["All", "Tops", "Dresses", "Co-ords", "Skirts"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-ink text-paper"
                    : "border border-edge bg-paper text-ink hover:border-accent"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Size Filter */}
      <div className="md:col-span-4">
        <p className="mb-2.5 text-sm font-medium text-accent">Size</p>
        <div className="flex flex-wrap gap-1.5">
          {ALL_SIZES.map((sz) => {
            const active = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                type="button"
                onClick={() => toggleSize(sz)}
                className={`min-h-[40px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-accent text-accent-ink"
                    : "border border-edge bg-paper text-ink hover:border-accent"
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
        <p className="mb-2.5 text-sm font-medium text-accent">Price range</p>
        <div className="flex flex-wrap gap-1.5">
          {PRICE_RANGES.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => setPriceRange(r.id)}
              className={`min-h-[40px] rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors ${
                priceRange === r.id
                  ? "bg-ink text-paper"
                  : "border border-edge bg-paper text-ink hover:border-accent"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Color Filter */}
      <div className="md:col-span-4">
        <p className="mb-2.5 text-sm font-medium text-accent">Colour</p>
        <div className="flex flex-wrap gap-2">
          {availableColors.map((c) => {
            const active = selectedColors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => toggleColor(c.name)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border px-3 py-1.5 text-xs transition-colors ${
                  active
                    ? "border-accent bg-blush/55 font-semibold text-ink"
                    : "border-edge bg-paper text-ink-2 hover:border-accent"
                }`}
              >
                <span
                  className="h-3 w-3 rounded-full border border-edge"
                  style={{ backgroundColor: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-rule pt-4 md:col-span-12">
        <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-2.5 text-xs font-medium text-ink">
          <input
            type="checkbox"
            checked={onlyAvailable}
            onChange={(e) => setOnlyAvailable(e.target.checked)}
            className="h-4 w-4 rounded accent-accent"
          />
          Hide sold-out items
        </label>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[44px] px-2 text-xs font-semibold text-accent underline underline-offset-4 hover:text-ink"
          >
            Reset all filters
          </button>
        )}
      </div>
    </>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-16">
      {/* Unboxed Editorial Header */}
      <header className="border-b border-rule pb-6 sm:pb-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end lg:gap-8">
          <div className="max-w-2xl">
            <nav
              aria-label="Breadcrumb"
              className="mb-2.5 flex items-center gap-2 text-xs font-medium text-muted"
            >
              <Link href="/" className="transition-colors hover:text-accent">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <Link href="/shop" className="transition-colors hover:text-accent">
                Shop
              </Link>
              {activeRoute !== "/shop" && eyebrow && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="text-ink-2">{title}</span>
                </>
              )}
            </nav>
            <h1 className="font-display text-4xl leading-[0.98] font-medium tracking-[-0.02em] text-ink sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            {description && (
              <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-base">
                {description}
              </p>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="border-b border-edge pb-1 text-xs font-medium text-ink-2 sm:text-sm">
              {filteredProducts.length} {filteredProducts.length === 1 ? "piece" : "pieces"}
            </span>
          </div>
        </div>

        {/* Collection Switcher Links */}
        <nav
          aria-label="Collection edits"
          className="mt-6 flex gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:mt-7"
        >
          {QUICK_EDITS.map((item) => {
            const isActive = activeRoute === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex min-h-[38px] shrink-0 items-center rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "bg-accent text-accent-ink"
                    : "border border-rule bg-paper-2 text-ink hover:border-accent hover:text-accent"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </header>

      {/* Controls & Search Bar */}
      <div className="mt-5 flex flex-col gap-3 border-b border-rule pb-4 sm:mt-7 sm:gap-4 sm:pb-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center justify-between gap-2 md:justify-start">
          {/* Mobile Filter Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileDrawerOpen(true)}
            aria-expanded={mobileDrawerOpen}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors md:hidden ${
              activeFilterCount > 0
                ? "border-accent bg-blush/50 text-ink"
                : "border-edge bg-paper-2 text-ink"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          {/* Desktop Inline Filter Trigger */}
          <button
            type="button"
            onClick={() => setDesktopFiltersOpen((o) => !o)}
            aria-expanded={desktopFiltersOpen}
            className={`hidden min-h-[42px] items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors md:inline-flex ${
              desktopFiltersOpen || activeFilterCount > 0
                ? "border-accent bg-blush/50 text-ink"
                : "border-edge bg-paper-2 text-ink hover:border-accent"
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-accent" />
            Filters {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          {/* Mobile Sort Select aligned cleanly beside Filter button */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort products"
            className="min-h-[44px] min-w-0 flex-1 truncate rounded-full border border-edge bg-paper-2 px-3.5 py-2 text-xs font-medium text-ink focus:border-accent focus:outline-none md:hidden"
          >
            <option value="featured">Sort: Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Highest Rated</option>
          </select>

          {showCategoryTabs && (
            <div className="hidden flex-wrap gap-1.5 md:flex">
              {(["All", "Tops", "Dresses", "Co-ords", "Skirts"] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-sm px-3.5 py-2 text-xs font-medium transition-colors ${
                    selectedCategory === cat
                      ? "bg-ink text-paper"
                      : "bg-paper-2 text-ink-2 hover:bg-blush/40 hover:text-ink"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Mobile Category Quick Tabs */}
        {showCategoryTabs && (
          <div className="flex gap-1.5 overflow-x-auto pb-0.5 no-scrollbar md:hidden">
            {(["All", "Tops", "Dresses", "Co-ords", "Skirts"] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] shrink-0 rounded-sm px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === cat
                    ? "bg-ink text-paper"
                    : "border border-rule bg-paper-2 text-ink-2"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full md:w-64">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search prints, corsets..."
              aria-label="Filter catalogue by keyword"
              className="min-h-[44px] w-full rounded-full border border-edge bg-paper-2 py-2 pr-9 pl-9 text-xs text-ink placeholder:text-muted focus:border-accent focus:outline-none sm:text-sm md:min-h-[42px] md:text-xs"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute top-1/2 right-1.5 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-muted hover:text-accent"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Desktop Sort Dropdown (pill button + accessible listbox) */}
          <div ref={desktopSortRef} className="relative hidden md:block">
            <button
              type="button"
              onClick={() => setDesktopSortOpen((o) => !o)}
              aria-haspopup="listbox"
              aria-expanded={desktopSortOpen}
              aria-label="Sort products"
              className="inline-flex h-[42px] items-center gap-2 whitespace-nowrap rounded-full border border-edge bg-paper-2 px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent focus:border-accent focus:outline-none"
            >
              <span>
                {SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label ??
                  "Sort: Featured"}
              </span>
              <ChevronDown
                className={`h-3.5 w-3.5 shrink-0 text-ink-2 transition-transform duration-150 ${
                  desktopSortOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {desktopSortOpen && (
              <div
                role="listbox"
                aria-label="Sort products"
                className="absolute right-0 z-30 mt-2 w-48 overflow-hidden rounded-lg border border-edge bg-paper-2 py-1.5"
              >
                {SORT_OPTIONS.map((opt) => {
                  const active = sortBy === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSortBy(opt.value);
                        setDesktopSortOpen(false);
                      }}
                      className={`flex w-full items-center justify-between px-4 py-2.5 text-left text-xs transition-colors ${
                        active
                          ? "bg-blush/50 font-semibold text-accent"
                          : "text-ink hover:bg-paper"
                      }`}
                    >
                      <span>{opt.label}</span>
                      {active && <Check className="h-3.5 w-3.5 text-accent" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Expandable Inline Filter Panel */}
      <AnimatePresence>
        {desktopFiltersOpen && (
          <m.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="hidden overflow-hidden border-b border-rule md:block"
          >
            <div className="grid grid-cols-1 gap-6 bg-paper-2 p-6 md:grid-cols-12">
              {filterControlsBody}
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Active Filter Indicator Chips */}
      {activeFilterCount > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {selectedCategory !== "All" && (
            <button
              type="button"
              onClick={() => setSelectedCategory("All")}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-blush/60 px-3 py-1 text-xs font-medium text-ink"
            >
              {selectedCategory} <X className="h-3 w-3" />
            </button>
          )}
          {selectedSizes.map((sz) => (
            <button
              key={sz}
              type="button"
              onClick={() => toggleSize(sz)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-blush/60 px-3 py-1 text-xs font-medium text-ink"
            >
              Size: {sz} <X className="h-3 w-3" />
            </button>
          ))}
          {selectedColors.map((col) => (
            <button
              key={col}
              type="button"
              onClick={() => toggleColor(col)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-blush/60 px-3 py-1 text-xs font-medium text-ink"
            >
              {col} <X className="h-3 w-3" />
            </button>
          ))}
          {priceRange !== "all" && (
            <button
              type="button"
              onClick={() => setPriceRange("all")}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-blush/60 px-3 py-1 text-xs font-medium text-ink"
            >
              {PRICE_RANGES.find((p) => p.id === priceRange)?.label} <X className="h-3 w-3" />
            </button>
          )}
          {onlyAvailable && (
            <button
              type="button"
              onClick={() => setOnlyAvailable(false)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-sm bg-blush/60 px-3 py-1 text-xs font-medium text-ink"
            >
              In Stock Only <X className="h-3 w-3" />
            </button>
          )}
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[36px] px-2 text-xs font-semibold text-accent underline underline-offset-4"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="my-12 flex flex-col items-center justify-center rounded-xl border border-rule bg-paper-2 px-6 py-14 text-center">
          <p className="font-display text-2xl font-medium text-ink sm:text-3xl">
            No Suhi silhouettes match those exact filters.
          </p>
          <p className="mt-2 max-w-md text-sm text-ink-2">
            Try clearing a colour or size filter to see all pieces in this edit.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 min-h-[44px] rounded-full bg-accent px-6 py-2.5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-deep"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-8 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              priority={idx < 8}
            />
          ))}
        </div>
      )}

      {/* Mobile Slide-In Filter Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <>
            <m.div
              key="filter-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 z-[var(--z-modal)] bg-ink/55 md:hidden"
            />
            <m.aside
              key="filter-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Filter collection"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed inset-y-0 right-0 z-[var(--z-modal)] flex w-[90vw] max-w-sm flex-col border-l border-rule bg-paper-2 text-ink will-change-transform md:hidden"
            >
              <div className="flex items-center justify-between border-b border-rule px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-3.5">
                <h2 className="font-display text-2xl font-medium text-ink">
                  Filters ({filteredProducts.length})
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close filters"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-paper text-ink"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-5">
                {filterControlsBody}
              </div>

              <div className="flex gap-3 border-t border-rule bg-paper px-5 pt-3.5 pb-[max(1rem,env(safe-area-inset-bottom))]">
                {activeFilterCount > 0 && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="min-h-[46px] rounded-full border border-edge px-5 text-xs font-semibold text-ink"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  className="min-h-[46px] flex-1 rounded-full bg-accent px-5 text-sm font-semibold text-accent-ink transition-colors hover:bg-accent-deep"
                >
                  Apply filters ({filteredProducts.length})
                </button>
              </div>
            </m.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
