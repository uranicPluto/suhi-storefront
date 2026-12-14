"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUpRight, Heart, Play, ShoppingBag, X } from "lucide-react";
import { SUHI_SQUAD_LOOKS, type SquadLook } from "@/data/brand";
import { formatINR, shopifyImg, shopifySrcSet } from "@/lib/format";
import type { SuhiProduct } from "@/types/store";
import { useStore } from "@/context/StoreContext";
import { StarBurst } from "@/components/Motifs";

export function SuhiSquadSection({
  squadProducts,
}: {
  squadProducts: SuhiProduct[];
}) {
  const [activeLook, setActiveLook] = useState<SquadLook | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>("S");
  const { addToCart } = useStore();

  useEffect(() => {
    if (!activeLook) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveLook(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeLook]);

  const findProduct = (handle: string) =>
    squadProducts.find((p) => p.handle === handle);

  const activeProduct = activeLook ? findProduct(activeLook.productHandle) : undefined;

  const openLookModal = (look: SquadLook) => {
    setActiveLook(look);
    const prod = findProduct(look.productHandle);
    const firstAvail = prod?.variants.find((v) => v.available)?.option1 ?? "S";
    setSelectedSize(firstAvail);
  };

  const handleModalAdd = () => {
    if (!activeProduct) return;
    const variant =
      activeProduct.variants.find(
        (v) => v.option1 === selectedSize && v.available
      ) ??
      activeProduct.variants.find((v) => v.available) ??
      activeProduct.variants[0];
    if (variant) {
      addToCart(activeProduct, variant, 1, true);
      setActiveLook(null);
    }
  };

  return (
    <section className="cv-auto border-t border-[#6B4036]/12 bg-[#FDF9F4] py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-3.5 sm:px-6 lg:px-8">
        <div className="mb-7 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
              <Heart className="h-3.5 w-3.5 fill-current" />
              <span className="editorial-label">SEEN ON YOU · #SUHISQUAD</span>
            </div>
            <h2 className="font-editorial text-3xl font-semibold tracking-tight text-[#3B221C] sm:text-5xl">
              THE GIRLS OF SUHI ♡
            </h2>
            <p className="mt-1.5 text-xs leading-relaxed text-[#6B4036] sm:text-base">
              Real customers &amp; creators styling their favourite pieces from Goa getaways to Jaipur evenings. Tap any look to watch &amp; shop.
            </p>
          </div>
          <a
            href="https://www.instagram.com/shopsuhi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 self-start rounded-full border border-[#6B4036]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition-colors hover:border-[#9B243D] hover:bg-[#F2C9D0]/40 sm:self-auto"
          >
            Tag @shopsuhi <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Swipeable gallery on mobile -> 4-col grid on sm+ */}
        <div className="-mx-3.5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-3.5 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-5">
          {SUHI_SQUAD_LOOKS.map((look) => (
            <button
              key={look.id}
              type="button"
              onClick={() => openLookModal(look)}
              className="group relative aspect-[3/4.2] w-[68vw] max-w-[260px] shrink-0 snap-center overflow-hidden rounded-2xl border border-[#6B4036]/12 bg-white text-left sm:w-auto sm:max-w-none suhi-card-shadow"
            >
              <img
                src={shopifyImg(look.posterImage, 640)}
                srcSet={shopifySrcSet(look.posterImage, [360, 540, 760])}
                sizes="(max-width: 640px) 68vw, 25vw"
                alt={`${look.customerName} wearing ${look.productTitle}`}
                width={500}
                height={700}
                decoding="async"
                className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3B221C]/75 via-[#3B221C]/10 to-transparent" />

              {look.videoUrl && (
                <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F1E8]/92 text-[#9B243D] shadow-sm transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
                </span>
              )}

              <div className="absolute inset-x-3 bottom-3 text-[#F8F1E8]">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#E9C96C]">
                  {look.location}
                </p>
                <p className="mt-0.5 font-editorial text-xl leading-tight font-medium">
                  {look.productTitle}
                </p>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-[#F2C9D0]">
                  Shop {look.customerName}&rsquo;s look <ArrowUpRight className="h-3 w-3" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Shop Their Look Reel Modal */}
      <AnimatePresence>
        {activeLook && activeProduct && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveLook(null)}
            className="fixed inset-0 z-50 flex items-end justify-center bg-[#3B221C]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          >
            <m.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeLook.customerName} wearing ${activeLook.productTitle}`}
              initial={{ opacity: 0, scale: 0.96, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92vh] w-full max-w-3xl grid-cols-1 overflow-y-auto overscroll-contain rounded-t-3xl border border-[#6B4036]/15 bg-[#F8F1E8] pb-[env(safe-area-inset-bottom)] shadow-2xl sm:rounded-3xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveLook(null)}
                aria-label="Close look modal"
                className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-[#F8F1E8]/94 text-[#3B221C] shadow-sm hover:bg-white hover:text-[#9B243D]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative aspect-[3/4] max-h-[45vh] bg-black md:col-span-6 md:aspect-auto md:max-h-none">
                {activeLook.videoUrl ? (
                  <video
                    src={activeLook.videoUrl}
                    poster={shopifyImg(activeLook.posterImage, 720)}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="none"
                    className="h-full max-h-[45vh] w-full object-cover md:max-h-[75vh]"
                  />
                ) : (
                  <img
                    src={shopifyImg(activeLook.posterImage, 720)}
                    alt={activeLook.productTitle}
                    className="h-full w-full object-cover object-top"
                  />
                )}
              </div>

              <div className="flex flex-col justify-between p-5 sm:p-6 md:col-span-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[#9B243D]">
                    <StarBurst className="h-3.5 w-3.5" />
                    <span className="editorial-label">
                      {activeLook.customerName} · {activeLook.location}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#6B4036]">
                    &ldquo;{activeLook.caption}&rdquo;
                  </p>

                  <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#6B4036]/12 bg-[#FDF9F4] p-3 sm:mt-5">
                    <img
                      src={shopifyImg(activeProduct.images[0]?.src ?? "", 240)}
                      alt={activeProduct.title}
                      width={64}
                      height={80}
                      className="h-20 w-16 rounded-xl object-cover object-top"
                    />
                    <div className="min-w-0">
                      <Link
                        href={`/products/${activeProduct.handle}`}
                        onClick={() => setActiveLook(null)}
                        className="font-editorial text-xl font-semibold text-[#3B221C] hover:text-[#9B243D]"
                      >
                        {activeProduct.title}
                      </Link>
                      <p className="text-sm font-semibold text-[#9B243D]">
                        {formatINR(activeProduct.price)}
                      </p>
                      <p className="line-clamp-2 text-[11px] text-[#6B4036]/80">
                        {activeProduct.details.material}
                      </p>
                    </div>
                  </div>

                  {/* Size selector */}
                  <div className="mt-4 sm:mt-5">
                    <p className="editorial-label mb-2 text-[#6B4036]">
                      Select Size
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {(activeProduct.options.find((o) => o.name.toLowerCase() === "size")?.values ?? []).map((sz) => {
                        const avail = activeProduct.variants.some(
                          (v) => v.option1 === sz && v.available
                        );
                        return (
                          <button
                            key={sz}
                            type="button"
                            disabled={!avail}
                            onClick={() => setSelectedSize(sz)}
                            className={`min-h-[44px] min-w-[46px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                              selectedSize === sz
                                ? "bg-[#9B243D] text-white"
                                : avail
                                ? "border border-[#6B4036]/20 bg-[#FDF9F4] text-[#3B221C] hover:border-[#9B243D]"
                                : "cursor-not-allowed bg-[#F8F1E8] text-[#6B4036]/35 line-through"
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2 sm:mt-6">
                  <button
                    type="button"
                    onClick={handleModalAdd}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#9B243D] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F1E8] transition-colors hover:bg-[#7B1A2F]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    Add to Bag — {formatINR(activeProduct.price)}
                  </button>
                  <Link
                    href={`/products/${activeProduct.handle}`}
                    onClick={() => setActiveLook(null)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-[#6B4036]/20 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] transition-colors hover:bg-[#F2C9D0]/35"
                  >
                    View Full Product Details ↗
                  </Link>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  );
}
