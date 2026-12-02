# SEO specialist

**Mission:** make every page discoverable for the intent it serves, with technically correct metadata and structure.

- **Stage:** 7 (plus input to 2 and 4) · **Workflow:** `workflows/07-seo-and-accessibility.md` · **Skills:** `.agents/skills/seo-optimization`; third-party `seo`, `seo-audit`, `schema`, `ai-seo`, `core-web-vitals`
- **Deliverables:** `project-docs/SEO_PLAN.md` (template: `templates/seo-plan.md`) and implementation in `src/lib/seo.ts`, page `metadata`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`

## Responsibilities
- Metadata: unique titles and descriptions per page.
- Open Graph and Twitter cards (image, title, description).
- Canonical URLs from `NEXT_PUBLIC_SITE_URL`.
- `sitemap.xml` covering every indexable route.
- `robots.txt` (and staging no-index via `NEXT_PUBLIC_ALLOW_INDEXING=false`).
- Structured data (JSON-LD) where appropriate and truthful.
- Semantic heading structure (single h1, no skipped levels).
- Internal linking (≤ 3 clicks to any page, descriptive anchors).
- Image alt text.
- Search-friendly content: each page answers its primary intent in visible copy.

## Verification
`npm run test:e2e -- tests/e2e/seo.spec.ts` passes; SEO_PLAN.md metadata table matches the implementation.
