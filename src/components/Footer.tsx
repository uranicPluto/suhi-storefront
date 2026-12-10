"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, CheckCircle2, MessageCircle } from "lucide-react";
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

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const hideFloatingWhatsApp =
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart") ||
    pathname.startsWith("/contact");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="cv-auto mt-20 border-t border-[#6B4036]/15 bg-[#FDF9F4] text-[#3B221C]">
      {/* Newsletter Campaign Section */}
      <section className="border-b border-[#6B4036]/12 bg-[#F2C9D0]/35 px-4 py-14 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
          <div className="max-w-lg">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FDF9F4] px-3.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] text-[#9B243D]">
              <RibbonBow className="h-4 w-5" />
              <span>Join The Suhi List</span>
            </div>
            <h2 className="font-editorial text-4xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
              STAY A LITTLE SUHI.
            </h2>
            <p className="mt-2 text-sm text-[#6B4036] sm:text-base">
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
                onSubmit={handleSubscribe}
                className="flex flex-col gap-2.5 sm:flex-row"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="flex-1 rounded-full border border-[#6B4036]/25 bg-white px-5 py-3.5 text-sm text-[#3B221C] placeholder-[#6B4036]/55 focus:border-[#9B243D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#9B243D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition hover:bg-[#7B1A2F]"
                >
                  Subscribe <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Main Footer Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:px-8">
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
          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href={SUHI_BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4036]/20 bg-[#F8F1E8] px-3.5 py-1.5 text-xs font-medium text-[#3B221C] transition hover:border-[#9B243D] hover:text-[#9B243D]"
            >
              <InstagramIcon className="h-3.5 w-3.5" /> {SUHI_BRAND.instagramHandle}
            </a>
            <a
              href={SUHI_BRAND.pinterestUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#6B4036]/20 bg-[#F8F1E8] px-3.5 py-1.5 text-xs font-medium text-[#3B221C] transition hover:border-[#9B243D] hover:text-[#9B243D]"
            >
              Pinterest ↗
            </a>
          </div>
        </div>

        <div className="lg:col-span-2">
          <p className="editorial-label mb-4 text-[#9B243D]">Shop</p>
          <ul className="space-y-2.5 text-sm text-[#6B4036]">
            <li><Link href="/shop" className="hover:text-[#9B243D]">Shop All</Link></li>
            <li><Link href="/collections/new-in" className="hover:text-[#9B243D]">New In</Link></li>
            <li><Link href="/collections/tops" className="hover:text-[#9B243D]">Tops</Link></li>
            <li><Link href="/collections/dresses" className="hover:text-[#9B243D]">Dresses</Link></li>
            <li><Link href="/collections/co-ords" className="hover:text-[#9B243D]">Co-ords</Link></li>
            <li><Link href="/collections/skirts" className="hover:text-[#9B243D]">Skirts &amp; Skorts</Link></li>
            <li><Link href="/collections/discounted" className="hover:text-[#9B243D]">Steal Deals</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="editorial-label mb-4 text-[#9B243D]">Edits &amp; Story</p>
          <ul className="space-y-2.5 text-sm text-[#6B4036]">
            <li><Link href="/about" className="hover:text-[#9B243D]">About Suhi (Our Story)</Link></li>
            <li><Link href="/collections/madam-unsanskari" className="hover:text-[#9B243D]">Madam Un-Sanskari</Link></li>
            <li><Link href="/collections/tattva-2-1" className="hover:text-[#9B243D]">Tattva Craft Edit</Link></li>
            <li><Link href="/collections/tropical-ties" className="hover:text-[#9B243D]">Tropical Ties (Tie-Dye)</Link></li>
            <li><Link href="/collections/bestseller" className="hover:text-[#9B243D]">Bestsellers ♡</Link></li>
            <li><Link href="/account" className="hover:text-[#9B243D]">Wishlist &amp; Orders</Link></li>
            <li><Link href="/contact" className="hover:text-[#9B243D]">Contact &amp; Custom Fit</Link></li>
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="editorial-label mb-4 text-[#9B243D]">Policies &amp; Jaipur Atelier</p>
          <ul className="space-y-2.5 text-sm text-[#6B4036]">
            <li><Link href="/policies/shipping" className="hover:text-[#9B243D]">Shipping Policy</Link></li>
            <li><Link href="/policies/returns" className="hover:text-[#9B243D]">Return &amp; Refund Policy</Link></li>
            <li><Link href="/policies/privacy" className="hover:text-[#9B243D]">Privacy Policy</Link></li>
            <li><Link href="/policies/terms" className="hover:text-[#9B243D]">Terms of Service</Link></li>
          </ul>
          <div className="mt-5 rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8] p-3.5 text-xs text-[#6B4036] space-y-1">
            <p><strong className="text-[#3B221C]">Email:</strong> {SUHI_BRAND.email}</p>
            <p><strong className="text-[#3B221C]">WhatsApp:</strong> {SUHI_BRAND.whatsappDisplay}</p>
            <p><strong className="text-[#3B221C]">Hours:</strong> {SUHI_BRAND.workingHours}</p>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="border-t border-[#6B4036]/12 px-4 pt-5 pb-16 text-center text-xs text-[#6B4036]/80 sm:px-6 md:pb-16 lg:px-8">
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
