export const ALL_SIZES = ["2XS", "XS", "S", "M", "L", "XL", "XXL", "FREESIZE"] as const;

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function shopifyImg(src: string, width = 800): string {
  if (!src) return "";
  if (
    !src.includes("shopsuhi.com/cdn/shop") &&
    !src.includes("cdn.shopify.com/s/files")
  ) {
    return src;
  }
  if (/[?&]width=\d+/.test(src)) {
    return src.replace(/([?&]width=)\d+/, `$1${width}`);
  }
  const sep = src.includes("?") ? "&" : "?";
  return `${src}${sep}width=${width}`;
}

export function shopifySrcSet(
  src: string,
  widths: number[] = [480, 720, 1080]
): string | undefined {
  if (
    !src ||
    (!src.includes("shopsuhi.com/cdn/shop") &&
      !src.includes("cdn.shopify.com/s/files"))
  ) {
    return undefined;
  }
  return widths.map((w) => `${shopifyImg(src, w)} ${w}w`).join(", ");
}
