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
            className="fixed inset-0 z-[var(--z-modal)] bg-ink/40"
          />

          <m.aside
            key="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Bag"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-[var(--z-modal)] flex w-full max-w-md flex-col border-l border-rule bg-paper text-ink suhi-floating will-change-transform"
          >
            <div className="flex items-center justify-between border-b border-rule px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-4 w-4 text-accent" aria-hidden="true" />
                <h2 className="font-display text-2xl font-semibold text-ink">
                  Your Suhi Bag
                </h2>
                <span className="rounded-full bg-blush px-2.5 py-0.5 text-xs font-semibold text-ink num">
                  {cartCount}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-paper-2 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-rule bg-paper-2 px-5 py-3.5 sm:px-6">
              <div className="mb-2 flex items-center justify-between text-xs font-medium text-ink-2">
                {freeShippingRemaining === 0 ? (
                  <span className="flex items-center gap-1.5 text-accent">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                    Free standard shipping across India applies to your bag
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-accent num">{formatINR(freeShippingRemaining)}</strong> more for free shipping above ₹{SUHI_BRAND.freeShippingThreshold.toLocaleString("en-IN")}
                  </span>
                )}
                <span className="num">{freeShippingProgress}%</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-blush/55">
                <div
                  className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-300"
                  style={{ transform: `scaleX(${freeShippingProgress / 100})` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-5 sm:px-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blush text-accent">
                    <ShoppingBag className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <p className="font-display text-2xl font-semibold text-ink">
                    Your bag is waiting for a little attitude.
                  </p>
                  <p className="mt-1.5 max-w-xs text-sm text-ink-2">
                    Every piece is handcrafted and made to order in Jaipur. Start with our popular silhouettes.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-5 inline-flex min-h-[44px] items-center rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep"
                  >
                    Shop all styles
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.key}
                      className="flex gap-3.5 rounded-[var(--radius-card)] border border-rule bg-paper-2 p-3 sm:gap-4"
                    >
                      <Link
                        href={`/products/${item.handle}`}
                        onClick={() => setIsCartOpen(false)}
                        className="h-24 w-20 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-paper"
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
                              className="block truncate font-display text-lg leading-tight font-semibold text-ink hover:text-accent"
                            >
                              {item.title}
                            </Link>
                            <p className="mt-0.5 text-xs text-ink-2">
                              Size {item.size}
                              {item.secondaryOption ? `, ${item.secondaryOption}` : ""}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.title}`}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:text-accent"
                          >
                            <Trash2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="inline-flex items-center rounded-full border border-edge bg-paper">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="flex h-9 w-9 items-center justify-center text-ink-2 hover:text-accent"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="min-w-[22px] text-center text-xs font-semibold num">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="flex h-9 w-9 items-center justify-center text-ink-2 hover:text-accent"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <span className="text-sm font-semibold text-ink num">
                            {formatINR(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {filteredUpsells.length > 0 && (
                <div className="mt-7 border-t border-rule pt-5">
                  <p className="mb-3 text-sm font-medium text-ink">
                    Pair it with
                  </p>
                  <div className="space-y-2.5">
                    {filteredUpsells.map((up) => {
                      const defaultVar = up.variants.find((v) => v.available) ?? up.variants[0];
                      return (
                        <div
                          key={up.id}
                          className="flex items-center justify-between gap-3 rounded-[var(--radius-card)] border border-rule bg-paper-2 p-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <img
                              src={shopifyImg(up.images[0]?.src ?? "", 180)}
                              alt={up.title}
                              width={40}
                              height={48}
                              decoding="async"
                              className="h-12 w-10 shrink-0 rounded-[var(--radius-card)] object-cover object-top"
                            />
                            <div className="min-w-0">
                              <Link
                                href={`/products/${up.handle}`}
                                onClick={() => setIsCartOpen(false)}
                                className="block truncate text-xs font-medium text-ink hover:text-accent"
                              >
                                {up.title}
                              </Link>
                              <p className="text-xs font-semibold text-ink-2 num">
                                {formatINR(up.price)}
                              </p>
                            </div>
                          </div>
                          {defaultVar && (
                            <button
                              type="button"
                              onClick={() => addToCart(up, defaultVar, 1, false)}
                              className="min-h-[38px] shrink-0 rounded-full border border-edge bg-paper px-3.5 py-1.5 text-xs font-medium text-accent transition-colors hover:border-accent hover:bg-accent hover:text-accent-ink"
                            >
                              Add
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-rule bg-paper-2 px-5 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:px-6">
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="text-ink-2">Subtotal</span>
                  <span className="text-base font-bold text-ink num">
                    {formatINR(subtotal)}
                  </span>
                </div>
                <p className="mb-4 text-xs text-muted">
                  Handcrafted in Jaipur with 7 to 12 business days delivery. Custom length offered on prepaid orders.
                </p>
                <div className="flex flex-col gap-2">
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex min-h-[48px] w-full items-center justify-center rounded-full bg-accent py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep"
                  >
                    Proceed to checkout
                  </Link>
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex min-h-[44px] w-full items-center justify-center rounded-full border border-edge bg-paper py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    View full bag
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
