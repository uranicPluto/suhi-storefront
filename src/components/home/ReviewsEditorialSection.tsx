"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { RibbonBow } from "@/components/Motifs";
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
    <section className="cv-auto mx-auto max-w-7xl px-3.5 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="mb-7 flex flex-col items-start justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end sm:gap-4">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
            <RibbonBow className="h-4 w-6" />
            <span className="editorial-label">VERIFIED LOVE NOTES</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
            Worn, loved, and remembered.
          </h2>
        </div>
        <div className="flex w-full items-center justify-between gap-3 sm:w-auto">
          <p className="font-script text-xl text-[#9B243D] sm:text-2xl">
            real reviews from real suhi customers ♡
          </p>
          {/* Mobile Carousel Controls */}
          <div className="flex items-center gap-1.5 md:hidden">
            <button
              type="button"
              onClick={() => goToSlide(activeSlide - 1)}
              disabled={activeSlide === 0}
              aria-label="Previous review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6B4036]/20 bg-[#FDF9F4] text-[#3B221C] disabled:opacity-40"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => goToSlide(activeSlide + 1)}
              disabled={activeSlide >= reviews.length - 1}
              aria-label="Next review"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6B4036]/20 bg-[#FDF9F4] text-[#3B221C] disabled:opacity-40"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Swipeable horizontal carousel on mobile -> grid on md+ */}
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="-mx-3.5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3.5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-3"
      >
        {reviews.map((rev, idx) => (
          <div
            key={`${rev.productHandle}-${idx}`}
            className="flex w-[84vw] max-w-[340px] shrink-0 snap-center flex-col justify-between rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] p-5 sm:p-6 md:w-auto md:max-w-none suhi-card-shadow"
          >
            <div>
              <div className="mb-3 flex items-center gap-1">
                {Array.from({ length: rev.rating }).map((_, sIdx) => (
                  <Star
                    key={sIdx}
                    className="h-3.5 w-3.5 fill-[#E9C96C] text-[#E9C96C]"
                  />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-[#3B221C]">
                &ldquo;{rev.body}&rdquo;
              </p>
            </div>

            <Link
              href={`/products/${rev.productHandle}`}
              className="mt-5 flex min-h-[44px] items-center gap-3 border-t border-[#6B4036]/10 pt-4 transition-colors hover:text-[#9B243D]"
            >
              {rev.productImage && (
                <img
                  src={shopifyImg(rev.productImage, 180)}
                  alt={rev.productTitle}
                  width={36}
                  height={44}
                  decoding="async"
                  className="h-11 w-9 shrink-0 rounded-lg object-cover object-top"
                />
              )}
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#3B221C]">
                  {rev.author}
                </p>
                <p className="truncate text-[11px] text-[#6B4036]/80">
                  Purchased {rev.productTitle} ↗
                </p>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {/* Mobile Dots */}
      <div className="mt-4 flex justify-center gap-1.5 md:hidden">
        {reviews.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => goToSlide(idx)}
            aria-label={`View review ${idx + 1}`}
            className={`h-2 rounded-full transition-all ${
              idx === activeSlide ? "w-6 bg-[#9B243D]" : "w-2 bg-[#6B4036]/25"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
