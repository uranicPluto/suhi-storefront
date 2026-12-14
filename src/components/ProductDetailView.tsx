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
    <div className="mx-auto max-w-[var(--container)] px-3.5 pt-5 pb-24 sm:px-6 sm:py-10 lg:px-16 lg:py-12">
      <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-muted sm:mb-6 sm:gap-2">
        <Link href="/" className="hover:text-accent">Home</Link>
        <span aria-hidden="true">/</span>
        <Link href="/shop" className="hover:text-accent">Shop</Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/collections/${product.category.toLowerCase()}`}
          className="hover:text-accent"
        >
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-ink">{product.title}</span>
      </nav>

      <div className="grid grid-cols-1 gap-7 lg:grid-cols-12 lg:gap-12">
        {/* Left: Swipeable Mobile Gallery & Desktop Zoom Stage */}
        <div className="flex flex-col gap-3 sm:flex-row-reverse lg:col-span-7 lg:flex-row lg:gap-4">
          {product.images.length > 1 && (
            <div className="hidden gap-2.5 overflow-y-auto sm:flex sm:w-20 sm:flex-col">
              {product.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => selectGallerySlide(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`aspect-[3/4] w-full shrink-0 overflow-hidden rounded-[var(--radius-card)] border transition-colors ${
                    idx === activeImageIdx
                      ? "border-accent ring-2 ring-accent/25"
                      : "border-rule opacity-75 hover:opacity-100"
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

          {/* Mobile Touch Swipeable Gallery */}
          <div className="relative sm:hidden">
            <div
              ref={mobileTrackRef}
              onScroll={handleMobileGalleryScroll}
              className="flex snap-x snap-mandatory overflow-x-auto rounded-[var(--radius-sheet)] border border-rule bg-paper-2 no-scrollbar"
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

            {product.badges[0] && (
              <span className="pointer-events-none absolute top-3 left-3 max-w-[calc(100%-5rem)] truncate rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-accent-ink">
                {product.badges[0]}
              </span>
            )}

            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Open full screen zoom"
              className="absolute right-3 bottom-3 flex min-h-[40px] items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-3 py-1.5 text-xs font-medium text-ink"
            >
              <ZoomIn className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Zoom</span>
            </button>

            {product.images.length > 1 && (
              <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-xs font-medium text-accent-ink num">
                {activeImageIdx + 1} / {product.images.length}
              </span>
            )}
          </div>

          {product.images.length > 1 && (
            <div className="flex flex-col items-center gap-2.5 sm:hidden">
              <div className="flex items-center gap-1.5" aria-label="Gallery slide indicators">
                {product.images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => selectGallerySlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2.5 w-2.5 rounded-full transition-colors ${
                      idx === activeImageIdx ? "bg-accent" : "bg-rule"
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
                    className={`aspect-[3/4] w-14 shrink-0 overflow-hidden rounded-[var(--radius-card)] border transition-colors ${
                      idx === activeImageIdx
                        ? "border-accent ring-2 ring-accent/25"
                        : "border-rule opacity-75"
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

          {/* Desktop Primary Stage */}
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
              className="group relative aspect-[3/4] w-full cursor-zoom-in overflow-hidden rounded-[var(--radius-sheet)] suhi-card-edge bg-paper-2"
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
                  className="h-full w-full object-cover object-top transition-transform duration-200"
                />
              )}

              {product.badges[0] && (
                <span className="pointer-events-none absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-ink">
                  {product.badges[0]}
                </span>
              )}

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setZoomOpen(true);
                }}
                aria-label="Open full screen zoom"
                className="absolute right-4 bottom-4 flex min-h-[40px] items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-3.5 py-1.5 text-xs font-medium text-ink"
              >
                <ZoomIn className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Zoom</span>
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
                    className="absolute top-1/2 left-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-rule bg-paper-2 text-ink transition-colors hover:border-accent"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      selectGallerySlide((activeImageIdx + 1) % product.images.length);
                    }}
                    aria-label="Next image"
                    className="absolute top-1/2 right-3 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-rule bg-paper-2 text-ink transition-colors hover:border-accent"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right: Offer & Tailoring Column */}
        <div className="lg:col-span-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-accent">
              Suhi {product.category}
            </span>
            {product.rating !== null && (
              <a
                href="#reviews"
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-rule bg-paper-2 px-3 py-1 text-xs font-medium text-ink num"
              >
                <Star className="h-3.5 w-3.5 fill-butter text-butter" aria-hidden="true" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-ink-2">
                  ({product.reviewCount || product.reviews.length} reviews)
                </span>
              </a>
            )}
          </div>

          <h1 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-[length:var(--text-display-s)]">
            {product.title}
          </h1>

          <div className="mt-3 flex flex-wrap items-baseline gap-2.5 sm:gap-3 num">
            <span className="text-2xl font-bold text-ink">
              {formatINR(displayPrice)}
            </span>
            {displayCompare && displayCompare > displayPrice && (
              <>
                <span className="text-base text-muted line-through">
                  {formatINR(displayCompare)}
                </span>
                <span className="rounded-full bg-blush px-2.5 py-0.5 text-xs font-semibold text-accent">
                  Save {Math.round(((displayCompare - displayPrice) / displayCompare) * 100)}%
                </span>
              </>
            )}
            <span className="text-xs text-muted">
              Inclusive of all taxes
            </span>
          </div>

          {siblingColorways.length > 1 && (
            <div className="mt-5 border-t border-rule pt-4 sm:mt-6 sm:pt-5">
              <p className="mb-2.5 text-xs font-medium text-ink-2">
                Colour: <span className="font-semibold text-ink">{product.color.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {siblingColorways.map((sib) => {
                  const isCurrent = sib.handle === product.handle;
                  return (
                    <Link
                      key={sib.handle}
                      href={`/products/${sib.handle}`}
                      className={`inline-flex min-h-[40px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                        isCurrent
                          ? "border-accent bg-blush/50 text-ink"
                          : "border-edge bg-paper-2 text-ink-2 hover:border-accent"
                      }`}
                    >
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-edge"
                        style={{ backgroundColor: sib.color.hex }}
                        aria-hidden="true"
                      />
                      {sib.color.name}
                    </Link>
                  );
                })}
              </div>
            </div>
          )}

          {secondaryOption && (
            <div className="mt-5 border-t border-rule pt-4 sm:mt-6 sm:pt-5">
              <p className="mb-2.5 text-xs font-medium text-ink-2">
                {secondaryOption.name}:{" "}
                <span className="font-semibold text-ink">{selectedSecondary}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {secondaryOption.values.map((val) => {
                  const active = selectedSecondary === val;
                  return (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSelectedSecondary(val)}
                      className={`min-h-[44px] rounded-full px-4 py-2 text-xs font-medium capitalize transition-colors ${
                        active
                          ? "bg-ink text-accent-ink"
                          : "border border-edge bg-paper-2 text-ink hover:border-accent"
                      }`}
                    >
                      {val}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {sizeOption && (
            <div className="mt-5 border-t border-rule pt-4 sm:mt-6 sm:pt-5">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium text-ink-2">
                  Select size: <span className="font-semibold text-ink">{selectedSize}</span>
                </p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-1 text-xs font-medium text-accent underline underline-offset-4 hover:text-accent-deep"
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Size guide &amp; fit</span>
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
                      className={`min-h-[44px] min-w-[50px] rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                        active
                          ? "bg-accent text-accent-ink"
                          : available
                          ? "border border-edge bg-paper-2 text-ink hover:border-accent"
                          : "border border-rule bg-paper-3 text-muted line-through"
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>

              {product.details.modelNote && (
                <p className="mt-2.5 text-xs text-ink-2">
                  {product.details.modelNote}
                </p>
              )}
            </div>
          )}

          <div ref={ctaRef} className="mt-6 space-y-3 sm:mt-7">
            <div className="flex gap-2.5">
              <button
                type="button"
                disabled={!activeVariant?.available}
                onClick={handleAddToBag}
                className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full bg-accent py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep num"
              >
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span>
                  {activeVariant?.available
                    ? `Add to bag (${formatINR(displayPrice)})`
                    : "Currently sold out"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.handle, product.title)}
                aria-label="Toggle wishlist"
                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  wishlisted
                    ? "border-accent bg-blush text-accent"
                    : "border-edge bg-paper-2 text-ink hover:border-accent hover:text-accent"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} aria-hidden="true" />
              </button>
            </div>

            {activeVariant?.available && (
              <button
                type="button"
                onClick={handleBuyNow}
                className="min-h-[46px] w-full whitespace-nowrap rounded-full border border-edge bg-paper-2 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Express buy now
              </button>
            )}
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 rounded-[var(--radius-card)] border border-rule bg-paper-2 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-ink">
                  Made to order in Jaipur
                </p>
                <p className="text-xs text-ink-2">
                  Handcrafted by trusted tailors. Free custom length on prepaid orders.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Truck className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-ink">
                  Free shipping above ₹1,499
                </p>
                <p className="text-xs text-ink-2">
                  Delivered in 7 to 12 business days, express option available.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 divide-y divide-rule border-y border-rule">
            <div>
              <button
                type="button"
                aria-expanded={openAccordion === "fit"}
                onClick={() => setOpenAccordion(openAccordion === "fit" ? "" : "fit")}
                className="flex min-h-[48px] w-full items-center justify-between py-3.5 text-left text-sm font-medium text-ink"
              >
                <span className="whitespace-nowrap">Fit &amp; length</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openAccordion === "fit" ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openAccordion === "fit" && (
                <div className="space-y-2 pb-4 text-sm leading-relaxed text-ink-2">
                  {product.details.fitDetail && <p>{product.details.fitDetail}</p>}
                  {product.details.length && (
                    <p>
                      <strong className="text-ink">Garment length:</strong>{" "}
                      {product.details.length}
                    </p>
                  )}
                  <p className="rounded-[var(--radius-card)] bg-blush/45 px-3 py-2 text-xs text-ink">
                    Need custom length? Share your Order ID on{" "}
                    <a
                      href={SUHI_BRAND.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold text-accent underline"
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
                className="flex min-h-[48px] w-full items-center justify-between py-3.5 text-left text-sm font-medium text-ink"
              >
                <span>Fabric, print &amp; care</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openAccordion === "fabric" ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openAccordion === "fabric" && (
                <div className="space-y-2 pb-4 text-sm leading-relaxed text-ink-2">
                  {product.details.material && (
                    <p>
                      <strong className="text-ink">Material:</strong>{" "}
                      {product.details.material}
                    </p>
                  )}
                  {product.details.print && (
                    <p>
                      <strong className="text-ink">Craft / print:</strong>{" "}
                      {product.details.print}
                    </p>
                  )}
                  <p>
                    <strong className="text-ink">Wash care:</strong>{" "}
                    {product.details.care}
                  </p>
                  {product.details.craftNote && (
                    <p className="text-xs italic text-accent">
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
                className="flex min-h-[48px] w-full items-center justify-between py-3.5 text-left text-sm font-medium text-ink"
              >
                <span className="whitespace-nowrap">Delivery &amp; returns</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openAccordion === "delivery" ? "rotate-180 text-accent" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openAccordion === "delivery" && (
                <div className="space-y-2 pb-4 text-sm leading-relaxed text-ink-2">
                  <p>
                    <strong className="text-ink">Standard delivery:</strong>{" "}
                    7 to 12 business days across India (free above ₹1,499).
                  </p>
                  <p>
                    <strong className="text-ink">Express shipping:</strong>{" "}
                    1 to 3 business days after 24 to 48 hour dispatch. Select at checkout or message us on WhatsApp.
                  </p>
                  <p>
                    <strong className="text-ink">Exchanges &amp; store credit:</strong>{" "}
                    Raise a request on WhatsApp within 3 days of delivery. Size exchanges carry a ₹100 re-delivery fee; returns issue store credit valid for 2 months.{" "}
                    <Link href="/policies/returns" className="text-accent underline">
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

      {/* Customer Reviews & Styling */}
      <section
        id="reviews"
        className="mt-12 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-5 sm:mt-16 sm:p-10"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
              {product.reviews.length > 0
                ? `Reviewed by ${product.reviewCount} verified Suhi buyers`
                : "Handcrafted and quality checked in Jaipur"}
            </h2>

            {product.reviews.length > 0 ? (
              <div className="mt-5 space-y-4">
                {product.reviews.map((rev, idx) => (
                  <div
                    key={idx}
                    className="rounded-[var(--radius-card)] border border-rule bg-paper p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rev.rating }).map((_, s) => (
                          <Star
                            key={s}
                            className="h-3.5 w-3.5 fill-butter text-butter"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-2">
                        <ShieldCheck className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>Verified buyer</span>
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink">
                      &ldquo;{rev.body}&rdquo;
                    </p>
                    <p className="mt-2 text-xs font-semibold text-ink-2">
                      By {rev.author}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-[var(--radius-card)] border border-rule bg-paper p-5 text-sm text-ink-2">
                <p>
                  Every {product.title} is cut and sewn to order by Priyanshi&rsquo;s Jaipur tailoring team using double-lined cotton or hand-dyed rayon.
                </p>
                <a
                  href={SUHI_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-accent underline underline-offset-4"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ask our stylists about sizing or custom length</span>
                </a>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <h3 className="font-display text-2xl font-semibold text-ink">
              How customers wear Suhi
            </h3>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {displaySquad.slice(0, 4).map((look) => (
                <Link
                  key={look.id}
                  href={`/products/${look.productHandle}`}
                  className="group flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-rule bg-paper"
                >
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <img
                      src={shopifyImg(look.posterImage, 540)}
                      alt={`${look.customerName} styling ${look.productTitle}`}
                      width={320}
                      height={426}
                      decoding="async"
                      className="h-full w-full object-cover object-top"
                    />
                  </div>
                  <div className="border-t border-rule p-2.5">
                    <p className="text-xs font-semibold text-accent">
                      {look.customerName}
                    </p>
                    <p className="text-xs text-ink-2">{look.location}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-12 sm:mt-16">
        <div className="mb-6 flex items-end justify-between gap-2 border-b border-rule pb-4 sm:mb-8">
          <h2 className="font-display text-3xl font-semibold text-ink sm:text-4xl">
            You may also like
          </h2>
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-medium text-accent underline underline-offset-4 hover:text-accent-deep"
          >
            Shop all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>

      <AnimatePresence>
        {showStickyBar && activeVariant?.available && (
          <m.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 bottom-0 z-[var(--z-sticky)] border-t border-rule bg-paper-2 px-3.5 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] suhi-floating md:hidden"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-display text-base font-semibold text-ink sm:text-lg">
                  {product.title}
                </p>
                <p className="text-xs text-ink-2 num">
                  Size {selectedSize},{" "}
                  <strong className="text-accent">{formatINR(displayPrice)}</strong>
                </p>
              </div>
              <button
                type="button"
                onClick={handleAddToBag}
                className="min-h-[44px] shrink-0 whitespace-nowrap rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink hover:bg-accent-deep"
              >
                Add to bag
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>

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
            className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-ink/90 p-4"
          >
            <button
              type="button"
              onClick={() => setZoomOpen(false)}
              aria-label="Close zoom modal"
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-paper-2 text-ink suhi-floating"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={shopifyImg(currentImg.src, 1800)}
              alt={product.title}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[86dvh] max-w-full rounded-[var(--radius-sheet)] object-contain suhi-floating"
            />
          </m.div>
        )}
      </AnimatePresence>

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
            className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center bg-ink/55 p-0 sm:items-center sm:p-4"
          >
            <m.div
              initial={{ scale: 0.96, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.96, y: 24, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-[var(--radius-sheet)] border border-rule bg-paper p-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] suhi-floating sm:rounded-[var(--radius-sheet)] sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rule pb-3.5">
                <h3 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
                  Body measurements ({sizeUnit === "in" ? "Inches" : "CM"})
                </h3>
                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-full border border-edge bg-paper-2 p-0.5 text-xs">
                    <button
                      type="button"
                      aria-pressed={sizeUnit === "in"}
                      onClick={() => setSizeUnit("in")}
                      className={`min-h-[38px] min-w-[44px] rounded-full px-3 py-1 ${
                        sizeUnit === "in"
                          ? "bg-accent font-semibold text-accent-ink"
                          : "bg-transparent font-medium text-ink-2 hover:text-ink"
                      }`}
                    >
                      IN
                    </button>
                    <button
                      type="button"
                      aria-pressed={sizeUnit === "cm"}
                      onClick={() => setSizeUnit("cm")}
                      className={`min-h-[38px] min-w-[44px] rounded-full px-3 py-1 ${
                        sizeUnit === "cm"
                          ? "bg-accent font-semibold text-accent-ink"
                          : "bg-transparent font-medium text-ink-2 hover:text-ink"
                      }`}
                    >
                      CM
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSizeGuideOpen(false)}
                    aria-label="Close size guide"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-edge bg-paper-2 text-ink"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-4 overflow-x-auto border-y border-rule">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="bg-blush/45 text-xs font-semibold text-ink">
                    <tr>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Size</th>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Bust</th>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Waist</th>
                      <th className="px-2.5 py-2.5 sm:px-4 sm:py-3">Hip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-rule">
                    {SIZE_CHART_DATA.map((row) => {
                      const fmt = (val: string) => {
                        if (sizeUnit === "in") return val;
                        const numVal = parseFloat(val);
                        return `${Math.round(numVal * 2.54)} cm`;
                      };
                      return (
                        <tr key={row.size} className="hover:bg-paper-2 num">
                          <td className="px-2.5 py-2 font-semibold text-accent sm:px-4 sm:py-2.5">
                            {row.size}
                          </td>
                          <td className="px-2.5 py-2 text-ink sm:px-4 sm:py-2.5">{fmt(row.bust)}</td>
                          <td className="px-2.5 py-2 text-ink sm:px-4 sm:py-2.5">{fmt(row.waist)}</td>
                          <td className="px-2.5 py-2 text-ink sm:px-4 sm:py-2.5">{fmt(row.hip)}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:mt-5 sm:grid-cols-3 sm:gap-3">
                <div className="rounded-[var(--radius-card)] border border-rule bg-paper-2 p-3.5 text-xs">
                  <p className="font-semibold text-accent">1. Bust</p>
                  <p className="mt-1 text-ink-2">
                    Measure around the fullest part of your chest with a relaxed tape.
                  </p>
                </div>
                <div className="rounded-[var(--radius-card)] border border-rule bg-paper-2 p-3.5 text-xs">
                  <p className="font-semibold text-accent">2. Waist</p>
                  <p className="mt-1 text-ink-2">
                    Measure around your narrowest natural waistline above the belly button.
                  </p>
                </div>
                <div className="rounded-[var(--radius-card)] border border-rule bg-paper-2 p-3.5 text-xs">
                  <p className="font-semibold text-accent">3. Hip &amp; ties</p>
                  <p className="mt-1 text-ink-2">
                    Tie-back corsets and elasticated holds flex up to one size up or down.
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-[var(--radius-card)] bg-butter/40 p-4 text-xs text-ink sm:mt-5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <p>
                  If you are between sizes, most tie-back Suhi tops and corset dresses feature adjustable ties, or message us on WhatsApp ({SUHI_BRAND.whatsappDisplay}) for free custom length on prepaid orders.
                </p>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  );
}
