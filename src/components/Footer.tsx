"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, MessageCircle } from "lucide-react";
import { SUHI_BRAND } from "@/data/brand";
import { StarBurst } from "@/components/Motifs";

function InstagramIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const SHOP_LINKS = [
  { label: "Shop All", href: "/shop" },
  { label: "New In", href: "/collections/new-in" },
  { label: "Tops", href: "/collections/tops" },
  { label: "Dresses", href: "/collections/dresses" },
  { label: "Co-ords", href: "/collections/co-ords" },
  { label: "Skirts & Skorts", href: "/collections/skirts" },
  { label: "Steal Deals", href: "/collections/discounted" },
];

const EDITS_LINKS = [
  { label: "About Suhi (Our Story)", href: "/about" },
  { label: "Madam Un-Sanskari", href: "/collections/madam-unsanskari" },
  { label: "Tattva Craft Edit", href: "/collections/tattva-2-1" },
  { label: "Tropical Ties (Tie-Dye)", href: "/collections/tropical-ties" },
  { label: "Bestsellers", href: "/collections/bestseller" },
  { label: "Wishlist & Orders", href: "/account" },
  { label: "Contact & Custom Fit", href: "/contact" },
];

const POLICY_LINKS = [
  { label: "Shipping Policy", href: "/policies/shipping" },
  { label: "Return & Refund Policy", href: "/policies/returns" },
  { label: "Privacy Policy", href: "/policies/privacy" },
  { label: "Terms of Service", href: "/policies/terms" },
];

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [previewNote, setPreviewNote] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("shop");

  const hideFloatingWhatsApp =
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/contact") ||
    pathname.startsWith("/products/");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError(null);
    setPreviewNote(true);
    setEmail("");
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <>
    <footer className="cv-auto border-t border-rule bg-paper-2 text-ink">
      <div className="mx-auto max-w-[var(--container)] px-3.5 py-12 sm:px-6 sm:py-16 lg:px-16">
        <div className="grid grid-cols-1 gap-8 border-b border-rule pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <StarBurst className="h-4 w-4 text-accent" />
              <span className="font-display text-2xl font-semibold tracking-[0.12em] text-ink">
                SUHI
              </span>
            </div>
            <p className="mt-3 max-w-[28ch] font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">
              Contemporary Indian silhouettes, tailored made to order in Jaipur.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={SUHI_BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-edge bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <InstagramIcon className="h-3.5 w-3.5" />
                <span>{SUHI_BRAND.instagramHandle}</span>
              </a>
              <a
                href={SUHI_BRAND.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center rounded-full border border-edge bg-paper px-4 py-2 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Pinterest
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="mb-2 text-sm font-medium text-ink">
              Drop alert list
            </p>
            <form
              noValidate
              data-endpoint=""
              onSubmit={handleSubscribe}
              className="flex flex-col gap-2.5 sm:flex-row"
            >
              <div className="min-w-0 flex-1">
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (emailError) setEmailError(null);
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for drop alerts"
                  aria-invalid={Boolean(emailError)}
                  className="min-h-[44px] w-full rounded-full border border-edge bg-paper px-4 py-2 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                />
                {emailError && (
                  <p className="mt-1.5 pl-3 text-xs font-medium text-accent" role="alert">
                    {emailError}
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-full bg-ink px-6 py-2 text-sm font-medium text-accent-ink transition-colors hover:bg-accent"
              >
                Request updates
              </button>
            </form>
            {previewNote && (
              <p className="mt-2 text-xs text-ink-2" role="status">
                Nothing was sent because this storefront preview does not post to a newsletter service yet. Message us on WhatsApp for next drop dates.
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 pt-8 md:grid-cols-2 md:gap-10 lg:grid-cols-12">
          <div className="border-t border-rule pt-2 md:border-t-0 md:pt-0 lg:col-span-3">
            <button
              type="button"
              onClick={() => toggleAccordion("shop")}
              aria-expanded={openAccordion === "shop"}
              className="flex min-h-[48px] w-full items-center justify-between text-left md:hidden"
            >
              <span className="text-sm font-semibold text-ink">Shop</span>
              <ChevronDown
                className={`h-4 w-4 text-muted transition-transform ${
                  openAccordion === "shop" ? "rotate-180 text-accent" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <p className="mb-3 hidden text-sm font-semibold text-ink md:block">Shop</p>
            <ul
              className={`${
                openAccordion === "shop" ? "block pb-3" : "hidden"
              } space-y-0.5 text-sm text-ink-2 md:block md:space-y-2 md:pb-0`}
            >
              {SHOP_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] w-full items-center whitespace-nowrap hover:text-accent md:min-h-0 md:w-auto"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-rule pt-2 md:border-t-0 md:pt-0 lg:col-span-4">
            <button
              type="button"
              onClick={() => toggleAccordion("edits")}
              aria-expanded={openAccordion === "edits"}
              className="flex min-h-[48px] w-full items-center justify-between text-left md:hidden"
            >
              <span className="text-sm font-semibold text-ink">Edits &amp; Story</span>
              <ChevronDown
                className={`h-4 w-4 text-muted transition-transform ${
                  openAccordion === "edits" ? "rotate-180 text-accent" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <p className="mb-3 hidden text-sm font-semibold text-ink md:block">
              Edits &amp; Story
            </p>
            <ul
              className={`${
                openAccordion === "edits" ? "block pb-3" : "hidden"
              } space-y-0.5 text-sm text-ink-2 md:block md:space-y-2 md:pb-0`}
            >
              {EDITS_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] w-full items-center whitespace-nowrap hover:text-accent md:min-h-0 md:w-auto"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-rule pt-2 md:border-t-0 md:pt-0 lg:col-span-5">
            <button
              type="button"
              onClick={() => toggleAccordion("policies")}
              aria-expanded={openAccordion === "policies"}
              className="flex min-h-[48px] w-full items-center justify-between text-left md:hidden"
            >
              <span className="text-sm font-semibold text-ink">Policies &amp; Studio</span>
              <ChevronDown
                className={`h-4 w-4 text-muted transition-transform ${
                  openAccordion === "policies" ? "rotate-180 text-accent" : ""
                }`}
                aria-hidden="true"
              />
            </button>
            <p className="mb-3 hidden text-sm font-semibold text-ink md:block">
              Policies &amp; Studio
            </p>
            <ul
              className={`${
                openAccordion === "policies" ? "block pb-3" : "hidden"
              } space-y-0.5 text-sm text-ink-2 md:block md:space-y-2 md:pb-0`}
            >
              {POLICY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-[44px] w-full items-center whitespace-nowrap hover:text-accent md:min-h-0 md:w-auto"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <dl className="mt-5 grid grid-cols-1 gap-2 border-t border-rule pt-4 text-xs text-ink-2 sm:grid-cols-2">
              <div>
                <dt className="font-semibold text-ink">Email</dt>
                <dd>
                  <a href={`mailto:${SUHI_BRAND.email}`} className="underline-offset-2 hover:text-accent hover:underline">
                    {SUHI_BRAND.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-ink">WhatsApp</dt>
                <dd>
                  <a href={SUHI_BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-accent hover:underline">
                    {SUHI_BRAND.whatsappDisplay}
                  </a>
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-semibold text-ink">Atelier hours</dt>
                <dd>{SUHI_BRAND.workingHours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>

      <div className="border-t border-rule px-3.5 pt-5 pb-20 text-xs text-muted sm:px-6 md:pb-14 lg:px-16">
        <div className="mx-auto flex max-w-[var(--container)] flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p>{new Date().getFullYear()} {SUHI_BRAND.legalName}, handcrafted in Jaipur, Rajasthan.</p>
          <p className="text-ink-2">
            Made to order for Sudha &amp; Priyanshi&rsquo;s craft legacy.
          </p>
        </div>
      </div>
    </footer>

      {!hideFloatingWhatsApp && (
        <a
          href={SUHI_BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Suhi on WhatsApp for custom sizing"
          className="fixed right-4 bottom-20 z-[var(--z-sticky)] hidden items-center gap-2 rounded-full border border-edge bg-paper-2 px-4 py-2.5 text-xs font-medium text-ink suhi-floating transition-colors hover:border-accent hover:text-accent md:bottom-4 md:inline-flex"
        >
          <MessageCircle className="h-4 w-4 text-accent" aria-hidden="true" />
          <span>Custom fit on WhatsApp</span>
        </a>
      )}
    </>
  );
}
