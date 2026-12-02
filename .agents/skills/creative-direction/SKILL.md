---
name: creative-direction
description: Website Factory stage 3. Establishes a distinctive, business-specific visual identity and writes project-docs/DESIGN_SYSTEM.md plus the implemented tokens in src/styles/tokens.css — brand personality, references, typography, colour, layout, imagery, motion and component guidelines. Use after strategy and before implementation, or when a site looks generic.
---

# Creative direction

Owned by `agents/creative-director-agent.md`; procedure in `workflows/03-creative-direction.md` (this skill covers step 3c). Standards in `docs/DESIGN-STANDARDS.md` and `docs/ANTI-SLOP.md`.

**Precondition:** the direction is chosen (checkpoint B) and the home comp approved (checkpoint C) via `.agents/skills/design-exploration`. This skill turns the approved comp into a system. It does not choose a look by itself. If B/C are missing, run design-exploration first (or record `agent (autonomous)` approvals in fast-path mode).

## Companion skills (installed by scripts/setup.sh)
- **design-taste-frontend** (Taste Skill) — anti-generic heuristics and critique vocabulary. Use its principles; the factory's standards win on conflicts (e.g. we never use unlicensed stock photography).
- **impeccable** — `/impeccable shape`, `/impeccable typeset`, `/impeccable colorize`, `/impeccable layout` for focused passes; `/impeccable document` to capture the system.
- **frontend-design** (Anthropic) — aesthetic direction guidance.

## Inputs
- `project-docs/PROJECT_BRIEF.md`, `project-docs/SITEMAP.md`, `project-docs/CLIENT_INTAKE.md`.
- `project-docs/REFERENCE_BOARD.md`, `project-docs/DESIGN_DIRECTIONS.md` (chosen direction), approved comps in `project-docs/comps/`, `project-docs/ASSETS.md`.
- `templates/design-system.md`.

## Outputs
1. `project-docs/DESIGN_SYSTEM.md` (from the template).
2. `src/styles/tokens.css` rewritten for the project (palette, fonts, type scale, spacing, radius, shadows, containers, motion).
3. Font setup in `src/app/layout.tsx` (next/font) and brand mark in `src/components/shared/logo.tsx`.

## Procedure
1. **Personality**: 3–5 adjectives with an "is / is not" pair each (e.g. *precise, not cold*). Derive from audience and positioning, not from taste.
2. **References**: summarise the reference board entries the chosen direction draws on (built in design-exploration; don't start a new board here).
3. **Concept**: one sentence that explains the visual idea and ties it to the business (demo: "an orrery — many bodies, one mechanism" for a multi-agent agency).
4. **Typography**: the faces from the approved comp, with licences. Not from the banned-defaults list in `docs/ANTI-SLOP.md` unless a written reason is in DESIGN_SYSTEM.md *and* waived in `factory/design-gate.config.json`. Mono only where data is shown, not as decorative kickers. Define a fluid scale with `clamp()`.
5. **Colour**: neutrals with a temperature, one primary signal colour, functional states. Check every text/background pair for WCAG 2.2 AA (4.5:1 body, 3:1 large/UI). Record ratios.
6. **Layout principles**: grid, max widths, section rhythm, density, how sections alternate, what breaks the grid and why.
7. **Imagery**: photography / illustration / diagram strategy with sourcing (client assets, commissioned, licensed, generated with disclosure). Generic stock is not a strategy.
8. **Motion**: purpose per animation, durations/easings as tokens, reduced-motion behaviour.
9. **Component guidelines**: buttons, links, forms, cards (if any), navigation, data display — with do/don't.
10. **Implement tokens** and verify the site still builds; `npm run design:check -- --static`; screenshot the home hero and compare with the approved comp.

## Anti-patterns to reject
The full list with detector rule ids is in `docs/ANTI-SLOP.md`. Highlights: purple/blue gradient heroes, glassmorphism by default, floating blobs, three identical icon cards, emoji icons, centred-everything layouts, "trusted by" rows without real logos, stock handshake photos, identical section rhythm top to bottom, mono uppercase kickers over every heading, an italic serif accent word in the hero, cream paper with a single orange/terracotta accent, and reusing the factory demo identity (Orrery, kiln orange, Instrument Serif/Sans, JetBrains Mono labels, orbit diagram).
