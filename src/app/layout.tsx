import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { SearchOverlay } from "@/components/SearchOverlay";
import { ToastBanner } from "@/components/ToastBanner";
import { SUHI_BRAND } from "@/data/brand";
import { getCartUpsellProducts, getSearchIndex } from "@/lib/catalog";

const cormorant = localFont({
  src: [
    { path: "./fonts/cormorantgaramond-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/cormorantgaramond-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/cormorantgaramond-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/cormorantgaramond-normal-700.woff2", weight: "700", style: "normal" },
    { path: "./fonts/cormorantgaramond-italic-400.woff2", weight: "400", style: "italic" },
    { path: "./fonts/cormorantgaramond-italic-600.woff2", weight: "600", style: "italic" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = localFont({
  src: [
    { path: "./fonts/dmsans-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dmsans-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/dmsans-normal-600.woff2", weight: "600", style: "normal" },
    { path: "./fonts/dmsans-normal-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

const caveat = localFont({
  src: [
    { path: "./fonts/caveat-normal-500.woff2", weight: "500", style: "normal" },
    { path: "./fonts/caveat-normal-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "SUHI | Contemporary Indian Fashion — Handcrafted in Jaipur",
    template: "%s | SUHI",
  },
  description:
    "Cute, bold, contemporary Indian womenswear rooted in Jaipur craftsmanship. Hand block printed cottons, soft-boned corsets, Kantha dresses & made-to-order pieces starting ₹890.",
  openGraph: {
    title: "SUHI | A Little Bold. A Lot of Suhi.",
    description:
      "Contemporary Indian fashion rooted in Jaipur craftsmanship. Made by hand, made to order, made to be yours.",
    type: "website",
    locale: "en_IN",
    siteName: "SUHI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SUHI_BRAND.name,
    url: "https://shopsuhi.com",
    email: SUHI_BRAND.email,
    sameAs: [SUHI_BRAND.instagramUrl, SUHI_BRAND.pinterestUrl],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      addressCountry: "IN",
    },
  };

  const upsellProducts = getCartUpsellProducts();
  const searchItems = getSearchIndex();

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://shopsuhi.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.shopify.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://shopsuhi.com" />
        <link rel="dns-prefetch" href="https://cdn.shopify.com" />
      </head>
      <body className="min-h-screen flex flex-col bg-[#F8F1E8] text-[#3B221C] antialiased selection:bg-[#F2C9D0] selection:text-[#3B221C]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <StoreProvider>
          <Navbar />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer />
          <CartDrawer upsellProducts={upsellProducts} />
          <SearchOverlay searchItems={searchItems} />
          <ToastBanner />
        </StoreProvider>
      </body>
    </html>
  );
}
