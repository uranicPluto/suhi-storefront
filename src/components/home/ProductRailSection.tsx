import React from "react";
import Link from "next/link";
import type { SuhiProduct } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";

export function ProductRailSection({
  title,
  subtitle,
  ctaLabel,
  ctaHref,
  products,
}: {
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  products: SuhiProduct[];
}) {
  return (
    <section className="cv-auto border-t border-rule bg-paper py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container)] px-3.5 sm:px-6 lg:px-16">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display font-semibold tracking-[var(--tracking-display)] text-ink text-3xl sm:text-[length:var(--text-section)]">
              {title}
            </h2>
            <p className="mt-2 max-w-[52ch] text-sm text-ink-2 sm:text-base">
              {subtitle}
            </p>
          </div>
          <Link
            href={ctaHref}
            className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent sm:self-auto"
          >
            {ctaLabel}
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} priority />
          ))}
        </div>
      </div>
    </section>
  );
}
