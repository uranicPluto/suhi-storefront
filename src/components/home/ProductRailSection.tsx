import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { SuhiProduct } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";
import { StarBurst } from "@/components/Motifs";

export function ProductRailSection({
  eyebrow,
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  products,
  accentTag,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  products: SuhiProduct[];
  accentTag?: string;
}) {
  return (
    <section className="cv-auto mx-auto max-w-7xl px-3.5 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-18">
      <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-9 sm:flex-row sm:items-end">
        <div>
          <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
            <StarBurst className="h-3.5 w-3.5" />
            <span className="editorial-label">{eyebrow}</span>
            {accentTag && (
              <span className="rounded-full bg-[#F2C9D0] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3B221C]">
                {accentTag}
              </span>
            )}
          </div>
          <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
            {title}
          </h2>
          <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#6B4036] sm:text-base">
            {subtitle}
          </p>
        </div>
        <Link
          href={ctaHref}
          className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-full border border-[#6B4036]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition-colors hover:border-[#9B243D] hover:bg-[#9B243D] hover:text-[#F8F1E8] sm:self-auto"
        >
          {ctaLabel} <ArrowUpRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} priority />
        ))}
      </div>
    </section>
  );
}
