# Phase 5A — Home Page (`/`)

> Status: **Built — Pending Visual Verification** (2026-12-26)
> File: [src/pages/index.astro](../../src/pages/index.astro)

## Sections Built
1. **Hero (Light):** Giant `HELLO` `<h1>` (visible immediately for LCP), overlapping italic `"We are"`, 4-image editorial collage (`data-parallax-y` desktop-only GSAP scrub), split micro-tagline, edge-to-edge cropped `SOUNDTOOTH` wordmark.
2. **Focused Capabilities (`#000000`):** Centered `Instrument Serif` H2 + 3 pure-CSS horizontal marquee rows (`BRAND IDENTITIES`, `E-COMMERCE WEBSITES`, `DESIGN SYSTEMS`) + studio network callout.
3. **Featured Work (White → Dark):** Giant `FEATURED / WORK` title + 3 stacked `CaseStudyCard` items pulled from the `work` Content Collection (all linked properly — fixed live-site `javascript:void(0)` quirk!) + oversized pill `VIEW ALL` CTA.
4. **Clients (`ClientLogoGrid.astro`):** Split header + responsive 2/3/4-column rounded hairline grid with 20 typographic client marks.

## Assets Note
- Hero collage uses 4 crisp Swiss-editorial SVG visuals (`src/assets/hero/hero-1-laptop.svg` … `hero-4-apparel.svg`) because `gemini-nano-banana-3` returned HTTP 503 capacity unavailable. Can swap for photorealistic PNG/JPGs anytime without changing layout code.
