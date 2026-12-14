import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_STORY, SUHI_BRAND } from "@/data/brand";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export const metadata: Metadata = {
  title: "About Suhi, Our Jaipur Story",
  description:
    "Suhi is named after Sudha and Priyanshi. Discover our Jaipur roots, family textile legacy, and slow made-to-order philosophy.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[var(--container)] px-3.5 py-9 sm:px-6 lg:px-16 lg:py-16">
      <div className="max-w-4xl border-b border-rule pb-8">
        <h1 className="font-display text-[2.25rem] leading-[1.04] font-semibold tracking-[var(--tracking-display)] text-ink sm:text-5xl lg:text-[length:var(--text-display)]">
          {ABOUT_STORY.headline}
        </h1>
        <p className="mt-3 font-script text-2xl text-accent sm:mt-4 sm:text-3xl">
          Named after two women: Sudha &amp; Priyanshi
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="overflow-hidden rounded-[var(--radius-sheet)] suhi-card-edge bg-paper-2 md:col-span-7">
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
          <div className="overflow-hidden rounded-[var(--radius-sheet)] suhi-card-edge bg-paper-2">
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
          <blockquote className="border-t border-rule pt-5 text-base leading-relaxed text-ink">
            &ldquo;{ABOUT_STORY.leadQuote}&rdquo;
          </blockquote>
        </div>
      </div>

      <div className="my-14 grid grid-cols-1 gap-10 border-t border-rule pt-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-[length:var(--text-section)]">
            {ABOUT_STORY.founderOriginTitle}
          </h2>
        </div>
        <div className="space-y-4 text-base leading-relaxed text-ink-2 lg:col-span-7">
          {ABOUT_STORY.founderOriginParagraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>

      <div className="my-14 rounded-[var(--radius-sheet)] bg-accent p-6 text-accent-ink sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-accent-ink sm:text-[length:var(--text-section)]">
              {ABOUT_STORY.philosophyTitle}
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-accent-ink sm:text-base">
              {ABOUT_STORY.philosophyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 border-t border-accent-ink/20 pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <div>
              <dd className="font-display text-2xl font-semibold text-butter sm:text-3xl num">
                100%
              </dd>
              <dt className="mt-1 text-xs font-medium text-accent-ink">
                Made to order
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl font-semibold text-butter sm:text-3xl num">
                2XS to XXL
              </dd>
              <dt className="mt-1 text-xs font-medium text-accent-ink">
                Inclusive sizing
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl font-semibold text-butter sm:text-3xl">
                Jaipur
              </dd>
              <dt className="mt-1 text-xs font-medium text-accent-ink">
                Trusted artisans
              </dt>
            </div>
            <div>
              <dd className="font-display text-2xl font-semibold text-butter sm:text-3xl num">
                ₹0 Extra
              </dd>
              <dt className="mt-1 text-xs font-medium text-accent-ink">
                Custom length
              </dt>
            </div>
          </dl>
        </div>
      </div>

      <div className="border-t border-rule pt-12">
        <h2 className="mb-8 font-display text-3xl font-semibold text-ink sm:text-4xl">
          How every garment comes to life
        </h2>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ABOUT_STORY.crafts.map((craft) => (
            <div
              key={craft.name}
              className="border-t border-rule pt-4"
            >
              <span className="inline-block rounded-full bg-blush px-3 py-1 text-xs font-medium text-ink">
                {craft.tag}
              </span>
              <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                {craft.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-2">
                {craft.detail}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 flex flex-col items-start justify-between gap-5 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Ready to find your Suhi silhouette?
          </h3>
          <p className="mt-1 text-sm text-ink-2">
            Explore our latest Jaipur drops or chat with us directly on WhatsApp ({SUHI_BRAND.whatsappDisplay}) for custom measurements.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep sm:w-auto"
          >
            <span>Explore catalogue</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href={SUHI_BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-edge px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:w-auto"
          >
            WhatsApp atelier
          </a>
        </div>
      </div>
    </div>
  );
}
