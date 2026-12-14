import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_STORY, SUHI_BRAND } from "@/data/brand";
import { PetalFlower, RibbonBow, StarBurst, StitchDivider } from "@/components/Motifs";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export const metadata: Metadata = {
  title: "About Suhi — Our Jaipur Story",
  description:
    "Suhi is named after Sudha & Priyanshi. Discover our Jaipur roots, family textile legacy, and slow made-to-order philosophy.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-3.5 py-9 sm:px-6 lg:px-8 lg:py-16">
      {/* Editorial Header */}
      <div className="text-center">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F2C9D0]/55 px-3.5 py-1 text-[#9B243D] sm:px-4">
          <RibbonBow className="h-4 w-6" />
          <span className="editorial-label">ABOUT SUHI · JAIPUR</span>
        </div>
        <h1 className="mx-auto max-w-4xl font-editorial text-[2.25rem] leading-[1.04] font-semibold tracking-tight text-[#3B221C] sm:text-5xl md:text-6xl lg:text-7xl">
          {ABOUT_STORY.headline}
        </h1>
        <p className="mx-auto mt-4 max-w-2xl font-script text-2xl text-[#9B243D] sm:mt-5 sm:text-3xl">
          named after two women — sudha &amp; priyanshi ♡
        </p>
      </div>

      {/* Hero Photo Pair */}
      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="overflow-hidden rounded-[2rem] border border-[#6B4036]/15 bg-[#FDF9F4] md:col-span-7 suhi-shadow">
          <img
            src={shopifyImg(ABOUT_STORY.heroImage1, 1080)}
            srcSet={shopifySrcSet(ABOUT_STORY.heroImage1, [640, 960, 1280])}
            sizes="(max-width: 768px) 100vw, 58vw"
            alt="Priyanshi wearing Suhi in Jaipur"
            width={800}
            height={860}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/4.3] h-full w-full object-cover object-top"
          />
        </div>
        <div className="flex flex-col justify-between gap-6 md:col-span-5">
          <div className="overflow-hidden rounded-[2rem] border border-[#6B4036]/15 bg-[#FDF9F4] suhi-card-shadow">
            <img
              src={shopifyImg(ABOUT_STORY.heroImage2, 840)}
              srcSet={shopifySrcSet(ABOUT_STORY.heroImage2, [480, 760, 1000])}
              sizes="(max-width: 768px) 100vw, 42vw"
              alt="Suhi Jaipur craftsmanship"
              width={640}
              height={576}
              decoding="async"
              className="aspect-[4/3.6] h-full w-full object-cover object-top"
            />
          </div>
          <blockquote className="rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-5 text-sm leading-relaxed text-[#3B221C] sm:p-6 sm:text-base suhi-card-shadow">
            <StarBurst className="mb-3 h-4 w-4 text-[#9B243D]" />
            &ldquo;{ABOUT_STORY.leadQuote}&rdquo;
          </blockquote>
        </div>
      </div>

      <StitchDivider className="my-14" />

      {/* Founder Story */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="editorial-label text-[#9B243D]">THE STORY BEHIND SUHI</p>
          <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#3B221C] sm:text-5xl">
            {ABOUT_STORY.founderOriginTitle}
          </h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-[#6B4036] lg:col-span-7">
          {ABOUT_STORY.founderOriginParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>

      {/* What We Stand For Banner */}
      <div className="my-12 rounded-[1.75rem] border border-[#6B4036]/15 bg-[#9B243D] p-5 text-[#F8F1E8] sm:my-14 sm:rounded-[2.25rem] sm:p-10 lg:p-16 suhi-shadow">
        <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#F8F1E8]/15 px-3.5 py-1">
              <PetalFlower className="h-4 w-4" color="#F2C9D0" centerColor="#E9C96C" />
              <span className="editorial-label text-[#F2C9D0]">WHAT WE STAND FOR</span>
            </div>
            <h2 className="font-editorial text-3xl font-semibold sm:text-5xl">
              {ABOUT_STORY.philosophyTitle}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#F8F1E8]/90 sm:text-base">
              {ABOUT_STORY.philosophyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:col-span-5">
            <div className="rounded-2xl bg-[#F8F1E8]/10 p-3.5 backdrop-blur-xs sm:p-5">
              <p className="font-editorial text-2xl font-semibold text-[#E9C96C] sm:text-3xl">
                100%
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.1em] sm:text-xs sm:tracking-[0.14em]">
                Made to Order
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8F1E8]/10 p-3.5 backdrop-blur-xs sm:p-5">
              <p className="font-editorial text-2xl font-semibold text-[#E9C96C] sm:text-3xl">
                2XS–XXL
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.1em] sm:text-xs sm:tracking-[0.14em]">
                Inclusive Sizing
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8F1E8]/10 p-3.5 backdrop-blur-xs sm:p-5">
              <p className="font-editorial text-2xl font-semibold text-[#E9C96C] sm:text-3xl">
                Jaipur
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.1em] sm:text-xs sm:tracking-[0.14em]">
                Trusted Artisans
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8F1E8]/10 p-3.5 backdrop-blur-xs sm:p-5">
              <p className="font-editorial text-2xl font-semibold text-[#E9C96C] sm:text-3xl">
                ₹0 Extra
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.1em] sm:text-xs sm:tracking-[0.14em]">
                Custom Length
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Craft Pillars */}
      <div>
        <div className="mb-8 text-center">
          <p className="editorial-label text-[#9B243D]">CRAFT DETAILS</p>
          <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#3B221C]">
            How every garment comes to life
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_STORY.crafts.map((craft) => (
            <div
              key={craft.name}
              className="rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-6 suhi-card-shadow"
            >
              <span className="inline-block rounded-full bg-[#F2C9D0]/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#3B221C]">
                {craft.tag}
              </span>
              <h3 className="mt-4 font-editorial text-2xl font-semibold text-[#3B221C]">
                {craft.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B4036]">
                {craft.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-5 text-center sm:mt-14 sm:flex-row sm:p-8 sm:text-left">
        <div>
          <h3 className="font-editorial text-2xl font-semibold text-[#3B221C] sm:text-3xl">
            Ready to find your Suhi silhouette?
          </h3>
          <p className="mt-1 text-sm text-[#6B4036]">
            Explore our latest Jaipur drops or chat with us directly on WhatsApp ({SUHI_BRAND.whatsappDisplay}) for custom measurements.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#9B243D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition hover:bg-[#7B1A2F] sm:w-auto"
          >
            Explore Catalogue <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={SUHI_BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#6B4036]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition hover:border-[#9B243D] sm:w-auto"
          >
            WhatsApp Atelier
          </a>
        </div>
      </div>
    </div>
  );
}
