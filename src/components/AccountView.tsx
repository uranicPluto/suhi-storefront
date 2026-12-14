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
    <div className="mx-auto max-w-7xl px-3.5 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 border-b border-[#6B4036]/15 pb-5 sm:mb-10 sm:pb-6">
        <p className="editorial-label text-[#9B243D]">YOUR SUHI SPACE</p>
        <h1 className="mt-1 font-editorial text-[2rem] leading-tight font-semibold text-[#3B221C] sm:text-5xl">
          Saved Wishlist &amp; Orders
        </h1>
      </div>

      {/* Saved Wishlist */}
      <section>
        <div className="mb-5 flex items-center gap-2">
          <Heart className="h-4 w-4 fill-[#9B243D] text-[#9B243D]" />
          <h2 className="font-editorial text-2xl font-semibold text-[#3B221C] sm:text-3xl">
            Saved Favourites ({savedProducts.length})
          </h2>
        </div>

        {savedProducts.length === 0 ? (
          <div className="rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] p-6 text-center sm:p-8">
            <p className="text-sm text-[#6B4036]">
              Tap the ♡ on any Suhi piece to save it here while you build your dream wardrobe.
            </p>
            <Link
              href="/shop"
              className="mt-4 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#9B243D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8]"
            >
              Explore Styles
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

      {/* Order History */}
      <section className="mt-14 sm:mt-16">
        <div className="mb-5 flex items-center gap-2">
          <Package className="h-4 w-4 text-[#9B243D]" />
          <h2 className="font-editorial text-2xl font-semibold text-[#3B221C] sm:text-3xl">
            Order History ({orders.length})
          </h2>
        </div>

        {orders.length === 0 ? (
          <div className="rounded-3xl border border-[#6B4036]/12 bg-[#FDF9F4] p-6 text-center text-sm text-[#6B4036] sm:p-8">
            No orders placed in this session yet. Try adding a silhouette and walking through our streamlined checkout experience!
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((ord) => (
              <div
                key={ord.orderId}
                className="rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:p-6 suhi-card-shadow"
              >
                <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#6B4036]/12 pb-3 sm:items-center">
                  <div>
                    <p className="font-editorial text-xl font-semibold text-[#3B221C] sm:text-2xl">
                      Order {ord.orderId}
                    </p>
                    <p className="text-xs text-[#6B4036]">
                      {new Date(ord.createdAt).toLocaleDateString("en-IN", {
                        dateStyle: "medium",
                      })}{" "}
                      · Delivering to {ord.city}, {ord.state}
                    </p>
                  </div>
                  <div className="sm:text-right">
                    <span className="rounded-full bg-[#F2C9D0] px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#3B221C]">
                      Made to Order · Confirmed
                    </span>
                    <p className="mt-1 text-base font-bold text-[#9B243D]">
                      {formatINR(ord.total)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 flex flex-wrap gap-3">
                  {ord.items.map((item) => (
                    <div
                      key={item.key}
                      className="flex items-center gap-3 rounded-2xl border border-[#6B4036]/10 bg-[#F8F1E8] p-2.5 pr-4"
                    >
                      <img
                        src={shopifyImg(item.image, 160)}
                        alt={item.title}
                        width={44}
                        height={56}
                        decoding="async"
                        className="h-14 w-11 rounded-xl object-cover object-top"
                      />
                      <div className="text-xs">
                        <p className="font-semibold text-[#3B221C]">{item.title}</p>
                        <p className="text-[#6B4036]">
                          Size {item.size} × {item.quantity}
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
