"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { HERO_CAMPAIGNS } from "@/data/brand";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function HeroEditorial() {
  const [activeIdx, setActiveIdx] = useState(0);
  const campaign = HERO_CAMPAIGNS[activeIdx];

  return (
    <section className="overflow-x-clip border-b border-rule bg-paper py-3 sm:py-6 lg:flex lg:min-h-[580px] lg:h-[calc(100dvh-6.25rem)] lg:max-h-[780px] lg:items-center lg:py-0">
      <div className="mx-auto grid w-full max-w-[var(--container)] grid-cols-1 items-center gap-4 px-3.5 sm:gap-8 sm:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12 lg:px-16">
        {/* Editorial Type Column */}
        <div className="order-2 flex w-full min-w-0 flex-col items-start lg:order-1">
          <div
            role="tablist"
            aria-label="Featured seasonal campaigns"
            className="mb-3 flex w-full min-w-0 flex-wrap gap-x-4 gap-y-1.5 border-b border-rule pb-2 sm:mb-5 sm:flex-nowrap sm:gap-6"
          >
            {HERO_CAMPAIGNS.map((item, idx) => {
              const active = idx === activeIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIdx(idx)}
                  className={`min-h-[36px] shrink-0 whitespace-nowrap border-b-2 pb-1 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                    active
                      ? "border-accent text-ink"
                      : "border-transparent text-muted hover:text-ink"
                  }`}
                >
                  {item.collectionBadge}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <m.div
              key={campaign.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-full min-w-0 will-change-transform"
            >
              <h1 className="font-display whitespace-pre-line font-semibold tracking-[var(--tracking-display)] text-ink text-[2.35rem] leading-[1.02] sm:text-5xl lg:text-[length:var(--text-display)]">
                {campaign.headline}
              </h1>

              <p className="mt-1.5 font-script text-xl leading-snug text-accent sm:mt-3 sm:text-2xl">
                Handcrafted in Jaipur, made to be{" "}
                <span className="whitespace-nowrap">yours</span>
              </p>

              <p className="lead mt-2 max-w-[44ch] text-sm text-ink-2 sm:mt-3 sm:text-[length:var(--text-lead)]">
                {campaign.description}
              </p>

              <div className="mt-4 flex flex-col gap-3 sm:mt-6 sm:flex-row sm:items-center sm:gap-6">
                <Link
                  href={campaign.ctaHref}
                  className="inline-flex min-h-[46px] w-full items-center justify-center whitespace-nowrap rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-ink transition-colors duration-150 hover:bg-accent-deep sm:w-auto"
                >
                  {campaign.ctaLabel}
                </Link>
                <Link
                  href={campaign.secondaryHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent sm:w-auto"
                >
                  {campaign.secondaryLabel}
                </Link>
              </div>
            </m.div>
          </AnimatePresence>
        </div>

        {/* Unbroken Portrait Frame Column */}
        <div className="order-1 relative w-full min-w-0 lg:order-2">
          <div className="relative h-[32svh] min-h-[210px] max-h-[280px] w-full overflow-hidden rounded-[var(--radius-sheet)] suhi-card-edge bg-paper-2 sm:h-auto sm:max-h-[540px] sm:aspect-[16/11] lg:h-[min(68dvh,640px)] lg:max-h-[640px] lg:aspect-auto">
            <AnimatePresence mode="wait">
              <m.img
                key={campaign.image}
                src={shopifyImg(campaign.image, 1280)}
                srcSet={shopifySrcSet(campaign.image, [640, 960, 1280, 1600])}
                sizes="(max-width: 1024px) 100vw, 58vw"
                alt={campaign.collectionBadge}
                width={1200}
                height={1240}
                fetchPriority={activeIdx === 0 ? "high" : "auto"}
                decoding="async"
                initial={{ opacity: 0.45 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover object-[center_22%] lg:object-center"
              />
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
