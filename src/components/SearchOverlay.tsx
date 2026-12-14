"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, shopifyImg } from "@/lib/format";
import type { LiteSearchItem } from "@/types/store";

const POPULAR_SEARCHES = [
  "Corset",
  "Kantha",
  "Bagru",
  "Tie-dye",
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
            className="fixed inset-0 z-[var(--z-modal)] bg-ink/45"
          />
          <m.div
            key="search-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Search SUHI products"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-0 z-[var(--z-modal)] mx-auto max-h-[88dvh] max-w-5xl overflow-y-auto overscroll-contain rounded-b-[var(--radius-sheet)] border-x border-b border-rule bg-paper px-4 pt-[max(1.25rem,env(safe-area-inset-top))] pb-6 suhi-floating sm:p-8 will-change-transform"
          >
            <div className="flex items-center gap-2 border-b border-rule pb-3 sm:gap-3 sm:pb-4">
              <Search className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search corsets, kantha dresses, tie-dye..."
                aria-label="Search Suhi silhouettes"
                className="min-h-[44px] w-full bg-transparent text-base text-ink placeholder-muted focus:outline-none sm:text-lg"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  className="min-h-[40px] px-2 text-xs font-medium text-ink-2 hover:text-accent"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsSearchOpen(false)}
                aria-label="Close search"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-edge bg-paper-2 text-ink hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <span className="mr-1 text-xs font-medium text-muted">Popular searches</span>
              {POPULAR_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="min-h-[38px] rounded-full border border-edge bg-paper-2 px-3.5 py-1 text-xs font-medium text-ink transition-colors hover:border-accent hover:bg-blush/40"
                >
                  {term}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-medium text-ink-2">
                  {query ? `Matching silhouettes (${results.length})` : "Most searched Suhi pieces"}
                </p>
                <Link
                  href={query ? `/shop?q=${encodeURIComponent(query)}` : "/shop"}
                  onClick={() => setIsSearchOpen(false)}
                  className="inline-flex min-h-[38px] items-center text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-deep"
                >
                  View full catalogue
                </Link>
              </div>

              {results.length === 0 ? (
                <p className="py-8 text-center text-sm text-ink-2">
                  Nothing matched &ldquo;{query}&rdquo;. Try searching corset, dress, rohi, or tie-dye.
                </p>
              ) : (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.handle}`}
                      onClick={() => setIsSearchOpen(false)}
                      className="group flex flex-col rounded-[var(--radius-card)] border border-rule bg-paper-2 p-2 transition-colors hover:border-accent"
                    >
                      <div className="aspect-[3/4] overflow-hidden rounded-[var(--radius-card)] bg-paper">
                        {item.image && (
                          <img
                            src={shopifyImg(item.image, 480)}
                            alt={item.title}
                            width={360}
                            height={480}
                            decoding="async"
                            className="h-full w-full object-cover object-top"
                          />
                        )}
                      </div>
                      <p className="mt-2 font-display text-base leading-tight font-semibold text-ink group-hover:text-accent">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs font-semibold text-ink-2 num">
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
