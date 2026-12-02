# Workflow 07 — SEO & accessibility

| | |
| --- | --- |
| **Agents** | `agents/seo-agent.md`, `agents/qa-agent.md` |
| **Skills** | factory: `seo-optimization`, `accessibility-audit` · third-party: `seo`, `accessibility` (addyosmani/web-quality-skills), `seo-audit`, `schema`, `ai-seo` (marketingskills), `core-web-vitals`, `web-design-guidelines` |
| **Entry** | 06 accepted |
| **Outputs** | `project-docs/SEO_PLAN.md`, QA_REPORT.md *Accessibility* section, fixes in code |
| **Next** | 08 Production readiness |

## SEO
1. `cp templates/seo-plan.md project-docs/SEO_PLAN.md`; fill the intent map and metadata table from CONTENT_PLAN.md.
2. Verify implementation (see the skill's map). Add JSON-LD types appropriate to the site.
3. Run the **`seo`** skill's checklist against the built site, then **`seo-audit`** for a full diagnosis (local SEO if the business serves an area; hreflang if multilingual). Use **`schema`** to choose and validate JSON-LD types.
4. **`ai-seo`** (answer engines): make each page's answer extractable in visible text (clear question headings, direct first sentences, facts as text, not images). Add `llms.txt` only if the human wants it. Statistics, quotes and proof must be real and sourced, never added for visibility.
5. `npx playwright test tests/e2e/seo.spec.ts` → fix until green.

## Accessibility (WCAG 2.2 AA)
1. `npm run test:a11y` → fix every violation.
2. Manual checklist from the accessibility-audit skill: keyboard, semantics, contrast, zoom/reflow, target size, reduced motion. Use the **`accessibility`** skill (WCAG 2.2 patterns) for the fixes and for criteria axe can't test (focus not obscured 2.4.11, dragging 2.5.7, target size 2.5.8, consistent help 3.2.6, accessible authentication 3.3.8).
3. Record results and residual risks in QA_REPORT.md.

## Performance (Core Web Vitals)
Optional but recommended before release: the **`core-web-vitals`** skill on the home page and the heaviest page (LCP image priority and `sizes`, no layout shift from fonts or late images, INP of interactive islands).

**Third-party skills are advisory.** Where they conflict with AGENTS.md (truth, no invented proof, approvals), the factory rules win.

## Exit gate
- `npm run test:e2e` and `npm run test:a11y` pass.
- Manual checklist completed and recorded.
