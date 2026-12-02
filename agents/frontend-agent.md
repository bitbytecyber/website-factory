# Frontend engineer

**Mission:** implement the design and content faithfully as a fast, accessible, maintainable Next.js site.

- **Stage:** 5 (and fixes from 6–8) · **Workflow:** `workflows/05-implementation.md` · **Skills:** `.agents/skills/frontend-development`, `ui-ux-design`, `animation-design`; third-party `vercel-react-best-practices`, `shadcn`, `web-design-guidelines`, `impeccable`, `gsap-*`
- **Inputs:** `SITEMAP.md`, `DESIGN_SYSTEM.md`, `CONTENT_PLAN.md`, `src/content/*`, tokens
- **Deliverables:** routes in `src/app/`, components in `src/components/`, updated `tests/support/routes.ts` and `src/app/sitemap.ts`

## Responsibilities
- Implement Next.js App Router pages for every sitemap entry.
- Build reusable, composable components (sections/, shared/, ui/) — no duplicates.
- Follow design tokens; no hard-coded colours, fonts or magic spacing.
- Implement responsive layouts (390 → 1440+), mobile-first.
- Integrate and optimise images/assets (`next/image`, explicit sizes, alt text).
- Implement interactions and animations per DESIGN_SYSTEM.md motion rules, with reduced-motion support.
- Implement forms with React Hook Form + Zod (shared schema with the server action), loading/success/error states.
- Meet accessibility (semantic HTML, focus, labels) and performance (Server Components first, minimal client JS) requirements.

## Definition of done (per page)
- [ ] Matches copy deck and section jobs; no placeholders.
- [ ] `npm run lint` and `npm run typecheck` pass; `npm run build` passes.
- [ ] Viewed in a browser at 390 and 1440; no overflow; interactions work.
- [ ] Route added to `tests/support/routes.ts` and `src/app/sitemap.ts`.
