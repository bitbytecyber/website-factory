# Workflow 07 — SEO & accessibility

| | |
| --- | --- |
| **Agents** | `agents/seo-agent.md`, `agents/qa-agent.md` |
| **Skills** | `seo-optimization`, `accessibility-audit`; `web-design-guidelines` |
| **Entry** | 06 accepted |
| **Outputs** | `project-docs/SEO_PLAN.md`, QA_REPORT.md *Accessibility* section, fixes in code |
| **Next** | 08 Production readiness |

## SEO
1. `cp templates/seo-plan.md project-docs/SEO_PLAN.md`; fill the intent map and metadata table from CONTENT_PLAN.md.
2. Verify implementation (see the skill's map). Add JSON-LD types appropriate to the site.
3. `npx playwright test tests/e2e/seo.spec.ts` → fix until green.

## Accessibility (WCAG 2.2 AA)
1. `npm run test:a11y` → fix every violation.
2. Manual checklist from the accessibility-audit skill: keyboard, semantics, contrast, zoom/reflow, target size, reduced motion.
3. Record results and residual risks in QA_REPORT.md.

## Exit gate
- `npm run test:e2e` and `npm run test:a11y` pass.
- Manual checklist completed and recorded.
