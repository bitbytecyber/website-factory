---
name: animation-design
description: Website Factory motion design and implementation. Decides where motion earns its place, then implements it with Motion (lightweight UI transitions, reveals) or GSAP (timelines, SVG, scroll-driven sequences) with reduced-motion support and no layout thrash. Use when adding, reviewing or removing animation.
---

# Animation design

Companion skills: **gsap-core**, **gsap-react**, **gsap-timeline**, **gsap-scrolltrigger**, **gsap-performance** (official GreenSock skills), **impeccable** (`/impeccable animate`).

## Decide first
Every animation must have a job: *orient* (where am I / what changed), *explain* (show a process or relationship), *feedback* (my action registered), or *brand* (one signature moment per page at most). If it has none, don't build it.

## Choose the tool
| Need | Tool |
| --- | --- |
| Hover/focus/press, small state changes | CSS transitions with tokens (`duration-[var(--duration-fast)]`) |
| Enter-on-scroll reveals, presence/exit, layout transitions | `motion/react` with `LazyMotion` + `m` (see `src/components/shared/reveal.tsx`) |
| Multi-step timelines, SVG choreography, scroll-scrubbed sequences, pinning | GSAP + `useGSAP` (see `src/components/sections/orbit-diagram.tsx`) |

Don't load GSAP for something CSS can do. Load ScrollTrigger only on routes that use it.

## Implementation rules
- Animate `transform` and `opacity` only (plus SVG attributes where needed). Never animate layout properties.
- Durations/easings from `src/config/motion.ts` / CSS tokens. Typical: 150ms feedback, 280ms UI, 600ms reveals; ambient loops are slow (≥ 20s).
- Reduced motion: GSAP inside `gsap.matchMedia()` with `(prefers-reduced-motion: no-preference)`; Motion inside `MotionConfig reducedMotion="user"`; CSS respects the global reduced-motion rule in `globals.css`.
- Content must be visible without JS (the `[data-reveal]` noscript rule) and readable before animation completes.
- `useGSAP({ scope })` for automatic cleanup; never leave tweens running on unmounted/hidden routes.
- Decorative animated SVGs: `aria-hidden="true"`; the information must exist in text too.
- No scroll-jacking, no smooth-scroll libraries by default, no parallax on text.

## Verification
Record a short check in QA: animation at 1440 and 390, with reduced motion on and off, and the performance panel shows no long tasks caused by animation.
