# Phase 1 — Design Discovery

> Status: **Done** (2026-12-25)
> Reference: `https://houndstoothsc.com/`

## 1. Sitemap
- `/` — Home (light hero → dark capabilities → light/dark featured work → light clients → dark footer)
- `/work` — Work Index (dark `#000000` theme)
- `/about` — About Us
- `/work/[slug]` — Case Study template (Astro Content Collection; 1–2 initial entries, easily extensible to all 9)
- `mailto:contact@houndstoothsc.com` — Contact action

## 2. Shared Chrome & Components
- **Header (`position: fixed`, transparent):** `H` monogram logo (left) + `(MENU)` button (right). Dark text on light pages, white text on dark pages.
- **Full-Screen Menu Drawer:** Solid `#e95027` orange overlay with `(CLOSE)`, 4 hairline-bordered staggered rows (`HOME (01)`, `WORK (02)`, `(03) ABOUT`, `(04) CONTACT`), hover preview media.
- **Footer (`#000000`):** Two-column split (`"this is the footer."` + oversized `*` left; 2×2 circular outlined social badges `BE`, `DB`, `IG`, `LI` right) + bottom bar (`ABOUT`, `WORK`, `CONTACT` left; brand/year right).
- **Shared Components:** `Header`, `MenuDrawer`, `Footer`, `SocialBadge`, `PageSwitcher`, `MarqueeRow`, `CaseStudyCard`, `AwardBadge`, `PillButton`, `ClientLogoGrid`.

## 3. Page & Section Inventory
- **Home (`/`):**
  1. Hero (light) — giant `HELLO` (`Syne` 800), overlapping italic `"We are"`, 4-image collage, split micro-tagline, edge-to-edge cropped `HOUNDSTOOTH` wordmark.
  2. Focused Capabilities (`#000000`) — centered serif H2 + 3 horizontal marquee rows (`BRAND IDENTITIES`, `E-COMMERCE WEBSITES`, `DESIGN SYSTEMS`) + Guild Capital callout.
  3. Featured Work (white → dark) — `FEATURED / WORK` title + 3 stacked white-framed cards (Hedley & Bennett, Gnome, Cura x Cura) + pill `VIEW ALL` CTA.
  4. Clients (white) — split header + 4×6 hairline-bordered rounded logo grid.
- **About (`/about`):** Hero (`Thinkers & / Builders`), 5 Services, Guild Capital + 3 SVG compositions, HT Values (4 cards), Core Team table (rotated `#080af0` `(TEAM)` label & full-row electric blue hover), Awards (`#020202` w/ `#161616` grid lines), page switcher.
- **Work (`/work`):** Dark hero (`Our / Work`), project cards w/ category tags & optional rotating award rings, page switcher.
- **Case Study (`/work/[slug]`, Gnome sampled):** Brand-themed hero, `who, why and how`, brand system (`type`, `palette`, `elements`), marquee strips, `deep dive`, `AWARDS`, `NEXT PROJECT` / `WORK` switcher.

## 4. Animation Cost Ladder Mapping

| Interaction / Element | Live Site Tool | Planned Tier & Tool |
|---|---|---|
| Image lazy loading | `Lozad.js` | Native HTML / Astro `<Image />` (0 KB JS) |
| Horizontal marquees | `Marquee3k` | Tier 2 — CSS `@keyframes` (0 KB JS) |
| Hovers, team row highlight, award ring rotation | CSS / JS | Tier 1 — CSS Transitions (0 KB JS) |
| Menu drawer toggle & hover preview | JS | Tier 1 CSS + minimal Vanilla TS |
| Simple section / logo grid reveals | `ScrollTrigger` | Tier 4 — `IntersectionObserver` + CSS (~0.5 KB JS) |
| Hero staggered entrance timeline | `GSAP` + `SplitType` | Tier 5 — GSAP `timeline()` (keep `<h1>` LCP safe) |
| Collage / featured work scroll parallax | `ScrollTrigger` | Tier 5 — GSAP `ScrollTrigger` (`scrub`, `ease: "none"`, desktop-only via `gsap.matchMedia()`) |
| Smooth inertial scroll | `ScrollSmoother` | Skipped → native scroll |

## 5. Decisions & Trade-offs

| Date | Decision | Why |
|---|---|---|
| 2026-12-25 | Merge `astro-gsap-base-rules.md` into `SKILL.md` Section 5; delete `replication-workflow.md` | Single source of truth for workflow & rules |
| 2026-12-25 | Move `README.md` into `docs/README.md` | Root README is for learning docs; `soundtoothsc/` gets its own README |
| 2026-12-25 | Project folder named `soundtoothsc/` | Keeps Astro app cleanly separated from `docs/` and `.agents/` |
| 2026-12-25 | Build Home + Work + About + 1–2 Case Studies via Content Collection template | Fast vertical slice; adding more case studies is just adding content files |
| 2026-12-25 | Substitute commercial `swear-display` with free Google Font `Instrument Serif` italic | Zero licensing cost; already part of the site's visual system |
| 2026-12-25 | Generate cohesive original imagery for assets | Matches layout/aspect ratios cleanly without copyrighted photos/logos |
| 2026-12-25 | Skip `ScrollSmoother` → native scroll + GSAP `ScrollTrigger` | Better accessibility, INP, and `<ClientRouter />` compatibility |
| 2026-12-25 | Skip community GSAP MCP; use Context7 + Astro Docs MCP + Playwright MCP + Firecrawl + Chrome DevTools | Official/maintained docs & verification tools without stale community servers |

## 6. Open Questions & Unknowns
- [ ] Confirm final brand/copy adaptations for `soundtoothsc` vs. placeholder studio copy during Phase 3/4.
- [ ] Fine-tune exact `ScrollTrigger` `start`/`end`/`scrub` values and `768px` tablet layout visually during Phase 5 screenshot verification (not extracted programmatically from live site JS/CSS).
- [ ] Fix live-site quirks: link Featured Work #1 to its case study instead of `javascript:void(0)`, and include Cura x Cura equivalent in Work index.

## 7. Learnings & Tooling Notes
- **Tooling verified:** `context7_context7`, `astro-docs`, `chrome_devtools`, `playwright` (27 tools), `firecrawl_firecrawl` (41 tools).
- **MCP config location in Antigravity:** `~/.gemini/config/mcp_config.json` (remote HTTP uses `serverUrl`).
- **Live site JS weight lesson:** `houndstoothsc.com` ships `ScrollSmoother`, `SplitType`, `Marquee3k`, and `Lozad` — 4 of these can be replaced by native browser APIs, Astro `<Image />`, and CSS `@keyframes` with zero runtime JS.
- **Fixed transparent header pitfall:** On `houndstoothsc.com`, the transparent `(MENU)` button occasionally overlaps right-aligned text while scrolling — keep contrast/placement readable when building `Header.astro`.
