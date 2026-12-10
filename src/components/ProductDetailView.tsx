"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  X,
  ZoomIn,
} from "lucide-react";
import type { SuhiProduct } from "@/types/store";
import { formatINR, shopifyImg, shopifySrcSet } from "@/lib/format";
import { SIZE_CHART_DATA, SUHI_BRAND, SUHI_SQUAD_LOOKS } from "@/data/brand";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";
import { RibbonBow, StarBurst } from "@/components/Motifs";

export function ProductDetailView({
  product,
  siblingColorways,
  relatedProducts,
}: {
  product: SuhiProduct;
  siblingColorways: SuhiProduct[];
  relatedProducts: SuhiProduct[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const ctaRef = useRef<HTMLDivElement>(null);
  const mobileTrackRef = useRef<HTMLDivElement>(null);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [hoverZoom, setHoverZoom] = useState<{ active: boolean; x: number; y: number }>({
    active: false,
    x: 50,
    y: 50,
  });
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeUnit, setSizeUnit] = useState<"in" | "cm">("in");
  const [openAccordion, setOpenAccordion] = useState<string>("fit");
  const [showStickyBar, setShowStickyBar] = useState(false);

  const sizeOption = product.options.find((o) => o.name.toLowerCase() === "size");
  const secondaryOption = product.options.find(
    (o) => o.name.toLowerCase() !== "size"
  );

  const firstAvailableVariant =
    product.variants.find((v) => v.option1 === "S" && v.available) ??
    product.variants.find((v) => v.available) ??
    product.variants[0];

  const [selectedSize, setSelectedSize] = useState<string>(
    firstAvailableVariant?.option1 ?? sizeOption?.values[0] ?? "S"
  );
  const [selectedSecondary, setSelectedSecondary] = useState<string | null>(
    firstAvailableVariant?.option2 ?? secondaryOption?.values[0] ?? null
  );

  const activeVariant = useMemo(() => {
    return (
      product.variants.find(
        (v) =>
          v.option1 === selectedSize &&
          (!secondaryOption || v.option2 === selectedSecondary)
      ) ??
      product.variants.find((v) => v.option1 === selectedSize) ??
      product.variants[0]
    );
  }, [product.variants, selectedSize, selectedSecondary, secondaryOption]);

  // Show sticky mobile Add to Bag bar ONLY after scrolling past the inline CTA button
  useEffect(() => {
    const checkScroll = () => {
      if (!ctaRef.current) return;
      const rect = ctaRef.current.getBoundingClientRect();
      const pastCta = window.scrollY > 240 && rect.bottom < 0;
      setShowStickyBar(pastCta);
    };
    window.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  // Body scroll lock & Escape handler when Zoom or Size Guide modal is open
  useEffect(() => {
    if (!zoomOpen && !sizeGuideOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomOpen(false);
        setSizeGuideOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [zoomOpen, sizeGuideOpen]);

  const selectGallerySlide = (idx: number) => {
    setActiveImageIdx(idx);
    if (mobileTrackRef.current) {
      const width = mobileTrackRef.current.clientWidth;
      mobileTrackRef.current.scrollTo({ left: idx * width, behavior: "smooth" });
    }
  };

  const handleMobileGalleryScroll = () => {
    if (!mobileTrackRef.current) return;
    const { scrollLeft, clientWidth } = mobileTrackRef.current;
    if (clientWidth <= 0) return;
    const nextIdx = Math.round(scrollLeft / clientWidth);
    if (nextIdx !== activeImageIdx && nextIdx >= 0 && nextIdx < product.images.length) {
      setActiveImageIdx(nextIdx);
    }
  };

  const wishlisted = isWishlisted(product.handle);
  const currentImg = product.images[activeImageIdx] ?? product.images[0];
  const squadMatches = SUHI_SQUAD_LOOKS.filter(
    (l) => l.productHandle === product.handle
  );
  const displaySquad =
    squadMatches.length > 0 ? squadMatches : SUHI_SQUAD_LOOKS.slice(0, 4);

  const handleAddToBag = () => {
    if (!activeVariant) return;
    addToCart(product, activeVariant, 1, true);
  };

  const handleBuyNow = () => {
    if (!activeVariant || !activeVariant.available) return;
    addToCart(product, activeVariant, 1, false);
    router.push("/checkout");
  };

  const displayPrice = activeVariant?.price ?? product.price;
  const displayCompare = activeVariant?.compareAtPrice ?? product.compareAtPrice;

  return (
    <div className="mx-auto max-w-7xl px-3.5 pt-5 pb-24 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#6B4036]/80 sm:mb-6 sm:gap-2">
        <Link href="/" className="hover:text-[#9B243D]">Home</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-[#9B243D]">Shop</Link>
        <span>/</span>
        <Link
          href={`/collections/${product.category.toLowerCase()}`}
          className="hover:text-[#9B243D]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="truncate font-medium text-[#3B221C]">{product.title}</span>
      </nav>

      {/* Main PDP Split */}
      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-12">
        {/* Left: Swipeable Mobile Gallery + Desktop Zoom Gallery */}
        <div className="flex flex-col gap-3 sm:flex-row-reverse lg:col-span-7 lg:flex-row lg:gap-4">
          {/* Desktop/Tablet Thumbnails */}
          {product.images.length > 1 && (
            <div className="hidden gap-2.5 overflow-y-auto sm:flex sm:w-20 sm:flex-col">
              {product.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => selectGallerySlide(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`aspect-[3/4] w-full shrink-0 overflow-hidden rounded-xl border transition ${
                    idx === activeImageIdx
                      ? "border-[#9B243D] ring-2 ring-[#9B243D]/25"
                      : "border-[#6B4036]/15 opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={shopifyImg(img.src, 220)}
                    alt={`${product.title} angle ${idx + 1}`}
                    width={80}
                    height={107}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Mobile Touch Swipeable Gallery (< sm) */}
          <div className="relative sm:hidden">
            <div
              ref={mobileTrackRef}
              onScroll={handleMobileGalleryScroll}
              className="flex snap-x snap-mandatory overflow-x-auto rounded-[1.5rem] border border-[#6B4036]/15 bg-[#FDF9F4] no-scrollbar suhi-shadow"
            >
              {product.images.map((img, idx) => (
                <div
                  key={`${img.src}-mob-${idx}`}
                  onClick={() => {
                    setActiveImageIdx(idx);
                    setZoomOpen(true);
                  }}
                  className="aspect-[3/4] w-full shrink-0 snap-center"
                >
                  <img
                    src={shopifyImg(img.src, 900)}
                    srcSet={shopifySrcSet(img.src, [480, 720, 960])}
                    sizes="100vw"
                    alt={`${product.title} view ${idx + 1}`}
                    width={720}
                    height={960}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    decoding="async"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              ))}
            </div>

            {/* Mobile Badges */}
            <div className="pointer-events-none absolute top-3 left-3 flex max-w-[calc(100%-5rem)] flex-wrap gap-1.5">
              {product.badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full bg-[#9B243D] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F8F1E8] shadow-xs"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Mobile Zoom Trigger */}
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Open full screen zoom"
              className="absolute right-3 bottom-3 flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#6B4036]/15 bg-[#F8F1E8]/94 px-3 py-1.5 text-[11px] font-semibold text-[#3B221C] shadow-sm"
            >
              <ZoomIn className="h-3.5 w-3.5 text-[#9B243D]" />
              Zoom
            </button>

            {/* Mobile Image Counter */}
            {product.images.length > 1 && (
              <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#3B221C]/75 px-2.5 py-1 text-[10px] font-semibold text-[#F8F1E8]">
                {activeImageIdx + 1} / {product.images.length}
              </span>
            )}
          </div>

          {/* Mobile Swipe Dots & Thumbnail Strip */}
          {product.images.length > 1 && (
            <div className="flex flex-col items-center gap-2.5 sm:hidden">
              <div className="flex items-center gap-1.5" aria-label="Gallery slide indicators">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectGallerySlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2 rounded-full transition-all ${
                      idx === activeImageIdx
                        ? "w-6 bg-[#9B243D]"
                        : "w-2 bg-[#6B4036]/30"
                    }`}
                  />
                ))}
              </div>
              <div className="flex w-full gap-2 overflow-x-auto pb-0.5 no-scrollbar">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img.src}-mthumb-${idx}`}
                    type="button"
                    onClick={() => selectGallerySlide(idx)}
                    aria-label={`Select angle ${idx + 1}`}
                    className={`aspect-[3/4] w-14 shrink-0 overflow-hidden rounded-xl border transition ${
                      idx === activeImageIdx
                        ? "border-[#9B243D] ring-2 ring-[#9B243D]/25"
                        : "border-[#6B4036]/15 opacity-75"
                    }`}
                  >
                    <img
                      src={shopifyImg(img.src, 180)}
                      alt={`${product.title} angle ${idx + 1}`}
                      width={56}
                      height={75}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Desktop/Tablet Primary Image Stage */}
          <div className="relative hidden flex-1 sm:block">
            <div
              onClick={() => setZoomOpen(true)}
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                setHoverZoom({ active: true, x, y });
              }}
              onMouseLeave={() => setHoverZoom((prev) => ({ ...prev, active: false }))}
              className="group relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[2rem] border border-[#6B4036]/15 bg-[#FDF9F4] suhi-shadow"
            >
              {currentImg && (
                <img
                  src={shopifyImg(currentImg.src, 1100)}
                  srcSet={shopifySrcSet(currentImg.src, [640, 960, 1280])}
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  alt={product.title}
                  width={900}
                  height={1200}
                  fetchPriority="high"
                  decoding="async"
                  style={
                    hoverZoom.active
                      ? {
                          transformOrigin: `${hoverZoom.x}% ${hoverZoom.y}%`,
                          transform: "scale(1.6)",
                        }
                      : undefined
                  }
                  className="h-full w-full object-cover object-top transition-transform duration-200 ease-out"
                />
              )}

              {/* Badges */}
              <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap gap-2">
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full bg-[#9B243D] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F8F1E8] shadow-xs"
                  >
                    {badge}
                  </span>
                ))}
                <span className="rounded-full bg-[#F8F1E8]/92 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#3B221C]">
                  Made to Order · Jaipur
                </span>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomOpen(true);
                }}
                aria-label="Open full screen zoom"
                className="absolute right-4 bottom-4 flex min-h-[40px] items-center gap-1.5 rounded-full border border-[#6B4036]/15 bg-[#F8F1E8]/92 px-3.5 py-1.5 text-[11px] font-semibold text-[#3B221C] shadow-sm"
              >
                <ZoomIn className="h-3.5 w-3.5 text-[#9B243D]" />
                Zoom
              </button>

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectGallerySlide(
                        (activeImageIdx - 1 + product.images.length) % product.images.length
                      );
                    }}
                    aria-label="Previous image"
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#F8F1E8]/90 text-[#3B221C] shadow-sm transition hover:bg-white"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectGallerySlide((activeImageIdx + 1) % product.images.length);
                    }}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-[#F8F1E8]/90 text-[#3B221C] shadow-sm transition hover:bg-white"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Product Info & Purchase Column */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="editorial-label text-[#9B243D]">
              SUHI {product.category}
            </span>
            {product.rating !== null && (
              <a
                href="#reviews"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] px-3 py-1 text-xs font-medium text-[#3B221C]"
              >
                <Star className="h-3.5 w-3.5 fill-[#E9C96C] text-[#E9C96C]" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-[#6B4036]/75">
                  ({product.reviewCount || product.reviews.length} reviews)
                </span>
              </a>
            )}
          </div>

          <h1 className="mt-2 font-editorial text-3xl leading-tight font-semibold text-[#3B221C] sm:text-5xl">
            {product.title}
          </h1>

          {/* Price */}
          <div className="mt-3 flex flex-wrap items-baseline gap-2.5 sm:gap-3">
            <span className="text-2xl font-bold text-[#3B221C]">
              {formatINR(displayPrice)}
            </span>
            {displayCompare && displayCompare > displayPrice && (
              <>
                <span className="text-base text-[#6B4036]/55 line-through">
                  {formatINR(displayCompare)}
                </span>
                <span className="rounded-full bg-[#F2C9D0] px-2.5 py-0.5 text-xs font-semibold text-[#9B243D]">
                  Save {Math.round(((displayCompare - displayPrice) / displayCompare) * 100)}%
                </span>
              </>
            )}
            <span className="text-xs text-[#6B4036]/80">
              Inclusive of all taxes
            </span>
          </div>

          {/* Available Colour Variants */}
          {siblingColorways.length > 1 && (
            <div className="mt-5 border-t border-[#6B4036]/12 pt-4 sm:mt-6 sm:pt-5">
              <p className="editorial-label mb-2.5 text-[#6B4036]">
                Colour: <span className="text-[#3B221C]">{product.color.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {siblingColorways.map((sib) => {
                  const isCurrent = sib.handle === product.handle;
                  return (
                    <Link
                      key={sib.handle}
                      href={`/products/${sib.handle}`}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition ${
                        isCurrent
                          ? "border-[#9B243D] bg-[#F2C9D0]/45 text-[#3B221C]"
                          : "border-[#6B4036]/20 bg-[#FDF9F4] text-[#6B4036] hover:border-[#9B243D]"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-[#6B4036]/30"
                        style={{ backgroundColor: sib.color.hex }}
                      />
                      {sib.color.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {/* Secondary Variant Option */}
          {secondaryOption && (
            <div className="mt-5 border-t border-[#6B4036]/12 pt-4 sm:mt-6 sm:pt-5">
              <p className="editorial-label mb-2.5 text-[#6B4036]">
                {secondaryOption.name}:{" "}
                <span className="text-[#3B221C]">{selectedSecondary}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {secondaryOption.values.map((val) => {
                  const active = selectedSecondary === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSelectedSecondary(val)}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-semibold capitalize transition ${
                        active
                          ? "bg-[#3B221C] text-[#F8F1E8]"
                          : "border border-[#6B4036]/20 bg-[#FDF9F4] text-[#3B221C] hover:border-[#9B243D]"
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Size Selector */}
          {sizeOption && (
            <div className="mt-5 border-t border-[#6B4036]/12 pt-4 sm:mt-6 sm:pt-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="editorial-label text-[#6B4036]">
                  Select Size:{" "}
                  <span className="text-[#3B221C]">{selectedSize}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-xs font-semibold text-[#9B243D] underline-offset-4 hover:underline"
                >
                  <Ruler className="h-3.5 w-3.5" /> Size Guide &amp; Fit
                </button>
              </div>

              <div className="flex flex-wrap gap-2">
                {sizeOption.values.map((sz) => {
                  const matchVar = product.variants.find(
                    (v) =>
                      v.option1 === sz &&
                      (!secondaryOption || v.option2 === selectedSecondary)
                  );
                  const available = matchVar?.available ?? false;
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      disabled={!available}
                      onClick={() => setSelectedSize(sz)}
                      className={`min-h-[44px] min-w-[50px] rounded-full px-4 py-2 text-xs font-semibold transition ${
                        active
                          ? "bg-[#9B243D] text-[#F8F1E8] shadow-sm"
                          : available
                          ? "border border-[#6B4036]/22 bg-[#FDF9F4] text-[#3B221C] hover:border-[#9B243D]"
                          : "cursor-not-allowed border border-[#6B4036]/10 bg-[#F8F1E8] text-[#6B4036]/35 line-through"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {product.details.modelNote && (
                <p className="mt-2.5 text-xs text-[#6B4036]">
                  ✦ {product.details.modelNote}
                </p>
              )}
            </div>
          )}

          {/* Primary Purchase CTAs */}
          <div ref={ctaRef} className="mt-6 space-y-3 sm:mt-7">
            <div className="flex gap-2.5">
              <button
                type="button"
                disabled={!activeVariant?.available}
                onClick={handleAddToBag}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-[#9B243D] py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] shadow-md transition hover:bg-[#7B1A2F] disabled:cursor-not-allowed disabled:bg-[#6B4036]/40 sm:tracking-[0.2em]"
              >
                <ShoppingBag className="h-4 w-4" />
                {activeVariant?.available
                  ? `Add to Bag · ${formatINR(displayPrice)}`
                  : "Currently Sold Out"}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.handle, product.title)}
                aria-label="Toggle wishlist"
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition ${
                  wishlisted
                    ? "border-[#9B243D] bg-[#F2C9D0]/55 text-[#9B243D]"
                    : "border-[#6B4036]/25 bg-[#FDF9F4] text-[#3B221C] hover:border-[#9B243D] hover:text-[#9B243D]"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            {activeVariant?.available && (
              <button
                type="button"
                onClick={handleBuyNow}
                className="min-h-[46px] w-full rounded-full border border-[#3B221C] bg-[#3B221C] py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] transition hover:bg-transparent hover:text-[#3B221C] sm:tracking-[0.2em]"
              >
                Buy Now — Express Checkout ↗
              </button>
            )}
          </div>

          {/* Made-to-Order & Delivery Promise Strip */}
          <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-[#9B243D]" />
              <div>
                <p className="text-xs font-semibold text-[#3B221C]">
                  Made-to-Order in Jaipur
                </p>
                <p className="text-[11px] text-[#6B4036]">
                  Handcrafted by trusted tailors. Free custom length on prepaid orders.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#9B243D]" />
              <div>
                <p className="text-xs font-semibold text-[#3B221C]">
                  Free Shipping Above ₹1,499
                </p>
                <p className="text-[11px] text-[#6B4036]">
                  Delivered in 7–12 business days · Express option available.
                </p>
              </div>
            </div>
          </div>

          {/* Detail Accordions */}
          <div className="mt-6 divide-y divide-[#6B4036]/15 border-y border-[#6B4036]/15">
            <div>
              <button
                type="button"
                aria-expanded={openAccordion === "fit"}
                onClick={() => setOpenAccordion(openAccordion === "fit" ? "" : "fit")}
                className="flex min-h-[48px] w-full items-center justify-between py-3.5 text-left text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C]"
              >
                <span>Fit, Silhouette &amp; Length</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openAccordion === "fit" ? "rotate-180 text-[#9B243D]" : ""
                  }`}
                />
              </button>
              {openAccordion === "fit" && (
                <div className="space-y-2 pb-4 text-sm leading-relaxed text-[#6B4036]">
                  {product.details.fitDetail && <p>{product.details.fitDetail}</p>}
                  {product.details.length && (
                    <p>
                      <strong className="text-[#3B221C]">Garment Length:</strong>{" "}
                      {product.details.length}
                    </p>
                  )}
                  <p className="rounded-xl bg-[#F2C9D0]/35 px-3 py-2 text-xs text-[#3B221C]">
                    ✦ Need custom length? Share your Order ID on{" "}
                    <a
                      href={SUHI_BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-[#9B243D] underline"
                    >
                      WhatsApp ({SUHI_BRAND.whatsappDisplay})
                    </a>{" "}
                    on prepaid orders for complimentary custom tailoring.
                  </p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={openAccordion === "fabric"}
                onClick={() =>
                  setOpenAccordion(openAccordion === "fabric" ? "" : "fabric")
                }
                className="flex min-h-[48px] w-full items-center justify-between py-3.5 text-left text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C]"
              >
                <span>Fabric, Print &amp; Care</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openAccordion === "fabric" ? "rotate-180 text-[#9B243D]" : ""
                  }`}
                />
              </button>
              {openAccordion === "fabric" && (
                <div className="space-y-2 pb-4 text-sm leading-relaxed text-[#6B4036]">
                  {product.details.material && (
                    <p>
                      <strong className="text-[#3B221C]">Material:</strong>{" "}
                      {product.details.material}
                    </p>
                  )}
                  {product.details.print && (
                    <p>
                      <strong className="text-[#3B221C]">Craft / Print:</strong>{" "}
                      {product.details.print}
                    </p>
                  )}
                  <p>
                    <strong className="text-[#3B221C]">Wash Care:</strong>{" "}
                    {product.details.care}
                  </p>
                  {product.details.craftNote && (
                    <p className="text-xs italic text-[#9B243D]">
                      Note: {product.details.craftNote}
                    </p>
                  )}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={openAccordion === "delivery"}
                onClick={() =>
                  setOpenAccordion(openAccordion === "delivery" ? "" : "delivery")
                }
                className="flex min-h-[48px] w-full items-center justify-between py-3.5 text-left text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C]"
              >
                <span>Delivery, COD &amp; Exchanges</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openAccordion === "delivery" ? "rotate-180 text-[#9B243D]" : ""
                  }`}
                />
              </button>
              {openAccordion === "delivery" && (
                <div className="space-y-2 pb-4 text-sm leading-relaxed text-[#6B4036]">
                  <p>
                    <strong className="text-[#3B221C]">Standard Delivery:</strong>{" "}
                    7–12 business days across India (Free above ₹1,499).
                  </p>
                  <p>
                    <strong className="text-[#3B221C]">Express Shipping:</strong>{" "}
                    1–3 business days after 24–48h dispatch. Select at checkout or WhatsApp us.
                  </p>
                  <p>
                    <strong className="text-[#3B221C]">Exchanges &amp; Store Credit:</strong>{" "}
                    Raise a request on WhatsApp within 3 days of delivery. Size exchanges carry a ₹100 re-delivery fee; returns issue store credit valid for 2 months.{" "}
                    <Link href="/policies/returns" className="text-[#9B243D] underline">
                      Read full policy
                    </Link>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews & #SUHISQUAD Styling */}
      <section
        id="reviews"
        className="mt-12 rounded-[1.75rem] border border-[#6B4036]/12 bg-[#FDF9F4] p-5 sm:mt-16 sm:rounded-[2rem] sm:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
              <StarBurst className="h-3.5 w-3.5" />
              <span className="editorial-label">CUSTOMER REVIEWS</span>
            </div>
            <h2 className="font-editorial text-3xl font-semibold text-[#3B221C] sm:text-4xl">
              {product.reviews.length > 0
                ? `Loved by ${product.reviewCount} verified Suhi buyers`
                : "Handcrafted & quality-checked in Jaipur"}
            </h2>

            {product.reviews.length > 0 ? (
              <div className="mt-5 space-y-4">
                {product.reviews.map((rev, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rev.rating }).map((_, s) => (
                          <Star
                            key={s}
                            className="h-3.5 w-3.5 fill-[#E9C96C] text-[#E9C96C]"
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#6B4036]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#9B243D]" /> Verified Buyer
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3B221C]">
                      &ldquo;{rev.body}&rdquo;
                    </p>
                    <p className="mt-2 text-xs font-semibold text-[#6B4036]">
                      — {rev.author}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8] p-5 text-sm text-[#6B4036]">
                <p>
                  Every {product.title} is cut and sewn to order by Priyanshi&rsquo;s trusted Jaipur tailoring team using double-lined cotton or hand-dyed rayon.
                </p>
                <a
                  href={SUHI_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-[#9B243D] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" /> Ask our stylists about sizing or custom length ↗
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
              <RibbonBow className="h-4 w-5" />
              <span className="editorial-label">#SUHISQUAD STYLING</span>
            </div>
            <h3 className="font-editorial text-2xl font-semibold text-[#3B221C]">
              How the girls wear Suhi
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {displaySquad.slice(0, 4).map((look) => (
                <Link
                  key={look.id}
                  href={`/products/${look.productHandle}`}
                  className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-white"
                >
                  <img
                    src={shopifyImg(look.posterImage, 540)}
                    alt={`${look.customerName} styling ${look.productTitle}`}
                    width={320}
                    height={426}
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3B221C]/75 to-transparent p-2.5 text-[#F8F1E8]">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-[#E9C96C]">
                      {look.customerName}
                    </p>
                    <p className="text-xs font-medium">{look.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      <section className="mt-12 sm:mt-16">
        <div className="mb-6 flex items-end justify-between gap-2 sm:mb-8">
          <div>
            <p className="editorial-label text-[#9B243D]">COMPLETE THE WARDROBE</p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#3B221C] sm:text-4xl">
              You may also like ♡
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#9B243D] hover:underline"
          >
            Shop All ↗
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>

      {/* Sticky Add to Bag Bar on Mobile (appears only after scrolling past inline CTA) */}
      <AnimatePresence>
        {showStickyBar && activeVariant?.available && (
          <m.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-[#6B4036]/15 bg-[#FDF9F4]/96 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-md md:hidden"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-editorial text-base font-semibold text-[#3B221C] sm:text-lg">
                  {product.title}
                </p>
                <p className="text-xs text-[#6B4036]">
                  Size {selectedSize} ·{" "}
                  <strong className="text-[#9B243D]">{formatINR(displayPrice)}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddToBag}
                className="min-h-[44px] shrink-0 rounded-full bg-[#9B243D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F1E8]"
              >
                Add to Bag
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

      {/* Lightbox Image Zoom Modal */}
      <AnimatePresence>
        {zoomOpen && currentImg && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Zoomed product image"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setZoomOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#3B221C]/85 p-4 backdrop-blur-sm"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom modal"
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F1E8] text-[#3B221C] shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={shopifyImg(currentImg.src, 1800)}
              alt={product.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
          </m.div>
        )}
      </AnimatePresence>

      {/* Interactive Size Guide Modal */}
      <AnimatePresence>
        {sizeGuideOpen && (
          <m.div
            role="dialog"
            aria-modal="true"
            aria-label="Size Guide and Measurements"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSizeGuideOpen(false)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#3B221C]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          >
            <m.div
              initial={{ scale: 0.96, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 24, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88vh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-[#6B4036]/15 bg-[#F8F1E8] p-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl sm:rounded-3xl sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#6B4036]/15 pb-3.5">
                <div>
                  <p className="editorial-label text-[#9B243D]">SUHI FIT GUIDE</p>
                  <h3 className="font-editorial text-2xl font-semibold text-[#3B221C] sm:text-3xl">
                    Body Measurements ({sizeUnit === "in" ? "Inches" : "CM"})
                  </h3>
                </div>
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-full border border-[#6B4036]/20 bg-[#FDF9F4] p-0.5 text-xs font-semibold">
                    <button
                      type="button"
                      aria-pressed={sizeUnit === "in"}
                      onClick={() => setSizeUnit("in")}
                      className={`min-h-[38px] min-w-[44px] rounded-full px-3 py-1 transition-colors duration-150 ${
                        sizeUnit === "in" ? "bg-[#9B243D] text-white" : "bg-transparent text-[#6B4036]"
                      }`}
                    >
                      IN
                    </button>
                    <button
                      type="button"
                      aria-pressed={sizeUnit === "cm"}
                      onClick={() => setSizeUnit("cm")}
                      className={`min-h-[38px] min-w-[44px] rounded-full px-3 py-1 transition-colors duration-150 ${
                        sizeUnit === "cm" ? "bg-[#9B243D] text-white" : "bg-transparent text-[#6B4036]"
                      }`}
                    >
                      CM
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(false)}
                    aria-label="Close size guide"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#6B4036]/15 bg-[#FDF9F4] text-[#3B221C]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto rounded-2xl border border-[#6B4036]/15 bg-[#FDF9F4]">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-[#F2C9D0]/45 text-[11px] uppercase tracking-[0.12em] text-[#3B221C] sm:text-xs">
                    <tr>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Size</th>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Bust</th>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Waist</th>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Hip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#6B4036]/12">
                    {SIZE_CHART_DATA.map((row) => {
                      const fmt = (val: string) => {
                        if (sizeUnit === "in") return val;
                        const num = parseFloat(val);
                        return `${Math.round(num * 2.54)} cm`;
                      };
                      return (
                        <tr key={row.size} className="hover:bg-[#F8F1E8]">
                          <td className="px-2.5 py-2 font-semibold text-[#9B243D] sm:px-4 sm:py-2.5">
                            {row.size}
                          </td>
                          <td className="px-2.5 py-2 text-[#3B221C] sm:px-4 sm:py-2.5">{fmt(row.bust)}</td>
                          <td className="px-2.5 py-2 text-[#3B221C] sm:px-4 sm:py-2.5">{fmt(row.waist)}</td>
                          <td className="px-2.5 py-2 text-[#3B221C] sm:px-4 sm:py-2.5">{fmt(row.hip)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3">
                <div className="rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-3.5 text-xs">
                  <p className="font-semibold text-[#9B243D]">01. Bust</p>
                  <p className="mt-1 text-[#6B4036]">
                    Measure around the fullest part of your chest with a relaxed tape.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-3.5 text-xs">
                  <p className="font-semibold text-[#9B243D]">02. Waist</p>
                  <p className="mt-1 text-[#6B4036]">
                    Measure around your narrowest natural waistline above the belly button.
                  </p>
                </div>
                <div className="rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-3.5 text-xs">
                  <p className="font-semibold text-[#9B243D]">03. Hip &amp; Ties</p>
                  <p className="mt-1 text-[#6B4036]">
                    Tie-back corsets and elasticated holds flex up to one size up or down.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#E9C96C]/35 p-4 text-xs text-[#3B221C] sm:mt-5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9B243D]" />
                <p>
                  In case you are between sizes, most tie-back Suhi tops and corset dresses feature elasticated holds &amp; adjustable ties — or message us on WhatsApp ({SUHI_BRAND.whatsappDisplay}) for free custom length on prepaid orders!
                </p>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
