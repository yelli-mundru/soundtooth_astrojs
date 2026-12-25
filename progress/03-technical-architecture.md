# Phase 3 — Technical Architecture

> Status: **Done** (2026-12-25)
> Stack: **Astro 5+** (`output: "static"`, strict TS) · **Tailwind CSS v4** (`@tailwindcss/vite`) · **Vanilla TS** · **GSAP + `ScrollTrigger`**

## 1. Folder Structure (`soundtoothsc/`)

```text
soundtoothsc/
├── astro.config.mjs              # output: "static", Tailwind v4 Vite plugin, site URL
├── tsconfig.json                 # extends astro/tsconfigs/strict
├── package.json
├── README.md                     # Project-specific README (separate from docs/README.md)
├── DESIGN_SYSTEM.md              # Living design tokens & component specs (Phase 2)
├── IMPLEMENTATION_LOG.md         # Status hub & resume pointer
├── progress/                     # Per-phase logs (05-pages/ added in Phase 5)
├── public/                       # Fixed-URL untouched files only (favicon.svg, robots.txt)
└── src/
    ├── content.config.ts         # Astro 5 Content Layer API (glob() + astro/zod)
    ├── content/
    │   └── work/                 # Case study Markdown entries (2 seeded initially)
    │       ├── gnome-care.md
    │       └── cura-lab.md
    ├── data/
    │   ├── navigation.ts         # Header/drawer/footer links & social badges
    │   ├── clients.ts            # Client logo list (structured metadata)
    │   └── team.ts               # About page leadership, core team & awards data
    ├── assets/                   # Generated images processed via <Image /> (WebP/AVIF)
    │   ├── hero/
    │   ├── capabilities/
    │   ├── work/
    │   └── about/
    ├── styles/
    │   └── global.css            # @import "tailwindcss"; + @theme tokens + @layer base
    ├── layouts/
    │   └── BaseLayout.astro      # SEO <head>, Google Fonts, <ClientRouter />, Header, Drawer, Footer
    ├── components/
    │   ├── layout/
    │   │   ├── Header.astro      # Fixed transparent header (S monogram + (MENU)), theme prop
    │   │   ├── MenuDrawer.astro  # Full-screen #e95027 drawer + hover preview
    │   │   └── Footer.astro      # Split black footer + 2x2 social badges
    │   ├── ui/
    │   │   ├── PillButton.astro  # Outlined pill CTA & category tag primitive
    │   │   ├── SocialBadge.astro # Circular outlined BE/DB/IG/LI links
    │   │   ├── AwardBadge.astro  # Rotating outer ring + inner cup (pure CSS)
    │   │   ├── MarqueeRow.astro  # Pure CSS @keyframes horizontal marquee (0 KB JS)
    │   │   └── PageSwitcher.astro# Bottom HOME / WORK / ABOUT / NEXT PROJECT links
    │   └── sections/
    │       ├── CaseStudyCard.astro   # Reused on Home Featured Work & /work index
    │       └── ClientLogoGrid.astro  # 4x6 hairline-bordered rounded logo grid
    ├── scripts/                  # Browser-only TypeScript (NO server secrets!)
    │   ├── menu.ts               # Drawer open/close, Escape key, focus/aria-expanded, hover preview
    │   ├── reveal.ts             # Tier 4 IntersectionObserver one-shot reveals (html.js-ready)
    │   └── animations.ts         # Tier 5 GSAP + ScrollTrigger (matchMedia + astro lifecycle)
    └── pages/
        ├── index.astro           # / — Home (theme="light")
        ├── work/
        │   ├── index.astro       # /work — Work Index (theme="dark")
        │   └── [id].astro        # /work/[id] — Case Study detail (getStaticPaths + render())
        ├── about.astro           # /about — About Us (theme="light")
        └── 404.astro             # Custom Not Found page
```

## 2. Routing & Rendering Mode
- **`output: "static"`** — every route prerenders to pure HTML/CSS on CDN (**no adapter needed** since there is no SSR/auth/DB yet).
- Dynamic case study routes use **`src/pages/work/[id].astro`** with `getStaticPaths()` and `await render(entry)` (Astro 5+ APIs — **not** legacy `entry.slug` or `entry.render()`).
- **View Transitions:** `<ClientRouter />` from `astro:transitions` in `BaseLayout.astro` for smooth soft navigation, using unique `transition:name={`work-cover-${entry.id}`}` per card.

## 3. Content Collection Schema (`src/content.config.ts`)
- **`work` collection** (`loader: glob({ pattern: "**/*.md", base: "./src/content/work" })`):
  - `title`: `string`
  - `category`: `string` (e.g., `"LAWNCARE"`, `"TRADITIONAL MEDICINE"`)
  - `summary`: `string`
  - `tags`: `string[]` (e.g., `["UI/UX", "DESIGN", "DEVELOPMENT"]`)
  - `featured`: `boolean` (shows on Home Featured Work)
  - `order`: `number` (controls display & `NEXT PROJECT` order)
  - `hasAward`: `boolean` (default `false`)
  - `awardText`: `string` (optional)
  - `heroTheme`: `enum(["light", "dark", "cream"])`
  - `coverImage`: `image()` *(Astro schema helper — validates local `src/assets/` path automatically!)*
  - `mobileCoverImage`: `image().optional()`
  - `palette`: `string[]` (case study brand system swatches)
  - `body`: Markdown narrative rendered with `<Content />`

> **Concept note:** Using `image()` inside `src/content.config.ts` validates image paths at build time and hands optimized image metadata straight to `<Image />`.

## 4. Client Script & GSAP Lifecycle Contract
All 3 browser modules in `src/scripts/` follow strict Astro `<ClientRouter />` safety:
1. **`menu.ts`:** Binds on `astro:page-load` using `AbortController` (`{ signal }`), aborts on `astro:before-swap`. Toggles `aria-expanded`, `hidden`/`autoAlpha`, locks body scroll while open, closes on `Escape` or link click.
2. **`reveal.ts`:** Adds `html.js-ready`, runs one-shot `IntersectionObserver` (`obs.unobserve()` after reveal), immediately reveals all under `prefers-reduced-motion: reduce`, disconnects on `astro:before-swap`.
3. **`animations.ts`:**
   - Single `gsap.registerPlugin(ScrollTrigger)`.
   - Initializes on `astro:page-load`, calls `mm?.revert()` on `astro:before-swap`.
   - Wraps everything inside `gsap.matchMedia()` (`isDesktop: "(min-width: 768px)"`, `isMobile`, `reduceMotion: "(prefers-reduced-motion: reduce)"`).
   - Returns early if `reduceMotion` is `true`.
   - Hero `<h1>` stays visible immediately (no startup delay hiding LCP); parallax & `pin` gated inside `isDesktop`.
   - Uses `ease: "none"` on all `scrub` ScrollTriggers and guards empty selectors.

## 5. Key Concept Trade-offs
- **Single `BaseLayout.astro`:** No extra `WorkLayout` needed yet — a `theme="light" | "dark"` prop switches `<Header />` ink and default canvas cleanly without over-abstracting.
- **No React / Svelte / Vue:** Zero UI framework overhead; all interactivity is `<dialog>`/drawer vanilla TS + CSS transitions + GSAP.
- **`src/assets/` over `public/`:** All generated images go into `src/assets/` so Astro generates WebP/AVIF + `srcset` + exact `width`/`height` automatically.

## 6. Next Step (Exit Checkpoint)
User approves this architecture → proceed to **Phase 4 — Shared Foundation**:
1. Scaffold Astro 5+ (`output: "static"`, strict TS) inside `soundtoothsc/`.
2. Install Tailwind v4 (`@tailwindcss/vite`) and `gsap`.
3. Implement `global.css`, Google Fonts, `BaseLayout.astro`, `Header.astro` (`S` monogram), `MenuDrawer.astro`, `Footer.astro`, starter UI primitives, `menu.ts`, `reveal.ts`, and `animations.ts`.
4. Verify `npm run dev` boots cleanly.
