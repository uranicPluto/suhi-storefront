"use client";

import React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useStore } from "@/context/StoreContext";
import { StarBurst } from "@/components/Motifs";

export function ToastBanner() {
  const { toastMessage } = useStore();

  return (
    <AnimatePresence>
      {toastMessage && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.96 }}
          className="fixed bottom-6 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 rounded-full border border-[#6B4036]/20 bg-[#3B221C] px-5 py-2.5 text-xs font-medium tracking-wide text-[#F8F1E8] shadow-xl"
        >
          <StarBurst className="h-3.5 w-3.5 text-[#E9C96C]" />
          <span>{toastMessage}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
