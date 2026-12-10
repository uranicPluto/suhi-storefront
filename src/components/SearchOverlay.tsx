"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, shopifyImg } from "@/lib/format";
import type { LiteSearchItem } from "@/types/store";

const POPULAR_SEARCHES = [
  "Corset",
  "Kantha",
  "Bagru",
  "Tie-Dye",
  "Backless",
  "Padded",
  "Dress",
  "Skort",
];

export function SearchOverlay({ searchItems }: { searchItems: LiteSearchItem[] }) {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen(!isSearchOpen);
      }
      if (e.key === "Escape" && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isSearchOpen, setIsSearchOpen]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return searchItems.filter((p) => p.isBestseller).slice(0, 6);
    }
    return searchItems.filter((p) => p.searchBlob.includes(q)).slice(0, 8);
  }, [query, searchItems]);

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <>
          <m.div
            key="search-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-50 bg-[#3B221C]/45 backdrop-blur-xs"
          />
          <m.div
            key="search-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search SUHI products"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-0 z-50 mx-auto max-h-[88vh] max-w-5xl overflow-y-auto overscroll-contain rounded-b-3xl border-x border-b border-[#6B4036]/15 bg-[#F8F1E8] px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-6 shadow-2xl sm:p-8 will-change-transform"
          >
            <div className="flex items-center gap-2 border-b border-[#6B4036]/20 pb-3 sm:gap-3 sm:pb-4">
              <Search className="h-5 w-5 shrink-0 text-[#9B243D]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search corsets, kantha dresses, tie-dye..."
                className="min-h-[44px] w-full bg-transparent text-base text-[#3B221C] placeholder-[#6B4036]/55 focus:outline-none sm:text-lg"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="min-h-[40px] px-2 text-xs font-medium uppercase tracking-[0.14em] text-[#6B4036] hover:text-[#9B243D]"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] text-[#6B4036] hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="editorial-label mr-1 text-[#6B4036]/75">Popular:</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="min-h-[38px] rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] px-3.5 py-1 text-xs font-medium text-[#3B221C] transition hover:border-[#9B243D] hover:bg-[#F2C9D0]/40"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="editorial-label text-[#6B4036]">
                  {query ? `Matching Styles (${results.length})` : "Most Searched Suhi Favourites"}
                </p>
                <Link
                  href={query ? `/shop?q=${encodeURIComponent(query)}` : "/shop"}
                  onClick={() => setIsSearchOpen(false)}
                  className="inline-flex min-h-[38px] items-center gap-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#9B243D] hover:underline"
                >
                  View Full Catalogue <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-[#6B4036]">
                  Nothing matched &ldquo;{query}&rdquo; — try searching &ldquo;corset&rdquo;, &ldquo;dress&rdquo;, &ldquo;rohi&rdquo;, or &ldquo;tie-dye&rdquo;.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.handle}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="group flex flex-col rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-2 transition hover:border-[#9B243D]/40"
                    >
                      <div className="aspect-[3/4] overflow-hidden rounded-xl bg-white">
                        {item.image && (
                          <img
                            src={shopifyImg(item.image, 480)}
                            alt={item.title}
                            width={360}
                            height={480}
                            decoding="async"
                            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                          />
                        )}
                      </div>
                      <p className="mt-2 font-editorial text-base font-medium leading-tight text-[#3B221C] group-hover:text-[#9B243D]">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-[#6B4036]">
                        {formatINR(item.price)}
                      </p>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
