# Design: SUHI Storefront

The locked system for the Jaipur womenswear store. Every Hallmark run reads this first and all storefront pages share it. Change it on purpose; the file is the rule.

## System
- Genre: editorial
- Shape of the first page: Split Studio
- Theme: brand (vibe: "playful Jaipur craft in crisp editorial form")
- Axes: light/high-contrast-serif/chromatic-cherry · posture: restrained

## Tokens
`src/app/tokens.css` is the source of truth. The core roles:
```css
:root {
  --color-paper: oklch(96.1% 0.014 74.4);
  --color-paper-2: oklch(98.4% 0.008 73.7);
  --color-paper-3: oklch(93.5% 0.022 72.0);
  --color-blush: oklch(89.0% 0.042 7.0);
  --color-butter: oklch(84.4% 0.118 90.8);
  --color-ink: oklch(28.3% 0.040 34.2);
  --color-ink-2: oklch(40.0% 0.062 33.8);
  --color-muted: oklch(46.0% 0.058 33.5);
  --color-rule: oklch(87.2% 0.022 68.0);
  --color-edge: oklch(60.0% 0.048 36.0);
  --color-accent: oklch(45.5% 0.155 14.1);
  --color-accent-ink: oklch(98.4% 0.008 73.7);
  --color-focus: oklch(45.5% 0.190 14.1);
  --font-display: var(--font-cormorant), "Cormorant Garamond", Georgia, serif;
  --font-body: var(--font-dm-sans), "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --font-outlier: var(--font-caveat), "Caveat", cursive;
  --radius-card: 6px;
  --radius-pill: 999px;
  --rule-hair: 1px;
  --shadow-card: none;
}
```
The spacing scale, the 1.25 type scale, the easings and the durations live in `src/app/tokens.css`.

## Controls
- Primary: `--color-accent` fill with `--color-accent-ink` text · pill radius (`999px`) · `44px` to `48px` height · sentence case, untracked.
- Secondary: `--color-edge` outline or typographic underline · same height range · never brighter than primary.

## Motion
- Character: calm · `transform` and `opacity` only (`--dur-micro` 120ms, `--dur-short` 220ms, `--dur-long` 420ms) · paused animations and instant states under `prefers-reduced-motion: reduce`.

## Exports
`src/app/tokens.css` (`@theme static` for Tailwind v4 + `:root` layout tokens) and `src/app/base.css` layered into `src/app/globals.css`.
