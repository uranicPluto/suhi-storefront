"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { FEATURED_REVIEWS } from "@/lib/catalog";
import { RibbonBow } from "@/components/Motifs";

export function ReviewsEditorialSection() {
  const highlights = FEATURED_REVIEWS.filter((r) => r.body.length > 45).slice(0, 6);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
            <RibbonBow className="h-4 w-6" />
            <span className="editorial-label">VERIFIED LOVE NOTES</span>
          </div>
          <h2 className="font-editorial text-4xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
            Worn, loved, and remembered.
          </h2>
        </div>
        <p className="font-script text-2xl text-[#9B243D]">
          real reviews from real suhi customers ♡
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {highlights.map((rev, idx) => (
          <motion.div
            key={`${rev.productHandle}-${idx}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: idx * 0.06 }}
            className="flex flex-col justify-between rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] p-6 suhi-card-shadow"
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
              className="mt-5 flex items-center gap-3 border-t border-[#6B4036]/10 pt-4 transition hover:text-[#9B243D]"
            >
              {rev.productImage && (
                <img
                  src={rev.productImage}
                  alt={rev.productTitle}
                  className="h-11 w-9 rounded-lg object-cover object-top"
                />
              )}
              <div>
                <p className="text-xs font-semibold text-[#3B221C]">
                  {rev.author}
                </p>
                <p className="text-[11px] text-[#6B4036]/80">
                  Purchased {rev.productTitle} ↗
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
