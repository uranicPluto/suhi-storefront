import rawData from "@/data/suhi-data.json";
import { SUHI_SQUAD_LOOKS } from "@/data/brand";
import { formatINR } from "@/lib/format";
import type {
  CategoryName,
  ColorSwatch,
  LiteSearchItem,
  ParsedProductDetails,
  SuhiCollection,
  SuhiProduct,
  SuhiProductImage,
  SuhiProductOption,
  SuhiReview,
  SuhiVariant,
} from "@/types/store";

function toArray<T>(val: T | T[] | null | undefined): T[] {
  if (!val) return [];
  return Array.isArray(val) ? val : [val];
}

function decodeHtml(str: string): string {
  return str
    .replace(/&amp;/g, "&")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\u00a0/g, " ");
}

function stripTags(html: string): string[] {
  const withBreaks = html
    .replace(/<\/(p|div|li|br|h\d)>/gi, "\n")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, " ");
  return decodeHtml(withBreaks)
    .split("\n")
    .map((line) => line.replace(/\s+/g, " ").trim())
    .filter(Boolean);
}

function parseDetails(bodyHtml: string): ParsedProductDetails {
  const lines = stripTags(bodyHtml || "");
  let modelNote: string | null = null;
  let material: string | null = null;
  let print: string | null = null;
  let fitDetail: string | null = null;
  let length: string | null = null;
  let care = "Hand wash separately in cold water and dry in shade.";
  let customNote: string | null = null;
  let craftNote: string | null = null;
  const fallbackExtras: string[] = [];

  for (const line of lines) {
    const lower = line.toLowerCase();
    if (/^(the\s+)?model\s+is\s+(wearing|size)/i.test(line)) {
      modelNote = line;
    } else if (/^material\s*[:\-–]/i.test(line)) {
      material = line.replace(/^material\s*[:\-–]\s*/i, "").trim();
    } else if (/^dress\s+material\s*[:\-–]/i.test(line)) {
      material = line.replace(/^dress\s+material\s*[:\-–]\s*/i, "").trim();
    } else if (/^print\s*[:\-–]/i.test(line)) {
      print = line.replace(/^print\s*[:\-–]\s*/i, "").trim();
    } else if (/^details?\s*[:\-–]/i.test(line)) {
      fitDetail = line.replace(/^details?\s*[:\-–]\s*/i, "").trim();
    } else if (/^length\s*[:\-–]/i.test(line)) {
      length = line.replace(/^length\s*[:\-–]\s*/i, "").trim();
    } else if (/^care\s*[:\-–]/i.test(line)) {
      care = line.replace(/^care\s*[:\-–]\s*/i, "").trim();
    } else if (/^for\s+custom\s+length|^customization\s+available/i.test(line)) {
      customNote = line;
    } else if (/^note\s*[:\-–]/i.test(line)) {
      const cleaned = line.replace(/^note\s*[:\-–]\s*/i, "").trim();
      if (lower.includes("prepaid") || lower.includes("custom")) {
        customNote = customNote ? `${customNote} ${cleaned}` : cleaned;
      } else {
        craftNote = cleaned;
      }
    } else if (!/^incase unsure/i.test(line)) {
      fallbackExtras.push(line);
    } else {
      fitDetail = fitDetail ? `${fitDetail} (${line})` : line;
    }
  }

  if (!fitDetail && fallbackExtras.length > 0) {
    fitDetail = fallbackExtras.join(" ");
  }
  if (!material) {
    material = "Breathable cotton / artisan-dyed fabric with soft cotton lining.";
  }

  return {
    modelNote,
    material,
    print,
    fitDetail,
    length,
    care,
    customNote,
    craftNote,
  };
}

function resolveCategory(handle: string, collections: string[]): CategoryName {
  if (handle === "desert-rose-skort") return "Skirts";
  if (handle === "desert-rose-set-padded" || collections.includes("co-ords")) {
    return "Co-ords";
  }
  if (collections.includes("dresses") || handle.includes("dress")) {
    return "Dresses";
  }
  return "Tops";
}

function resolveColor(handle: string, title: string): ColorSwatch {
  const key = `${handle} ${title}`.toLowerCase();
  if (key.includes("black") || key.includes("midnight")) {
    return { name: "Black", hex: "#231B19" };
  }
  if (key.includes("navy")) {
    return { name: "Navy Blue", hex: "#24344D" };
  }
  if (key.includes("stormy blue") || key.includes("blue")) {
    return { name: "Blue", hex: "#4D7396" };
  }
  if (key.includes("white") || key.includes("pearl")) {
    return { name: "White", hex: "#F7F4EF" };
  }
  if (key.includes("vanilla")) {
    return { name: "Cream", hex: "#EDE2CE" };
  }
  if (key.includes("desert rose")) {
    return { name: "Blush Beige", hex: "#DFC0B6" };
  }
  if (key.includes("jamun")) {
    return { name: "Jamun Berry", hex: "#63264A" };
  }
  if (key.includes("flamingo")) {
    return { name: "Flamingo Pink", hex: "#EC7A91" };
  }
  if (key.includes("rose pink") || key.includes("pink")) {
    return { name: "Pink", hex: "#E7A1B0" };
  }
  if (key.includes("mustard")) {
    return { name: "Mustard", hex: "#D4A338" };
  }
  if (key.includes("gold")) {
    return { name: "Gold", hex: "#C89D54" };
  }
  if (key.includes("olive")) {
    return { name: "Olive", hex: "#6D7344" };
  }
  if (key.includes("orange") || key.includes("orng")) {
    return { name: "Orange", hex: "#D96A3B" };
  }
  if (key.includes("gray") || key.includes("grey")) {
    return { name: "Slate Gray", hex: "#8B8E93" };
  }
  if (key.includes("brown")) {
    return { name: "Chocolate Brown", hex: "#6B4036" };
  }
  return { name: "Earth & Maroon", hex: "#9B243D" };
}

const SIBLING_GROUPS: Record<string, string> = {
  "black-current-dress": "current-dress",
  "blue-current-dress": "current-dress",
  "side-tie-dress-white": "wildflower-dress",
  "side-tie-dress-black": "wildflower-dress",
  "white-pearl-corset": "classic-corset",
  "black-midnight-corset": "classic-corset",
  "brown-rohi-kurta-top": "rohi-kurta",
  "white-rohi-kurta-top": "rohi-kurta",
  "olive-rohi-kurta-top": "rohi-kurta",
  "brown-rutvi-backless-top": "rutvi-backless",
  "navy-amara-top": "rutvi-backless",
  "gold-amara-top": "rutvi-backless",
  "brown-aru-corset-top": "aru-corset",
  "brown-aru-corset-top-copy": "aru-corset",
  "brown-vajra-top": "vajra-top",
  "olive-vajra-top": "vajra-top",
  "gold-vajra-top-1": "vajra-top",
  "mustard-yellow-sharvari-top": "sharvari-top",
  "gulabi-pink-sharvari-top": "sharvari-top",
  "sharvari-top": "sharvari-top",
  "nuri-halter-neck-top": "nuri-halter",
  "pink-nuri-halter-neck-top": "nuri-halter",
  "nuri-halter-neck-top-1": "nuri-halter",
  "stormy-blue-pri-tube-top": "pri-tube",
  "pink-pri-tube-top": "pri-tube",
  "orange-pri-tube-top": "pri-tube",
  "nia-pink-y2k-top": "nia-y2k",
  "nia-brown-y2k-top": "nia-y2k",
  "nia-blue-y2k-top": "nia-y2k",
  "desert-rose-set-padded": "desert-rose",
  "desert-rose-top-padded": "desert-rose",
  "desert-rose-skort": "desert-rose",
};

interface RawJsonShape {
  products: Record<string, unknown>[];
  collections: Record<string, unknown>[];
}

const typedRaw = rawData as unknown as RawJsonShape;

export const ALL_PRODUCTS: SuhiProduct[] = toArray(typedRaw.products).map((raw) => {
  const handle = String(raw.handle);
  const title = String(raw.title);
  const collections = toArray(raw.collections as string | string[]).map(String);
  const tags = toArray(raw.tags as string | string[]).map(String);

  const variants: SuhiVariant[] = toArray(
    raw.variants as Record<string, unknown> | Record<string, unknown>[]
  ).map((v) => ({
    id: Number(v.id),
    title: String(v.title),
    option1: v.option1 ? String(v.option1) : null,
    option2: v.option2 ? String(v.option2) : null,
    price: Number(v.price),
    compareAtPrice: v.compare_at_price ? Number(v.compare_at_price) : null,
    available: Boolean(v.available),
  }));

  const options: SuhiProductOption[] = toArray(
    raw.options as Record<string, unknown> | Record<string, unknown>[]
  ).map((opt) => ({
    name: String(opt.name),
    values: toArray(opt.values as string | string[]).map(String),
  }));

  const images: SuhiProductImage[] = toArray(
    raw.images as Record<string, unknown> | Record<string, unknown>[]
  ).map((img) => ({
    src: String(img.src),
    width: Number(img.width) || 1000,
    height: Number(img.height) || 1333,
  }));

  const reviews: SuhiReview[] = toArray(
    raw.reviews as Record<string, unknown> | Record<string, unknown>[]
  ).map((r) => ({
    author: String(r.author || "Verified Customer"),
    rating: Number(r.rating) || 5,
    body: String(r.body || ""),
  }));

  const minPrice = variants.length > 0 ? Math.min(...variants.map((v) => v.price)) : 990;
  const maxCompare =
    variants.find((v) => v.compareAtPrice && v.compareAtPrice > minPrice)?.compareAtPrice ?? null;
  const isAvailable = variants.some((v) => v.available);

  const badges: SuhiProduct["badges"] = [];
  if (!isAvailable) {
    badges.push("Sold Out");
  } else {
    if (collections.includes("bestseller")) badges.push("Bestseller");
    if (collections.includes("new") || tags.includes("new")) badges.push("New");
    if (maxCompare || minPrice <= 990 || collections.includes("discounted")) {
      badges.push("Steal Deal");
    }
  }

  return {
    id: Number(raw.id),
    handle,
    title,
    category: resolveCategory(handle, collections),
    price: minPrice,
    compareAtPrice: maxCompare,
    collections,
    tags,
    badges: badges.slice(0, 2),
    rating: typeof raw.rating === "number" ? raw.rating : null,
    reviewCount: Number(raw.review_count) || reviews.length,
    reviews,
    color: resolveColor(handle, title),
    siblingGroup: SIBLING_GROUPS[handle] ?? null,
    options,
    variants,
    images,
    details: parseDetails(String(raw.body_html || "")),
    isAvailable,
  };
});

export const ALL_COLLECTIONS: SuhiCollection[] = toArray(typedRaw.collections).map((c) => ({
  id: Number(c.id),
  handle: String(c.handle),
  title: String(c.title),
  description: String(c.description || ""),
  productHandles: toArray(c.product_handles as string | string[]).map(String),
}));

export function getProductByHandle(handle: string): SuhiProduct | undefined {
  return ALL_PRODUCTS.find((p) => p.handle === handle);
}

export function getSiblingColorways(product: SuhiProduct): SuhiProduct[] {
  if (!product.siblingGroup) return [];
  return ALL_PRODUCTS.filter((p) => p.siblingGroup === product.siblingGroup);
}

export function getCollectionByHandle(handle: string): SuhiCollection | undefined {
  return ALL_COLLECTIONS.find((c) => c.handle === handle);
}

export function getProductsForCollection(handle: string): SuhiProduct[] {
  if (handle === "all" || handle === "all-products" || handle === "shop") {
    return ALL_PRODUCTS;
  }
  const collection = getCollectionByHandle(handle);
  if (collection && collection.productHandles.length > 0) {
    const orderMap = new Map(collection.productHandles.map((h, i) => [h, i]));
    const matched = ALL_PRODUCTS.filter((p) => orderMap.has(p.handle) || p.collections.includes(handle));
    return matched.sort((a, b) => (orderMap.get(a.handle) ?? 999) - (orderMap.get(b.handle) ?? 999));
  }
  return ALL_PRODUCTS.filter((p) => p.collections.includes(handle));
}

export function getRelatedProducts(product: SuhiProduct, limit = 4): SuhiProduct[] {
  const candidates = ALL_PRODUCTS.filter((p) => p.handle !== product.handle && p.isAvailable);
  return candidates
    .sort((a, b) => {
      const aScore =
        (a.category === product.category ? 3 : 0) +
        (a.siblingGroup && a.siblingGroup === product.siblingGroup ? 2 : 0) +
        (a.collections.includes("bestseller") ? 1 : 0);
      const bScore =
        (b.category === product.category ? 3 : 0) +
        (b.siblingGroup && b.siblingGroup === product.siblingGroup ? 2 : 0) +
        (b.collections.includes("bestseller") ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}

export { formatINR };

export const ALL_COLOR_FILTERS: ColorSwatch[] = Array.from(
  new Map(ALL_PRODUCTS.map((p) => [p.color.name, p.color])).values()
);

export function getSearchIndex(): LiteSearchItem[] {
  return ALL_PRODUCTS.map((p) => ({
    id: p.id,
    handle: p.handle,
    title: p.title,
    category: p.category,
    price: p.price,
    image: p.images[0]?.src ?? "",
    isBestseller: p.collections.includes("bestseller"),
    searchBlob: [
      p.title,
      p.category,
      p.color.name,
      p.details.material ?? "",
      p.details.print ?? "",
      p.details.fitDetail ?? "",
      ...p.collections,
      ...p.tags,
    ]
      .join(" ")
      .toLowerCase(),
  }));
}

export function getCartUpsellProducts(): SuhiProduct[] {
  return ALL_PRODUCTS.filter(
    (p) => p.isAvailable && p.collections.includes("bestseller")
  ).slice(0, 6);
}

export function getSquadProducts(): SuhiProduct[] {
  const handles = new Set(SUHI_SQUAD_LOOKS.map((l) => l.productHandle));
  return ALL_PRODUCTS.filter((p) => handles.has(p.handle));
}

export const FEATURED_REVIEWS = ALL_PRODUCTS.flatMap((p) =>
  p.reviews.map((rev) => ({
    ...rev,
    productHandle: p.handle,
    productTitle: p.title,
    productImage: p.images[0]?.src ?? "",
  }))
);
