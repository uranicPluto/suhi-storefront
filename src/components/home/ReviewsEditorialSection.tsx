"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { shopifyImg } from "@/lib/format";

export interface EditorialReviewItem {
  author: string;
  rating: number;
  body: string;
  productHandle: string;
  productTitle: string;
  productImage: string;
}

export function ReviewsEditorialSection({
  reviews,
}: {
  reviews: EditorialReviewItem[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const goToSlide = (idx: number) => {
    const bounded = Math.max(0, Math.min(reviews.length - 1, idx));
    setActiveSlide(bounded);
    if (trackRef.current) {
      const child = trackRef.current.children[bounded] as HTMLElement | undefined;
      if (child) {
        trackRef.current.scrollTo({
          left: child.offsetLeft - trackRef.current.offsetLeft,
          behavior: "smooth",
        });
      }
    }
  };

  const handleTrackScroll = () => {
    const el = trackRef.current;
    if (!el || el.children.length === 0) return;
    const first = el.children[0] as HTMLElement;
    const step = first.offsetWidth + 16;
    if (step > 0) {
      const idx = Math.round(el.scrollLeft / step);
      if (idx !== activeSlide && idx >= 0 && idx < reviews.length) {
        setActiveSlide(idx);
      }
    }
  };

  return (
    <section className="cv-auto border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container)] px-3.5 sm:px-6 lg:px-16">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-rule pb-6 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display font-semibold tracking-[var(--tracking-display)] text-ink text-3xl sm:text-[length:var(--text-section)]">
              Worn, loved, and remembered
            </h2>
            <p className="mt-2 text-sm text-ink-2 sm:text-base">
              Verified buyer notes from real Suhi customer orders.
            </p>
          </div>
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-paper-2 text-ink"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide >= reviews.length - 1}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-paper-2 text-ink"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="-mx-3.5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3.5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:gap-8 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
        >
          {reviews.map((rev, idx) => (
            <div
              key={`${rev.productHandle}-${idx}`}
              className="flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col justify-between border-t border-rule pt-5 md:w-auto md:max-w-none"
            >
              <div>
                <div className="mb-3 flex items-center gap-1">
                  {Array.from({ length: rev.rating }).map((_, sIdx) => (
                    <Star
                      key={sIdx}
                      className="h-3.5 w-3.5 fill-butter text-butter"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-ink sm:text-base">
                  &ldquo;{rev.body}&rdquo;
                </p>
              </div>

              <Link
                href={`/products/${rev.productHandle}`}
                className="mt-5 flex min-h-[44px] items-center gap-3 border-t border-rule pt-3.5 transition-colors hover:text-accent"
              >
                {rev.productImage && (
                  <img
                    src={shopifyImg(rev.productImage, 180)}
                    alt={rev.productTitle}
                    width={36}
                    height={44}
                    decoding="async"
                    className="h-11 w-9 shrink-0 rounded-[var(--radius-card)] object-cover object-top"
                  />
                )}
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-ink">
                    {rev.author}
                  </p>
                  <p className="truncate text-xs text-muted">
                    Purchased {rev.productTitle}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-4 flex justify-center gap-2 md:hidden">
          {reviews.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => goToSlide(idx)}
              aria-label={`View review ${idx + 1}`}
              className={`h-2.5 w-2.5 rounded-full transition-colors ${
                idx === activeSlide ? "bg-accent" : "bg-rule"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
