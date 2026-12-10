import React from "react";
import type { Metadata } from "next";
import { getCartUpsellProducts } from "@/lib/catalog";
import { CartView } from "@/components/CartView";

export const metadata: Metadata = {
  title: "Your Bag",
  description: "Review your SUHI shopping bag and proceed to streamlined checkout.",
};

export default function CartPage() {
  return <CartView bestsellers={getCartUpsellProducts()} />;
}
