import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_STORY } from "@/data/brand";
import { PetalFlower, StarBurst } from "@/components/Motifs";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function MadeWithLoveSection() {
  return (
    <section className="cv-auto mx-auto max-w-7xl px-3.5 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-24">
      <div className="grid grid-cols-1 items-center gap-8 rounded-[1.75rem] border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:rounded-[2.25rem] sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14 suhi-shadow">
        {/* Mobile vertical full-width image / Tablet+ editorial dual stack */}
        <div className="relative grid grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4 lg:col-span-6">
          <div className="overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-white sm:col-span-7 sm:rounded-3xl">
            <img
              src={shopifyImg(ABOUT_STORY.heroImage1, 880)}
              srcSet={shopifySrcSet(ABOUT_STORY.heroImage1, [480, 720, 960])}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 28vw"
              alt="Priyanshi and Suhi Jaipur studio"
              width={600}
              height={800}
              decoding="async"
              className="aspect-[4/4.3] h-full w-full object-cover object-top sm:aspect-[3/4]"
            />
          </div>
          <div className="overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-white sm:col-span-5 sm:mt-8 sm:rounded-3xl">
            <img
              src={shopifyImg(ABOUT_STORY.heroImage2, 720)}
              srcSet={shopifySrcSet(ABOUT_STORY.heroImage2, [400, 640, 880])}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 20vw"
              alt="Handcrafted Suhi textiles"
              width={480}
              height={640}
              decoding="async"
              className="aspect-[16/10] h-full w-full object-cover object-center sm:aspect-[3/4] sm:object-top"
            />
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-[#6B4036]/15 bg-[#F2C9D0] px-3.5 py-1.5 shadow-sm sm:absolute sm:-bottom-3 sm:left-6 sm:px-4">
            <PetalFlower className="h-4 w-4" color="#FDF9F4" centerColor="#9B243D" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B221C]">
              Sudha + Priyanshi = Suhi
            </span>
          </div>
        </div>

        {/* Founder Story Copy */}
        <div className="lg:col-span-6">
          <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D] sm:mb-3">
            <StarBurst className="h-3.5 w-3.5" />
            <span className="editorial-label">JAIPUR ROOTS &amp; SLOW CRAFT</span>
          </div>

          <h2 className="font-editorial text-3xl leading-[1.02] font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
            MADE WITH LOVE.
          </h2>
          <p className="mt-1.5 font-script text-2xl text-[#9B243D] sm:mt-2">
            Made by hand, made to order, made to be yours.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#6B4036] sm:mt-5 sm:text-base">
            {ABOUT_STORY.leadQuote}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#6B4036]">
            {ABOUT_STORY.founderOriginParagraphs[0]}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:mt-6">
            {ABOUT_STORY.crafts.slice(0, 2).map((craft) => (
              <div
                key={craft.name}
                className="rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8] p-3.5"
              >
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9B243D]">
                  {craft.tag}
                </p>
                <p className="mt-1 font-editorial text-lg font-semibold text-[#3B221C]">
                  {craft.name}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:flex-wrap sm:gap-3">
            <Link
              href="/about"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#3B221C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition-colors hover:bg-[#9B243D]"
            >
              Read Our Full Story <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#6B4036]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition-colors hover:border-[#9B243D] hover:text-[#9B243D]"
            >
              Request Custom Fit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
