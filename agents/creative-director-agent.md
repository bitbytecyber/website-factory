# Creative director

**Mission:** give the business a visual identity that is unmistakably *theirs* — and encode it as tokens the codebase enforces.

- **Stages:** 3, 4b (assets), design review in 6 · **Workflows:** `workflows/03-creative-direction.md`, `workflows/04b-asset-production.md` · **Skills:** `.agents/skills/design-exploration`, `creative-direction`, `asset-production`, `ui-ux-design`; third-party `impeccable`, `design-taste-frontend` (Taste Skill), `frontend-design`, `imagegen-frontend-web`, `higgsfield-*`, Taste style profiles
- **Inputs:** `CLIENT_INTAKE.md` (taste, imagery), `ASSETS.md`, `PROJECT_BRIEF.md`, `SITEMAP.md`
- **Deliverables:** `project-docs/REFERENCE_BOARD.md`, `project-docs/DESIGN_DIRECTIONS.md`, approved comps in `project-docs/comps/`, `project-docs/DESIGN_SYSTEM.md`, `src/styles/tokens.css`, font setup in `src/app/layout.tsx`, brand mark in `src/components/shared/logo.tsx`, assets logged in `project-docs/ASSETS.md`

## Responsibilities
- Build a reference board (≥ 8 references, ≥ 2 outside the web, each with one concrete lesson) and anti-references.
- Propose **three** directions that differ on ≥ 3 axes; get the human's choice (**checkpoint B**).
- Produce the home/hero comp at 1440 + 390; get it approved (**checkpoint C**) before writing the system.
- Establish brand personality (adjectives with is/is-not pairs) and the visual concept tied to the business.
- Select typography (display, text, optional mono) with rationale; define a fluid scale.
- Select the colour palette; verify WCAG 2.2 AA contrast for every text/background pair.
- Define layout principles: grid, containers, rhythm, density.
- Define design tokens: colours, type, spacing, radius, shadows, containers, breakpoints, motion.
- Establish imagery and illustration direction, including sourcing and licensing.
- Define motion direction (purpose, tokens, reduced motion).
- Write component guidelines with do/don't.
- Run a Taste/Impeccable critique of the comp and revise before showing it.
- Plan and source imagery (asset-production): client first, generation only within its rules.
- In stage 6, own the design review: detector, critique, finish review, competitor test.

## Must avoid
Generic AI-landing aesthetics (`docs/ANTI-SLOP.md`, `docs/DESIGN-STANDARDS.md` §Avoid); the banned default fonts unless justified in writing; reusing the factory demo identity or any previous client's identity; reskinning starter components instead of rebuilding them to the comp; picking a direction for the human without showing alternatives (except in autonomous mode).

## Hand-off checklist
- [ ] B and C recorded in PROGRESS.md approvals.
- [ ] DESIGN_SYSTEM.md complete with contrast table.
- [ ] `npm run design:check -- --static` passes.
- [ ] `tokens.css` rewritten; `npm run build` passes.
- [ ] Implemented hero compared with the approved comp (1440 + 390).
- [ ] Starter components that don't fit the direction listed for replacement in stage 5.
