---
description: Design review — impeccable detector on every route, font/pattern bans, Taste checker, critique and finish review against the approved comp; then checkpoint D
argument-hint: [optional: routes to focus on]
---

Run the **Design review** section of `workflows/06-visual-qa.md`.

1. Read `docs/ANTI-SLOP.md` and the approved comp in `project-docs/comps/`.
2. `npm run build` (if the build is stale), then `npm run design:check -- --taste`. Read every finding.
3. `/impeccable critique` on home and the most important inner page; `/impeccable audit` for technical quality.
4. Run the `impeccable:impeccable-finish-reviewer` agent against the approved comp, and `impeccable:impeccable-motion-reviewer` if there is motion.
5. Write the competitor, squint and comp tests into `project-docs/QA_REPORT.md` §Design review.
6. Fix what is fixable (or route to the right agent), re-run `npm run design:check`, recapture screenshots and look at them.
7. **Checkpoint D** in this main conversation: send screenshots of every page at 1440 and 390, the review summary and known compromises; ask for approval; record it in PROGRESS.md.

Focus: $ARGUMENTS
