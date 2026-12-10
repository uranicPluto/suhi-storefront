import React from "react";
import type { Metadata } from "next";
import { ALL_PRODUCTS } from "@/lib/catalog";
import { AccountView } from "@/components/AccountView";

export const metadata: Metadata = {
  title: "Wishlist & Orders",
  description: "View your saved SUHI favourites and recent orders.",
};

export default function AccountPage() {
  return <AccountView products={ALL_PRODUCTS} />;
}
