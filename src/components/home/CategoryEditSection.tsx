"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORY_EDITS } from "@/data/brand";
import { StarBurst } from "@/components/Motifs";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function CategoryEditSection() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
            <StarBurst className="h-3.5 w-3.5" />
            <span className="editorial-label">THE SUHI EDIT</span>
          </div>
          <h2 className="font-editorial text-4xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
            Little outfits. Big main-character energy.
          </h2>
        </div>
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#6B4036]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition-colors hover:border-[#9B243D] hover:bg-[#9B243D] hover:text-[#F8F1E8] sm:self-auto"
        >
          View All Categories <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {/* Asymmetrical Editorial Cards */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
        {CATEGORY_EDITS.map((cat, idx) => (
          <div
            key={cat.title}
            className={idx % 2 === 1 ? "lg:translate-y-6" : ""}
          >
            <Link
              href={cat.href}
              className="group block overflow-hidden rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] p-2.5 suhi-card-shadow transition-colors duration-200 hover:border-[#9B243D]/40"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-white">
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
                <span className="absolute top-3 left-3 rounded-full bg-[#F8F1E8]/94 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#3B221C]">
                  {cat.badge}
                </span>
              </div>

              <div className="mt-3 flex items-start justify-between gap-2 px-1.5 pb-1.5">
                <div>
                  <h3 className="font-editorial text-2xl font-semibold text-[#3B221C] transition-colors group-hover:text-[#9B243D]">
                    {cat.title}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-xs text-[#6B4036]/85">
                    {cat.subtitle}
                  </p>
                  <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9B243D]">
                    {cat.countLabel}
                  </p>
                </div>
                <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#6B4036]/15 bg-[#F8F1E8] text-[#3B221C] transition-colors group-hover:border-[#9B243D] group-hover:bg-[#9B243D] group-hover:text-white">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
