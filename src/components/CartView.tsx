"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus, ShoppingBag, Sparkles, Trash2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, shopifyImg } from "@/lib/format";
import { SUHI_BRAND } from "@/data/brand";
import type { SuhiProduct } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";

export function CartView({ bestsellers }: { bestsellers: SuhiProduct[] }) {
  const {
    cart,
    subtotal,
    freeShippingRemaining,
    freeShippingProgress,
    updateQuantity,
    removeFromCart,
  } = useStore();

  const suggestions = bestsellers
    .filter((p) => !cart.some((c) => c.handle === p.handle))
    .slice(0, 4);

  return (
    <div className="mx-auto max-w-[var(--container)] px-3.5 py-8 sm:px-6 lg:px-16 lg:py-14">
      <div className="mb-6 flex flex-col justify-between gap-2 border-b border-rule pb-5 sm:mb-8 sm:flex-row sm:items-end sm:gap-3 sm:pb-6">
        <h1 className="font-display text-3xl font-semibold text-ink sm:text-[length:var(--text-display-s)]">
          Shopping bag overview
        </h1>
        <Link
          href="/shop"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-deep"
        >
          <span>Continue shopping</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-[var(--radius-sheet)] border border-rule bg-paper-2 px-5 py-14 text-center sm:px-6 sm:py-16">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blush text-accent">
            <ShoppingBag className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Your Suhi bag is currently empty.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-2">
            Discover handcrafted Kantha dresses, soft-boned corsets, and Bagru block prints made to order in Jaipur.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-ink hover:bg-accent-deep"
          >
            <span>Browse all styles</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-[var(--radius-card)] border border-rule bg-paper-2 p-4">
              <div className="mb-2 flex items-start justify-between gap-2 text-xs font-medium text-ink-2">
                {freeShippingRemaining === 0 ? (
                  <span className="flex items-center gap-1.5 text-accent">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Free standard shipping across India applies to your bag
                  </span>
                ) : (
                  <span>
                    Add <strong className="num">{formatINR(freeShippingRemaining)}</strong> more for free standard shipping above ₹{SUHI_BRAND.freeShippingThreshold}
                  </span>
                )}
                <span className="shrink-0 font-semibold num">{freeShippingProgress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-blush/55">
                <div
                  className="h-full w-full origin-left rounded-full bg-accent transition-transform duration-300"
                  style={{ transform: `scaleX(${freeShippingProgress / 100})` }}
                />
              </div>
            </div>

            {cart.map((item) => (
              <div
                key={item.key}
                className="flex flex-col gap-3.5 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-4"
              >
                <div className="flex flex-1 items-start gap-3.5 sm:items-center sm:gap-4">
                  <Link
                    href={`/products/${item.handle}`}
                    className="h-28 w-20 shrink-0 overflow-hidden rounded-[var(--radius-card)] bg-paper sm:h-32 sm:w-24"
                  >
                    <img
                      src={shopifyImg(item.image, 260)}
                      alt={item.title}
                      width={96}
                      height={128}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/products/${item.handle}`}
                      className="font-display text-xl leading-snug font-semibold text-ink hover:text-accent sm:text-2xl"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-xs text-ink-2">
                      Size: <strong>{item.size}</strong>
                      {item.secondaryOption ? `, ${item.secondaryOption}` : ""}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-accent num">
                      {formatINR(item.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-rule pt-3 sm:justify-end sm:gap-6 sm:border-t-0 sm:pt-0">
                  <div className="inline-flex items-center rounded-full border border-edge bg-paper">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-11 w-10 items-center justify-center text-ink-2 hover:text-accent"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <span className="min-w-[26px] text-center text-xs font-semibold num">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="flex h-11 w-10 items-center justify-center text-ink-2 hover:text-accent"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-bold text-ink num">
                      {formatINR(item.price * item.quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="inline-flex min-h-[36px] items-center gap-1 px-1 text-xs text-muted hover:text-accent"
                    >
                      <Trash2 className="h-3 w-3" aria-hidden="true" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-6">
              <h2 className="font-display text-2xl font-semibold text-ink">
                Order summary
              </h2>
              <div className="mt-5 space-y-3 border-b border-rule pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-ink-2">Subtotal</span>
                  <span className="font-semibold num">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-ink-2">Estimated standard shipping</span>
                  <span className="font-semibold text-accent num">
                    {freeShippingRemaining === 0 ? "Free" : formatINR(99)}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-base font-bold text-ink">
                <span>Total</span>
                <span className="num">
                  {formatINR(subtotal + (freeShippingRemaining === 0 ? 0 : 99))}
                </span>
              </div>
              <p className="mt-2 text-xs text-muted">
                Made to order in Jaipur with 7 to 12 business days standard delivery. Cash on delivery and UPI supported.
              </p>

              <Link
                href="/checkout"
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep"
              >
                <span>Proceed to checkout</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {suggestions.length > 0 && (
        <section className="mt-16 border-t border-rule pt-12">
          <h2 className="mb-6 font-display text-3xl font-semibold text-ink">
            Pair with Jaipur bestsellers
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-6 md:grid-cols-3 lg:grid-cols-4">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
