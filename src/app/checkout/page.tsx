"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  CreditCard,
  Lock,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Truck,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatINR, shopifyImg } from "@/lib/format";
import { SUHI_BRAND } from "@/data/brand";
import type { DemoOrder } from "@/types/store";
import { RibbonBow } from "@/components/Motifs";

const INDIAN_STATES = [
  "Rajasthan",
  "Maharashtra",
  "Delhi",
  "Karnataka",
  "Telangana",
  "Tamil Nadu",
  "Gujarat",
  "West Bengal",
  "Uttar Pradesh",
  "Haryana",
  "Kerala",
  "Punjab",
  "Goa",
  "Other",
];

export default function CheckoutPage() {
  const { cart, subtotal, freeShippingRemaining, recordOrder } = useStore();
  const [placedOrder, setPlacedOrder] = useState<DemoOrder | null>(null);

  const [customerName, setCustomerName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [stateName, setStateName] = useState("Maharashtra");
  const [pincode, setPincode] = useState("");
  const [shippingMethod, setShippingMethod] = useState<"standard" | "express">("standard");
  const [paymentMethod, setPaymentMethod] = useState<"upi" | "card" | "cod">("upi");
  const [customNote, setCustomNote] = useState("");
  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);

  const shippingFee =
    shippingMethod === "express" ? 199 : freeShippingRemaining === 0 ? 0 : 99;
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
  const total = Math.max(0, subtotal + shippingFee - discount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "SUHI10") {
      setPromoApplied(true);
    }
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const orderNum = `SUHI-${Math.floor(10000 + Math.random() * 89999)}`;
    const newOrder: DemoOrder = {
      orderId: orderNum,
      createdAt: new Date().toISOString(),
      customerName,
      email,
      phone,
      address,
      city,
      state: stateName,
      pincode,
      shippingMethod,
      paymentMethod,
      customNote: customNote.trim() || undefined,
      items: cart,
      subtotal,
      shippingFee,
      discount,
      total,
    };
    recordOrder(newOrder);
    setPlacedOrder(newOrder);
  };

  if (placedOrder) {
    const waPrefill = encodeURIComponent(
      `Hi Suhi! Here is my Order ID ${placedOrder.orderId} for custom length / sizing confirmation.`
    );
    return (
      <div className="mx-auto max-w-3xl px-3.5 py-8 sm:px-6 sm:py-12 lg:py-16">
        <div className="rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-5 text-center sm:p-12">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blush text-accent">
            <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
          </div>
          <h1 className="font-display text-3xl leading-tight font-semibold text-ink sm:text-[length:var(--text-display-s)]">
            Order logged for {placedOrder.customerName}
          </h1>
          <p className="mt-3 text-sm text-ink-2">
            Reference <strong className="text-ink">#{placedOrder.orderId}</strong> has been saved to this browser session as a preview order (no online payment was processed). Estimated studio delivery:{" "}
            <strong className="text-ink">
              {placedOrder.shippingMethod === "express"
                ? "1 to 3 business days after 24 to 48 hour dispatch"
                : "7 to 12 business days"}
            </strong>
            .
          </p>

          <div className="mt-7 rounded-[var(--radius-card)] border border-rule bg-paper p-5 text-left">
            <div className="flex flex-wrap justify-between gap-2 border-b border-rule pb-3 text-xs text-ink-2">
              <span>
                <strong className="text-ink">Deliver to:</strong>{" "}
                {placedOrder.address}, {placedOrder.city}, {placedOrder.state} {placedOrder.pincode}
              </span>
              <span>
                <strong className="text-ink">Payment:</strong>{" "}
                {placedOrder.paymentMethod.toUpperCase()}
              </span>
            </div>

            <div className="mt-4 space-y-3">
              {placedOrder.items.map((item) => (
                <div key={item.key} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-3">
                    <img
                      src={shopifyImg(item.image, 180)}
                      alt={item.title}
                      className="h-12 w-9 rounded-[var(--radius-card)] object-cover object-top"
                    />
                    <div>
                      <p className="font-medium text-ink">{item.title}</p>
                      <p className="text-xs text-ink-2 num">
                        Size {item.size} x {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold text-ink num">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-1.5 border-t border-rule pt-3 text-sm">
              <div className="flex justify-between text-ink-2">
                <span>Subtotal</span>
                <span className="num">{formatINR(placedOrder.subtotal)}</span>
              </div>
              {placedOrder.discount > 0 && (
                <div className="flex justify-between text-accent">
                  <span>Discount (SUHI10)</span>
                  <span className="num">-{formatINR(placedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-ink-2">
                <span>Shipping</span>
                <span className="num">
                  {placedOrder.shippingFee === 0
                    ? "Free"
                    : formatINR(placedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-base font-bold text-ink">
                <span>Total</span>
                <span className="num">{formatINR(placedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/919251244670?text=${waPrefill}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink hover:bg-accent-deep"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Share order ID for custom length</span>
            </a>
            <Link
              href="/shop"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-edge px-6 py-3 text-sm font-medium text-ink hover:border-accent"
            >
              Continue shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <RibbonBow className="mx-auto mb-3 h-7 w-10" />
        <h1 className="font-display text-4xl font-semibold text-ink">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-ink-2">
          Add a Suhi silhouette to your bag before checking out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex min-h-[46px] items-center rounded-full bg-accent px-7 py-3 text-sm font-medium text-accent-ink hover:bg-accent-deep"
        >
          Shop all styles
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[var(--container)] px-3.5 py-8 sm:px-6 lg:px-16 lg:py-14">
      <div className="mb-6 flex flex-col items-start justify-between gap-2 border-b border-rule pb-4 sm:mb-8 sm:flex-row sm:items-end sm:pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-accent">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-xs font-medium">Order checkout preview</span>
          </div>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-[length:var(--text-display-s)]">
            Complete your order
          </h1>
        </div>
        <Link
          href="/cart"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-ink-2 underline underline-offset-4 hover:text-accent"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to bag</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <form onSubmit={handlePlaceOrder} className="space-y-5 sm:space-y-6 lg:col-span-7">
          <div className="space-y-4 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-4 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">
              1. Contact &amp; delivery address
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="checkout-name" className="mb-1.5 block text-xs font-medium text-ink-2">
                  Full name
                </label>
                <input
                  id="checkout-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Verma"
                  className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="checkout-phone" className="mb-1.5 block text-xs font-medium text-ink-2">
                  Phone (WhatsApp preferred)
                </label>
                <input
                  id="checkout-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="checkout-email" className="mb-1.5 block text-xs font-medium text-ink-2">
                Email address
              </label>
              <input
                id="checkout-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ananya@example.com"
                className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkout-address" className="mb-1.5 block text-xs font-medium text-ink-2">
                Street address, house or flat number
              </label>
              <input
                id="checkout-address"
                name="address"
                type="text"
                autoComplete="street-address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="42 Gulmohar Park, Civil Lines"
                className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="checkout-city" className="mb-1.5 block text-xs font-medium text-ink-2">
                  City
                </label>
                <input
                  id="checkout-city"
                  name="city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai"
                  className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="checkout-state" className="mb-1.5 block text-xs font-medium text-ink-2">
                  State
                </label>
                <select
                  id="checkout-state"
                  name="state"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="checkout-pincode" className="mb-1.5 block text-xs font-medium text-ink-2">
                  PIN code
                </label>
                <input
                  id="checkout-pincode"
                  name="pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  required
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="400001"
                  className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-4 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">
              2. Shipping speed
            </h2>

            <label
              className={`flex cursor-pointer items-start justify-between gap-4 rounded-[var(--radius-card)] border p-4 transition-colors ${
                shippingMethod === "standard"
                  ? "border-accent bg-blush/35"
                  : "border-edge bg-paper"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "standard"}
                  onChange={() => setShippingMethod("standard")}
                  className="mt-1 accent-accent"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Standard made-to-order shipping (7 to 12 business days)
                  </p>
                  <p className="text-xs text-ink-2">
                    Free on orders above ₹{SUHI_BRAND.freeShippingThreshold.toLocaleString("en-IN")} across India.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-accent num">
                {freeShippingRemaining === 0 ? "Free" : "₹99"}
              </span>
            </label>

            <label
              className={`flex cursor-pointer items-start justify-between gap-4 rounded-[var(--radius-card)] border p-4 transition-colors ${
                shippingMethod === "express"
                  ? "border-accent bg-blush/35"
                  : "border-edge bg-paper"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "express"}
                  onChange={() => setShippingMethod("express")}
                  className="mt-1 accent-accent"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Express priority shipping (1 to 3 business days post-dispatch)
                  </p>
                  <p className="text-xs text-ink-2">
                    Dispatched within 24 to 48 hours for birthdays and upcoming trips.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-ink num">₹199</span>
            </label>
          </div>

          <div className="space-y-4 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-4 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-ink">
              3. Payment &amp; tailoring note
            </h2>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: "upi", label: "UPI / GPay / PhonePe", icon: Smartphone },
                { id: "card", label: "Debit / Credit Card", icon: CreditCard },
                { id: "cod", label: "Cash on Delivery", icon: Truck },
              ].map((opt) => {
                const Icon = opt.icon;
                const active = paymentMethod === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPaymentMethod(opt.id as "upi" | "card" | "cod")}
                    className={`flex min-h-[56px] flex-col items-start gap-2 rounded-[var(--radius-card)] border p-4 text-left transition-colors ${
                      active
                        ? "border-accent bg-blush/40 text-ink"
                        : "border-edge bg-paper text-ink-2 hover:border-accent"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? "text-accent" : ""}`} aria-hidden="true" />
                    <span className="text-xs font-semibold">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === "cod" && (
              <p className="rounded-[var(--radius-card)] bg-butter/40 px-4 py-2.5 text-xs text-ink">
                Note: Custom garment length adjustments are available on prepaid (UPI or Card) orders only.
              </p>
            )}

            <div>
              <label htmlFor="checkout-note" className="mb-1.5 block text-xs font-medium text-ink-2">
                Custom length or gift note (optional)
              </label>
              <textarea
                id="checkout-note"
                name="customNote"
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="Example: Dress length 31 inches, or a gift message..."
                className="w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-accent py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep num"
          >
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Place preview order ({formatINR(total)})</span>
          </button>
        </form>

        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-4 sm:p-8">
            <h2 className="mb-4 font-display text-2xl font-semibold text-ink">
              In your bag ({cart.length})
            </h2>

            <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-3 rounded-[var(--radius-card)] border border-rule bg-paper p-2.5"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={shopifyImg(item.image, 200)}
                      alt={item.title}
                      className="h-16 w-12 rounded-[var(--radius-card)] object-cover object-top"
                    />
                    <div>
                      <p className="font-display text-lg leading-tight font-semibold text-ink">
                        {item.title}
                      </p>
                      <p className="text-xs text-ink-2 num">
                        Size {item.size}
                        {item.secondaryOption ? `, ${item.secondaryOption}` : ""}, qty {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-ink num">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <form onSubmit={handleApplyPromo} className="mt-5 flex gap-2">
              <label htmlFor="checkout-promo" className="sr-only">
                Promo code
              </label>
              <input
                id="checkout-promo"
                name="promoCode"
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code (try SUHI10)"
                className="min-h-[44px] min-w-0 flex-1 rounded-full border border-edge bg-paper px-4 py-2 text-xs text-ink placeholder-muted focus:border-accent focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 rounded-full border border-edge bg-paper px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Apply
              </button>
            </form>
            {promoApplied && (
              <p className="mt-2 text-xs font-medium text-accent">
                Showcase code SUHI10 applied (-10%).
              </p>
            )}

            <div className="mt-5 space-y-2 border-t border-rule pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-ink-2">Subtotal</span>
                <span className="num">{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-accent">
                  <span>Welcome discount</span>
                  <span className="num">-{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-ink-2">Shipping</span>
                <span className="font-semibold text-accent num">
                  {shippingFee === 0 ? "Free" : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-rule pt-3 text-lg font-bold text-ink">
                <span>Total</span>
                <span className="num">{formatINR(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
