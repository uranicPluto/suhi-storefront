import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { POLICIES } from "@/data/brand";

export const metadata: Metadata = {
  title: "Store Policies",
  description: "Shipping, Return and Store Credit, Privacy Policy, and Terms of Service for SUHI.",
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
      <div className="mb-8 border-b border-rule pb-5 sm:mb-10">
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-[length:var(--text-display-s)]">
          Care, shipping &amp; terms
        </h1>
        <p className="mt-2 text-sm text-ink-2">
          Transparent policies designed around small-batch Jaipur craftsmanship and made-to-order tailoring.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {POLICY_CARDS.map((pol) => (
          <Link
            key={pol.slug}
            href={`/policies/${pol.slug}`}
            className="group flex flex-col justify-between rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-5 transition-colors hover:border-accent sm:p-7"
          >
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink group-hover:text-accent sm:text-3xl">
                {pol.title}
              </h2>
              <p className="mt-2 text-sm text-ink-2">{pol.subtitle}</p>
            </div>
            <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
              <span>Read policy</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
