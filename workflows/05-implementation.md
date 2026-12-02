# Workflow 05 — Implementation

| | |
| --- | --- |
| **Agent** | `agents/frontend-agent.md` |
| **Skills** | `frontend-development`, `ui-ux-design`, `animation-design`; `vercel-react-best-practices`, `shadcn`, `web-design-guidelines`, `gsap-*` |
| **Entry** | 03 accepted (checkpoint C approved), 04 accepted, 4b assets available or placeholders logged |
| **Outputs** | Routes, components, updated route lists |
| **Next** | 06 Visual QA |

## Steps
1. Read `docs/DEVELOPMENT-STANDARDS.md` and the Next.js notes in the frontend-development skill.
2. Plan components from the **approved comp** and SITEMAP.md, not from the starter. The starter's sections (`src/components/sections/*`, `section-heading.tsx`, `page-hero.tsx`, `cta-band.tsx`) carry the demo's generic patterns: mono kicker + display headline, hairline card grids, numbered steps, dark CTA band. Keep their *plumbing* (props, semantics, accessibility) and rebuild their *look* to match the comp; delete the ones the direction doesn't use. Restyling them via tokens alone produces the demo with new colours. That is a reskin, and design review rejects it.
3. Build layout first (header, mobile nav, footer) from `site.ts`.
4. Build pages one at a time. For each page:
   - Server Component page; copy from `src/content`; metadata via `pageMetadata()`.
   - Sections from `src/components/sections/`; client components only at interactive leaves.
   - Add shadcn primitives when needed: `npx shadcn@latest add <component>`.
   - Add the route to `tests/support/routes.ts` and `src/app/sitemap.ts`.
   - `npm run lint && npm run typecheck`.
   - View at 390 and 1440 in a browser **next to the comp**; fix drift before the next page.
5. Forms: schema in `src/lib/validation/`, server action next to the route, delivery in `src/lib/`; loading/success/error states; honeypot.
6. Motion last, following `animation-design`.
7. Remove unused demo files, components and dependencies (`npm uninstall` anything unused, e.g. `gsap` if no GSAP motion remains).
8. `npm run build` and `npm run test:e2e`.
9. `npm run design:check`: fix every detector finding or record a justified waiver in `factory/design-gate.config.json`.

## Exit gate
- All sitemap routes exist and match their copy decks.
- `npm run lint`, `npm run typecheck`, `npm run build`, `npm run test:e2e` pass.
- No demo-only components or copy remain (`bash scripts/validate-project.sh --quick` reports none).
- Home and one inner page match the approved comp at 1440 and 390.
- `npm run design:check` passes.
