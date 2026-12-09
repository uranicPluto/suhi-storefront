"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_STORY } from "@/data/brand";
import { PetalFlower, StarBurst } from "@/components/Motifs";

export function MadeWithLoveSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".suhi-story-reveal", {
        y: 22,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24"
    >
      <div className="grid grid-cols-1 items-center gap-10 rounded-[2.25rem] border border-[#6B4036]/15 bg-[#FDF9F4] p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-14 suhi-shadow">
        {/* Dual Editorial Image Stack */}
        <div className="relative grid grid-cols-12 gap-4 lg:col-span-6">
          <div className="suhi-story-reveal col-span-7 overflow-hidden rounded-3xl border border-[#6B4036]/12 bg-white">
            <img
              src={ABOUT_STORY.heroImage1}
              alt="Priyanshi and Suhi Jaipur studio"
              className="aspect-[3/4] h-full w-full object-cover object-top"
            />
          </div>
          <div className="suhi-story-reveal col-span-5 mt-8 overflow-hidden rounded-3xl border border-[#6B4036]/12 bg-white">
            <img
              src={ABOUT_STORY.heroImage2}
              alt="Handcrafted Suhi textiles"
              className="aspect-[3/4] h-full w-full object-cover object-top"
            />
          </div>

          <div className="absolute -bottom-3 left-6 inline-flex items-center gap-2 rounded-full border border-[#6B4036]/15 bg-[#F2C9D0] px-4 py-1.5 shadow-sm">
            <PetalFlower className="h-4 w-4" color="#FDF9F4" centerColor="#9B243D" />
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#3B221C]">
              Sudha + Priyanshi = Suhi
            </span>
          </div>
        </div>

        {/* Founder Story Copy */}
        <div className="suhi-story-reveal lg:col-span-6">
          <div className="mb-3 inline-flex items-center gap-2 text-[#9B243D]">
            <StarBurst className="h-3.5 w-3.5" />
            <span className="editorial-label">JAIPUR ROOTS &amp; SLOW CRAFT</span>
          </div>

          <h2 className="font-editorial text-4xl leading-[1.02] font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
            MADE WITH LOVE.
          </h2>
          <p className="mt-2 font-script text-2xl text-[#9B243D]">
            Made by hand, made to order, made to be yours.
          </p>

          <p className="mt-5 text-sm leading-relaxed text-[#6B4036] sm:text-base">
            {ABOUT_STORY.leadQuote}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#6B4036]">
            {ABOUT_STORY.founderOriginParagraphs[0]}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3">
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

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full bg-[#3B221C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition hover:bg-[#9B243D]"
            >
              Read Our Full Story <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-full border border-[#6B4036]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition hover:border-[#9B243D] hover:text-[#9B243D]"
            >
              Request Custom Fit
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
