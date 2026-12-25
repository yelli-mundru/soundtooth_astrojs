# Phase 5B — Work Index (`/work`)

> Status: **Built — Pending Visual Verification** (2026-12-26)
> File: [src/pages/work/index.astro](../../src/pages/work/index.astro)

## Sections Built
- Dark `#000000` hero (`Our` italic serif / `Work` bold `Syne`).
- Project cards rendered from `getCollection("work")` sorted by `order` (`Hearth & Loom`, `Meadow` w/ rotating `AwardBadge`, `Apotheca` — includes all 3 featured projects, fixing the live site's missing Cura x Cura quirk).
- Shared `transition:name={`work-cover-${entry.id}`}` for smooth hero morphs into `/work/[id]`.
- Bottom `PageSwitcher` (`HOME` / `ABOUT`).
