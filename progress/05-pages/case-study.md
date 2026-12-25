# Phase 5D — Case Study Template (`/work/[id]`)

> Status: **Built — Pending Visual Verification** (2026-12-26)
> File: [src/pages/work/[id].astro](../../src/pages/work/[id].astro)
> Collection Schema: [src/content.config.ts](../../src/content.config.ts)

## Seeded Entries (`src/content/work/`)
1. `hearth-and-loom.md` (`work-hearth.jpg` — generated studio photo)
2. `meadow-care.md` (`work-meadow.jpg` — generated studio photo, **969 kB → 62/135/207 kB WebP**, award badge)
3. `apotheca-lab.md` (`work-apotheca.jpg` — generated studio photo, **667 kB → 28/59/94 kB WebP**)

## Template Features
- Astro 5 Content Layer API (`glob()` loader + `astro/zod` + `image()` validation + `await render(entry)`).
- Dynamic `heroTheme` (`light` | `dark` | `cream`), category/tags, full-width `<Image loading="eager" fetchpriority="high" />` with matching `transition:name`.
- Color palette swatch grid driven by frontmatter `palette`.
- Marquee strip + styled Markdown narrative (`.case-prose` using `:global()` safely inside scoped `<style>`).
- Circular `NEXT PROJECT` link + `WORK` switcher.
