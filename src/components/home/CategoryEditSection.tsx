import React from "react";
import Link from "next/link";
import { CATEGORY_EDITS } from "@/data/brand";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function CategoryEditSection() {
  return (
    <section className="bg-paper-2 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container)] px-3.5 sm:px-6 lg:px-16">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:mb-12 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display font-semibold tracking-[var(--tracking-display)] text-ink text-3xl sm:text-[length:var(--text-section)]">
              Shop by silhouette
            </h2>
            <p className="mt-2 max-w-[48ch] text-sm text-ink-2 sm:text-base">
              Small-batch Indian cottons cut across four everyday wardrobe edits.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent sm:self-auto"
          >
            View all silhouettes
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-6 sm:gap-y-8 lg:grid-cols-4 lg:gap-x-8">
          {CATEGORY_EDITS.map((cat, idx) => (
            <div
              key={cat.title}
              className={`flex flex-col ${idx % 2 === 1 ? "lg:pt-8" : ""}`}
            >
              <Link href={cat.href} className="group flex h-full flex-col">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper">
                  <img
                    src={shopifyImg(cat.image, 720)}
                    srcSet={shopifySrcSet(cat.image, [400, 640, 880])}
                    sizes="(max-width: 640px) 50vw, 25vw"
                    alt={cat.title}
                    width={600}
                    height={800}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="mt-3 flex flex-1 flex-col justify-between border-t border-rule pt-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-xl font-semibold text-ink transition-colors group-hover:text-accent sm:text-2xl">
                        {cat.title}
                      </h3>
                      <span className="text-xs font-medium text-muted">
                        {cat.badge}
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs leading-snug text-ink-2 sm:text-sm">
                      {cat.subtitle}
                    </p>
                  </div>
                  <p className="mt-2 text-xs font-medium text-accent num">
                    {cat.countLabel}
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
