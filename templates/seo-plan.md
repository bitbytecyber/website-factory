# SEO plan — {{Project name}}

> Stage 7 deliverable (SEO). Canonical origin: `NEXT_PUBLIC_SITE_URL` = {{https://…}}

## 1. Intent map
| URL | Primary intent | Secondary terms | How the page answers it |
| --- | --- | --- | --- |

## 2. Metadata
| URL | Title | Description | Canonical | OG image |
| --- | --- | --- | --- | --- |

## 3. Structured data
| Type | Pages | Source of truth |
| --- | --- | --- |
| Organization | all | `src/lib/seo.ts` |
| BreadcrumbList | depth ≥ 2 | |
| Service / Product / SoftwareApplication / FAQPage / LocalBusiness / Article | | |

## 4. Technical
- [ ] sitemap.xml lists all indexable routes
- [ ] robots.txt correct per environment (`NEXT_PUBLIC_ALLOW_INDEXING`)
- [ ] One h1 per page, no skipped heading levels
- [ ] All images have appropriate alt text
- [ ] Internal links: every page ≤ 3 clicks from home
- [ ] 404 returns HTTP 404
- [ ] No duplicate titles/descriptions

## 5. Post-launch (manual)
Search Console & Bing Webmaster verification, sitemap submission, analytics/conversion events, redirects from any previous site.
