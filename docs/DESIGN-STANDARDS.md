# Design standards

These rules apply to every website the factory produces. They override third-party skill advice when the two conflict. The design-exploration, creative-direction, ui-ux-design and visual-qa skills enforce them, and `npm run design:check` automates the checkable part. The concrete ban lists, the demo case study and the waiver process are in [ANTI-SLOP.md](ANTI-SLOP.md).

## Principles

1. **Specific over generic.** Every site gets an identity derived from its business, audience and proof — not from a template. If the design could belong to any company in the sector, it is not done.
2. **Content leads layout.** Design around the real message hierarchy from `CONTENT_PLAN.md`; never pour copy into a pre-made section stack.
3. **Restraint is a feature.** One accent, one display face, one signature visual idea, executed well.
4. **Truthful.** Design never implies proof that doesn't exist.
5. **Accessible by construction.** WCAG 2.2 AA is a floor, not a polish step.

## Avoid (generic AI-site tells)

- Purple/blue/violet gradients, gradient text, gradient blobs or "aurora" backgrounds as the main idea.
- Glassmorphism as decoration; frosted cards everywhere.
- Centred hero + three icon cards + testimonial carousel + logo strip as the default page shape.
- Interchangeable icon-in-circle feature grids; emoji as icons.
- Oversized rounded corners on everything; uniform drop shadows; neon glows.
- Fake dashboards, fake chat windows, AI-generated "team" photos, stock handshakes.
- Fabricated testimonials, client logos, metrics ("10x faster", "500+ clients"), awards, ratings, case studies.
- Buzzword copy: "unlock", "leverage", "seamless", "revolutionise", "cutting-edge", "empower".
- Motion that loops endlessly without meaning, scroll-jacking, parallax for its own sake.
- Dark mode by default without a reason rooted in the brand.
- The banned default fonts (Inter, Roboto, Poppins, Space Grotesk, Geist, Instrument Serif/Sans, Fraunces, Playfair Display, JetBrains Mono as decoration…, full list in ANTI-SLOP.md) without a written waiver.
- Mono uppercase kickers above every heading; eyebrow chips above the hero; an italic serif accent word in the headline; full-sentence headlines at display size.
- Cream/beige paper with a single orange/terracotta accent; hairline-bordered card grids; numbered 01/02/03 steps as the default structure.
- Reskinning the starter's sections with new tokens instead of rebuilding them to the approved comp.

## Required qualities

| Area | Standard |
| --- | --- |
| Typography | A deliberate pairing (≤ 2 families + optional mono). Fluid display sizes with `clamp()`. Body 16–18 px, line length 60–75ch, line height 1.5–1.7. Real typographic hierarchy, not just size. |
| Colour | Palette defined in OKLCH tokens. One accent used sparingly for action and emphasis. Text contrast ≥ 4.5:1 (≥ 3:1 large text and UI). Never colour alone to convey meaning. |
| Layout | A grid system (the starter uses 12 columns). Intentional asymmetry and density changes between sections. Generous, consistent spacing from tokens. |
| Composition | Each page has a clear first screen: what it is, for whom, next action. One primary CTA per view. |
| Imagery | Real photography, purposeful illustration or diagrams that explain something. No decorative filler. Images sized, `alt` meaningful (or empty when decorative). |
| Signature element | One memorable, brand-specific visual idea, chosen at checkpoint B and visible in the comp. It must explain or express something true about the business. (The demo's orbit diagram is decorative filler, not a good example.) |
| Motion | Purposeful: orient, reveal hierarchy, give feedback. Durations 150–600 ms with ease-out; ambient loops slow and subtle. Everything respects `prefers-reduced-motion`. Content is visible without JavaScript. |
| Components | shadcn/ui primitives restyled by tokens; consistent radii, borders and states (hover, focus-visible, active, disabled, error, loading). |
| Responsiveness | Designed at 390, 768, 1024, 1440 — not just shrunk. No horizontal scroll. Touch targets ≥ 44×44 px (WCAG 2.2 minimum 24×24). |
| Forms | Visible labels, inline errors tied with `aria-describedby`, clear success/failure states, no placeholder-as-label. |

## Handling missing proof

When the brief has no testimonials, logos or metrics, use what is true: process, method, principles, deliverables, scope, FAQs, credentials that exist, a founder's point of view, a transparent "what working with us looks like". Record proof gaps in `PROJECT_BRIEF.md` so the client can supply material later.

## Review checklist (visual QA)

- [ ] Could this site belong to a competitor? If yes, push identity further.
- [ ] Does it match the approved comp (checkpoint C) at 1440 and 390?
- [ ] `npm run design:check` clean, or every finding waived with a reason the human agreed to.
- [ ] Hierarchy readable in a 5-second squint test at each viewport.
- [ ] No orphaned headings, widows in display type, or awkward rag at 390 px.
- [ ] Spacing rhythm consistent; sections distinct without relying on boxes.
- [ ] Accent colour used ≤ ~10% of any viewport.
- [ ] All interactive states visible; focus ring obvious on every surface (light and dark sections).
- [ ] Motion off (reduced) still looks finished.
- [ ] No invented claims anywhere — including alt text, metadata and JSON-LD.

## Using design skills

| Need | Skill |
| --- | --- |
| References, three directions, comp (checkpoints B, C) | `design-exploration` (factory), `impeccable` new-work flow, `imagegen-frontend-web`, Taste style profiles |
| Direction → system, anti-generic critique | `creative-direction` (factory), `design-taste-frontend`, `frontend-design` |
| Imagery, product shots, brand exploration | `asset-production` (factory), `higgsfield-generate`, `higgsfield-product-photoshoot`, `higgsfield-brandkit` |
| Deterministic anti-slop checks | `npm run design:check` (impeccable detector + bans + approvals; `--taste` adds the Taste checker) |
| Critique / audit / polish passes | `impeccable` (`/impeccable critique`, `audit`, `polish`, `typeset`, `layout`, `quieter`…) |
| Interface rules review | `web-design-guidelines` |
| Motion | `animation-design` (factory), `gsap-*` |
| Components | `shadcn` |

Third-party skills are advisors; these standards and the project's `DESIGN_SYSTEM.md` are the contract.
