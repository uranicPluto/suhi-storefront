"use client";

import React from "react";
import Link from "next/link";
import { ATTITUDE_EDITS } from "@/data/brand";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function AttitudeCampaignSection() {
  return (
    <section className="cv-auto border-y border-rule bg-paper-3 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container)] px-3.5 sm:px-6 lg:px-16">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 border-b border-rule pb-6 sm:mb-12 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h2 className="font-display font-semibold tracking-[var(--tracking-display)] text-ink text-3xl sm:text-[length:var(--text-section)]">
              Log Kya Kahenge? Let them talk.
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm text-ink-2 sm:text-base">
              Three moods from our Jaipur studio: bold statement corsets, earthy Bagru block prints, and hand-dyed tropical rayon.
            </p>
          </div>
          <Link
            href="/collections/date-night-edit"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent"
          >
            Explore date night edit
          </Link>
        </div>

        <div className="-mx-3.5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3.5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0 md:pb-0">
          {ATTITUDE_EDITS.map((edit) => (
            <div
              key={edit.title}
              className="w-[82vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none"
            >
              <Link href={edit.href} className="group flex h-full flex-col">
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper-2">
                  <img
                    src={shopifyImg(edit.image, 760)}
                    srcSet={shopifySrcSet(edit.image, [480, 760, 1080])}
                    sizes="(max-width: 768px) 82vw, 33vw"
                    alt={edit.title}
                    width={720}
                    height={828}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col justify-between border-t border-rule pt-3.5">
                  <div>
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold text-ink transition-colors group-hover:text-accent sm:text-3xl">
                        {edit.title}
                      </h3>
                      <span className="text-xs font-medium text-accent">
                        {edit.tagline}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">
                      {edit.description}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex min-h-[36px] items-center text-sm font-medium text-ink underline underline-offset-4 group-hover:text-accent">
                    Shop {edit.title}
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
