"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "framer-motion";
import { Play, ShoppingBag, X } from "lucide-react";
import { SUHI_SQUAD_LOOKS, type SquadLook } from "@/data/brand";
import { formatINR, shopifyImg, shopifySrcSet } from "@/lib/format";
import type { SuhiProduct } from "@/types/store";
import { useStore } from "@/context/StoreContext";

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
    <>
    <section className="cv-auto border-t border-rule bg-paper-2 py-14 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[var(--container)] px-3.5 sm:px-6 lg:px-16">
        <div className="mb-8 flex flex-col justify-between gap-4 border-b border-rule pb-6 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display font-semibold tracking-[var(--tracking-display)] text-ink text-3xl sm:text-[length:var(--text-section)]">
              The girls of Suhi
            </h2>
            <p className="mt-2 max-w-[54ch] text-sm text-ink-2 sm:text-base">
              Customers and creators wearing Jaipur pieces on getaways, birthdays, and coffee runs. Tap any frame to watch and shop.
            </p>
          </div>
          <a
            href="https://www.instagram.com/shopsuhi"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center self-start text-sm font-medium text-ink underline underline-offset-4 transition-colors hover:text-accent sm:self-auto"
          >
            Follow @shopsuhi on Instagram
          </a>
        </div>

        <div className="-mx-3.5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-3.5 pb-2 no-scrollbar sm:mx-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-6">
          {SUHI_SQUAD_LOOKS.map((look) => (
            <button
              key={look.id}
              type="button"
              onClick={() => openLookModal(look)}
              className="group flex w-[68vw] max-w-[260px] shrink-0 snap-center flex-col text-left sm:w-auto sm:max-w-none"
            >
              <div className="relative aspect-[3/4.2] w-full overflow-hidden rounded-[var(--radius-card)] suhi-card-edge bg-paper">
                <img
                  src={shopifyImg(look.posterImage, 640)}
                  srcSet={shopifySrcSet(look.posterImage, [360, 540, 760])}
                  sizes="(max-width: 640px) 68vw, 25vw"
                  alt={`${look.customerName} wearing ${look.productTitle}`}
                  width={500}
                  height={700}
                  decoding="async"
                  className="h-full w-full object-cover object-top"
                />
                {look.videoUrl && (
                  <span className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full border border-rule bg-paper-2 text-accent">
                    <Play className="ml-0.5 h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  </span>
                )}
              </div>
              <div className="mt-3 w-full border-t border-rule pt-2.5">
                <p className="text-xs font-medium text-muted">
                  {look.customerName} in {look.location}
                </p>
                <p className="mt-0.5 font-display text-xl leading-tight font-semibold text-ink transition-colors group-hover:text-accent">
                  {look.productTitle}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>

      <AnimatePresence>
        {activeLook && activeProduct && (
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveLook(null)}
            className="fixed inset-0 z-[var(--z-modal)] flex items-end justify-center bg-ink/55 p-0 sm:items-center sm:p-4"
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
              className="relative grid max-h-[88dvh] w-full max-w-3xl grid-cols-1 overflow-y-auto overscroll-contain rounded-t-[var(--radius-sheet)] border border-rule bg-paper pb-[env(safe-area-inset-bottom)] suhi-floating sm:rounded-[var(--radius-sheet)] md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveLook(null)}
                aria-label="Close look modal"
                className="absolute top-3 right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-rule bg-paper-2 text-ink hover:text-accent"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>

              <div className="relative aspect-[3/4] max-h-[42dvh] bg-ink md:col-span-6 md:aspect-auto md:max-h-[min(74dvh,540px)]">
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
                    className="h-full max-h-[42dvh] w-full object-cover md:max-h-[min(74dvh,540px)]"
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
                  <p className="text-xs font-medium text-muted">
                    {activeLook.customerName} in {activeLook.location}
                  </p>
                  <p className="mt-2 text-sm text-ink-2">
                    &ldquo;{activeLook.caption}&rdquo;
                  </p>

                  <div className="mt-4 flex items-center gap-3 rounded-[var(--radius-card)] border border-rule bg-paper-2 p-3 sm:mt-5">
                    <img
                      src={shopifyImg(activeProduct.images[0]?.src ?? "", 240)}
                      alt={activeProduct.title}
                      width={64}
                      height={80}
                      className="h-20 w-16 rounded-[var(--radius-card)] object-cover object-top"
                    />
                    <div className="min-w-0">
                      <Link
                        href={`/products/${activeProduct.handle}`}
                        onClick={() => setActiveLook(null)}
                        className="font-display text-xl font-semibold text-ink hover:text-accent"
                      >
                        {activeProduct.title}
                      </Link>
                      <p className="text-sm font-semibold text-accent num">
                        {formatINR(activeProduct.price)}
                      </p>
                      <p className="line-clamp-2 text-xs text-ink-2">
                        {activeProduct.details.material}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 sm:mt-5">
                    <p className="mb-2 text-xs font-medium text-ink-2">
                      Select size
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
                            className={`min-h-[44px] min-w-[46px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                              selectedSize === sz
                                ? "bg-accent text-accent-ink"
                                : avail
                                ? "border border-edge bg-paper-2 text-ink hover:border-accent"
                                : "bg-paper-3 text-muted line-through"
                            }`}
                          >
                            {sz}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex flex-col gap-2.5 sm:mt-6">
                  <button
                    type="button"
                    onClick={handleModalAdd}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-accent py-3.5 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep num"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Add to bag ({formatINR(activeProduct.price)})
                  </button>
                  <Link
                    href={`/products/${activeProduct.handle}`}
                    onClick={() => setActiveLook(null)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-edge py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent"
                  >
                    View full product details
                  </Link>
                </div>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
