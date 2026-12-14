"use client";

import React from "react";
import { AnimatePresence, m } from "framer-motion";
import { Check } from "lucide-react";
import { useStore } from "@/context/StoreContext";

export function ToastBanner() {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <m.div
          initial={{ opacity: 0, y: -10, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -8, scale: 0.96 }}
          role="status"
          aria-live="polite"
          className="pointer-events-none fixed top-3 left-1/2 z-[var(--z-toast)] flex max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-2 rounded-full border border-rule bg-ink px-4 py-2 text-xs font-medium text-accent-ink suhi-floating sm:top-auto sm:bottom-6 sm:px-5 sm:py-2.5"
        >
          <Check className="h-3.5 w-3.5 shrink-0 text-butter" aria-hidden="true" />
          <span className="truncate">{toastMessage}</span>
        </m.div>
      )}
    </AnimatePresence>
  );
}
