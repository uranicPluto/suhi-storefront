"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, ChevronRight, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { ANNOUNCEMENTS } from "@/data/brand";
import { useStore } from "@/context/StoreContext";
import { StarBurst, RibbonBow } from "@/components/Motifs";
import { shopifyImg } from "@/lib/format";

const MEGA_CATEGORIES = [
  { label: "Shop All", href: "/shop" },
  { label: "New In", href: "/collections/new-in" },
  { label: "Tops", href: "/collections/tops" },
  { label: "Dresses", href: "/collections/dresses" },
  { label: "Skirts & Skorts", href: "/collections/skirts" },
  { label: "Co-ords", href: "/collections/co-ords" },
  { label: "Steal Deals", href: "/collections/discounted" },
];

const MOBILE_PRIMARY_LINKS = [
  { label: "SHOP ALL", href: "/shop" },
  { label: "NEW IN", href: "/collections/new-in" },
  { label: "TOPS", href: "/collections/tops" },
  { label: "DRESSES", href: "/collections/dresses" },
  { label: "SKIRTS & SKORTS", href: "/collections/skirts" },
  { label: "CO-ORDS", href: "/collections/co-ords" },
  { label: "STEAL DEALS", href: "/collections/discounted" },
  { label: "ABOUT SUHI", href: "/about" },
  { label: "CONTACT", href: "/contact" },
];

const MEGA_EDITS = [
  { label: "Bestsellers ♡", href: "/collections/bestseller" },
  { label: "Madam Un-Sanskari", href: "/collections/madam-unsanskari" },
  { label: "Tattva Craft", href: "/collections/tattva-2-1" },
  { label: "Tropical Ties", href: "/collections/tropical-ties" },
  { label: "Date Night Edit", href: "/collections/date-night-edit" },
  { label: "Birthday Outfit", href: "/collections/birthday-edit" },
  { label: "Concert Ready", href: "/collections/concert-ready" },
  { label: "Vacation Wardrobe", href: "/collections/vacation-wardrobe" },
];

export function Navbar() {
  const pathname = usePathname();
  const { cartCount, wishlist, setIsCartOpen, setIsSearchOpen } = useStore();
  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [mobileDrawerPath, setMobileDrawerPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const collectionsOpen = openMenuPath === pathname;
  const mobileMenuOpen = mobileDrawerPath === pathname;

  useEffect(() => {
    const timer = setInterval(() => {
      setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock background scroll & support Escape key when mobile drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileDrawerPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* Campaign Announcement Strip */}
      <div className="bg-[#9B243D] px-3 py-2 text-center text-[11px] font-medium tracking-[0.06em] text-[#F8F1E8] sm:px-4 sm:tracking-[0.12em] sm:text-xs">
        <AnimatePresence mode="wait">
          <m.p
            key={announcementIdx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25 }}
            className="mx-auto max-w-4xl leading-snug sm:truncate"
          >
            {ANNOUNCEMENTS[announcementIdx]}
          </m.p>
        </AnimatePresence>
      </div>

      {/* Sticky Editorial Header */}
      <header
        onMouseLeave={() => setOpenMenuPath(null)}
        className={`sticky top-0 z-40 border-b pt-[env(safe-area-inset-top)] transition-all duration-300 ${
          scrolled
            ? "border-[#6B4036]/15 bg-[#F8F1E8]/94 shadow-xs backdrop-blur-md"
            : "border-[#6B4036]/10 bg-[#F8F1E8]/88 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-1 px-2.5 sm:h-16 sm:px-6 lg:px-8">
          {/* Mobile Menu Trigger + Search (44px touch targets) */}
          <div className="flex items-center gap-0.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileDrawerPath(pathname)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#3B221C] transition-colors hover:bg-[#F2C9D0]/40 active:scale-95"
            >
              <Menu className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="flex h-11 w-11 items-center justify-center rounded-full text-[#3B221C] transition-colors hover:bg-[#F2C9D0]/40 active:scale-95"
            >
              <Search className="h-4 w-4" />
            </button>
          </div>

          {/* Desktop Left Links */}
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
            <div
              className="relative"
              onMouseEnter={() => setOpenMenuPath(pathname)}
            >
              <button
                type="button"
                onClick={() =>
                  setOpenMenuPath((prev) => (prev === pathname ? null : pathname))
                }
                className="inline-flex items-center gap-1 text-xs font-medium uppercase tracking-[0.18em] text-[#3B221C] transition hover:text-[#9B243D]"
              >
                Shop
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    collectionsOpen ? "rotate-180 text-[#9B243D]" : ""
                  }`}
                />
              </button>
            </div>
            <Link
              href="/collections/new-in"
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#3B221C] transition hover:text-[#9B243D]"
            >
              New In
            </Link>
            <Link
              href="/collections/bestseller"
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#3B221C] transition hover:text-[#9B243D]"
            >
              Bestsellers
            </Link>
            <Link
              href="/about"
              className="text-xs font-medium uppercase tracking-[0.18em] text-[#3B221C] transition hover:text-[#9B243D]"
            >
              Our Story
            </Link>
          </nav>

          {/* Center Editorial Wordmark */}
          <Link
            href="/"
            className="group flex min-h-[44px] shrink-0 items-center gap-1 text-center sm:gap-1.5"
            aria-label="SUHI Homepage"
          >
            <StarBurst className="h-3 w-3 text-[#9B243D] transition-transform duration-500 group-hover:rotate-45 sm:h-3.5 sm:w-3.5" />
            <span className="font-editorial text-2xl font-semibold tracking-[0.16em] text-[#3B221C] sm:text-[2rem] sm:tracking-[0.18em]">
              SUHI
            </span>
            <span className="hidden font-script text-sm text-[#9B243D] sm:inline">
              jaipur
            </span>
          </Link>

          {/* Right Utility Actions (44px touch targets, fits cleanly at 320px) */}
          <div className="flex items-center gap-0.5 sm:gap-3">
            <Link
              href="/contact"
              className="hidden text-xs font-medium uppercase tracking-[0.18em] text-[#3B221C] transition hover:text-[#9B243D] lg:inline-block"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="hidden h-10 items-center gap-1.5 rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] px-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#3B221C] transition hover:border-[#9B243D]/40 hover:text-[#9B243D] lg:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
            </button>
            <Link
              href="/account"
              aria-label="Saved wishlist and orders"
              className="relative flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-full px-2 text-xs font-medium uppercase tracking-[0.14em] text-[#3B221C] transition hover:bg-[#F2C9D0]/45 hover:text-[#9B243D]"
            >
              <Heart className={`h-4 w-4 ${wishlist.length > 0 ? "fill-[#9B243D] text-[#9B243D]" : ""}`} />
              {wishlist.length > 0 && (
                <span className="text-[11px] font-semibold text-[#9B243D]">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1.5 rounded-full bg-[#3B221C] px-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F8F1E8] transition hover:bg-[#9B243D] active:scale-95 sm:h-10 sm:px-3.5 sm:gap-2"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-[#E9C96C] px-1 text-[10px] font-bold text-[#3B221C]">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega Dropdown */}
        <AnimatePresence>
          {collectionsOpen && (
            <m.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="hidden border-t border-[#6B4036]/12 bg-[#FDF9F4] shadow-lg lg:block"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-7">
                <div className="col-span-3">
                  <p className="editorial-label mb-3 text-[#9B243D]">By Category</p>
                  <ul className="space-y-2">
                    {MEGA_CATEGORIES.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-[#3B221C] transition hover:text-[#9B243D]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-4 border-l border-[#6B4036]/12 pl-8">
                  <p className="editorial-label mb-3 text-[#9B243D]">Curated Edits</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {MEGA_EDITS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-[#3B221C] transition hover:text-[#9B243D]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-5 grid grid-cols-2 gap-4">
                  <Link
                    href="/collections/madam-unsanskari"
                    className="group relative overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8]"
                  >
                    <img
                      src={shopifyImg("https://shopsuhi.com/cdn/shop/files/black_current_ai2.webp", 480)}
                      alt="Madam Un-Sanskari Edit"
                      decoding="async"
                      className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="p-2.5">
                      <p className="font-editorial text-lg font-medium text-[#3B221C]">
                        Madam Un-Sanskari
                      </p>
                      <p className="text-[11px] text-[#9B243D]">Shop Bold Silhouettes ↗</p>
                    </div>
                  </Link>

                  <Link
                    href="/collections/co-ords"
                    className="group relative overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8]"
                  >
                    <img
                      src={shopifyImg("https://shopsuhi.com/cdn/shop/files/suhi-desert-rose-coord-set-front_a1d23f65-dda3-4755-a5d6-01546e457ca8.webp", 480)}
                      alt="Desert Rose Co-ord Set"
                      decoding="async"
                      className="h-44 w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="p-2.5">
                      <p className="font-editorial text-lg font-medium text-[#3B221C]">
                        Desert Rose Sets
                      </p>
                      <p className="text-[11px] text-[#9B243D]">Block Printed Co-ords ↗</p>
                    </div>
                  </Link>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <m.div
              key="mob-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileDrawerPath(null)}
              className="fixed inset-0 z-50 bg-[#3B221C]/45 backdrop-blur-xs lg:hidden"
            />
            <m.nav
              key="mob-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="fixed inset-y-0 left-0 z-50 flex w-[88vw] max-w-sm flex-col overflow-y-auto overscroll-contain bg-[#F8F1E8] px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl lg:hidden will-change-transform"
            >
              <div className="flex items-center justify-between border-b border-[#6B4036]/15 pb-3.5">
                <div className="flex items-center gap-2">
                  <RibbonBow className="h-5 w-7" />
                  <span className="font-editorial text-2xl font-semibold tracking-[0.16em]">
                    SUHI
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerPath(null)}
                  aria-label="Close mobile menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] text-[#3B221C] transition-colors hover:text-[#9B243D]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-4 space-y-5">
                <div>
                  <p className="editorial-label mb-2 text-[#9B243D]">Browse SUHI</p>
                  <ul className="divide-y divide-[#6B4036]/10">
                    {MOBILE_PRIMARY_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileDrawerPath(null)}
                          className="flex min-h-[44px] items-center justify-between py-2 text-sm font-semibold tracking-[0.16em] text-[#3B221C] transition-colors hover:text-[#9B243D]"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="h-4 w-4 text-[#6B4036]/55" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#6B4036]/12 pt-4">
                  <p className="editorial-label mb-2.5 text-[#9B243D]">Mood &amp; Story Edits</p>
                  <ul className="flex flex-wrap gap-2">
                    {MEGA_EDITS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileDrawerPath(null)}
                          className="inline-flex min-h-[40px] items-center rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] px-3.5 py-1.5 text-xs font-medium text-[#3B221C] transition-colors hover:border-[#9B243D]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#6B4036]/12 pt-4 space-y-1">
                  <Link
                    href="/account"
                    onClick={() => setMobileDrawerPath(null)}
                    className="flex min-h-[44px] items-center justify-between text-sm font-medium text-[#3B221C] hover:text-[#9B243D]"
                  >
                    <span>Saved Wishlist &amp; Orders</span>
                    <span className="rounded-full bg-[#F2C9D0] px-2.5 py-0.5 text-xs font-semibold">
                      {wishlist.length}
                    </span>
                  </Link>
                  <Link
                    href="/policies"
                    onClick={() => setMobileDrawerPath(null)}
                    className="flex min-h-[44px] items-center text-sm font-medium text-[#3B221C] hover:text-[#9B243D]"
                  >
                    Shipping &amp; Return Policies
                  </Link>
                </div>
              </div>
            </m.nav>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
