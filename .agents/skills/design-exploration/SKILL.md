---
name: design-exploration
description: Website Factory stage 3a–3b. Before any design system or code, builds a reference board from real-world sources, proposes three genuinely different visual directions, gets the human to choose one (checkpoint B), then produces a home/hero comp and gets it approved (checkpoint C). Routes to Impeccable's direction/comp flow, imagegen-frontend-web, Higgsfield or Figma when available. Use at the start of creative direction, when a site looks generic, or when the human rejects the current look.
---

# Design exploration

The factory's demo looks AI-made because it skipped this stage: one agent picked one look from its defaults and shipped it. Exploration forces divergence (three directions from real references), puts the human's taste in the loop (B, C), and fixes the look in an image or live comp **before** the design system is written.

Owned by `agents/creative-director-agent.md`. Procedure: `workflows/03-creative-direction.md` steps 1–9. Rules: `docs/ANTI-SLOP.md`.

## Inputs
- `project-docs/CLIENT_INTAKE.md` round 4 (taste) and round 5 (imagery/type/motion), `PROJECT_BRIEF.md`, `SITEMAP.md`, `ASSETS.md`.

## Outputs
- `project-docs/REFERENCE_BOARD.md` (template `templates/reference-board.md`) and screenshots in `project-docs/comps/references/`.
- `project-docs/DESIGN_DIRECTIONS.md` (template `templates/design-directions.md`).
- Approved comp(s) in `project-docs/comps/` (`home-1440.png`, `home-390.png`, or a live route recorded in the doc).
- PROGRESS.md approvals **B** and **C**.

## 1. Reference board (8–15 references)
Pull from sources that are *not* AI-template galleries:
- **Sites:** godly.website, siteinspire.com, awwwards.com (Sites of the Day, not "templates"), httpster.net, minimal.gallery, the client's admired sites (intake round 4).
- **Type:** fontsinuse.com, typewolf.com, foundry specimen sites (Klim, Grilli Type, Pangram Pangram, Commercial Type, Fontshare, Velvetyne).
- **Outside the web:** print and editorial (magazines, annual reports), packaging, signage and wayfinding, architecture, film titles, the client's own physical world (their shop, product, tools, materials).
- **Anti-references:** the competitors (intake), the factory demo, and the generic patterns in `docs/ANTI-SLOP.md`.

For each reference record the URL, a screenshot (agent-browser / the browser pane → `project-docs/comps/references/<nn>-<slug>.png`) and **one concrete thing it teaches** ("hairline-free product grid where the photos carry the rhythm", not "clean and modern"). Never copy a layout, illustration, copy or code from a reference; borrow principles.

## 2. Three directions
Write three directions that differ on at least **three axes**: type voice (e.g. grotesk vs. serif vs. mono-led), colour strategy (ink-on-paper vs. saturated field vs. photographic), layout topology (editorial columns vs. full-bleed scenes vs. dense index/grid), imagery (photographic vs. typographic vs. object/material), and motion temperament. Each direction has:
- a name and a one-sentence idea tied to the business ("Ledger: the firm's reports are its product, so the site reads like the best annual report you've held");
- type pair (named families, foundry, licence) — none from the banned defaults list in `docs/ANTI-SLOP.md` unless justified in writing;
- palette (4–6 colours in OKLCH, with the contrast-safe text pairs);
- one **layout move** and one **signature element** the competitors don't have;
- imagery plan matched to ASSETS.md (what's real, what must be produced, what's generated);
- references it draws on (board IDs);
- risks.

Run the "could a competitor use this unchanged?" test on each. If yes, it's not a direction — rewrite it.

Optional accelerators (use whichever is available; record which):
- **Impeccable** new-work flow (`/impeccable` with a new visual world): its direction roll and decision page produce direction cards and, with an image tool, decision comps.
- **Taste Skill** style profiles: `minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design` as starting points for one direction each — never all three from the same family.

## 3. Checkpoint B
Present the three directions side by side (DESIGN_DIRECTIONS.md + the board), with your recommendation and why. Ask: **"Which direction: 1, 2 or 3? You can mix, e.g. '2 with the type from 3'."** Record the answer (approvals row B). Mixed answers: write the merged direction back into the doc and confirm in one line.

## 4. Comp
Make the home page's first two screens in the chosen direction, at 1440 and 390, with the real copy draft and real assets where they exist. Pick the route that fits the tools available:

| Route | When | How |
| --- | --- | --- |
| **Impeccable comp-led** | An image tool is available (harness-native, the Higgsfield connector, or Impeccable's API fallback) | Impeccable `build-phase` flow (`reference/new-work-comp.md`): three compositional comps → user picks → measured build |
| **Image comps via prompts** | An image model is available but you want section-by-section comps | `imagegen-frontend-web` for the prompts, rendered with `higgsfield-generate` (CLI) or the Higgsfield connector; one image per section |
| **Figma** | The human works in Figma or the Figma connector is authorised | `figma:figma-generate-design` to lay out the comp; hand-off via `figma:figma-design-to-code` |
| **Code comp** | No image tool | Build the hero and one section as a throw-away route on a branch (`src/app/(comps)/comp-home/page.tsx`, `noindex`) using the direction's real fonts and tokens; screenshot it; delete the route after C (`npm run validate` flags it until then, by design) |

Comps are judged as shipped screens: the business and the visitor's job must be readable from the image alone. Generated imagery inside a comp follows `.agents/skills/asset-production` rules (no fake people, no fake logos).

## 5. Checkpoint C
Show the comp images (1440 + 390), say what is real and what is placeholder, and ask: **"Approve this as the look for the whole site, or tell me what to change."** Up to three revision rounds, then escalate with the trade-off. Record approvals row C with the comp file names. Only then write DESIGN_SYSTEM.md and tokens (`.agents/skills/creative-direction`).

## Quality bar
- [ ] ≥ 8 references, ≥ 2 from outside the web, each with a concrete lesson; anti-references named.
- [ ] Three directions differ on ≥ 3 axes; none uses the factory demo's type, palette or motifs.
- [ ] Each direction passes the competitor test and names one signature element.
- [ ] B and C recorded with the human's words; the comp files exist in `project-docs/comps/`.
