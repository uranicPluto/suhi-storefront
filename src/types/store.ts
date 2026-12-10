export type CategoryName = "Tops" | "Dresses" | "Skirts" | "Co-ords";

export interface SuhiVariant {
  id: number;
  title: string;
  option1: string | null;
  option2: string | null;
  price: number;
  compareAtPrice: number | null;
  available: boolean;
}

export interface SuhiProductOption {
  name: string;
  values: string[];
}

export interface SuhiProductImage {
  src: string;
  width: number;
  height: number;
}

export interface SuhiReview {
  author: string;
  rating: number;
  body: string;
}

export interface ParsedProductDetails {
  modelNote: string | null;
  material: string | null;
  print: string | null;
  fitDetail: string | null;
  length: string | null;
  care: string;
  customNote: string | null;
  craftNote: string | null;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface SuhiProduct {
  id: number;
  handle: string;
  title: string;
  category: CategoryName;
  price: number;
  compareAtPrice: number | null;
  collections: string[];
  tags: string[];
  badges: ("Bestseller" | "New" | "Steal Deal" | "Sold Out")[];
  rating: number | null;
  reviewCount: number;
  reviews: SuhiReview[];
  color: ColorSwatch;
  siblingGroup: string | null;
  options: SuhiProductOption[];
  variants: SuhiVariant[];
  images: SuhiProductImage[];
  details: ParsedProductDetails;
  isAvailable: boolean;
}

export interface SuhiCollection {
  id: number;
  handle: string;
  title: string;
  description: string;
  productHandles: string[];
}

export interface CartItem {
  key: string;
  productId: number;
  handle: string;
  title: string;
  image: string;
  variantId: number;
  variantTitle: string;
  size: string;
  secondaryOption: string | null;
  price: number;
  compareAtPrice: number | null;
  quantity: number;
}

export interface DemoOrder {
  orderId: string;
  createdAt: string;
  customerName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  shippingMethod: "standard" | "express";
  paymentMethod: "upi" | "card" | "cod";
  customNote?: string;
  items: CartItem[];
  subtotal: number;
  shippingFee: number;
  discount: number;
  total: number;
}

export interface LiteSearchItem {
  id: number;
  handle: string;
  title: string;
  category: CategoryName;
  price: number;
  image: string;
  isBestseller: boolean;
  searchBlob: string;
}
