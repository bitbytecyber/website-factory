---
name: visual-qa
description: Website Factory stage 6. Iterative visual quality assurance in a real browser — capture screenshots at 1440/1024/768/390, inspect them, critique the design, fix defects, recapture, repeat until the quality bar is met. Uses Playwright (npm run test:visual) and Agent Browser/Impeccable for interactive inspection and critique. Use after implementation and after any visual change. A passing build is never a visual pass.
---

# Visual QA

Owned by `agents/qa-agent.md`; procedure in `workflows/06-visual-qa.md`.

## Tools
- `npm run test:visual` → full-page screenshots of every route in `tests/support/routes.ts` at 1440, 1024, 768 and 390 into `qa/screenshots/<viewport>/<route>.png`, with overflow and console-error checks.
- `npm run test:visual:compare` → pixel comparison against committed baselines (optional regression gate).
- **agent-browser** CLI (`agent-browser open http://localhost:3000`, `snapshot`, `screenshot`, `click`) for interactive inspection: menus, hover/focus states, forms, animation.
- **impeccable** `/impeccable critique` and `/impeccable audit` for structured design critique. For deterministic anti-pattern checks use `npm run design:check` (it runs `impeccable detect` against the *rendered* routes). `npx impeccable detect src/` only runs regexes over source and misses most findings.
- **Taste checker** (`npm run design:check -- --taste`) for layout/rhythm/copy findings in a real browser.
- **Finish/motion reviewers**: agents `impeccable:impeccable-finish-reviewer` (against the approved comp in `project-docs/comps/`) and `impeccable:impeccable-motion-reviewer`.
- Browser tools of your agent host (e.g. a built-in browser pane) are fine for ad-hoc checks.

## Loop (repeat until clean — max 5 rounds before escalating to the orchestrator)
1. **Capture**: start the site (`npm run dev` or `npm run build && npm start`), run `npm run test:visual`.
2. **Inspect every screenshot** — actually open the images. For each viewport and route check:
   - Layout: alignment to grid, consistent gutters, no orphaned elements, balanced whitespace.
   - Typography: hierarchy obvious, measure 45–80ch, no widows in headlines, no overflowing words.
   - Spacing: section rhythm consistent with tokens; no cramped or cavernous gaps.
   - Imagery/diagrams: crisp, correctly cropped, labels legible at 390.
   - Overflow: nothing clipped or horizontally scrolling.
   - Navigation: header fits, mobile menu reachable, active states correct.
   - Consistency: buttons, links, labels styled the same everywhere.
   - Generic-AI tells: the list in `docs/ANTI-SLOP.md` (identical card grids, mono kickers over every heading, italic-serif accent words, cream paper + one accent, gradient blobs, centred-everything, filler icons, numbered 01/02 steps).
   - Comp drift: does it still look like the approved comp?
3. **Interact**: menu open/close, form errors/success, hover/focus, disclosure widgets, animation with reduced motion on/off.
4. **Log defects** in `project-docs/QA_REPORT.md` (route, viewport, severity: blocker/major/minor/polish, screenshot path, fix).
5. **Fix** blockers and majors (and polish when cheap), then **recapture** and re-inspect the affected routes at all four widths.

## Design review (after the defect loop is clean)
Defect-free is not the same as good. Run the design review in `workflows/06-visual-qa.md`: detector, Taste checker, critique, finish review, competitor/squint/comp tests. Then present **checkpoint D** to the human.

## Exit criteria
- Zero blockers/majors open; minors either fixed or accepted with reason.
- `npm run design:check` passes; design review written in QA_REPORT.md; checkpoint D recorded.
- Screenshot set from the final round is referenced in QA_REPORT.md.
- `npm run test:visual` passes (no overflow/console errors).
