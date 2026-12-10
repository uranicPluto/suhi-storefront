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
    <section className="relative overflow-hidden border-b border-[#6B4036]/12 bg-[#F8F1E8] pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
      {/* Subtle decorative warm glow */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#F2C9D0]/35 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#E9C96C]/25 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Editorial Column */}
        <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-5">
          {/* Campaign Switcher Pills */}
          <div className="mb-5 flex flex-wrap gap-2">
            {HERO_CAMPAIGNS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] transition-colors ${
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
              <div className="mb-3 inline-flex items-center gap-2 text-[#9B243D]">
                <StarBurst className="h-3.5 w-3.5" />
                <span className="editorial-label">{campaign.eyebrow}</span>
              </div>

              <h1 className="font-editorial whitespace-pre-line text-5xl leading-[0.95] font-semibold tracking-tight text-[#3B221C] sm:text-6xl lg:text-[4.35rem]">
                {campaign.headline}
              </h1>

              <p className="mt-3 font-script text-2xl text-[#9B243D]">
                handcrafted in jaipur, made to be yours ♡
              </p>

              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#6B4036] sm:text-base">
                {campaign.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={campaign.ctaHref}
                  className="inline-flex items-center gap-2 rounded-full bg-[#9B243D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F1E8] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#7B1A2F]"
                >
                  {campaign.ctaLabel}
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href={campaign.secondaryHref}
                  className="inline-flex items-center gap-2 rounded-full border border-[#6B4036]/25 bg-[#FDF9F4] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition-colors hover:border-[#9B243D] hover:bg-[#F2C9D0]/30"
                >
                  {campaign.secondaryLabel}
                </Link>
              </div>
            </m.div>
          </AnimatePresence>

          {/* Craft Trust Chips */}
          <div className="mt-8 grid w-full grid-cols-3 gap-3 border-t border-[#6B4036]/12 pt-6">
            <div>
              <p className="font-editorial text-xl font-semibold text-[#3B221C] sm:text-2xl">
                ₹890–₹2,990
              </p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B4036]/80">
                Atelier Pricing
              </p>
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold text-[#3B221C] sm:text-2xl">
                2XS – XXL
              </p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B4036]/80">
                Custom Fit Ready
              </p>
            </div>
            <div>
              <p className="font-editorial text-xl font-semibold text-[#3B221C] sm:text-2xl">
                Small Batch
              </p>
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#6B4036]/80">
                Jaipur Tailors
              </p>
            </div>
          </div>
        </div>

        {/* Right Asymmetrical Imagery Column */}
        <div className="order-1 relative lg:order-2 lg:col-span-7">
          <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[2rem] border border-[#6B4036]/15 bg-[#FDF9F4] suhi-shadow sm:aspect-[16/12] lg:aspect-[5/5.2]">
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
                className="h-full w-full object-cover object-center will-change-transform"
              />
            </AnimatePresence>

            {/* Top Left Floating Ribbon Pill */}
            <div className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#6B4036]/15 bg-[#F8F1E8]/94 px-3.5 py-1.5">
              <RibbonBow className="h-4 w-5" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#3B221C]">
                {campaign.collectionBadge}
              </span>
            </div>

            {/* Bottom Right Editorial Inset Look Card */}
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
