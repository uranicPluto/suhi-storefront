"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_EDITS } from "@/data/brand";
import { StarBurst } from "@/components/Motifs";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function CategoryEditSection() {
  return (
    <section className="mx-auto max-w-7xl px-3.5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
            <StarBurst className="h-3.5 w-3.5" />
            <span className="editorial-label">THE SUHI EDIT</span>
          </div>
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
            Little outfits. Big main-character energy.
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-full border border-[#6B4036]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition-colors hover:border-[#9B243D] hover:bg-[#9B243D] hover:text-[#F8F1E8] sm:self-auto"
        >
          View All Categories <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Equal-height 2-col Phone Grid -> 4-col Desktop Asymmetric Grid */}
      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
        {CATEGORY_EDITS.map((cat, idx) => (
          <div
            key={cat.title}
            className={`flex flex-col ${idx % 2 === 1 ? "lg:translate-y-6" : ""}`}
          >
            <Link
              href={cat.href}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-2 suhi-card-shadow transition-colors duration-200 hover:border-[#9B243D]/40 sm:rounded-3xl sm:p-2.5"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-white sm:rounded-2xl">
                <img
                  src={shopifyImg(cat.image, 720)}
                  srcSet={shopifySrcSet(cat.image, [400, 640, 880])}
                  sizes="(max-width: 640px) 50vw, 25vw"
                  alt={cat.title}
                  width={600}
                  height={800}
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute top-2 left-2 rounded-full bg-[#F8F1E8]/94 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#3B221C] sm:top-3 sm:left-3 sm:px-3 sm:py-1 sm:text-[10px] sm:tracking-[0.15em]">
                  {cat.badge}
                </span>
              </div>

              <div className="mt-2.5 flex flex-1 items-start justify-between gap-1.5 px-1 pb-1 sm:mt-3 sm:gap-2 sm:px-1.5 sm:pb-1.5">
                <div className="min-w-0">
                  <h3 className="font-editorial text-lg leading-tight font-semibold text-[#3B221C] transition-colors group-hover:text-[#9B243D] sm:text-2xl">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#6B4036]/85 sm:text-xs">
                    {cat.subtitle}
                  </p>
                  <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#9B243D] sm:text-[11px] sm:tracking-[0.12em]">
                    {cat.countLabel}
                  </p>
                </div>
                <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#6B4036]/15 bg-[#F8F1E8] text-[#3B221C] transition-colors group-hover:border-[#9B243D] group-hover:bg-[#9B243D] group-hover:text-white">
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
