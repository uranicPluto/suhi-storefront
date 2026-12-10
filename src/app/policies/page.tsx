import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { POLICIES } from "@/data/brand";
import { StarBurst } from "@/components/Motifs";

export const metadata: Metadata = {
  title: "Store Policies",
  description: "Shipping, Return & Store Credit, Privacy Policy, and Terms of Service for SUHI.",
};

const POLICY_CARDS = [
  { slug: "shipping", ...POLICIES.shipping },
  { slug: "returns", ...POLICIES.returns },
  { slug: "privacy", ...POLICIES.privacy },
  { slug: "terms", ...POLICIES.terms },
];

export default function PoliciesIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-3.5 py-8 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-8 sm:mb-10">
        <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
          <StarBurst className="h-3.5 w-3.5" />
          <span className="editorial-label">SHOP SUHI POLICIES</span>
        </div>
        <h1 className="font-editorial text-3xl font-semibold text-[#3B221C] sm:text-5xl">
          Care, Shipping &amp; Terms
        </h1>
        <p className="mt-2 text-sm text-[#6B4036]">
          Transparent policies designed around small-batch Jaipur craftsmanship and made-to-order tailoring.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {POLICY_CARDS.map((pol) => (
          <Link
            key={pol.slug}
            href={`/policies/${pol.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-5 transition hover:border-[#9B243D]/45 sm:p-7 suhi-card-shadow"
          >
            <div>
              <h2 className="font-editorial text-3xl font-semibold text-[#3B221C] group-hover:text-[#9B243D]">
                {pol.title}
              </h2>
              <p className="mt-2 text-sm text-[#6B4036]">{pol.subtitle}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#9B243D]">
              Read Policy <ArrowUpRight className="h-3.5 w-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
