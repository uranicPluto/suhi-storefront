# SUHI — Contemporary Indian Fashion Storefront

A complete, editorial-first Next.js e-commerce redesign concept for **[SUHI](https://shopsuhi.com/)** — contemporary Indian womenswear rooted in Jaipur craftsmanship and founded by Priyanshi & her mother Sudha.

## Design Direction & Identity

- **Visual Palette**: Warm Cream (`#F8F1E8`), Soft Blush (`#F2C9D0`), Cherry Red (`#9B243D`), Chocolate Brown (`#6B4036`), Butter Yellow (`#E9C96C`), Crisp White (`#FFFFFF`)
- **Typography**: Self-hosted `Cormorant Garamond` (editorial serif), `DM Sans` (body & navigation), and `Caveat` (playful handwritten notes)
- **Craft & Product Data**: Built directly from SUHI's real product catalogue (36 products across Tops, Dresses, Co-ords, and Skirts & Skorts), collections (`Madam Un-Sanskari`, `Tattva`, `Tropical Ties`, `Date Night Edit`, `Birthday Outfit`, `Concert Ready`, `Steal Deals`, `Bestsellers`), verified customer reviews, `#SUHISQUAD` reels, and Jaipur store policies.

## Storefront Routes

- `/` — Editorial campaign hero, category showcase, bestsellers, personality edits, founder craft story, interactive `#SUHISQUAD` video reels, verified love notes & newsletter
- `/shop`, `/collections/[slug]`, `/tops`, `/dresses`, `/skirts`, `/co-ords`, `/new-in` — Dynamic filtering by category, size (`2XS`–`XXL`, `FREESIZE`), price range, colour swatch, search & sorting
- `/products/[handle]` — Multi-angle gallery with hover/lightbox zoom, sibling colourway switcher, `Padding` / `Straps` variant pricing, interactive `IN`/`CM` size guide modal, sticky mobile Add to Bag bar & JSON-LD product schema
- `/about`, `/contact`, `/account`, `/cart`, `/checkout`, `/policies/[slug]` — Full brand story, WhatsApp concierge (`+91 92512 44670`), persistent bag & wishlist, streamlined checkout with Order Confirmation, and store policies

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling & Motion**: Tailwind CSS v4, Framer Motion, GSAP (`ScrollTrigger`), Lucide Icons

## Local Development

```bash
npm install
npm run dev
```

Build & verify:

```bash
npm run lint
npx tsc --noEmit
npm run build
```
