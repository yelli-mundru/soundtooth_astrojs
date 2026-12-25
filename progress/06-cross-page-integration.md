# Phase 6 — Cross-Page Integration & Visual QA Fixes

> Status: **Fixes Applied — Ready for Re-Verification** (2026-12-26)

## QA Pass #1 Findings (`http://localhost:4321/`)
- **Console Errors:** 0 (72/72 network requests `200 OK`, fonts & Astro `_image` WebP/SVG assets loaded cleanly).
- **Soft Navigation:** `<ClientRouter />` transitions worked cleanly across `/`, `/work`, `/work/*`, `/about`. All 8/8 `[data-reveal]` elements revealed cleanly.

## Fixes Applied
| Priority | Issue | Fix |
|---|---|---|
| High | Mobile horizontal overflow (`+119px` on `375px`) | Added `overflow-x: clip` to `html`, clamped `MenuDrawer` item size + `overflow-hidden`, clamped `MarqueeRow` center labels (`max-w-[92vw]`) |
| High | Hero `"We are"` half-clipped behind laptop card | Raised text block to `z-30`, removed aggressive negative overlap (`mt-4 md:mt-6`) so `"We are"` sits cleanly visible on all viewports |
| High | `SOUNDTOOTH` wordmark clipped horizontally (`2429px` in `1440px`) | Scaled `Syne` 800 width to `clamp(2.25rem,9.1vw,10.25rem)` centered with `flex justify-center` |
| High | Invisible fixed header over dark sections on `/` | Switched `Header.astro` to `mix-blend-difference text-ink-inverse` (0 KB JS — automatically black on white, white on black everywhere!) |
| Medium | `Blocked aria-hidden` console warnings on drawer close | Move focus back to `(MENU)` trigger *before* setting `aria-hidden="true"` in `menu.ts` |
| Medium | Meadow circular `AwardBadge` clipped trailing `E` | Adjusted `<textPath>` `font-size="9.5"`, `letter-spacing="1.4"`, `textLength="264"` |
| Medium | Mobile hero tagline orphan wrap | Switched to balanced `2×2` grid on mobile (`grid-cols-2 md:flex`) |
| Medium | Tight right-edge headings on `/about` & `/work/apotheca-lab` | Refined `clamp()` scale on `Builders` & Case Study `<h1>`; widened Services grid gap |
| Low | Smooth CSS scroll interfering with `<ClientRouter />` swap | Removed `scroll-behavior: smooth` from `html` so soft-nav jumps cleanly to `top: 0` |

## Pending Follow-ups
- [x] Added subtle GPU-only GSAP scroll animations on mobile (`[data-parallax-y]` scaled `0.55×`, `[data-scrub-scale]` on hero laptop).
- [x] Re-verified via Playwright MCP (isolated Chromium): **0 console errors, 0 console warnings**, `overflowX: false` on mobile (`375×812`) & tablet (`768×1024`), active `transform` scrubbing confirmed on scroll.
- [x] Tightened `SOUNDTOOTH` wordmark to `clamp(1.6rem, 8vw, 9.75rem)` to eliminate minor `-9px`/`-19px` edge overhang on mobile/tablet.
- [ ] Run Phase 7 QA (`prefers-reduced-motion: reduce`, final `npm run build`, merge `LEARNINGS.md` into `SKILL.md`).
