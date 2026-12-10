"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CheckCircle2, ChevronDown, MessageCircle } from "lucide-react";
import { SUHI_BRAND } from "@/data/brand";
import { RibbonBow, StarBurst } from "@/components/Motifs";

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
  { label: "Bestsellers ♡", href: "/collections/bestseller" },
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
  const [subscribed, setSubscribed] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>("shop");

  const hideFloatingWhatsApp =
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/contact");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setEmailError(null);
    setSubscribed(true);
    setEmail("");
  };

  const toggleAccordion = (key: string) => {
    setOpenAccordion((prev) => (prev === key ? null : key));
  };

  return (
    <footer className="cv-auto mt-14 border-t border-[#6B4036]/15 bg-[#FDF9F4] text-[#3B221C] sm:mt-20">
      {/* Newsletter Campaign Section */}
      <section className="border-b border-[#6B4036]/12 bg-[#F2C9D0]/35 px-3.5 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 text-center sm:gap-8 lg:flex-row lg:text-left">
          <div className="max-w-lg">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FDF9F4] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9B243D]">
              <RibbonBow className="h-4 w-5" />
              <span>Join The Suhi List</span>
            </div>
            <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
              STAY A LITTLE SUHI.
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#6B4036] sm:text-base">
              A little love, a little fashion, straight to your inbox — early access to small-batch Jaipur drops and steal deals.
            </p>
          </div>

          <div className="w-full max-w-md">
            {subscribed ? (
              <div className="flex items-center justify-center gap-2.5 rounded-2xl border border-[#9B243D]/25 bg-[#FDF9F4] px-5 py-4 text-sm font-medium text-[#9B243D] shadow-xs">
                <CheckCircle2 className="h-5 w-5 shrink-0" />
                <span>Welcome to the Suhi Squad ♡ Watch your inbox for our next Jaipur drop!</span>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <div className="flex-1 text-left">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    aria-invalid={Boolean(emailError)}
                    className="min-h-[48px] w-full rounded-full border border-[#6B4036]/25 bg-white px-5 py-3 text-sm text-[#3B221C] placeholder-[#6B4036]/55 focus:border-[#9B243D] focus:outline-none"
                  />
                  {emailError && (
                    <p className="mt-1.5 pl-4 text-xs font-medium text-[#9B243D]" role="alert">
                      {emailError}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-1.5 self-start rounded-full bg-[#9B243D] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition hover:bg-[#7B1A2F] sm:w-auto"
                >
                  Subscribe <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Main Footer Grid (Accordions on mobile, Columns on md+) */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-3.5 py-10 sm:px-6 md:grid-cols-2 md:gap-10 md:py-14 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-4">
          <div className="flex items-center gap-2">
            <StarBurst className="h-4 w-4 text-[#9B243D]" />
            <span className="font-editorial text-3xl font-semibold tracking-[0.18em]">
              SUHI
            </span>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#6B4036]">
            Contemporary Indian womenswear rooted in Jaipur craftsmanship. Handcrafted, made-to-order garments named after Sudha &amp; Priyanshi.
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5">
            <a
              href={SUHI_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#6B4036]/20 bg-[#F8F1E8] px-4 py-2 text-xs font-medium text-[#3B221C] transition hover:border-[#9B243D] hover:text-[#9B243D] md:min-h-0 md:px-3.5 md:py-1.5"
            >
              <InstagramIcon className="h-3.5 w-3.5" /> {SUHI_BRAND.instagramHandle}
            </a>
            <a
              href={SUHI_BRAND.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#6B4036]/20 bg-[#F8F1E8] px-4 py-2 text-xs font-medium text-[#3B221C] transition hover:border-[#9B243D] hover:text-[#9B243D] md:min-h-0 md:px-3.5 md:py-1.5"
            >
              Pinterest ↗
            </a>
          </div>
        </div>

        {/* SHOP Accordion / Column */}
        <div className="border-t border-[#6B4036]/12 pt-2 md:border-t-0 md:pt-0 lg:col-span-2">
          <button
            type="button"
            onClick={() => toggleAccordion("shop")}
            aria-expanded={openAccordion === "shop"}
            className="flex min-h-[48px] w-full items-center justify-between text-left md:hidden"
          >
            <span className="editorial-label text-[#9B243D]">Shop</span>
            <ChevronDown
              className={`h-4 w-4 text-[#6B4036] transition-transform ${
                openAccordion === "shop" ? "rotate-180 text-[#9B243D]" : ""
              }`}
            />
          </button>
          <p className="editorial-label mb-4 hidden text-[#9B243D] md:block">Shop</p>
          <ul
            className={`${
              openAccordion === "shop" ? "block pb-3" : "hidden"
            } space-y-0.5 text-sm text-[#6B4036] md:block md:space-y-2.5 md:pb-0`}
          >
            {SHOP_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#9B243D] md:min-h-0 md:w-auto"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* EDITS & STORY Accordion / Column */}
        <div className="border-t border-[#6B4036]/12 pt-2 md:border-t-0 md:pt-0 lg:col-span-3">
          <button
            type="button"
            onClick={() => toggleAccordion("edits")}
            aria-expanded={openAccordion === "edits"}
            className="flex min-h-[48px] w-full items-center justify-between text-left md:hidden"
          >
            <span className="editorial-label text-[#9B243D]">Edits &amp; Story</span>
            <ChevronDown
              className={`h-4 w-4 text-[#6B4036] transition-transform ${
                openAccordion === "edits" ? "rotate-180 text-[#9B243D]" : ""
              }`}
            />
          </button>
          <p className="editorial-label mb-4 hidden text-[#9B243D] md:block">Edits &amp; Story</p>
          <ul
            className={`${
              openAccordion === "edits" ? "block pb-3" : "hidden"
            } space-y-0.5 text-sm text-[#6B4036] md:block md:space-y-2.5 md:pb-0`}
          >
            {EDITS_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#9B243D] md:min-h-0 md:w-auto"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* POLICIES & CONTACT Accordion / Column */}
        <div className="border-t border-[#6B4036]/12 pt-2 md:border-t-0 md:pt-0 lg:col-span-3">
          <button
            type="button"
            onClick={() => toggleAccordion("policies")}
            aria-expanded={openAccordion === "policies"}
            className="flex min-h-[48px] w-full items-center justify-between text-left md:hidden"
          >
            <span className="editorial-label text-[#9B243D]">Policies &amp; Jaipur Atelier</span>
            <ChevronDown
              className={`h-4 w-4 text-[#6B4036] transition-transform ${
                openAccordion === "policies" ? "rotate-180 text-[#9B243D]" : ""
              }`}
            />
          </button>
          <p className="editorial-label mb-4 hidden text-[#9B243D] md:block">
            Policies &amp; Jaipur Atelier
          </p>
          <ul
            className={`${
              openAccordion === "policies" ? "block pb-3" : "hidden"
            } space-y-0.5 text-sm text-[#6B4036] md:block md:space-y-2.5 md:pb-0`}
          >
            {POLICY_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[44px] w-full items-center hover:text-[#9B243D] md:min-h-0 md:w-auto"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="mt-4 space-y-1.5 rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8] p-4 text-xs text-[#6B4036]">
            <p>
              <strong className="text-[#3B221C]">Email:</strong>{" "}
              <a href={`mailto:${SUHI_BRAND.email}`} className="underline-offset-2 hover:text-[#9B243D] hover:underline">
                {SUHI_BRAND.email}
              </a>
            </p>
            <p>
              <strong className="text-[#3B221C]">WhatsApp:</strong>{" "}
              <a href={SUHI_BRAND.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:text-[#9B243D] hover:underline">
                {SUHI_BRAND.whatsappDisplay}
              </a>
            </p>
            <p>
              <strong className="text-[#3B221C]">Hours:</strong> {SUHI_BRAND.workingHours}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#6B4036]/12 px-3.5 pt-5 pb-20 text-center text-xs text-[#6B4036]/80 sm:px-6 md:pb-16 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 sm:flex-row">
          <p>© {new Date().getFullYear()} {SUHI_BRAND.legalName} — Handcrafted in Jaipur, Rajasthan.</p>
          <p className="font-script text-base text-[#9B243D]">
            made with love, made to order ♡
          </p>
        </div>
      </div>

      {/* Floating WhatsApp Concierge Pill */}
      {!hideFloatingWhatsApp && (
        <a
          href={SUHI_BRAND.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Suhi on WhatsApp for custom sizing"
          className="fixed right-4 bottom-20 z-30 hidden items-center gap-2 rounded-full border border-[#6B4036]/15 bg-[#FDF9F4]/95 px-4 py-2.5 text-xs font-semibold text-[#3B221C] shadow-lg backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#9B243D]/40 hover:text-[#9B243D] md:bottom-4 md:inline-flex"
        >
          <MessageCircle className="h-4 w-4 text-[#9B243D]" />
          <span>Custom Fit &amp; WhatsApp ♡</span>
        </a>
      )}
    </footer>
  );
}
