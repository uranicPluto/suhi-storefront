"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { ChevronDown, ChevronRight, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { StarBurst } from "@/components/Motifs";
import { shopifyImg } from "@/lib/format";

const MEGA_CATEGORIES = [
  { label: "Shop all", href: "/shop" },
  { label: "New in", href: "/collections/new-in" },
  { label: "Tops", href: "/collections/tops" },
  { label: "Dresses", href: "/collections/dresses" },
  { label: "Skirts & Skorts", href: "/collections/skirts" },
  { label: "Co-ords", href: "/collections/co-ords" },
  { label: "Steal deals", href: "/collections/discounted" },
];

const MOBILE_PRIMARY_LINKS = [
  { label: "Shop all", href: "/shop" },
  { label: "New in", href: "/collections/new-in" },
  { label: "Tops", href: "/collections/tops" },
  { label: "Dresses", href: "/collections/dresses" },
  { label: "Skirts & Skorts", href: "/collections/skirts" },
  { label: "Co-ords", href: "/collections/co-ords" },
  { label: "Steal deals", href: "/collections/discounted" },
  { label: "About Suhi", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const MEGA_EDITS = [
  { label: "Bestsellers", href: "/collections/bestseller" },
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
  const [openMenuPath, setOpenMenuPath] = useState<string | null>(null);
  const [mobileDrawerPath, setMobileDrawerPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const collectionsOpen = openMenuPath === pathname;
  const mobileMenuOpen = mobileDrawerPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      <div className="bg-accent px-3 py-2 text-center text-xs font-medium text-accent-ink sm:px-4">
        <Link href="/shop" className="inline-block underline-offset-4 hover:underline">
          Free standard shipping across India above ₹1,499, made to order in Jaipur
        </Link>
      </div>

      <header
        onMouseLeave={() => setOpenMenuPath(null)}
        className={`sticky top-0 z-[var(--z-sticky-nav)] border-b pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
          scrolled ? "border-rule bg-paper-2" : "border-rule bg-paper"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[var(--container)] items-center justify-between gap-1 px-2 min-[360px]:gap-2 min-[360px]:px-3.5 sm:h-16 sm:px-6 lg:px-16">
          <div className="flex items-center gap-0 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileDrawerPath(pathname)}
              aria-label="Open menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-blush/45"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search products"
              className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-blush/45"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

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
                aria-expanded={collectionsOpen}
                className="inline-flex min-h-[40px] items-center gap-1 whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-accent"
              >
                <span>Shop</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    collectionsOpen ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>
            <Link
              href="/collections/new-in"
              className="whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              New in
            </Link>
            <Link
              href="/collections/bestseller"
              className="whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              Bestsellers
            </Link>
            <Link
              href="/about"
              className="whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-accent"
            >
              Our story
            </Link>
          </nav>

          <Link
            href="/"
            className="flex min-h-[44px] shrink-0 items-center gap-1 text-center min-[360px]:gap-1.5"
            aria-label="SUHI Homepage"
          >
            <StarBurst className="hidden h-3 w-3 text-accent min-[360px]:block sm:h-3.5 sm:w-3.5" />
            <span className="font-display text-xl font-semibold tracking-[0.06em] text-ink min-[360px]:text-2xl min-[360px]:tracking-[0.12em] sm:text-[1.85rem]">
              SUHI
            </span>
          </Link>

          <div className="flex items-center gap-0.5 min-[360px]:gap-1 sm:gap-3">
            <Link
              href="/contact"
              className="hidden whitespace-nowrap text-sm font-medium text-ink transition-colors hover:text-accent lg:inline-block"
            >
              Contact
            </Link>
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
              className="hidden h-10 items-center gap-1.5 whitespace-nowrap rounded-full border border-edge bg-paper-2 px-3.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent lg:inline-flex"
            >
              <Search className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Search</span>
            </button>
            <Link
              href="/account"
              aria-label="Saved wishlist and orders"
              className="relative flex h-11 min-w-[44px] items-center justify-center gap-1 rounded-full px-1 text-sm font-medium text-ink transition-colors hover:bg-blush/45 hover:text-accent min-[360px]:px-2"
            >
              <Heart
                className={`h-4 w-4 ${wishlist.length > 0 ? "fill-accent text-accent" : ""}`}
                aria-hidden="true"
              />
              {wishlist.length > 0 && (
                <span className="text-xs font-semibold text-accent num">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="Open shopping bag"
              className="inline-flex h-11 min-w-[44px] items-center justify-center gap-1 whitespace-nowrap rounded-full bg-ink px-2.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent min-[360px]:gap-1.5 min-[360px]:px-3 sm:h-10 sm:px-4"
            >
              <ShoppingBag className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-butter px-1 text-xs font-bold text-ink num">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {collectionsOpen && (
            <m.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="hidden border-t border-rule bg-paper-2 suhi-floating lg:block"
            >
              <div className="mx-auto grid max-w-[var(--container)] grid-cols-12 gap-8 px-16 py-7">
                <div className="col-span-3">
                  <p className="mb-3 text-xs font-medium text-muted">Categories</p>
                  <ul className="space-y-2">
                    {MEGA_CATEGORIES.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-ink transition-colors hover:text-accent"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-span-4 border-l border-rule pl-8">
                  <p className="mb-3 text-xs font-medium text-muted">Curated edits</p>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                    {MEGA_EDITS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className="text-sm text-ink transition-colors hover:text-accent"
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
                    className="group overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper transition-colors hover:bg-paper-3"
                  >
                    <img
                      src={shopifyImg("https://shopsuhi.com/cdn/shop/files/black_current_ai2.webp", 480)}
                      alt="Madam Un-Sanskari Edit"
                      width={320}
                      height={352}
                      decoding="async"
                      className="h-44 w-full object-cover object-top"
                    />
                    <div className="p-3">
                      <p className="font-display text-lg font-semibold text-ink group-hover:text-accent">
                        Madam Un-Sanskari
                      </p>
                      <p className="text-xs text-muted">Statement silhouettes</p>
                    </div>
                  </Link>

                  <Link
                    href="/collections/co-ords"
                    className="group overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper transition-colors hover:bg-paper-3"
                  >
                    <img
                      src={shopifyImg("https://shopsuhi.com/cdn/shop/files/suhi-desert-rose-coord-set-front_a1d23f65-dda3-4755-a5d6-01546e457ca8.webp", 480)}
                      alt="Desert Rose Co-ord Set"
                      width={320}
                      height={352}
                      decoding="async"
                      className="h-44 w-full object-cover object-top"
                    />
                    <div className="p-3">
                      <p className="font-display text-lg font-semibold text-ink group-hover:text-accent">
                        Desert Rose sets
                      </p>
                      <p className="text-xs text-muted">Block printed co-ords</p>
                    </div>
                  </Link>
                </div>
              </div>
            </m.div>
          )}
        </AnimatePresence>
      </header>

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
              className="fixed inset-0 z-[var(--z-modal)] bg-ink/45 lg:hidden"
            />
            <m.nav
              key="mob-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-y-0 left-0 z-[var(--z-modal)] flex w-[88vw] max-w-sm flex-col overflow-y-auto overscroll-contain bg-paper px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] suhi-floating lg:hidden will-change-transform"
            >
              <div className="flex items-center justify-between border-b border-rule pb-3.5">
                <div className="flex items-center gap-2">
                  <StarBurst className="h-3.5 w-3.5 text-accent" />
                  <span className="font-display text-2xl font-semibold tracking-[0.12em] text-ink">
                    SUHI
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileDrawerPath(null)}
                  aria-label="Close mobile menu"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-paper-2 text-ink transition-colors hover:text-accent"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4 space-y-5">
                <div>
                  <p className="mb-2 text-xs font-medium text-muted">Browse Suhi</p>
                  <ul className="divide-y divide-rule">
                    {MOBILE_PRIMARY_LINKS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileDrawerPath(null)}
                          className="flex min-h-[44px] items-center justify-between py-2 text-sm font-medium text-ink transition-colors hover:text-accent"
                        >
                          <span>{item.label}</span>
                          <ChevronRight className="h-4 w-4 text-muted" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-rule pt-4">
                  <p className="mb-2.5 text-xs font-medium text-muted">Mood &amp; story edits</p>
                  <ul className="flex flex-wrap gap-2">
                    {MEGA_EDITS.map((item) => (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          onClick={() => setMobileDrawerPath(null)}
                          className="inline-flex min-h-[40px] items-center rounded-full border border-edge bg-paper-2 px-3.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-1 border-t border-rule pt-4">
                  <Link
                    href="/account"
                    onClick={() => setMobileDrawerPath(null)}
                    className="flex min-h-[44px] items-center justify-between text-sm font-medium text-ink hover:text-accent"
                  >
                    <span>Saved Wishlist &amp; Orders</span>
                    <span className="rounded-full bg-blush px-2.5 py-0.5 text-xs font-semibold text-ink num">
                      {wishlist.length}
                    </span>
                  </Link>
                  <Link
                    href="/policies"
                    onClick={() => setMobileDrawerPath(null)}
                    className="flex min-h-[44px] items-center text-sm font-medium text-ink hover:text-accent"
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
