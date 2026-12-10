"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { Minus, Plus, ShoppingBag, Sparkles, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, shopifyImg } from "@/lib/format";
import { SUHI_BRAND } from "@/data/brand";
import type { SuhiProduct } from "@/types/store";

export function CartDrawer({ upsellProducts }: { upsellProducts: SuhiProduct[] }) {
  const {
    cart,
    cartCount,
    subtotal,
    freeShippingRemaining,
    freeShippingProgress,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
    addToCart,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCartOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isCartOpen, setIsCartOpen]);

  const filteredUpsells = upsellProducts
    .filter((p) => !cart.some((c) => c.handle === p.handle))
    .slice(0, 3);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <m.div
            key="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 z-50 bg-[#3B221C]/40 backdrop-blur-xs"
          />

          <m.aside
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col border-l border-[#6B4036]/15 bg-[#F8F1E8] text-[#3B221C] shadow-2xl will-change-transform"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#6B4036]/15 px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-[#9B243D]" />
                <h2 className="font-editorial text-2xl font-medium">
                  Your Suhi Bag
                </h2>
                <span className="rounded-full bg-[#F2C9D0] px-2.5 py-0.5 text-xs font-semibold text-[#3B221C]">
                  {cartCount}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] text-[#6B4036] transition hover:bg-white hover:text-[#9B243D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Free Shipping Meter */}
            <div className="border-b border-[#6B4036]/12 bg-[#FDF9F4] px-5 py-3.5 sm:px-6">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-[#6B4036]">
                {freeShippingRemaining === 0 ? (
                  <span className="flex items-center gap-1.5 text-[#9B243D]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Unlocked! Free standard shipping across India ♡
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-[#9B243D]">{formatINR(freeShippingRemaining)}</strong> more for free shipping above ₹{SUHI_BRAND.freeShippingThreshold.toLocaleString("en-IN")}
                  </span>
                )}
                <span>{freeShippingProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F2C9D0]/50">
                <div
                  className="h-full rounded-full bg-[#9B243D] transition-all duration-300"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F2C9D0]/55 text-[#9B243D]">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <p className="font-editorial text-2xl font-medium">
                    Your bag is waiting for a little attitude.
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-[#6B4036]/80">
                    Every piece is handcrafted and made-to-order in Jaipur. Start with our most-loved silhouettes.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[#9B243D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition hover:bg-[#7B1A2F]"
                  >
                    Shop All Styles ↗
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3.5 rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-3 sm:gap-4"
                    >
                      <Link
                        href={`/products/${item.handle}`}
                        onClick={() => setIsCartOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-white"
                      >
                        <img
                          src={shopifyImg(item.image, 240)}
                          alt={item.title}
                          width={80}
                          height={96}
                          decoding="async"
                          className="h-full w-full object-cover object-top"
                        />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/products/${item.handle}`}
                              onClick={() => setIsCartOpen(false)}
                              className="block truncate font-editorial text-lg leading-tight font-medium hover:text-[#9B243D]"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-0.5 text-xs text-[#6B4036]/80">
                              Size: {item.size}
                              {item.secondaryOption ? ` · ${item.secondaryOption}` : ""}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.title}`}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#6B4036]/65 transition hover:text-[#9B243D]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-[#6B4036]/20 bg-[#F8F1E8]">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-9 w-9 items-center justify-center text-[#6B4036] hover:text-[#9B243D]"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="min-w-[22px] text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-9 w-9 items-center justify-center text-[#6B4036] hover:text-[#9B243D]"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-[#3B221C]">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Quick Pairings */}
              {filteredUpsells.length > 0 && (
                <div className="mt-7 border-t border-[#6B4036]/12 pt-5">
                  <p className="editorial-label mb-3 text-[#6B4036]">
                    Pair It With ♡
                  </p>
                  <div className="space-y-2.5">
                    {filteredUpsells.map((up) => {
                      const defaultVar = up.variants.find((v) => v.available) ?? up.variants[0];
                      return (
                        <div
                          key={up.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-[#6B4036]/12 bg-[#FDF9F4] p-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <img
                              src={shopifyImg(up.images[0]?.src ?? "", 180)}
                              alt={up.title}
                              width={40}
                              height={48}
                              decoding="async"
                              className="h-12 w-10 shrink-0 rounded-lg object-cover object-top"
                            />
                            <div className="min-w-0">
                              <Link
                                href={`/products/${up.handle}`}
                                onClick={() => setIsCartOpen(false)}
                                className="block truncate text-xs font-medium text-[#3B221C] hover:text-[#9B243D]"
                              >
                                {up.title}
                              </Link>
                              <p className="text-xs font-semibold text-[#6B4036]">
                                {formatINR(up.price)}
                              </p>
                            </div>
                          </div>
                          {defaultVar && (
                            <button
                              type="button"
                              onClick={() => addToCart(up, defaultVar, 1, false)}
                              className="min-h-[38px] shrink-0 rounded-full border border-[#9B243D]/40 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#9B243D] transition hover:bg-[#9B243D] hover:text-white"
                            >
                              + Add
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="border-t border-[#6B4036]/15 bg-[#FDF9F4] px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-[#6B4036]">Subtotal</span>
                  <span className="text-base font-bold text-[#3B221C]">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="mb-4 text-[11px] text-[#6B4036]/75">
                  Handcrafted in Jaipur · 7–12 business days standard delivery · Custom length available on prepaid orders
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#9B243D] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F1E8] transition hover:bg-[#7B1A2F]"
                  >
                    Proceed to Checkout ↗
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#6B4036]/25 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition hover:bg-[#F2C9D0]/35"
                  >
                    View Full Bag
                  </Link>
                </div>
              </div>
            )}
          </m.aside>
        </>
      )}
    </AnimatePresence>
  );
}
