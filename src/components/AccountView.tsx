"use client";

import React from "react";
import Link from "next/link";
import { Heart, Package } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, shopifyImg } from "@/lib/format";
import type { SuhiProduct } from "@/types/store";
import { ProductCard } from "@/components/ProductCard";

export function AccountView({ products }: { products: SuhiProduct[] }) {
  const { wishlist, orders } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.handle));

  return (
    <div className="mx-auto max-w-[var(--container)] px-3.5 py-8 sm:px-6 sm:py-12 lg:px-16">
      <div className="mb-8 border-b border-rule pb-5 sm:mb-10 sm:pb-6">
        <h1 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-[length:var(--text-display-s)]">
          Saved wishlist and orders
        </h1>
      </div>

      <section>
        <div className="mb-5 flex items-center gap-2">
          <Heart className="h-4 w-4 fill-accent text-accent" aria-hidden="true" />
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Saved favourites ({savedProducts.length})
          </h2>
        </div>

        {savedProducts.length === 0 ? (
          <div className="rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-6 text-center sm:p-8">
            <p className="text-sm text-ink-2">
              Tap the heart on any Suhi piece to save it here while you build your wardrobe.
            </p>
            <Link
              href="/shop"
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-accent px-6 py-2.5 text-sm font-medium text-accent-ink hover:bg-accent-deep"
            >
              Explore styles
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
            {savedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>

      <section className="mt-14 sm:mt-16">
        <div className="mb-5 flex items-center gap-2">
          <Package className="h-4 w-4 text-accent" aria-hidden="true" />
          <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
            Order history ({orders.length})
          </h2>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-6 text-center text-sm text-ink-2 sm:p-8">
            No orders placed in this session yet. Try adding a silhouette and completing our express bag flow.
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((ord) => (
              <div
                key={ord.orderId}
                className="rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-4 sm:p-6"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-rule pb-3 sm:items-center">
                  <div>
                    <p className="font-display text-xl font-semibold text-ink sm:text-2xl">
                      Order {ord.orderId}
                    </p>
                    <p className="text-xs text-ink-2">
                      {new Date(ord.createdAt).toLocaleDateString("en-IN", {
                        dateStyle: "medium",
                      })}{" "}
                      for {ord.city}, {ord.state}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="rounded-full bg-blush px-3 py-1 text-xs font-medium text-ink">
                      Made to order, confirmed
                    </span>
                    <p className="mt-1 text-base font-bold text-accent num">
                      {formatINR(ord.total)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {ord.items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center gap-3 rounded-[var(--radius-card)] border border-rule bg-paper p-2.5 pr-4"
                    >
                      <img
                        src={shopifyImg(item.image, 160)}
                        alt={item.title}
                        width={44}
                        height={56}
                        decoding="async"
                        className="h-14 w-11 rounded-[var(--radius-card)] object-cover object-top"
                      />
                      <div className="text-xs">
                        <p className="font-semibold text-ink">{item.title}</p>
                        <p className="text-ink-2 num">
                          Size {item.size} x {item.quantity}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
