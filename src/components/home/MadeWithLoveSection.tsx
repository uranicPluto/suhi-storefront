import React from "react";
import Link from "next/link";
import { ABOUT_STORY } from "@/data/brand";
import { shopifyImg, shopifySrcSet } from "@/lib/format";

export function MadeWithLoveSection() {
  return (
    <section className="cv-auto border-t border-rule bg-paper-2 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto grid max-w-[var(--container)] grid-cols-1 items-center gap-10 px-3.5 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-16">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12 lg:col-span-6">
          <div className="overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper sm:col-span-7">
            <img
              src={shopifyImg(ABOUT_STORY.heroImage1, 880)}
              srcSet={shopifySrcSet(ABOUT_STORY.heroImage1, [480, 720, 960])}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 28vw"
              alt="Priyanshi inside the Suhi Jaipur studio"
              width={600}
              height={800}
              decoding="async"
              className="aspect-[4/4.3] h-full w-full object-cover object-top sm:aspect-[3/4]"
            />
          </div>
          <div className="overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper sm:col-span-5 sm:mt-10">
            <img
              src={shopifyImg(ABOUT_STORY.heroImage2, 720)}
              srcSet={shopifySrcSet(ABOUT_STORY.heroImage2, [400, 640, 880])}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 20vw"
              alt="Handcrafted Suhi Jaipur textiles"
              width={480}
              height={640}
              decoding="async"
              className="aspect-[16/10] h-full w-full object-cover object-center sm:aspect-[3/4] sm:object-top"
            />
          </div>
        </div>

        <div className="lg:col-span-6">
          <h2 className="font-display font-semibold tracking-[var(--tracking-display)] text-ink text-3xl sm:text-[length:var(--text-section)]">
            Made by Sudha and Priyanshi in Jaipur
          </h2>
          <p className="mt-2 text-base font-medium text-accent sm:text-lg">
            Made by hand, made to order, made to be yours.
          </p>

          <p className="mt-5 max-w-[58ch] text-base leading-relaxed text-ink-2">
            {ABOUT_STORY.leadQuote}
          </p>
          <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-ink-2 sm:text-base">
            {ABOUT_STORY.founderOriginParagraphs[0]}
          </p>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-rule py-4 sm:grid-cols-2">
            {ABOUT_STORY.crafts.slice(0, 2).map((craft) => (
              <div key={craft.name}>
                <dt className="text-xs font-medium text-muted">{craft.tag}</dt>
                <dd className="mt-0.5 font-display text-xl font-semibold text-ink">
                  {craft.name}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href="/about"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-edge bg-paper px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Read our full story
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] items-center justify-center text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent"
            >
              Request custom fit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
