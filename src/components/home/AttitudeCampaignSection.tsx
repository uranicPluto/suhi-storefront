"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { ATTITUDE_EDITS } from "@/data/brand";
import { RibbonBow } from "@/components/Motifs";

export function AttitudeCampaignSection() {
  return (
    <section className="border-y border-[#6B4036]/12 bg-[#FDF9F4] py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
              <RibbonBow className="h-4 w-6" />
              <span className="editorial-label">PERSONALITY CAPSULES</span>
            </div>
            <h2 className="font-editorial text-4xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
              &ldquo;Log Kya Kahenge?&rdquo; — Let them talk.
            </h2>
            <p className="mt-2 text-sm text-[#6B4036] sm:text-base">
              Three distinct moods from our Jaipur studio: bold statement corsets, earthy Bagru block prints, and hand-dyed tropical tie-dye.
            </p>
          </div>
          <Link
            href="/collections/date-night-edit"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9B243D] hover:underline"
          >
            Explore Date Night Edit <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {ATTITUDE_EDITS.map((edit, idx) => (
            <motion.div
              key={edit.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
            >
              <Link
                href={edit.href}
                className="group relative flex h-full flex-col overflow-hidden rounded-[2rem] border border-[#6B4036]/15 bg-[#F8F1E8] transition duration-300 hover:-translate-y-1 suhi-shadow"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden">
                  <img
                    src={edit.image}
                    alt={edit.title}
                    className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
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
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm leading-relaxed text-[#6B4036]">
                    {edit.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9B243D]">
                    <span>Shop {edit.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
