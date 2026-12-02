# Design system — {{Project name}}

> Stage 3c deliverable, written **after** checkpoints B (direction) and C (comp). Implemented in `src/styles/tokens.css`, `src/config/motion.ts`, `src/app/layout.tsx` (fonts) and `src/components/shared/logo.tsx`.
>
> Chosen direction: `project-docs/DESIGN_DIRECTIONS.md` § ____ · Approved comp: `project-docs/comps/____` · B approved by ____ on ____ · C approved by ____ on ____
> Banned-default fonts or patterns used on purpose (each needs a reason here and a waiver in `factory/design-gate.config.json`): none

## 1. Brand personality
| Is | Is not |
| --- | --- |
| | |

## 2. Concept
One sentence linking the visual idea to the business.

## 3. References
| Reference | Source / URL | Take | Avoid |
| --- | --- | --- | --- |

## 4. Typography
| Role | Typeface | Weights | Licence / source | Why |
| --- | --- | --- | --- | --- |
| Display | | | | |
| Text | | | | |
| Mono / data (optional) | | | | |

**Scale** (token → clamp() value → usage): `display-xl`, `display-lg`, `display-md`, `lead`, body, `label`.

## 5. Colour
| Token | Value (OKLCH) | Usage |
| --- | --- | --- |
| `--color-…` | | |

**Contrast table (WCAG 2.2 AA)**
| Foreground | Background | Ratio | Passes (normal / large / UI) |
| --- | --- | --- | --- |

## 6. Layout
- Grid & columns: · Containers: · Gutters: · Section rhythm (`--spacing-section`): · Density:
- Breakpoints: 390 (mobile), 768 (tablet), 1024 (laptop), 1440 (desktop), wide.
- Grid-breaking moments and why:

## 7. Shape, depth & texture
Radius scale · borders/hairlines · shadows (when used) · texture/grain (if any)

## 8. Imagery & illustration
Strategy · sourcing & licences · art direction (crop, colour treatment) · alt-text approach · what is forbidden (e.g. generic stock)

## 9. Iconography
Library (Lucide default), stroke, size, when icons are allowed.

## 10. Motion
| Token | Value | Usage |
| --- | --- | --- |
| fast | | feedback |
| base | | UI transitions |
| slow | | reveals |
Signature moment(s) · reduced-motion behaviour · tools (CSS / Motion / GSAP).

## 11. Components
| Component | Variants | Do | Don't |
| --- | --- | --- | --- |
| Button | primary / secondary / link | | |
| Link | inline / nav | | |
| Form field | default / error / disabled | | |
| Section heading | | | |
| Navigation | desktop / mobile | | |

## 12. Responsive principles
What stacks, reorders, or changes at each breakpoint; touch target sizes.
