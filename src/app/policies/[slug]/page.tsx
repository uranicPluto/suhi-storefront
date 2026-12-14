import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { POLICIES, SUHI_BRAND } from "@/data/brand";
import { StarBurst } from "@/components/Motifs";

type PolicySlug = keyof typeof POLICIES;

export function generateStaticParams() {
  return Object.keys(POLICIES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const policy = POLICIES[slug as PolicySlug];
  if (!policy) return { title: "Policy" };
  return {
    title: policy.title,
    description: policy.subtitle,
  };
}

export default async function PolicyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const policy = POLICIES[slug as PolicySlug];
  if (!policy) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-3.5 py-8 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-6 border-b border-[#6B4036]/15 pb-5 sm:mb-8 sm:pb-6">
        <Link
          href="/policies"
          className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#9B243D] hover:underline"
        >
          ← All Policies
        </Link>
        <div className="mt-3 flex items-center gap-2 text-[#9B243D] sm:mt-4">
          <StarBurst className="h-3.5 w-3.5" />
          <span className="editorial-label">SHOP SUHI · JAIPUR</span>
        </div>
        <h1 className="mt-2 font-editorial text-3xl font-semibold text-[#3B221C] sm:text-5xl">
          {policy.title}
        </h1>
        <p className="mt-2 text-sm text-[#6B4036]">{policy.subtitle}</p>
      </div>

      <div className="space-y-6 rounded-[1.75rem] border border-[#6B4036]/12 bg-[#FDF9F4] p-5 sm:space-y-8 sm:rounded-[2rem] sm:p-10 suhi-card-shadow">
        {policy.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-editorial text-2xl font-semibold text-[#3B221C]">
              {sec.heading}
            </h2>
            <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-[#6B4036] sm:text-base">
              {sec.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="border-t border-[#6B4036]/12 pt-6 text-xs text-[#6B4036]">
          Questions? Reach Team Suhi at{" "}
          <a href={`mailto:${SUHI_BRAND.email}`} className="break-all font-semibold text-[#9B243D] underline">
            {SUHI_BRAND.email}
          </a>{" "}
          or WhatsApp{" "}
          <a
            href={SUHI_BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#9B243D] underline"
          >
            {SUHI_BRAND.whatsappDisplay}
          </a>{" "}
          ({SUHI_BRAND.workingHours}).
        </div>
      </div>
    </div>
  );
}
