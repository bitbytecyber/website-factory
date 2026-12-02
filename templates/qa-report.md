# QA report — {{Project name}}

> Stages 6–8 deliverable. Record evidence, not opinions: command output summaries, screenshot paths, measured values.

## 1. Summary
- **Status:** ready / ready with known limitations / not ready
- **Build commit:**
- **Date:**

## 2. Automated checks
| Command | Result | Notes |
| --- | --- | --- |
| `npm run lint` | | |
| `npm run typecheck` | | |
| `npm run build` | | |
| `npm run test:e2e` | | |
| `npm run test:a11y` | | |
| `npm run test:visual` | | |
| `npm run design:check` (detector findings per route) | | |
| `docker compose -f deploy/docker-compose.yml build` | | |

## 3. Visual QA rounds
| Round | Screenshots | Defects found | Fixed | Remaining |
| --- | --- | --- | --- | --- |
| 1 | `qa/screenshots/` | | | |

### Defect log
| # | Route | Viewport | Severity | Description | Evidence | Fix | Status |
| --- | --- | --- | --- | --- | --- | --- | --- |

## 3b. Design review
| Check | Result | Evidence |
| --- | --- | --- |
| Impeccable detector (every route) | | `npm run design:check` output |
| Taste checker (key pages) | | |
| `/impeccable critique` (home + key inner page) | | score / top issues |
| Finish review vs approved comp | | |
| Motion review (if motion) | | |
| Competitor test: could a competitor use this unchanged? | | |
| Squint test: hierarchy clear at a glance? | | |
| Comp test: home at 1440/390 matches the approved comp? | | |
| Waivers in `factory/design-gate.config.json` (each with reason) | | |

**Checkpoint D**: human's answer (verbatim), name, date:

## 4. Accessibility (WCAG 2.2 AA)
- axe results:
- Manual checklist: keyboard ☐ semantics ☐ contrast ☐ reflow/zoom ☐ target size ☐ reduced motion ☐
- Residual risks:

## 5. SEO
- seo.spec result · metadata uniqueness · structured data types · sitemap/robots verified

## 6. Performance
| Page | Profile | LCP | CLS | TBT | Score | Notes |
| --- | --- | --- | --- | --- | --- | --- |

## 7. Security & configuration
- Headers · env vars documented · secrets scan · form validation & rate limiting · `npm audit --omit=dev`

## 8. Known limitations

## 9. Manual configuration remaining
Domain & DNS · TLS (Certbot) · `NEXT_PUBLIC_SITE_URL` · `CONTACT_WEBHOOK_URL` · analytics · Search Console

## 10. Deployment & rollback
Image tag deployed · previous tag for rollback · steps (see docs/DEPLOYMENT.md)
