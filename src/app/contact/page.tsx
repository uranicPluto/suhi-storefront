"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Clock, Mail, MapPin, MessageCircle } from "lucide-react";
import { SUHI_BRAND } from "@/data/brand";
import { StarBurst } from "@/components/Motifs";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("Custom Length & Sizing");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-3.5 py-9 sm:px-6 lg:px-8 lg:py-16">
      <div className="max-w-2xl">
        <div className="mb-2 inline-flex items-center gap-2 text-[#9B243D]">
          <StarBurst className="h-3.5 w-3.5" />
          <span className="editorial-label">CUSTOMER CONCIERGE · JAIPUR</span>
        </div>
        <h1 className="font-editorial text-4xl leading-[1.06] font-semibold text-[#3B221C] sm:text-6xl">
          Say hello to Team Suhi.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6B4036] sm:text-base">
          Need help picking a size, customizing garment length on a prepaid order, tracking a parcel, or arranging an exchange? Our Jaipur studio responds personally.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
        {/* Direct Contact Channels */}
        <div className="space-y-4 lg:col-span-5">
          <a
            href={SUHI_BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 transition hover:border-[#9B243D]/45 sm:gap-4 sm:p-6 suhi-card-shadow"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#F2C9D0]/65 text-[#9B243D]">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="editorial-label text-[#9B243D]">FASTEST RESPONSE</p>
              <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#3B221C]">
                WhatsApp Concierge
              </h2>
              <p className="mt-1 text-sm font-medium text-[#6B4036]">
                {SUHI_BRAND.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-[#6B4036]/80">
                Best for custom length requests, express shipping, and size exchanges within 3 days of delivery.
              </p>
            </div>
          </a>

          <div className="space-y-4 rounded-3xl border border-[#6B4036]/15 bg-[#FDF9F4] p-4 sm:p-6 suhi-card-shadow">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9B243D]" />
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B4036]">
                  Email Support
                </p>
                <a
                  href={`mailto:${SUHI_BRAND.email}`}
                  className="inline-flex min-h-[36px] items-center break-all text-sm font-medium text-[#3B221C] hover:text-[#9B243D]"
                >
                  {SUHI_BRAND.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-[#9B243D]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B4036]">
                  Working Hours
                </p>
                <p className="text-sm text-[#3B221C]">{SUHI_BRAND.workingHours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 text-[#9B243D]" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#6B4036]">
                  Atelier Roots
                </p>
                <p className="text-sm text-[#3B221C]">{SUHI_BRAND.location}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-[#6B4036]/12 bg-[#E9C96C]/30 p-4 text-xs leading-relaxed text-[#3B221C] sm:p-6">
            <p className="font-semibold uppercase tracking-[0.15em] text-[#9B243D]">
              Quick Policy Links
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <Link href="/policies/shipping" className="inline-flex min-h-[36px] items-center underline hover:text-[#9B243D]">
                Shipping Timeline
              </Link>
              <Link href="/policies/returns" className="inline-flex min-h-[36px] items-center underline hover:text-[#9B243D]">
                Exchanges &amp; Store Credit
              </Link>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="rounded-[1.75rem] border border-[#6B4036]/15 bg-[#FDF9F4] p-5 sm:rounded-[2rem] sm:p-10 lg:col-span-7 suhi-shadow">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center sm:py-12">
              <CheckCircle2 className="h-12 w-12 text-[#9B243D]" />
              <h2 className="mt-4 font-editorial text-3xl font-semibold text-[#3B221C]">
                Message received, {name}! ♡
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#6B4036]">
                Our Jaipur team reviews notes during studio hours ({SUHI_BRAND.workingHours}). Need faster help? Ping us directly on WhatsApp!
              </p>
              <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName("");
                    setEmail("");
                    setMessage("");
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-[#6B4036]/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em]"
                >
                  Send Another Note
                </button>
                <a
                  href={SUHI_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#9B243D] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F8F1E8]"
                >
                  Open WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <h2 className="font-editorial text-3xl font-semibold text-[#3B221C]">
                Send us a note
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="editorial-label mb-1.5 block text-[#6B4036]">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="editorial-label mb-1.5 block text-[#6B4036]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="editorial-label mb-1.5 block text-[#6B4036]">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-[44px] w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                >
                  <option>Custom Length &amp; Sizing</option>
                  <option>Order Status / Express Dispatch</option>
                  <option>Size Exchange / Store Credit</option>
                  <option>Gifting &amp; Bulk Inquiries</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="editorial-label mb-1.5 block text-[#6B4036]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your Order ID, preferred measurements, or styling question..."
                  className="w-full rounded-2xl border border-[#6B4036]/20 bg-white px-4 py-3 text-sm focus:border-[#9B243D] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-full bg-[#9B243D] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F1E8] transition hover:bg-[#7B1A2F]"
              >
                Send Message ♡
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
