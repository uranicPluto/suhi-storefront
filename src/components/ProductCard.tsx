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
  const leadBadge = product.badges[0];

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
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper-2">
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
              className="h-full w-full object-cover object-top"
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
              className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${
                hovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}
        </Link>

        {leadBadge && (
          <span
            className={`pointer-events-none absolute top-2 left-2 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] leading-tight font-medium sm:top-2.5 sm:left-2.5 sm:px-2.5 sm:text-xs ${
              leadBadge === "Bestseller"
                ? "bg-accent text-accent-ink"
                : leadBadge === "New"
                ? "bg-butter text-ink"
                : leadBadge === "Steal Deal"
                ? "bg-blush text-ink"
                : "bg-ink text-accent-ink"
            }`}
          >
            {leadBadge}
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product.handle, product.title);
          }}
          aria-label={wishlisted ? `Remove ${product.title} from wishlist` : `Save ${product.title} to wishlist`}
          className="absolute top-0.5 right-0.5 flex h-11 w-11 items-center justify-center rounded-full sm:top-1 sm:right-1"
        >
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-full border transition-colors duration-150 sm:h-9 sm:w-9 ${
              wishlisted
                ? "border-accent bg-accent text-accent-ink"
                : "border-rule bg-paper-2 text-ink hover:border-accent hover:text-accent"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? "fill-current" : ""}`} aria-hidden="true" />
          </span>
        </button>

        {product.isAvailable && (
          <div className="pointer-events-none absolute inset-x-2.5 bottom-2.5 hidden translate-y-2 opacity-0 transition-[opacity,transform] duration-200 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 md:block">
            <div className="rounded-[var(--radius-card)] border border-rule bg-paper-2 p-2.5 suhi-floating">
              <div className="mb-1.5 flex items-center justify-between px-0.5">
                <span className="text-xs font-medium text-muted">
                  Quick add
                </span>
                <span className="text-xs font-medium text-accent">
                  Made to order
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
                      className={`min-w-[30px] flex-1 rounded-[var(--radius-card)] px-1.5 py-1 text-xs font-medium transition-colors ${
                        hasStock
                          ? "bg-paper text-ink hover:bg-accent hover:text-accent-ink"
                          : "bg-paper-3 text-muted line-through"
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

        {product.isAvailable && (
          <button
            type="button"
            onClick={handleDefaultAdd}
            aria-label={`Quick add ${product.title}`}
            className="absolute right-1 bottom-1 flex h-11 w-11 items-center justify-center rounded-full md:hidden"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-paper-2 text-ink suhi-floating">
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>

      <div className="mt-3 flex flex-1 flex-col justify-between gap-1 px-0.5">
        <div>
          <div className="flex items-center justify-between gap-1.5">
            <div className="flex min-w-0 items-center gap-1.5">
              <span
                className="h-2.5 w-2.5 shrink-0 rounded-full border border-edge"
                style={{ backgroundColor: product.color.hex }}
                title={product.color.name}
                aria-hidden="true"
              />
              <span className="truncate text-xs text-muted">
                {product.category}
              </span>
            </div>
            {product.rating !== null && (
              <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-ink-2 num">
                <Star className="h-3 w-3 fill-butter text-butter" aria-hidden="true" />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>

          <Link
            href={`/products/${product.handle}`}
            className="mt-0.5 block font-display text-lg leading-snug font-semibold text-ink transition-colors group-hover:text-accent sm:text-xl"
          >
            {product.title}
          </Link>
        </div>

        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 pt-0.5 num">
          <span className="text-sm font-semibold text-ink">
            {product.variants.some((v) => v.price !== product.price)
              ? `From ${formatINR(product.price)}`
              : formatINR(product.price)}
          </span>
          {product.compareAtPrice && product.compareAtPrice > product.price && (
            <>
              <span className="text-xs text-muted line-through">
                {formatINR(product.compareAtPrice)}
              </span>
              <span className="text-xs font-medium text-accent">
                Save {Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)}%
              </span>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
