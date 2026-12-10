"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ATTITUDE_EDITS } from "@/data/brand";
import { RibbonBow } from "@/components/Motifs";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function AttitudeCampaignSection() {
  return (
    <section className="cv-auto border-y border-[#6B4036]/12 bg-[#FDF9F4] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col items-start justify-between gap-3 sm:mb-10 sm:gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
              <RibbonBow className="h-4 w-6" />
              <span className="editorial-label">PERSONALITY CAPSULES</span>
            </div>
            <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
              &ldquo;Log Kya Kahenge?&rdquo; — Let them talk.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6B4036] sm:text-base">
              Three distinct moods from our Jaipur studio: bold statement corsets, earthy Bagru block prints, and hand-dyed tropical tie-dye.
            </p>
          </div>
          <Link
            href="/collections/date-night-edit"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9B243D] hover:underline"
          >
            Explore Date Night Edit <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Swipeable horizontal card rail on phones -> 3-column grid on md+ */}
        <div className="-mx-3.5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3.5 pb-2 no-scrollbar md:mx-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0">
          {ATTITUDE_EDITS.map((edit) => (
            <div
              key={edit.title}
              className="w-[82vw] max-w-[330px] shrink-0 snap-center md:w-auto md:max-w-none"
            >
              <Link
                href={edit.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-[#6B4036]/15 bg-[#F8F1E8] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[2rem] suhi-shadow"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden">
                  <img
                    src={shopifyImg(edit.image, 760)}
                    srcSet={shopifySrcSet(edit.image, [480, 760, 1080])}
                    sizes="(max-width: 768px) 82vw, 33vw"
                    alt={edit.title}
                    width={720}
                    height={828}
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B221C]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-[#F8F1E8]">
                    <p className="font-script text-xl text-[#F2C9D0]">
                      {edit.tagline}
                    </p>
                    <h3 className="font-editorial text-3xl font-semibold">
                      {edit.title}
                    </h3>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <p className="text-xs leading-relaxed text-[#6B4036] sm:text-sm">
                    {edit.description}
                  </p>
                  <div className="mt-4 inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9B243D]">
                    <span>Shop {edit.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
