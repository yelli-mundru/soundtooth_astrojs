# Phase 4 — Shared Foundation

> Status: **Done — Ready for Checkpoint Review** (2026-12-25)

## What Was Built
- **Config & Docs:** `package.json`, `astro.config.mjs` (`output: "static"`, `@tailwindcss/vite`, hover prefetch), `tsconfig.json` (strict), `.gitignore`, `README.md`, `public/favicon.svg`, `public/robots.txt`.
- **Styles & Tokens:** `src/styles/global.css` with Tailwind v4 `@theme` tokens, `@layer base`, `prefers-reduced-motion` safety rule, pure CSS marquee `@keyframes`, slow rotating award ring `@keyframes`, and `html.js-ready` progressive reveal rules.
- **Navigation Data:** `src/data/navigation.ts` (`SITE`, `MENU_ITEMS`, `FOOTER_LINKS`, `SOCIAL_LINKS`).
- **Layout & Chrome:**
  - `src/layouts/BaseLayout.astro` — SEO `<head>`, Google Fonts (`Syne`, `Instrument Serif`, `Geist Mono`), `<ClientRouter />`, `theme` prop, script imports.
  - `src/components/layout/Header.astro` — Fixed transparent header with stylized **`S`** monogram + `(MENU)` toggle.
  - `src/components/layout/MenuDrawer.astro` — Full-screen `#e95027` orange drawer with staggered hairline-bordered rows & `(CLOSE)`.
  - `src/components/layout/Footer.astro` — Split `#000000` footer with `"this is the footer."`, `*`, 2×2 social badges, bottom bar.
- **UI Primitives:** `PillButton.astro`, `SocialBadge.astro`, `AwardBadge.astro`, `MarqueeRow.astro`, `PageSwitcher.astro`.
- **Client Scripts (`<ClientRouter />`-safe):**
  - `src/scripts/menu.ts` — `AbortController` teardown on `astro:before-swap`, `Escape` key, `aria-expanded`, body scroll lock.
  - `src/scripts/reveal.ts` — Tier 4 one-shot `IntersectionObserver` with `prefers-reduced-motion` bypass and `.disconnect()` cleanup.
  - `src/scripts/animations.ts` — Tier 5 GSAP + `ScrollTrigger` wrapped in `gsap.matchMedia()`, `mm?.revert()` on `astro:before-swap`, hero `<h1>` LCP kept visible.
- **Shell Pages:** `index.astro`, `work/index.astro`, `about.astro`, `404.astro`.

## Key Concepts Solidified
- `<ClientRouter />` keeps the JS runtime alive across routes, so all DOM init runs on `astro:page-load` and teardown runs on `astro:before-swap`.
- Pure CSS marquees (`translateX(-50%)`) & slow award ring rotation eliminate `Marquee3k` (0 KB JS).
- Tailwind v4 needs zero `tailwind.config.js` — `@tailwindcss/vite` + `@theme` in `global.css` handles tokens directly.
- **Future project note:** `soundtoothsc` was scaffolded on Astro `^5.7.0`. For future projects, use the **latest stable Astro release** (e.g., `7.5.3` or latest stable available). Logged to `.agents/skills/astro-gsap-replicate/LEARNINGS.md`.

## Verification
- `npm install`: 302 packages installed cleanly.
- `ASTRO_TELEMETRY_DISABLED=1 npm --prefix soundtoothsc run build`: **Passed in 617ms** (4 static pages: `/`, `/work/`, `/about/`, `/404.html`).
  - `ClientRouter`: `4.56 kB` gzipped
  - `BaseLayout` client bundle (GSAP + ScrollTrigger + `menu.ts` + `reveal.ts`): `46.27 kB` gzipped
- Minor fix applied: corrected relative import path in `src/pages/work/index.astro` (`../` → `../../`).

## Next Step
Inspect the shell visually (or approve checkpoint) → start **Phase 5 — Page Implementation** (`progress/05-pages/`), generating cohesive imagery and building **Home (`/`)** first.
