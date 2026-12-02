# Workflow 03 — Creative direction (explore → choose → comp → system)

| | |
| --- | --- |
| **Agent** | `agents/creative-director-agent.md` |
| **Skills** | `design-exploration` (3a–3b), `creative-direction` (3c), `ui-ux-design`; third-party `impeccable`, `design-taste-frontend`, `frontend-design`, `imagegen-frontend-web`, `higgsfield-*` (optional), Taste style profiles `minimalist-ui` / `industrial-brutalist-ui` / `high-end-visual-design` (optional) |
| **Entry** | SITEMAP.md accepted · checkpoint A approved · intake rounds 4–5 answered or assumed |
| **Outputs** | `project-docs/REFERENCE_BOARD.md`, `project-docs/DESIGN_DIRECTIONS.md`, `project-docs/comps/*`, `project-docs/DESIGN_SYSTEM.md`, `src/styles/tokens.css`, fonts in `src/app/layout.tsx`, logo in `src/components/shared/logo.tsx` |
| **Checkpoints** | **B** direction chosen · **C** home/hero comp approved |
| **Next** | 05 Implementation (after 04 and 4b are also done) |

The factory starter is a **skeleton, not a theme**. Its demo identity (Instrument Serif/Sans, JetBrains Mono kickers, cream paper, kiln orange, hairline grids, orbit diagram) is a documented example of generic AI output (`docs/ANTI-SLOP.md`). Nothing here starts from it.

## 3a — References and directions
1. `cp templates/reference-board.md project-docs/REFERENCE_BOARD.md` and `cp templates/design-directions.md project-docs/DESIGN_DIRECTIONS.md`; `mkdir -p project-docs/comps/references`.
2. Build the reference board: the client's references first, then 8–15 total from the sources in the design-exploration skill (≥ 2 from outside the web), each with a screenshot and one concrete lesson. Add anti-references.
3. Write three directions that differ on ≥ 3 axes. Run the competitor test on each. Optional: run Impeccable's new-work direction roll, or base one direction on a Taste style profile.
4. **Checkpoint B**: present the board, the three directions side by side and your recommendation. Record the answer in PROGRESS.md approvals and DESIGN_DIRECTIONS.md.

## 3b — Comp
5. Produce the home page's first two screens in the chosen direction at 1440 and 390, using the route the design-exploration skill picks for the tools available (Impeccable comp-led · image comps via `imagegen-frontend-web` + Higgsfield · Figma · throw-away code comp). Use real copy drafts and real assets where they exist.
6. Self-review before showing: `/impeccable critique` on the comp (or on the code comp's URL); fix what it flags as generic.
7. **Checkpoint C**: show the comps, say what is real vs placeholder, and ask for approval. Max three revision rounds. Record the answer.

## 3c — Design system (only after C)
8. `cp templates/design-system.md project-docs/DESIGN_SYSTEM.md` and write it from the approved comp: personality, typography (with licences), palette with the contrast table, layout, imagery, motion and component rules.
9. **Implement tokens**: rewrite `src/styles/tokens.css` (keep the variable *names* so components compile; change the values). Swap the fonts in `src/app/layout.tsx`. Use `next/font/local` with files in `public/fonts/` for foundry faces. Update `themeColor`, `src/app/opengraph-image.tsx`, `src/app/icon.svg` and the logo.
10. List the starter components that **don't fit** the direction (e.g. `section-heading.tsx` mono kicker, `orbit-diagram.tsx`, hairline grid cards). They are replaced in stage 5, not restyled.
11. `npm run build`, then `npm run design:check -- --static`: no banned default fonts or patterns.
12. Capture the home hero at 1440 and 390 and compare it to the approved comp. It must read as the same design.

## Exit gate
- B and C recorded in PROGRESS.md with the human's words (or `agent (autonomous)` in fast-path mode).
- DESIGN_SYSTEM.md complete; contrast table all AA; fonts licensed and recorded.
- Tokens implemented and building; `design:check --static` passes.
- The demo identity is gone from tokens, fonts and the logo.
