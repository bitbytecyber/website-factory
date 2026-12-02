---
name: seo-optimization
description: Website Factory stage 7 (SEO half). Produces project-docs/SEO_PLAN.md and implements metadata, canonical URLs, Open Graph/Twitter cards, sitemap.xml, robots.txt, JSON-LD structured data, heading structure, internal linking and alt text. Use after content and implementation, and whenever routes or copy change.
---

# SEO optimisation

Owned by `agents/seo-agent.md`; procedure in `workflows/07-seo-and-accessibility.md`.

**Third-party skills to run with this one** (pinned in `skills-lock.json`): `seo` (technical/on-page checklist), `seo-audit` (diagnosis, local and international SEO), `schema` (JSON-LD choice and validation), `ai-seo` (being cited by AI answers), `core-web-vitals`. This file maps their advice onto the starter. When they conflict with AGENTS.md (no invented statistics, reviews or proof; markup only for visible content), AGENTS.md wins.

## Implementation map (already wired in the starter)
| Item | Where |
| --- | --- |
| Site-wide defaults, title template, metadataBase | `src/app/layout.tsx`, `src/config/site.ts` |
| Per-page title/description/canonical/OG/Twitter | `pageMetadata()` in `src/lib/seo.ts`, called from each `page.tsx` |
| Default social image | `src/app/opengraph-image.tsx` (override per route with a sibling file) |
| Sitemap | `src/app/sitemap.ts` (add every indexable route) |
| Robots | `src/app/robots.ts` (`NEXT_PUBLIC_ALLOW_INDEXING=false` on staging) |
| Structured data | `organizationJsonLd`, `serviceJsonLd`, `faqJsonLd`, `breadcrumbJsonLd` + `<JsonLd>` |
| Canonical host | `NEXT_PUBLIC_SITE_URL` |

## Procedure
1. Build the **keyword/intent map** in SEO_PLAN.md: one primary intent per indexable page, secondary terms, and the page's answer to that intent. No keyword stuffing.
2. Verify metadata: unique titles ≤ 60 chars, descriptions 140–160 chars, canonical on every page, OG image present.
3. Structured data: Organization site-wide; Service, FAQPage, BreadcrumbList, Product/SoftwareApplication, Article as relevant. Only mark up content visible on the page.
4. Headings: one `h1` per page, no skipped levels (the e2e SEO test enforces this).
5. Internal links: every page reachable within 3 clicks; descriptive anchor text; related-content links on detail pages.
6. Images: meaningful `alt`, `next/image` with `sizes`, descriptive file names.
7. Update `src/app/sitemap.ts` and `tests/support/routes.ts` when routes change.
8. Run `npm run test:e2e -- seo` and fix failures.

## Done when
`tests/e2e/seo.spec.ts` passes, SEO_PLAN.md is complete, and no indexable page shares a title or description with another.
