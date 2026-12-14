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
    <div className="mx-auto max-w-7xl px-3.5 py-8 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-6 flex flex-col justify-between gap-2 border-b border-[#6B4036]/15 pb-5 sm:mb-8 sm:flex-row sm:items-end sm:gap-3 sm:pb-6">
        <div>
          <p className="editorial-label text-[#9B243D]">YOUR SHOPPING BAG</p>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#3B221C] sm:text-5xl">
            Bag Overview
          </h1>
        </div>
        <Link
          href="/shop"
          className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.18em] text-[#9B243D] hover:underline"
        >
          Continue Shopping ↗
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] px-5 py-14 text-center sm:px-6 sm:py-16">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#F2C9D0]/55 text-[#9B243D]">
            <ShoppingBag className="h-6 w-6" />
          </div>
          <h2 className="font-editorial text-2xl font-semibold text-[#3B221C] sm:text-3xl">
            Your Suhi bag is currently empty.
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#6B4036]">
            Discover handcrafted Kantha dresses, soft-boned corsets, and Bagru block prints made to order in Jaipur.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#9B243D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F1E8] hover:bg-[#7B1A2F]"
          >
            Browse All Styles <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-8">
            <div className="rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-4">
              <div className="mb-2 flex items-start justify-between gap-2 text-xs font-medium text-[#6B4036]">
                {freeShippingRemaining === 0 ? (
                  <span className="flex items-center gap-1.5 text-[#9B243D]">
                    <Sparkles className="h-3.5 w-3.5 shrink-0" />
                    Free Standard Shipping across India unlocked!
                  </span>
                ) : (
                  <span>
                    Add <strong>{formatINR(freeShippingRemaining)}</strong> more to unlock free standard shipping (above ₹{SUHI_BRAND.freeShippingThreshold})
                  </span>
                )}
                <span className="shrink-0 font-semibold">{freeShippingProgress}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-[#F2C9D0]/50">
                <div
                  className="h-full rounded-full bg-[#9B243D] transition-all"
                  style={{ width: `${freeShippingProgress}%` }}
                />
              </div>
            </div>

            {cart.map((item) => (
              <div
                key={item.key}
                className="flex flex-col gap-3.5 rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:p-4"
              >
                <div className="flex flex-1 items-start gap-3.5 sm:items-center sm:gap-4">
                  <Link
                    href={`/products/${item.handle}`}
                    className="h-28 w-20 shrink-0 overflow-hidden rounded-2xl bg-white sm:h-32 sm:w-24"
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
                      className="font-editorial text-xl leading-snug font-medium text-[#3B221C] hover:text-[#9B243D] sm:text-2xl"
                    >
                      {item.title}
                    </Link>
                    <p className="mt-1 text-xs text-[#6B4036]">
                      Size: <strong>{item.size}</strong>
                      {item.secondaryOption ? ` · ${item.secondaryOption}` : ""}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#9B243D]">
                      {formatINR(item.price)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 border-t border-[#6B4036]/10 pt-3 sm:justify-end sm:gap-6 sm:border-t-0 sm:pt-0">
                  <div className="inline-flex items-center rounded-full border border-[#6B4036]/20 bg-[#F8F1E8]">
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity - 1)}
                      aria-label="Decrease quantity"
                      className="flex h-11 w-10 items-center justify-center text-[#6B4036] hover:text-[#9B243D]"
                    >
                      <Minus className="h-3.5 w-3.5" />
                    </button>
                    <span className="min-w-[26px] text-center text-xs font-semibold">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(item.key, item.quantity + 1)}
                      aria-label="Increase quantity"
                      className="flex h-11 w-10 items-center justify-center text-[#6B4036] hover:text-[#9B243D]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="text-right">
                    <p className="text-base font-bold text-[#3B221C]">
                      {formatINR(item.price * item.quantity)}
                    </p>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      className="inline-flex min-h-[36px] items-center gap-1 px-1 text-[11px] text-[#6B4036]/80 hover:text-[#9B243D]"
                    >
                      <Trash2 className="h-3 w-3" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-6 suhi-card-shadow">
              <h2 className="font-editorial text-2xl font-semibold text-[#3B221C]">
                Order Summary
              </h2>
              <div className="mt-5 space-y-3 border-b border-[#6B4036]/12 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#6B4036]">Subtotal</span>
                  <span className="font-semibold">{formatINR(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#6B4036]">Estimated Standard Shipping</span>
                  <span className="font-semibold text-[#9B243D]">
                    {freeShippingRemaining === 0 ? "FREE" : formatINR(99)}
                  </span>
                </div>
              </div>
              <div className="mt-4 flex justify-between text-base font-bold text-[#3B221C]">
                <span>Total</span>
                <span>
                  {formatINR(subtotal + (freeShippingRemaining === 0 ? 0 : 99))}
                </span>
              </div>
              <p className="mt-2 text-[11px] text-[#6B4036]/80">
                Made to order in Jaipur · Standard delivery 7–12 business days · COD &amp; UPI available at checkout.
              </p>

              <Link
                href="/checkout"
                className="mt-6 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#9B243D] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F1E8] transition-colors hover:bg-[#7B1A2F]"
              >
                Proceed to Checkout <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* Bestseller Recommendations */}
      {suggestions.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-6 font-editorial text-3xl font-semibold text-[#3B221C]">
            Add a little more Suhi ♡
          </h2>
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {suggestions.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
