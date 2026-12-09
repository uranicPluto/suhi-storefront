import type { MetadataRoute } from "next";
import { ALL_COLLECTIONS, ALL_PRODUCTS } from "@/lib/catalog";

const BASE_URL = "https://shopsuhi.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/shop",
    "/tops",
    "/dresses",
    "/skirts",
    "/co-ords",
    "/new-in",
    "/about",
    "/contact",
    "/cart",
    "/checkout",
    "/policies",
    "/policies/shipping",
    "/policies/returns",
    "/policies/privacy",
    "/policies/terms",
  ].map((route) => ({
    url: `${BASE_URL}${route}`,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const collectionRoutes = ALL_COLLECTIONS.map((c) => ({
    url: `${BASE_URL}/collections/${c.handle}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const productRoutes = ALL_PRODUCTS.map((p) => ({
    url: `${BASE_URL}/products/${p.handle}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  return [...staticRoutes, ...collectionRoutes, ...productRoutes];
}
