"use client";

import {
  LazyMotion,
  domAnimation,
} from "framer-motion";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import type { CartItem, DemoOrder, SuhiProduct, SuhiVariant } from "@/types/store";
import { SUHI_BRAND } from "@/data/brand";

interface PersistedState {
  cart: CartItem[];
  wishlist: string[];
  orders: DemoOrder[];
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  subtotal: number;
  freeShippingRemaining: number;
  freeShippingProgress: number;
  wishlist: string[];
  orders: DemoOrder[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toastMessage: string | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  addToCart: (product: SuhiProduct, variant: SuhiVariant, quantity?: number, openDrawer?: boolean) => void;
  updateQuantity: (key: string, quantity: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;
  toggleWishlist: (handle: string, title?: string) => void;
  isWishlisted: (handle: string) => boolean;
  recordOrder: (order: DemoOrder) => void;
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEY = "suhi_store_state_v1";
const SERVER_SNAPSHOT: PersistedState = { cart: [], wishlist: [], orders: [] };
let cachedClientSnapshot: PersistedState | null = null;
const listeners = new Set<() => void>();

function readStorage(): PersistedState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (cachedClientSnapshot) return cachedClientSnapshot;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      cachedClientSnapshot = {
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        wishlist: Array.isArray(parsed.wishlist) ? parsed.wishlist : [],
        orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      };
      return cachedClientSnapshot;
    }
  } catch {
    // Ignore storage errors
  }
  cachedClientSnapshot = SERVER_SNAPSHOT;
  return cachedClientSnapshot;
}

function updateStorage(updater: (prev: PersistedState) => PersistedState) {
  const prev = readStorage();
  const next = updater(prev);
  cachedClientSnapshot = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }
  listeners.forEach((cb) => cb());
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedClientSnapshot = null;
      callback();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    listeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const state = useSyncExternalStore(
    subscribe,
    readStorage,
    () => SERVER_SNAPSHOT
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2800);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const addToCart = useCallback(
    (product: SuhiProduct, variant: SuhiVariant, quantity = 1, openDrawer = true) => {
      if (!variant.available) {
        showToast("This size is currently sold out");
        return;
      }
      const key = `${product.id}-${variant.id}`;
      updateStorage((prev) => {
        const existing = prev.cart.find((item) => item.key === key);
        const nextCart = existing
          ? prev.cart.map((item) =>
              item.key === key ? { ...item, quantity: item.quantity + quantity } : item
            )
          : [
              ...prev.cart,
              {
                key,
                productId: product.id,
                handle: product.handle,
                title: product.title,
                image: product.images[0]?.src ?? "",
                variantId: variant.id,
                variantTitle: variant.title,
                size: variant.option1 ?? "S",
                secondaryOption: variant.option2 ?? null,
                price: variant.price,
                compareAtPrice: variant.compareAtPrice,
                quantity,
              },
            ];
        return { ...prev, cart: nextCart };
      });
      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`${product.title} added to your bag ♡`);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, quantity: number) => {
    updateStorage((prev) => ({
      ...prev,
      cart:
        quantity <= 0
          ? prev.cart.filter((item) => item.key !== key)
          : prev.cart.map((item) =>
              item.key === key ? { ...item, quantity } : item
            ),
    }));
  }, []);

  const removeFromCart = useCallback((key: string) => {
    updateStorage((prev) => ({
      ...prev,
      cart: prev.cart.filter((item) => item.key !== key),
    }));
  }, []);

  const clearCart = useCallback(() => {
    updateStorage((prev) => ({ ...prev, cart: [] }));
  }, []);

  const toggleWishlist = useCallback(
    (handle: string, title?: string) => {
      const exists = readStorage().wishlist.includes(handle);
      updateStorage((prev) => ({
        ...prev,
        wishlist: exists
          ? prev.wishlist.filter((h) => h !== handle)
          : [...prev.wishlist, handle],
      }));
      if (exists) {
        showToast(title ? `Removed ${title} from saved ♡` : "Removed from saved");
      } else {
        showToast(title ? `Saved ${title} to your Suhi wishlist ♡` : "Saved to wishlist ♡");
      }
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (handle: string) => state.wishlist.includes(handle),
    [state.wishlist]
  );

  const recordOrder = useCallback((order: DemoOrder) => {
    updateStorage((prev) => ({
      ...prev,
      orders: [order, ...prev.orders],
      cart: [],
    }));
  }, []);

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  const subtotal = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.cart]
  );

  const freeShippingRemaining = Math.max(0, SUHI_BRAND.freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / SUHI_BRAND.freeShippingThreshold) * 100)
  );

  return (
    <LazyMotion features={domAnimation} strict>
      <StoreContext.Provider
        value={{
          cart: state.cart,
          cartCount,
          subtotal,
          freeShippingRemaining,
          freeShippingProgress,
          wishlist: state.wishlist,
          orders: state.orders,
          isCartOpen,
          isSearchOpen,
          toastMessage,
          setIsCartOpen,
          setIsSearchOpen,
          addToCart,
          updateQuantity,
          removeFromCart,
          clearCart,
          toggleWishlist,
          isWishlisted,
          recordOrder,
          showToast,
        }}
      >
        {children}
      </StoreContext.Provider>
    </LazyMotion>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside StoreProvider");
  return ctx;
}
