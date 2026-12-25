# Design System — `soundtoothsc`

> Source reference: `https://houndstoothsc.com/`
> Status: Draft *(awaiting Phase 2 checkpoint approval; refine in page context during Phase 5)*

## 1. Typography

All fonts loaded via **Google Fonts** (free, no commercial licensing required; `Instrument Serif` italic substitutes commercial `swear-display`).

| Role | Family | Weights | Size (Mobile → Desktop) | Line Height | Letter Spacing |
|---|---|---|---|---|---|
| Display Hero (`HELLO` / `WORK`) | `Syne`, sans-serif | `800` | `clamp(4.25rem, 12.5vw, 11.25rem)` (68 → 180px) | `1.05` | `-0.03em` |
| Editorial Accent (`"We are"`, italic) | `Instrument Serif`, serif *(italic)* | `400` | `clamp(3rem, 9vw, 8.125rem)` (48 → 130px) | `1.06` | `-0.01em` |
| Section Display (H2 — Capabilities) | `Instrument Serif`, serif | `400` | `clamp(2.25rem, 4.5vw, 4rem)` (36 → 64px) | `0.97` | `-0.01em` |
| Marquee Label (H3) | `Instrument Serif`, serif | `400` | `clamp(2.5rem, 7.3vw, 6.5625rem)` (40 → 105px) | `1.2` | `0.01em` |
| Big Pill CTA (`VIEW ALL`) | `Syne`, sans-serif | `700` | `clamp(2rem, 5.8vw, 5.1875rem)` (32 → 83px) | `1.08` | `-0.02em` |
| Nav Toggle (`(MENU)` / `(CLOSE)`) | `Syne`, sans-serif | `500` | `clamp(1.125rem, 1.9vw, 1.6875rem)` (18 → 27px) | `1.18` | `-0.04em` |
| Body Copy | `Syne`, sans-serif | `400` | `1rem` (16px) | `1.5` | `0` |
| Meta / Tags / Numbers (`(01)`, `LAWNCARE`) | `Geist Mono`, monospace | `400`–`500` | `0.75rem` → `0.875rem` (12 → 14px) | `1.4` | `0.04em` |

**Concept note:** Using `clamp(min, preferred, max)` lets headings scale smoothly from 375px phones to 1440px desktops without stacking 4 separate media queries.

## 2. Color Palette

| Token | Hex / Value | Usage |
|---|---|---|
| `--color-canvas` | `#ffffff` | Primary light page background (Home hero, Clients, About) |
| `--color-canvas-dark` | `#000000` | Primary dark surface (Capabilities, Work index, Footer) |
| `--color-surface-dark` | `#020202` | Awards dark section background (About) |
| `--color-surface-grid` | `#161616` | Subtle grid lines & muted dark dividers |
| `--color-text` | `#000000` | Primary ink on light surfaces |
| `--color-text-inverse` | `#ffffff` | Primary ink on dark surfaces |
| `--color-text-muted` | `#6b6b6b` | Secondary copy & subdued marquee repeats |
| `--color-border-light` | `#e2e2e2` | Hairline borders on light surfaces (logo grid, cards) |
| `--color-border-dark` | `rgba(255, 255, 255, 0.25)` | Footer dividers, circular social buttons |
| `--color-brand-orange` | `#e95027` | Full-screen menu drawer background & high-energy accent |
| `--color-brand-blue` | `#080af0` | About page `(TEAM)` label & active/hover row highlight |
| `--color-brand-yellow` | `#e9fe53` | Optional sparse highlight accent |

## 3. Spacing & Layout

- **Container max-width:** `1440px` (`max-w-[90rem]`) with full-bleed sections where specified (Hero wordmark, Marquees, Footer).
- **Horizontal gutters:** `1.25rem` (20px) mobile → `2rem` (32px) tablet → `3rem` (48px) desktop.
- **Header height:** `5.5rem` (88px) mobile → `7.625rem` (122px) desktop.
- **Grid systems:**
  - Clients grid: `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` (rounded hairline-bordered cells).
  - Footer main split: `grid-cols-1 md:grid-cols-2` with vertical center hairline on `md+`.
  - Social badges: `2×2` grid of circular outlined buttons.
- **Section vertical spacing:** `clamp(4rem, 9vw, 8rem)` (64px → 128px).

## 4. Breakpoints

| Name | Width | Notes |
|---|---|---|
| Mobile | default (`< 768px`) | Mobile-first base; separate mobile card crops where needed |
| Tablet | `768px` (`md`) | 2-col footer split, expanded padding, 3-col client grid |
| Desktop | `1024px` (`lg`) / `1280px` (`xl`) | 4-col client grid, desktop-only GSAP parallax (`isDesktop: >= 768px`) |

## 5. Components & Visual Patterns

- **Header:** Fixed, transparent, `S` monogram left + uppercase `(MENU)` button right; accepts `theme="light" | "dark"` prop to invert ink color cleanly.
- **Menu Drawer:** Full-viewport fixed overlay (`#e95027`), hairline horizontal dividers (`1px solid #000`), staggered link alignment, hover preview media, `(CLOSE)` button top-right.
- **Pill Buttons / CTAs:** Full pill radius (`rounded-full`), `2px solid` border (`#000` on light, `#fff` on dark), subtle color inversion on hover (`transition-colors`).
- **Category Tags:** Small uppercase `Geist Mono` pills with `1px solid` hairline border.
- **Case Study Cards:** White-framed card on dark showcase / clean card on `/work`, wide desktop media (`~2:1`), optional rotating `AwardBadge` (ring rotates slowly via CSS `@keyframes`).
- **Borders / Radii:** Sharp editorial hairlines (`1px`) for tables/grids, large rounded frames (`1rem`–`1.5rem`) on logo grid & cards, full pills (`9999px`) on CTAs and social badges.

## 6. Image & Media Treatments

| Usage | Aspect Ratio | Object Fit / Position | Loading |
|---|---|---|---|
| Hero Collage (4 images) | Varied (`4/5`, `1/1`, `16/10`) | `cover` / `center` | `eager` (`fetchpriority="high"` on main front image) |
| Featured Work / Case Study Hero | `16/9`–`2/1` desktop, `4/3` mobile | `cover` / `center` | `lazy` (below fold on Home), `eager` on Case Study detail |
| Capability Marquee Vignettes | `4/3` or `1/1` | `cover` / `center` | `lazy` |
| Client Logo Cells | `16/9` cell padding | `contain` / `center` | `lazy` |

*(All local photos stored in `src/assets/` and rendered through Astro `<Image />` / `<Picture />` for WebP/AVIF & zero CLS.)*

## 7. Motion Principles

- **Default easing:**
  - UI entrances & reveals: `cubic-bezier(0.22, 1, 0.36, 1)` (`power3.out` in GSAP)
  - Scrubbed scroll choreography: `linear` (`ease: "none"` in GSAP)
- **Durations:** Micro/hover `200ms` · Drawer/UI `350ms` · Scroll reveal `600ms` · Hero entrance `700ms`
- **CSS-first rules:**
  - Marquees use pure CSS `@keyframes` horizontal `translateX(-50%)` (pause on hover).
  - Award ring uses pure CSS slow rotation (`@keyframes spin`, paused under reduced motion).
  - Hovers use explicit `transition-transform` / `transition-colors` — never `transition-all`.
- **GSAP usage (Tier 5 only):**
  - Hero staggered entrance (`gsap.timeline()`, keep `<h1>` LCP visible immediately without startup delay).
  - Desktop-only scroll parallax (`gsap.matchMedia()` `isDesktop: "(min-width: 768px)"`).
- **Reduced motion:** Global `@media (prefers-reduced-motion: reduce)` rule in `src/styles/global.css` (`@layer base`) + early return in `gsap.matchMedia()`.

## 8. Token Implementation (`src/styles/global.css`)

```css
@import "tailwindcss";

@theme {
  /* Fonts */
  --font-display: "Syne", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Instrument Serif", Georgia, serif;
  --font-mono: "Geist Mono", ui-monospace, monospace;

  /* Colors */
  --color-canvas: #ffffff;
  --color-canvas-dark: #000000;
  --color-surface-dark: #020202;
  --color-surface-grid: #161616;
  --color-ink: #000000;
  --color-ink-inverse: #ffffff;
  --color-ink-muted: #6b6b6b;
  --color-border-light: #e2e2e2;
  --color-border-dark: rgba(255, 255, 255, 0.25);
  --color-brand-orange: #e95027;
  --color-brand-blue: #080af0;
  --color-brand-yellow: #e9fe53;

  /* Easing */
  --ease-editorial: cubic-bezier(0.22, 1, 0.36, 1);
}
```
