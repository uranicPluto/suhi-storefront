"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Clock, Info, Mail, MapPin, MessageCircle } from "lucide-react";
import { SUHI_BRAND } from "@/data/brand";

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
    <div className="mx-auto max-w-[var(--container)] px-3.5 py-9 sm:px-6 lg:px-16 lg:py-16">
      <div className="max-w-2xl border-b border-rule pb-6">
        <h1 className="font-display text-4xl leading-[1.06] font-semibold text-ink sm:text-[length:var(--text-display-s)]">
          Say hello to Team Suhi
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-2 sm:text-base">
          Need help picking a size, customizing garment length on a prepaid order, tracking a parcel, or arranging an exchange? Our Jaipur studio responds personally.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 sm:gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <a
            href={SUHI_BRAND.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-start gap-3.5 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-4 transition-colors hover:border-accent sm:gap-4 sm:p-6"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-accent">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <h2 className="font-display text-2xl font-semibold text-ink">
                WhatsApp concierge
              </h2>
              <p className="mt-1 text-sm font-medium text-ink-2 num">
                {SUHI_BRAND.whatsappDisplay}
              </p>
              <p className="mt-1 text-xs text-muted">
                Best for custom length requests, express shipping, and size exchanges within 3 days of delivery.
              </p>
            </div>
          </a>

          <div className="space-y-4 rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-4 sm:p-6">
            <div className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-semibold text-ink-2">
                  Email support
                </p>
                <a
                  href={`mailto:${SUHI_BRAND.email}`}
                  className="inline-flex min-h-[36px] items-center break-all text-sm font-medium text-ink hover:text-accent"
                >
                  {SUHI_BRAND.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-ink-2">
                  Working hours
                </p>
                <p className="text-sm text-ink">{SUHI_BRAND.workingHours}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-ink-2">
                  Atelier roots
                </p>
                <p className="text-sm text-ink">{SUHI_BRAND.location}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[var(--radius-sheet)] bg-butter/35 p-4 text-xs leading-relaxed text-ink sm:p-6">
            <p className="font-semibold text-accent">
              Quick policy links
            </p>
            <div className="mt-2 flex flex-wrap gap-4">
              <Link href="/policies/shipping" className="inline-flex min-h-[36px] items-center underline underline-offset-4 hover:text-accent">
                Shipping timeline
              </Link>
              <Link href="/policies/returns" className="inline-flex min-h-[36px] items-center underline underline-offset-4 hover:text-accent">
                Exchanges &amp; store credit
              </Link>
            </div>
          </div>
        </div>

        <div className="rounded-[var(--radius-sheet)] border border-rule bg-paper-2 p-5 sm:p-10 lg:col-span-7">
          {submitted ? (
            <div className="flex h-full flex-col items-center justify-center py-10 text-center sm:py-12" role="status">
              <Info className="h-12 w-12 text-accent" aria-hidden="true" />
              <h2 className="mt-4 font-display text-3xl font-semibold text-ink">
                Preview form notice
              </h2>
              <p className="mt-2 max-w-md text-sm text-ink-2">
                Nothing was sent because this storefront preview is not wired to an email server yet. Message Team Suhi directly on WhatsApp ({SUHI_BRAND.whatsappDisplay}) or email {SUHI_BRAND.email} for assistance.
              </p>
              <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <button
                  type="button"
                  onClick={() => { setSubmitted(false); setName(""); setEmail(""); setMessage(""); }}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full border border-edge px-5 py-2.5 text-sm font-medium text-ink"
                >
                  Reset form
                </button>
                <a
                  href={SUHI_BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-ink hover:bg-accent-deep"
                >
                  Open WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} data-endpoint="" className="space-y-4 sm:space-y-5">
              <h2 className="font-display text-3xl font-semibold text-ink">
                Send us a note
              </h2>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-ink-2">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Priya Sharma"
                    className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-ink-2">
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-topic" className="mb-1.5 block text-xs font-medium text-ink-2">
                  Topic
                </label>
                <select
                  id="contact-topic"
                  name="topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="min-h-[44px] w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink focus:border-accent focus:outline-none"
                >
                  <option>Custom Length &amp; Sizing</option>
                  <option>Order Status &amp; Express Dispatch</option>
                  <option>Size Exchange &amp; Store Credit</option>
                  <option>Gifting &amp; Bulk Inquiries</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-ink-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your Order ID, preferred measurements, or styling question..."
                  className="w-full rounded-[var(--radius-card)] border border-edge bg-paper px-4 py-3 text-sm text-ink placeholder-muted focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="min-h-[48px] w-full rounded-full bg-accent py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-deep"
              >
                Send message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
