import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { POLICIES, SUHI_BRAND } from "@/data/brand";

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
      <div className="mb-6 border-b border-rule pb-5 sm:mb-8 sm:pb-6">
        <Link
          href="/policies"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-deep"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All policies</span>
        </Link>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-[length:var(--text-display-s)]">
          {policy.title}
        </h1>
        <p className="mt-2 text-sm text-ink-2">{policy.subtitle}</p>
      </div>

      <div className="space-y-6 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-5 sm:space-y-8 sm:p-10">
        {policy.sections.map((sec) => (
          <section key={sec.heading}>
            <h2 className="font-display text-2xl font-semibold text-ink">
              {sec.heading}
            </h2>
            <div className="mt-2.5 space-y-2.5 text-sm leading-relaxed text-ink-2 sm:text-base">
              {sec.body.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </section>
        ))}

        <div className="border-t border-rule pt-6 text-xs text-ink-2">
          Questions? Reach Team Suhi at{" "}
          <a href={`mailto:${SUHI_BRAND.email}`} className="break-all font-semibold text-accent underline">
            {SUHI_BRAND.email}
          </a>{" "}
          or WhatsApp{" "}
          <a
            href={SUHI_BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline"
          >
            {SUHI_BRAND.whatsappDisplay}
          </a>{" "}
          ({SUHI_BRAND.workingHours}).
        </div>
      </div>
    </div>
  );
}
