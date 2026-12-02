# Anti-slop: why sites look AI-made, and how the factory prevents it

"AI slop" is the look a site gets when every decision is the model's default: the same fonts, the same hero, the same section rhythm and the same palette as thousands of generated landing pages. Visitors can't always say what's wrong, but they notice. The factory fights it with **process** (intake → references → three directions → approved comp → build to the comp → design review) and **gates** (`npm run design:check`).

## 1. Case study: the factory's own demo

The demo site (Orrery Systems, `isDemoBrand: true`) is the starter that ships with this repo. It is a documented example of slop, and it stays in the repo as a baseline.

**What went wrong in the process**
- The design skills (Impeccable, Taste) were installed but never run. Nothing ran a critique, a detector or a comp.
- There was no client and no brief, so there were no real facts, assets or references. There was one direction, chosen by the model alone. No human saw it before it was built.
- Visual QA checked *defects* (overflow, contrast, console errors) and passed. It never asked whether the design was distinctive.

**What it looks like (the traits)**
- Instrument Serif display with an *italic accent word* in the hero, Instrument Sans body, JetBrains Mono for labels.
- Tiny mono uppercase "kickers" with a little square above every heading; "01 / 02" numbering everywhere.
- Cream paper background with a single orange accent; hairline-bordered card grids; an alternating dark section; an orange CTA band.
- A decorative orbit diagram standing in for imagery; no photographs, nothing specific to a real business.

**What the detector says** (`npm run design:check`, impeccable 4.13.0, desktop 1280×800 + mobile 390×844, 2026-12-03)

| Route | Findings | Anti-patterns |
| --- | --- | --- |
| `/` | 11 | italic-serif-display, oversized-h1, hero-eyebrow-chip, undersized-ui-text (10.4 px chips), kicker-above-heading, cream-palette |
| `/services` | 4 | hero-eyebrow-chip, overused-font (Instrument Sans 57 %), cream-palette, kicker-above-heading |
| `/services/*` (4 pages) | 5 each | hero-eyebrow-chip, overused-font, cream-palette, kicker-above-heading |
| `/about` | 6 | same four |
| `/contact` | 4 | same four |
| **Total** | **45 on 8 routes** | Static checks also flag 3 banned fonts and a glow shadow |

The Taste Skill consistency checker on the home page (1440 + 390): **81 FAIL / 39 WARN**. The top issues are scroll-reveal animations (16), split-pair layouts (8), container edges (8), section heights (7), sections without visuals (10) and heading scale (6). That checker is stricter than the factory's standards; treat it as advisory.

Re-run both yourself: `npm run build && npm run design:check -- --taste`.

## 2. The rules

### Banned default fonts
Configured in `factory/design-gate.config.json` (the gate reads that file; this table is a copy):

Inter · Roboto · Open Sans · Lato · Montserrat · Poppins · DM Sans · Plus Jakarta Sans · Space Grotesk · Geist · Geist Mono · Instrument Serif · Instrument Sans · Fraunces · Playfair Display · JetBrains Mono

They are good typefaces; they're banned because they are *defaults*. A client brand that already uses one keeps it. Add a waiver with the reason.

Look instead at foundry and less-used faces: Fontshare (free; e.g. Satoshi, General Sans, Switzer, Erode, Gambarino), Velvetyne (free, open source), Google Fonts beyond the top 50, and paid foundries (Klim, Grilli Type, Pangram Pangram, Commercial Type, Dinamo). Record the licence in ASSETS.md.

### Banned styling patterns (static check)
| Id | What |
| --- | --- |
| `purple-gradient` | purple/violet/indigo gradients |
| `gradient-text` | gradient-filled headline text |
| `heavy-glass` | heavy backdrop blur / glassmorphism by default |
| `glow-shadow` | neon glow shadows |
| `emoji-in-content` | emoji used as icons or decoration in copy |

### Rendered anti-patterns (detector)
Impeccable's detector checks the real page: italic-serif hero, oversized full-sentence h1, eyebrow chip above the hero, kicker above every heading, undersized UI text, cream/beige palette, overused font, identical card grids, gradient blobs, and more (`npx impeccable@4.13.0 detect --list-rules`).

### Composition and content tells (review by eye)
- The same section rhythm top to bottom (heading → three cards → heading → three cards).
- Left-text/right-image hero by reflex; centred-everything layouts.
- "Trusted by" rows without real logos; invented metrics; stock "team meeting" photos; AI-generated "customers".
- Icons in coloured circles as the only imagery.
- Copy tells: "seamless", "elevate", "unlock", "empower", "cutting-edge", "in today's fast-paced world", rhetorical-question openers, triads everywhere. Taste's `copy-lint.mjs` counts them.

## 3. The process that prevents it

1. **Intake** (`client-intake` skill): real facts, proof, files and taste references from the human, one round at a time.
2. **Reference board**: 8–15 references, at least 2 from outside the web, each with *one concrete lesson*, plus anti-references.
3. **Three directions** that differ on type, colour, layout, imagery and motion. Each passes the competitor test: *could a competitor use this unchanged?* The human picks (checkpoint B).
4. **Comp** of the home page at 1440 and 390, approved by the human (checkpoint C) **before** the design system and code.
5. **Build to the comp.** The starter's components are plumbing. Rebuild their look; don't reskin them with new tokens.
6. **Real assets first** (`asset-production` skill). Generate objects, materials and scenes, never people presented as real or proof.
7. **Design review** (workflow 06): detector + Taste checker + `/impeccable critique` + finish reviewer against the comp + competitor, squint and comp tests. The human reviews every page (checkpoint D).

## 4. The gate

```bash
npm run design:check                 # build first; starts the build on :3300, scans every route at 2 widths
npm run design:check -- --static     # fonts, patterns, approvals only (seconds, offline)
npm run design:check -- --url https://staging.example.com   # scan a running site
npm run design:check -- --taste --taste-routes /,/about      # add the Taste checker (advisory, slow)
npm run design:check -- --release    # everything is an error; approvals must be human
```

- `npm run validate` runs it: static in `--quick`/`--skip-tests` mode, full otherwise. Set `DESIGN_GATE_STATIC=1` to skip the detector offline.
- **Severity:** in the factory demo (`isDemoBrand: true`) findings are warnings. In a real project, or with `--release`/`--strict`, they are errors.
- **Approvals:** in a real project, checkpoints A–C must be `approved` (with name and date) in `project-docs/PROGRESS.md`; with `--release`, A–D, and `agent (autonomous)` is rejected. The design docs (CLIENT_INTAKE, REFERENCE_BOARD, DESIGN_DIRECTIONS, DESIGN_SYSTEM, ASSETS) must exist.
- **Waivers:** when a finding is intentional, add it to `waivers` in `factory/design-gate.config.json` with a reason of at least 10 characters. Every waiver is printed on every run, so a reviewer always sees them:

  ```json
  { "rule": "font:Inter", "reason": "Client brand guidelines mandate Inter; licence on file" }
  { "rule": "detector:oversized-h1", "routes": ["/"], "reason": "Two-word headline at display size, approved at checkpoint C" }
  { "rule": "pattern:glow-shadow", "reason": "Signal dot in the architecture rail, approved in the comp" }
  ```

## 5. Fixing a site that already looks generic

1. Run `npm run build && npm run design:check -- --taste` and `/impeccable critique` on the home page. Write the findings down.
2. Go back to stage 3a (`/directions`): a new reference board and three new directions. At least one must change the type voice *and* the layout topology, not just the colours.
3. Get B and C from the human. Then rebuild the sections to the comp: replace kicker + headline openers, card grids and CTA bands, don't restyle them.
4. Design review until the detector is clean or every remaining finding has a waiver the human agreed to.
