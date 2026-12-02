---
name: ui-ux-design
description: Website Factory page and section design. Turns SITEMAP.md page specs and DESIGN_SYSTEM.md into concrete layouts — section composition, hierarchy, responsive behaviour, interaction states — before or during implementation. Use when designing a new page/section or reworking one that reads as templated.
---

# UI/UX design

Used by the creative director and frontend agents. Companion skills: **impeccable** (`/impeccable shape`, `/impeccable layout`, `/impeccable critique`), **design-taste-frontend**, **web-design-guidelines**, optional **ui-ux-pro-max**.

## For each page
1. Re-read the page spec: purpose, persona, primary question, primary CTA.
2. Sketch the **section sequence** as a rhythm: vary density and layout (full-bleed statement → structured list → dark diagram band → timeline …). Never repeat the same layout twice in a row.
3. For each section decide: the one thing the eye lands on first; the layout primitive (split, list rows, matrix, timeline, diagram, table, quote, media); what collapses on mobile and how.
4. Define **states**: hover, focus-visible, active, disabled, loading, empty, error, success.
5. Define **responsive behaviour** at 390 / 768 / 1024 / 1440: what stacks, what hides (rarely), what reorders, tap targets ≥ 44px.

## Composition heuristics
- Lead with the claim, not decoration; the hero must say what the business does within 5 seconds.
- Use real structure for real content: comparisons → table; sequences → ordered list/timeline; specs → definition list; relationships → diagram.
- Prefer lists and hairlines to boxes. Cards only when items are independently actionable.
- Asymmetry with intent: a 12-column grid with offset headings reads more designed than centred stacks.
- Icons only when they add meaning; never decorative icon grids.
- One primary CTA style per view.

## Output
Layout notes appended to the page's entry in `project-docs/SITEMAP.md` (section → layout primitive → responsive notes), then implementation via `frontend-development`.

## Comp first
Design pages against the **approved comp** (`project-docs/comps/`, checkpoint C) and the chosen direction in `project-docs/DESIGN_DIRECTIONS.md`. Inner pages inherit the comp's system; they don't fall back to the starter's section patterns (mono kicker + headline, hairline card grid, numbered steps, dark CTA band) unless the comp uses them. Before building a page, sketch its section list with one *distinct* move per page so the site doesn't repeat one rhythm top to bottom.
