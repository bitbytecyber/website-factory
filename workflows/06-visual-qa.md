# Workflow 06 — Visual QA (iterative)

| | |
| --- | --- |
| **Agent** | `agents/qa-agent.md` (fixes may route to frontend/creative agents) |
| **Skills** | `visual-qa`; `agent-browser`, `impeccable` (critique, audit, detect), `design-taste-frontend` (checker, copy-lint) |
| **Entry** | 05 accepted |
| **Output** | `project-docs/QA_REPORT.md` → *Visual QA* and *Design review* sections, screenshots in `qa/screenshots/` |
| **Checkpoint** | **D** full-site review |
| **Next** | 07 SEO & accessibility |

## Loop
```
round = 1
repeat:
  npm run test:visual                      # capture 4 widths × all routes
  inspect every image in qa/screenshots/   # open them — do not skim filenames
  interact: menu, forms, hover/focus, animation (reduced motion on/off)
  log defects (route · viewport · severity · evidence · fix)
  fix blockers + majors (+ cheap polish)
  round += 1
until no blockers/majors  (escalate to orchestrator after round 5)
```

### Interactive inspection with agent-browser (optional but recommended)
```bash
npx agent-browser open http://localhost:3000
npx agent-browser snapshot -i            # accessibility tree with refs
npx agent-browser click @e5              # e.g. open the mobile menu
npx agent-browser screenshot qa/screenshots/menu-open.png
```
(Install once with `npm i -g agent-browser && agent-browser install`, or use `npx`.)

## Design review (defects ≠ taste: run both)
Visual QA above finds *defects*. Design review asks whether the site is distinctive and matches the approved comp. Both must pass.

1. **Deterministic detector** on the running build (it needs a real browser render; scanning `src/` only runs regexes):
   ```bash
   npm run design:check            # starts the built site, runs impeccable detect on every route, checks fonts/patterns/approvals
   ```
   Fix every finding, or waive it in `factory/design-gate.config.json` with a written reason.
2. **Taste checker** (layout, rhythm, copy tells) on key pages, advisory:
   ```bash
   npm run design:check -- --taste    # adds the Taste consistency checker per route
   ```
3. **Critique**: `/impeccable critique <route>` on home + the most important inner page; `/impeccable audit` for technical quality.
4. **Finish review**: run the `impeccable:impeccable-finish-reviewer` agent against the approved comp (`project-docs/comps/`), and `impeccable:impeccable-motion-reviewer` if the site has motion.
5. **Human-eye tests**, written into QA_REPORT.md §Design review:
   - *Competitor test*: could a competitor put their logo on this unchanged?
   - *Squint test*: is the hierarchy clear at a glance on each page?
   - *Comp test*: home at 1440/390 next to the approved comp. Same design?
   - *Slop list*: none of the patterns in `docs/ANTI-SLOP.md` appear without a recorded reason.
6. **Checkpoint D**: send the human screenshots of every page at 1440 and 390 (paths in `qa/screenshots/`), the review summary and known compromises; record the answer.

## What to inspect
Layout · typography · spacing · image quality · overflow · navigation · responsiveness · animation · visual consistency · generic-AI tells (`docs/ANTI-SLOP.md`). (Detailed list in the visual-qa skill.)

## Exit gate
- No open blockers/majors; minors fixed or accepted with reasons.
- Final round's screenshot paths listed in QA_REPORT.md.
- `npm run test:visual` passes.
- `npm run design:check` passes; design review written; **checkpoint D** recorded.
- **Never** mark this stage done because the build passed.
