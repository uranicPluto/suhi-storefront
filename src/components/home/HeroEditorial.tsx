"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { HERO_CAMPAIGNS } from "@/data/brand";
import { PetalFlower, RibbonBow, StarBurst } from "@/components/Motifs";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function HeroEditorial() {
  const [activeIdx, setActiveIdx] = useState(0);
  const campaign = HERO_CAMPAIGNS[activeIdx];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_CAMPAIGNS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative overflow-x-clip border-b border-[#6B4036]/12 bg-[#F8F1E8] pt-2.5 pb-7 sm:pt-8 sm:pb-14 lg:pt-12 lg:pb-20">
      {/* Subtle decorative warm glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#F2C9D0]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#E9C96C]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-3.5 px-3.5 sm:gap-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Editorial Copy Column */}
        <div className="order-2 flex w-full min-w-0 flex-col items-start lg:order-1 lg:col-span-5">
          {/* Campaign Switcher Pills */}
          <div className="mb-2.5 flex max-w-full gap-1.5 overflow-x-auto pb-1 no-scrollbar sm:mb-5 sm:flex-wrap sm:gap-2">
            {HERO_CAMPAIGNS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`min-h-[38px] shrink-0 rounded-full px-3 py-1.5 text-[10px] font-medium uppercase tracking-[0.12em] transition-colors sm:text-[11px] sm:tracking-[0.14em] ${
                  idx === activeIdx
                    ? "bg-[#3B221C] text-[#F8F1E8] shadow-xs"
                    : "border border-[#6B4036]/20 bg-[#FDF9F4] text-[#6B4036] hover:border-[#9B243D] hover:text-[#9B243D]"
                }`}
              >
                0{idx + 1} · {item.collectionBadge}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <m.div
              key={campaign.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="w-full will-change-transform"
            >
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-[#9B243D] sm:mb-3 sm:gap-2">
                <StarBurst className="h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5" />
                <span className="text-[10px] font-medium uppercase tracking-[0.15em] sm:editorial-label">
                  {campaign.eyebrow}
                </span>
              </div>

              <h1 className="font-editorial whitespace-pre-line text-[2.2rem] leading-[0.95] font-semibold tracking-tight text-[#3B221C] sm:text-6xl lg:text-[4.35rem]">
                {campaign.headline}
              </h1>

              <p className="mt-1 font-script text-[1.15rem] leading-snug text-[#9B243D] min-[360px]:text-xl sm:mt-3 sm:text-2xl">
                handcrafted in jaipur, made to be{" "}
                <span className="whitespace-nowrap">yours&nbsp;♡</span>
              </p>

              <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[#6B4036] sm:mt-3 sm:text-base">
                {campaign.description}
              </p>

              <div className="mt-3 flex flex-col gap-2 sm:mt-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Link
                  href={campaign.ctaHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#9B243D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#7B1A2F] sm:min-h-[46px] sm:w-auto sm:px-7 sm:py-3"
                >
                  {campaign.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={campaign.secondaryHref}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#6B4036]/25 bg-[#FDF9F4] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#3B221C] transition-colors hover:border-[#9B243D] hover:bg-[#F2C9D0]/30 sm:w-auto"
                >
                  {campaign.secondaryLabel}
                </Link>
              </div>
            </m.div>
          </AnimatePresence>

          {/* Craft Trust Chips */}
          <div className="mt-5 grid w-full grid-cols-3 gap-2 border-t border-[#6B4036]/12 pt-4 sm:mt-8 sm:gap-3 sm:pt-6">
            <div>
              <p className="font-editorial text-lg font-semibold text-[#3B221C] sm:text-2xl">
                ₹890–₹2,990
              </p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#6B4036]/80 sm:text-[11px] sm:tracking-[0.12em]">
                Atelier Pricing
              </p>
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold text-[#3B221C] sm:text-2xl">
                2XS – XXL
              </p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#6B4036]/80 sm:text-[11px] sm:tracking-[0.12em]">
                Custom Fit Ready
              </p>
            </div>
            <div>
              <p className="font-editorial text-lg font-semibold text-[#3B221C] sm:text-2xl">
                Small Batch
              </p>
              <p className="text-[10px] uppercase tracking-[0.1em] text-[#6B4036]/80 sm:text-[11px] sm:tracking-[0.12em]">
                Jaipur Tailors
              </p>
            </div>
          </div>
        </div>

        {/* Deliberate Portrait-First Mobile & Editorial Desktop Imagery Column */}
        <div className="order-1 relative w-full min-w-0 lg:order-2 lg:col-span-7">
          <div className="relative h-[31svh] min-h-[205px] max-h-[260px] w-full overflow-hidden rounded-[1.5rem] border border-[#6B4036]/15 bg-[#FDF9F4] suhi-shadow sm:h-auto sm:max-h-none sm:aspect-[16/11] sm:rounded-[2rem] lg:aspect-[5/5.2]">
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
                initial={{ opacity: 0.4, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.3 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-[center_22%] lg:object-center will-change-transform"
              />
            </AnimatePresence>

            {/* Floating Ribbon Pill — positioned cleanly away from baked typography */}
            <div
              className={`absolute left-3 inline-flex items-center gap-1.5 rounded-full border border-[#6B4036]/15 bg-[#F8F1E8]/94 px-3 py-1 sm:left-4 sm:gap-2 sm:px-3.5 sm:py-1.5 ${
                campaign.id === "tattva-craft"
                  ? "bottom-3 sm:bottom-11"
                  : "bottom-3 sm:bottom-auto sm:top-4"
              }`}
            >
              <RibbonBow className="h-3.5 w-4.5 sm:h-4 sm:w-5" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.13em] text-[#3B221C] sm:text-[11px] sm:tracking-[0.15em]">
                {campaign.collectionBadge}
              </span>
            </div>

            {/* Bottom Right Editorial Inset Look Card (Tablet/Desktop) */}
            <Link
              href={campaign.ctaHref}
              className="group absolute right-4 bottom-4 hidden w-40 overflow-hidden rounded-2xl border border-[#F8F1E8]/70 bg-[#FDF9F4]/96 p-1.5 shadow-xl transition-transform duration-200 hover:-translate-y-1 sm:block md:w-44"
            >
              <div className="aspect-[3/3.6] overflow-hidden rounded-xl">
                <img
                  src={shopifyImg(campaign.accentImage, 480)}
                  alt="Featured look from collection"
                  width={240}
                  height={288}
                  decoding="async"
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex items-center justify-between px-1.5 py-1.5">
                <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3B221C]">
                  Shop Edit
                </span>
                <Sparkles className="h-3 w-3 text-[#9B243D]" />
              </div>
            </Link>
          </div>

          {/* Cute Floating Daisy Motif */}
          <div className="pointer-events-none absolute -bottom-4 left-6 hidden items-center gap-2 rounded-full border border-[#6B4036]/15 bg-[#E9C96C] px-4 py-1.5 shadow-md sm:inline-flex">
            <PetalFlower className="h-4 w-4" color="#FDF9F4" centerColor="#9B243D" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#3B221C]">
              Free Shipping Above ₹1,499
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
