"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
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
import { RibbonBow, StarBurst } from "@/components/Motifs";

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
        <div className="rounded-[1.75rem] border border-[#6B4036]/15 bg-[#FDF9F4] p-5 text-center sm:rounded-[2.25rem] sm:p-12 suhi-shadow">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F2C9D0]/65 text-[#9B243D]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <p className="editorial-label text-[#9B243D]">
            ORDER CONFIRMED · THANK YOU ♡
          </p>
          <h1 className="mt-2 font-editorial text-3xl leading-tight font-semibold text-[#3B221C] sm:text-5xl">
            We&rsquo;re stitching something special for you, {placedOrder.customerName}!
          </h1>
          <p className="mt-3 text-sm text-[#6B4036]">
            Order <strong className="text-[#3B221C]">#{placedOrder.orderId}</strong> has been logged. Our Jaipur tailors craft each piece made-to-order — expected delivery:{" "}
            <strong>
              {placedOrder.shippingMethod === "express"
                ? "1–3 business days post-dispatch (24–48h dispatch)"
                : "7–12 business days"}
            </strong>
            .
          </p>

          <div className="mt-7 rounded-2xl border border-[#6B4036]/12 bg-[#F8F1E8] p-5 text-left">
            <div className="flex flex-wrap justify-between gap-2 border-b border-[#6B4036]/12 pb-3 text-xs text-[#6B4036]">
              <span>
                <strong className="text-[#3B221C]">Deliver to:</strong>{" "}
                {placedOrder.address}, {placedOrder.city}, {placedOrder.state} — {placedOrder.pincode}
              </span>
              <span>
                <strong className="text-[#3B221C]">Payment:</strong>{" "}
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
                      className="h-12 w-9 rounded-lg object-cover object-top"
                    />
                    <div>
                      <p className="font-medium text-[#3B221C]">{item.title}</p>
                      <p className="text-xs text-[#6B4036]">
                        Size {item.size} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="font-semibold">
                    {formatINR(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 space-y-1.5 border-t border-[#6B4036]/12 pt-3 text-sm">
              <div className="flex justify-between text-[#6B4036]">
                <span>Subtotal</span>
                <span>{formatINR(placedOrder.subtotal)}</span>
              </div>
              {placedOrder.discount > 0 && (
                <div className="flex justify-between text-[#9B243D]">
                  <span>Discount (SUHI10)</span>
                  <span>−{formatINR(placedOrder.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#6B4036]">
                <span>Shipping</span>
                <span>
                  {placedOrder.shippingFee === 0
                    ? "FREE"
                    : formatINR(placedOrder.shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-1 text-base font-bold text-[#3B221C]">
                <span>Total</span>
                <span>{formatINR(placedOrder.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`https://wa.me/919251244670?text=${waPrefill}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#9B243D] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8] hover:bg-[#7B1A2F]"
            >
              <MessageCircle className="h-4 w-4" />
              Share Order ID for Custom Length
            </a>
            <Link
              href="/shop"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#6B4036]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#3B221C] hover:bg-[#F2C9D0]/35"
            >
              Continue Shopping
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
        <h1 className="font-editorial text-4xl font-semibold text-[#3B221C]">
          Your bag is empty
        </h1>
        <p className="mt-2 text-sm text-[#6B4036]">
          Add a Suhi silhouette to your bag before checking out.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-block rounded-full bg-[#9B243D] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8F1E8]"
        >
          Shop All Styles
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-3.5 py-8 sm:px-6 lg:px-8 lg:py-14">
      <div className="mb-6 flex flex-col items-start justify-between gap-2 border-b border-[#6B4036]/15 pb-4 sm:mb-8 sm:flex-row sm:items-end sm:pb-5">
        <div>
          <div className="inline-flex items-center gap-2 text-[#9B243D]">
            <Lock className="h-3.5 w-3.5" />
            <span className="editorial-label">STREAMLINED CHECKOUT</span>
          </div>
          <h1 className="mt-1 font-editorial text-3xl font-semibold text-[#3B221C] sm:text-4xl">
            Complete Your Order
          </h1>
        </div>
        <Link
          href="/cart"
          className="inline-flex min-h-[44px] items-center text-xs font-semibold uppercase tracking-[0.16em] text-[#6B4036] hover:text-[#9B243D]"
        >
          ← Back to Bag
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-12">
        <form onSubmit={handlePlaceOrder} className="space-y-5 sm:space-y-6 lg:col-span-7">
          {/* Contact & Address */}
          <div className="space-y-4 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold text-[#3B221C]">
              1. Contact &amp; Delivery Address
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="checkout-name" className="editorial-label mb-1.5 block text-[#6B4036]">
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ananya Verma"
                  className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="checkout-phone" className="editorial-label mb-1.5 block text-[#6B4036]">
                  Phone (WhatsApp Preferred)
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="checkout-email" className="editorial-label mb-1.5 block text-[#6B4036]">
                Email Address
              </label>
              <input
                id="checkout-email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ananya@example.com"
                className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="checkout-address" className="editorial-label mb-1.5 block text-[#6B4036]">
                Street Address, House / Flat No.
              </label>
              <input
                id="checkout-address"
                type="text"
                autoComplete="street-address"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="42 Gulmohar Park, Civil Lines"
                className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="checkout-city" className="editorial-label mb-1.5 block text-[#6B4036]">
                  City
                </label>
                <input
                  id="checkout-city"
                  type="text"
                  autoComplete="address-level2"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Mumbai"
                  className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="checkout-state" className="editorial-label mb-1.5 block text-[#6B4036]">
                  State
                </label>
                <select
                  id="checkout-state"
                  value={stateName}
                  onChange={(e) => setStateName(e.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                >
                  {INDIAN_STATES.map((st) => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="checkout-pincode" className="editorial-label mb-1.5 block text-[#6B4036]">
                  PIN Code
                </label>
                <input
                  id="checkout-pincode"
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  required
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  placeholder="400001"
                  className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Shipping Method */}
          <div className="space-y-3 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold text-[#3B221C]">
              2. Shipping Speed
            </h2>

            <label
              className={`flex cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 transition ${
                shippingMethod === "standard"
                  ? "border-[#9B243D] bg-[#F2C9D0]/30"
                  : "border-[#6B4036]/15 bg-white"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "standard"}
                  onChange={() => setShippingMethod("standard")}
                  className="mt-1 accent-[#9B243D]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#3B221C]">
                    Standard Made-to-Order Shipping (7–12 business days)
                  </p>
                  <p className="text-xs text-[#6B4036]">
                    Free on orders above ₹{SUHI_BRAND.freeShippingThreshold.toLocaleString("en-IN")} across India.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-[#9B243D]">
                {freeShippingRemaining === 0 ? "FREE" : "₹99"}
              </span>
            </label>

            <label
              className={`flex cursor-pointer items-start justify-between gap-4 rounded-2xl border p-4 transition ${
                shippingMethod === "express"
                  ? "border-[#9B243D] bg-[#F2C9D0]/30"
                  : "border-[#6B4036]/15 bg-white"
              }`}
            >
              <div className="flex items-start gap-3">
                <input
                  type="radio"
                  name="shipping"
                  checked={shippingMethod === "express"}
                  onChange={() => setShippingMethod("express")}
                  className="mt-1 accent-[#9B243D]"
                />
                <div>
                  <p className="text-sm font-semibold text-[#3B221C]">
                    Express Priority Shipping (1–3 business days post-dispatch)
                  </p>
                  <p className="text-xs text-[#6B4036]">
                    Dispatched within 24–48 hours — ideal for upcoming birthdays &amp; trips.
                  </p>
                </div>
              </div>
              <span className="text-sm font-bold text-[#3B221C]">₹199</span>
            </label>
          </div>

          {/* Payment Method & Custom Note */}
          <div className="space-y-4 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:p-8">
            <h2 className="font-editorial text-2xl font-semibold text-[#3B221C]">
              3. Payment &amp; Tailoring Note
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
                    className={`flex min-h-[56px] flex-col items-start gap-2 rounded-2xl border p-4 text-left transition ${
                      active
                        ? "border-[#9B243D] bg-[#F2C9D0]/35 text-[#3B221C]"
                        : "border-[#6B4036]/15 bg-white text-[#6B4036] hover:border-[#9B243D]"
                    }`}
                  >
                    <Icon className={`h-4 w-4 ${active ? "text-[#9B243D]" : ""}`} />
                    <span className="text-xs font-semibold">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {paymentMethod === "cod" && (
              <p className="rounded-xl bg-[#E9C96C]/35 px-4 py-2.5 text-xs text-[#3B221C]">
                Note: Custom garment length adjustments are exclusively available on prepaid (UPI / Card) orders.
              </p>
            )}

            <div>
              <label htmlFor="checkout-note" className="editorial-label mb-1.5 block text-[#6B4036]">
                Custom Length or Gift Note (Optional)
              </label>
              <textarea
                id="checkout-note"
                rows={2}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder="E.g. Dress length 31 inches, or gift message..."
                className="w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full bg-[#9B243D] py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#F8F1E8] shadow-lg transition hover:bg-[#7B1A2F]"
          >
            <ShieldCheck className="h-4 w-4" />
            Place Order · {formatINR(total)}
          </button>
        </form>

        {/* Right Summary Column */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:p-8 suhi-card-shadow">
            <div className="mb-4 flex items-center gap-2 text-[#9B243D]">
              <StarBurst className="h-3.5 w-3.5" />
              <h2 className="font-editorial text-2xl font-semibold text-[#3B221C]">
                In Your Bag ({cart.length})
              </h2>
            </div>

            <div className="max-h-80 space-y-3 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-[#6B4036]/10 bg-[#F8F1E8] p-2.5"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={shopifyImg(item.image, 200)}
                      alt={item.title}
                      className="h-16 w-12 rounded-xl object-cover object-top"
                    />
                    <div>
                      <p className="font-editorial text-lg leading-tight font-medium text-[#3B221C]">
                        {item.title}
                      </p>
                      <p className="text-xs text-[#6B4036]">
                        Size {item.size}
                        {item.secondaryOption ? ` · ${item.secondaryOption}` : ""} · Qty {item.quantity}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-[#3B221C]">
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
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Promo code (try SUHI10)"
                className="min-h-[44px] min-w-0 flex-1 rounded-full border border-[#6B4036]/20 bg-white px-4 py-2.5 text-xs focus:border-[#9B243D] focus:outline-none"
              />
              <button
                type="submit"
                className="min-h-[44px] shrink-0 rounded-full border border-[#3B221C] px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#3B221C] hover:bg-[#3B221C] hover:text-[#F8F1E8]"
              >
                Apply
              </button>
            </form>
            {promoApplied && (
              <p className="mt-2 text-xs font-medium text-[#9B243D]">
                ✓ Showcase code SUHI10 applied (−10%)
              </p>
            )}

            <div className="mt-5 space-y-2 border-t border-[#6B4036]/12 pt-4 text-sm">
              <div className="flex justify-between">
                <span className="text-[#6B4036]">Subtotal</span>
                <span>{formatINR(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#9B243D]">
                  <span>Welcome Discount</span>
                  <span>−{formatINR(discount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#6B4036]">Shipping</span>
                <span className="font-semibold text-[#9B243D]">
                  {shippingFee === 0 ? "FREE" : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#6B4036]/12 pt-3 text-lg font-bold text-[#3B221C]">
                <span>Total</span>
                <span>{formatINR(total)}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
