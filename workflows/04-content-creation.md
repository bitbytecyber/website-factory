# Workflow 04 — Content creation

| | |
| --- | --- |
| **Agent** | `agents/copywriter-agent.md` |
| **Skill** | `.agents/skills/website-copywriting/SKILL.md` |
| **Entry** | SITEMAP.md accepted (runs alongside 03) |
| **Outputs** | `project-docs/CONTENT_PLAN.md`, `src/content/*.ts`, `src/config/site.ts` (name, description, contact, nav labels) |
| **Next** | 05 Implementation |

## Steps
1. `cp templates/content-plan.md project-docs/CONTENT_PLAN.md`.
2. Voice guide (3 traits with examples), message hierarchy, banned phrases for this brand.
3. Copy deck per page, section by section, following the sitemap's section jobs.
4. Microcopy: nav labels, CTAs, form labels/hints/errors/success, 404, footer.
5. Metadata table (title ≤ 60, description 140–160, unique).
6. Implement: update `src/config/site.ts` (brand, contact, nav, SEO defaults; set `isDemoBrand: false`) and write/replace `src/content/*.ts`. Delete demo content files that no longer apply and update their imports.
7. Truthfulness check:
   ```bash
   grep -rnE "[0-9]+%|[0-9]{2,}\+|award|trusted by|testimonial|\"[^\"]{20,}\" —" src/content src/config
   ```
   Trace or remove every hit.
8. Copy tells: `node .agents/skills/design-taste-frontend/scripts/copy-lint.mjs project-docs/CONTENT_PLAN.md`. Fix every FAIL (slop words, stock phrases, tics); fix WARNs or note why they stay.
9. `npm run typecheck`.

## Exit gate
- Every sitemap section has copy; no placeholders; truthfulness check clean; copy-lint has no FAILs.
- Facts in the copy come from CLIENT_INTAKE.md or PROJECT_BRIEF.md; anything the human must confirm is listed in PROGRESS.md open questions.
- Metadata table complete.
