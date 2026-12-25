# Phase 2 — Design System

> Status: **Done** (2026-12-25)
> Deliverable: [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md)

## Summary
- Defined full typography scale using free Google Fonts (`Syne`, `Instrument Serif` normal/italic substituting `swear-display`, and `Geist Mono`) with fluid `clamp()` sizing.
- Documented exact color tokens extracted from `houndstoothsc.com` (`#e95027`, `#080af0`, `#e9fe53`, `#000000`, `#ffffff`, `#020202`, `#161616`, plus light/dark border & muted tokens).
- Defined spacing, container width, grid patterns, breakpoints, component recipes, image aspect ratios, and motion tokens.
- Prepared the starter Tailwind v4 `@theme` block ready to drop into `src/styles/global.css` in Phase 4.

## Key Decisions
- Kept `Instrument Serif` italic as the editorial serif accent so all typography ships from Google Fonts with zero licensing blockers.
- Paired `Syne` display weights (700–800) with `Geist Mono` for index numbers (`(01)`–`(04)`) and category tags to match the studio's brutalist-editorial contrast.
- Specified CSS-first motion (`@keyframes` marquees, CSS hover/ring transitions) and reserved GSAP for Hero timeline & desktop-only parallax.

## Items to Refine Later (in Phase 5)
- Confirmed monogram **`S`** for `soundtoothsc` branding.
- Fine-tune exact `clamp()` min/max sizes, negative margins (overlapping `"We are"` under `HELLO`), and card padding visually against reference screenshots.

## Next Step
User reviews [DESIGN_SYSTEM.md](../DESIGN_SYSTEM.md) → proceed to **Phase 3 — Technical Architecture**.
