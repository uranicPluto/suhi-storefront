"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star } from "lucide-react";
import type { SuhiProduct } from "@/types/store";
import { formatINR, shopifyImg, shopifySrcSet } from "@/lib/format";
import { useStore } from "@/context/StoreContext";

export function ProductCard({
  product,
  priority = false,
}: {
  product: SuhiProduct;
  priority?: boolean;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [hovered, setHovered] = useState(false);
  const [hasHovered, setHasHovered] = useState(false);

  const primaryImage = product.images[0]?.src ?? "";
  const secondaryImage = product.images[1]?.src ?? primaryImage;
  const wishlisted = isWishlisted(product.handle);

  const sizeOption = product.options.find(
    (opt) => opt.name.toLowerCase() === "size"
  );
  const sizes = sizeOption?.values ?? [];

  const handleQuickAdd = (e: React.MouseEvent, sizeValue: string) => {
    e.preventDefault();
    e.stopPropagation();
    const matchingVariant =
      product.variants.find(
        (v) => v.option1 === sizeValue && v.available
      ) ??
      product.variants.find((v) => v.option1 === sizeValue) ??
      product.variants.find((v) => v.available) ??
      product.variants[0];
    if (matchingVariant) {
      addToCart(product, matchingVariant, 1, true);
    }
  };

  const handleDefaultAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultVariant =
      product.variants.find((v) => v.option1 === "S" && v.available) ??
      product.variants.find((v) => v.available) ??
      product.variants[0];
    if (defaultVariant) {
      addToCart(product, defaultVariant, 1, true);
    }
  };

  return (
    <article
      className="group flex h-full flex-col"
      onMouseEnter={() => {
        setHovered(true);
        setHasHovered(true);
      }}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] suhi-card-shadow">
        <Link
          href={`/products/${product.handle}`}
          className="block h-full w-full"
          aria-label={`View ${product.title}`}
        >
          {primaryImage && (
            <img
              src={shopifyImg(primaryImage, 720)}
              srcSet={shopifySrcSet(primaryImage, [400, 640, 880])}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              alt={product.title}
              width={600}
              height={800}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          )}
          {hasHovered && secondaryImage && secondaryImage !== primaryImage && (
            <img
              src={shopifyImg(secondaryImage, 720)}
              srcSet={shopifySrcSet(secondaryImage, [400, 640, 880])}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              alt={`${product.title} alternate angle`}
              width={600}
              height={800}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-all duration-500 ease-out ${
                hovered ? "opacity-100 scale-[1.03]" : "opacity-0 scale-100"
              }`}
            />
          )}
        </Link>

        {/* Top Badges — guaranteed clearance from right-edge 44x44 wishlist target */}
        <div className="pointer-events-none absolute top-2 left-2 right-[54px] flex flex-wrap gap-1 sm:top-3 sm:left-3 sm:right-14 sm:gap-1.5">
          {product.badges.map((badge) => {
            const styles =
              badge === "Bestseller"
                ? "bg-[#9B243D] text-[#F8F1E8]"
                : badge === "New"
                ? "bg-[#E9C96C] text-[#3B221C]"
                : badge === "Steal Deal"
                ? "bg-[#F2C9D0] text-[#3B221C]"
                : "bg-[#3B221C]/85 text-[#F8F1E8]";
            return (
              <span
                key={badge}
                className={`max-w-full truncate rounded-full px-1.5 py-0.5 text-[8px] font-semibold uppercase tracking-[0.06em] shadow-xs sm:px-2.5 sm:py-1 sm:text-[10px] sm:tracking-[0.14em] ${styles}`}
              >
                {badge}
              </span>
            );
          })}
        </div>

        {/* Wishlist Heart (44x44 accessible hit area) */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.handle, product.title);
          }}
          aria-label={wishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          className="absolute top-1 right-1 flex h-11 w-11 items-center justify-center rounded-full active:scale-95 sm:top-1.5 sm:right-1.5"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-200 sm:h-9 sm:w-9 ${
              wishlisted
                ? "border-[#9B243D] bg-[#9B243D] text-white"
                : "border-[#6B4036]/15 bg-[#F8F1E8]/94 text-[#3B221C] hover:bg-white hover:text-[#9B243D]"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? "fill-current" : ""}`} />
          </span>
        </button>

        {/* Desktop Quick Size Add Tray */}
        {product.isAvailable && (
          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 hidden translate-y-2 opacity-0 transition-all duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 md:block">
            <div className="rounded-xl border border-[#6B4036]/15 bg-[#FDF9F4]/96 p-2 shadow-lg">
              <div className="mb-1.5 flex items-center justify-between px-1">
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#6B4036]">
                  Quick Add Size
                </span>
                <span className="text-[10px] font-medium text-[#9B243D]">
                  Made-to-order
                </span>
              </div>
              <div className="flex flex-wrap gap-1">
                {sizes.map((sizeVal) => {
                  const hasStock = product.variants.some(
                    (v) => v.option1 === sizeVal && v.available
                  );
                  return (
                    <button
                      key={sizeVal}
                      type="button"
                      disabled={!hasStock}
                      onClick={(e) => handleQuickAdd(e, sizeVal)}
                      className={`min-w-[30px] flex-1 rounded-lg px-1.5 py-1 text-[11px] font-medium transition-colors ${
                        hasStock
                          ? "bg-[#F8F1E8] text-[#3B221C] hover:bg-[#9B243D] hover:text-white"
                          : "cursor-not-allowed bg-[#F8F1E8]/50 text-[#6B4036]/35 line-through"
                      }`}
                    >
                      {sizeVal}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Quick Bag Button (44x44 accessible tap area) */}
        {product.isAvailable && (
          <button
            type="button"
            onClick={handleDefaultAdd}
            aria-label={`Quick add ${product.title}`}
            className="absolute right-1 bottom-1 flex h-11 w-11 items-center justify-center rounded-full active:scale-95 md:hidden"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#6B4036]/15 bg-[#F8F1E8]/95 text-[#3B221C] shadow-sm">
              <ShoppingBag className="h-4 w-4" />
            </span>
          </button>
        )}
      </div>

      {/* Product Metadata */}
      <div className="mt-2.5 flex flex-1 flex-col justify-between gap-1 px-0.5 sm:mt-3">
        <div>
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full border border-[#6B4036]/25"
                style={{ backgroundColor: product.color.hex }}
                title={product.color.name}
              />
              <span className="truncate text-[10px] uppercase tracking-[0.12em] text-[#6B4036]/80 sm:text-[11px] sm:tracking-[0.14em]">
                {product.category}
              </span>
            </div>
            {product.rating !== null && (
              <span className="inline-flex shrink-0 items-center gap-1 text-[10px] font-medium text-[#6B4036] sm:text-[11px]">
                <Star className="h-3 w-3 fill-[#E9C96C] text-[#E9C96C]" />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>

          <Link
            href={`/products/${product.handle}`}
            className="mt-0.5 block font-editorial text-[1.05rem] leading-snug font-medium text-[#3B221C] transition-colors group-hover:text-[#9B243D] sm:text-[1.15rem]"
          >
            {product.title}
          </Link>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-0.5">
          <span className="text-xs font-semibold text-[#3B221C] sm:text-sm">
            {product.variants.some((v) => v.price !== product.price)
              ? `From ${formatINR(product.price)}`
              : formatINR(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <>
              <span className="text-[11px] text-[#6B4036]/55 line-through sm:text-xs">
                {formatINR(product.compareAtPrice)}
              </span>
              <span className="text-[10px] font-medium text-[#9B243D] sm:text-[11px]">
                Save {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
