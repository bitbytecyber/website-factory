# AGENTS.md — Website Factory

Instructions for every AI coding agent working in this repository (Claude Code, Codex, Cursor, Gemini CLI, OpenCode …).
Read this file fully before changing anything.

## What this repository is

A reusable system for producing production websites with AI agents. It has two layers that never import each other:

| Layer | Paths | Shipped to production? |
| --- | --- | --- |
| **Website runtime** (Next.js app) | `src/`, `public/`, `next.config.ts`, `package.json`, `Dockerfile`, `deploy/` | Yes |
| **Factory / agent infrastructure** | `agents/`, `workflows/`, `templates/`, `.agents/skills/`, `.claude/`, `factory/`, `scripts/`, `docs/`, `tests/`, `project-docs/` | No (excluded by `.dockerignore`) |

Nothing in `src/` may import from factory paths.

## How to build a website here

1. Follow the orchestrator: `agents/orchestrator.md` (Claude Code: `/build-website <brief>`). The human-facing version, with the questions you will ask and the prompts people use, is `docs/WEBSITE-WORKFLOW.md`.
2. **Start with the intake interview** (`workflows/00-intake.md`, skill `client-intake`): ask the human for what only they have (facts, proof, brand files, photos, taste references, approvals), **one topic per message, every question with a default**. Decide engineering and craft questions yourself.
3. Work through `workflows/00-intake.md` → `08-production-release.md` (+ `04b-asset-production.md`); write deliverables to `project-docs/` using `templates/`. Stop at the five **human checkpoints**: A brief · B direction (one of three) · C home comp · D full site · E release. Record each in the PROGRESS.md approvals table.
4. Load the matching skill from `.agents/skills/` for each stage (factory skills: `client-intake`, `website-discovery`, `website-strategy`, `design-exploration`, `creative-direction`, `website-copywriting`, `asset-production`, `ui-ux-design`, `frontend-development`, `animation-design`, `seo-optimization`, `accessibility-audit`, `visual-qa`, `production-readiness`).
5. Third-party skills (installed by `bash scripts/setup.sh`, pinned in `skills-lock.json`): `impeccable`, `design-taste-frontend`, `frontend-design`, `vercel-react-best-practices`, `web-design-guidelines`, `shadcn`, `agent-browser`, `gsap-*`, SEO and accessibility `seo`, `accessibility` (+ optional `seo-audit`, `schema`, `ai-seo`, `core-web-vitals`); optional design/asset skills `higgsfield-generate`, `higgsfield-product-photoshoot`, `higgsfield-brandkit`, `imagegen-frontend-web`, `minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design`. **Run them**: installing a skill does nothing by itself. Factory rules (this file, `docs/DESIGN-STANDARDS.md`, `docs/ANTI-SLOP.md`) win when they conflict.

## Non-negotiable rules

- **Truth:** never invent testimonials, client logos, metrics, awards, case studies, team members or certifications. Leave proof out or mark a clearly labelled placeholder in `project-docs/`, never on the page. Never generate images of people presented as staff or customers, or images that act as proof (`docs/ASSETS-AND-IMAGERY.md`).
- **No AI slop:** the starter is a skeleton, not a theme. Its demo look is a documented example of generic output (`docs/ANTI-SLOP.md`). Every site goes through references → three directions → approved comp before the design system, and components are rebuilt to the comp, not reskinned. No banned default fonts or patterns without a written waiver. `npm run design:check` must pass.
- **Human checkpoints:** don't pass A–E without a recorded answer. Subagents return checkpoint material to the orchestrator; they don't decide it. `agent (autonomous)` approvals are drafts and never releasable.
- **Content lives in data:** brand and site settings in `src/config/site.ts`; page copy in `src/content/*.ts`; design tokens in `src/styles/tokens.css`; motion tokens in `src/config/motion.ts`. Don't hardcode copy or colours in components.
- **Server Components by default.** Add `"use client"` only for interactivity, browser APIs or animation; keep client islands small.
- **TypeScript strict, no `any`**, no `@ts-ignore` without a written reason.
- **Accessibility:** WCAG 2.2 AA, semantic landmarks, one `h1` per page, visible focus, keyboard support, `prefers-reduced-motion` honoured.
- **Security:** no secrets in the repo or in `NEXT_PUBLIC_*` variables; validate all input on the server with Zod; `dangerouslySetInnerHTML` only via `src/components/shared/json-ld.tsx`; document every new env var in `.env.example`.
- **Dependencies:** prefer what is installed (shadcn/ui, Lucide, Motion, GSAP, RHF, Zod). Justify any new package in `project-docs/PROGRESS.md`.
- **No fake completion:** a stage is done only when `npm run validate` (or the stage's subset) passes **and** visual QA screenshots at 1440/1024/768/390 were actually inspected. A green build is not visual QA, and a defect-free page is not a design review.
- Don't edit `.claude/settings.local.json`, global agent config, or anything outside this repository. Don't deploy or change DNS without explicit human approval.

## Commands

```bash
npm run dev            # http://localhost:3000
npm run lint           # ESLint (flat config; `next lint` no longer exists)
npm run typecheck      # next typegen && tsc --noEmit
npm run build          # production build (standalone output)
npm run test:e2e       # Playwright: pages, navigation, forms, SEO, links
npm run test:a11y      # axe-core WCAG 2.2 AA + keyboard focus
npm run test:visual    # screenshots → qa/screenshots/<viewport>/<route>.png
npm run design:check   # anti-slop gate: fonts/patterns, approvals, impeccable detector on every route (after build)
npm run validate       # hygiene + lint + typecheck + build + design gate + all suites
npm run doctor         # environment & skills health
```

Tests build and start the production server on port 3100 (`PW_SKIP_BUILD=1` reuses an existing build).

## Next.js in this repo (16.x)

Cache Components and partial prefetching are on (`next.config.ts`). Consequences: no `dynamic`/`dynamicParams`/`runtime` segment exports; `params` are Promises (`PageProps<'/route'>` types come from `next typegen`); request-time APIs must sit inside `<Suspense>`; `middleware.ts` is now `src/proxy.ts`. Check `node_modules/next/dist/docs/` before using an API you remember from older versions.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
