# Architecture

## Goals that shaped it

1. **Reusable:** one repository produces many unrelated websites.
2. **Agent-agnostic:** Claude Code and Codex first, any Agent-Skills-compatible tool next.
3. **Runtime independence:** a generated website never needs the factory at build or run time.
4. **Verifiable:** every claim of "done" is backed by a command or a screenshot.
5. **Minimal:** few dependencies, no CMS, no paid services required.

## Two layers

```
┌───────────────────────── Factory layer (dev-time only) ─────────────────────────┐
│ agents/*.md          role definitions: orchestrator + 7 specialists             │
│ workflows/0X-*.md    stage procedures with entry/exit gates                     │
│ templates/*.md       deliverable skeletons                                      │
│ .agents/skills/      factory skills (committed) + third-party skills (lockfile) │
│ .claude/             Claude Code subagents, slash commands, skill links         │
│ factory/             skills.manifest.json, generator config                     │
│ scripts/             setup · doctor · new-project · validate-project            │
│ tests/               Playwright e2e · accessibility · visual                    │
│ project-docs/        the current project's deliverables (state between agents)  │
└──────────────────────────────────────┬──────────────────────────────────────────┘
                                       │ reads/writes source, never imported
┌──────────────────────────── Website layer (shipped) ────────────────────────────┐
│ src/config      site.ts (brand, nav, contact, SEO), motion.ts                   │
│ src/content     page copy as typed data                                         │
│ src/styles      tokens.css (@theme design tokens)                               │
│ src/components  ui/ (shadcn) · shared/ · layout/ · sections/                    │
│ src/app         routes, metadata, sitemap, robots, OG image, health, actions    │
│ src/lib         seo, validation, contact delivery, rate limit                   │
│ src/proxy.ts    unknown-slug → real 404                                         │
└─────────────────────────────────────────────────────────────────────────────────┘
```

`.dockerignore` excludes the factory layer from images; the generator (`scripts/new-project.sh`) copies both layers but drops factory-only tooling.

## Agent system

```
                  ┌──────────────┐
   request ─────▶ │ Orchestrator │  project-docs/PROGRESS.md (state, approvals A–E, decisions, assumptions)
                  └──────┬───────┘
   0 Intake ─▶ 1 Discovery ─[A]─▶ 2 Strategy ──┬──▶ 3a References + 3 directions ─[B]─▶ 3b Comp ─[C]─▶ 3c Design system ──┐
   (human, round by round)                     ├──▶ 4 Content ───────────────────────────────────────────────────────────┤
                                               └──▶ 4b Assets (client files, Higgsfield) ─────────────────────────────────┴─▶ 5 Implementation
                                                                                                                                 │
                     [E] 8 Production readiness ◀── 7 SEO & a11y ◀──[D]── 6 Visual QA + design review (loop) ◀──────────────────┘
```

- Each role in `agents/` names its skills, inputs, outputs and quality bar. `.claude/agents/*.md` are thin Claude Code wrappers around them; Codex and other tools read `agents/*.md` directly.
- Hand-offs happen through files in `project-docs/`, never through conversation memory, so any agent can resume a project.
- The orchestrator reviews every deliverable against the workflow's exit gate; QA can send work back to any earlier stage.
- The path is adapted per website type (orchestrator §4) — e.g. portfolio sites lighten strategy, SaaS sites add pricing/feature pages.
- `[A]`–`[E]` are human checkpoints recorded in PROGRESS.md; the design gate reads them. The human supplies facts, proof, files, taste and approvals (USER); agents decide engineering (AGENT); directions and copy are proposed by agents and confirmed by the human (EITHER). See `docs/WEBSITE-WORKFLOW.md`.

## Skills

| Kind | Location | Versioning |
| --- | --- | --- |
| Factory skills (14) | `.agents/skills/<name>/SKILL.md` | Committed |
| Third-party skills (19) | `.agents/skills/<name>/` | Gitignored; restored by `npx skills install --frozen-lockfile` from `skills-lock.json` (commit + content hash) |
| Claude Code view | `.claude/skills/<name>` | Links (junctions on Windows) created by the skills CLI and `scripts/lib/link-skills.mjs` |

`.agents/skills/` is the canonical, agent-neutral location (Codex reads it natively). `factory/skills.manifest.json` records tier, source, commit, license and purpose for every skill; `npm run doctor` compares it with the lockfile and the disk.

## Website runtime decisions

| Decision | Reason |
| --- | --- |
| Next.js 16 App Router, Cache Components, partial prefetch | Static-first pages with streaming where needed; current defaults |
| Server Components by default; client islands for nav, form, motion | Smallest JS payload |
| Content as typed TS modules (`src/content`) | No CMS dependency, type-checked copy, easy agent edits |
| Tokens in `@theme` (`tokens.css`) + shadcn semantic variables | One source for Tailwind utilities and component themes; `.surface-carbon` remaps for dark sections |
| GSAP for the orbit diagram, Motion for reveals, CSS for small loops | Each used where it is strongest; all respect reduced motion |
| Server Action + Zod + honeypot + in-memory rate limit for contact | No API keys required; webhook delivery is provider-agnostic |
| `output: "standalone"` | Small Docker image, `node server.js` |
| `src/proxy.ts` for unknown service slugs | Cache Components streams a 200 shell before `notFound()` can set 404; the proxy rewrites to a real 404 |
| Security headers + CSP in `next.config.ts` | Defence in depth independent of the proxy |

## Quality system

```
validate-project.sh
 ├─ hygiene: required files, tracked env files, secret patterns, placeholders,
 │           demo-brand check, route ↔ test coverage, env documentation,
 │           server env in client code, dangerouslySetInnerHTML confinement
 ├─ lint (ESLint flat config) ─ typecheck (next typegen + tsc)
 ├─ build (production)
 ├─ design gate (scripts/design-gate.mjs, config factory/design-gate.config.json)
 │   ├─ static: banned default fonts, banned styling patterns, approvals A–C (A–D release), design docs
 │   └─ rendered: impeccable detector on every route at 1280 and 390 (production server on :3300)
 └─ Playwright against the production server (port 3100)
     ├─ e2e: status, h1, metadata, canonical, overflow, console, failed requests,
     │       404s, link crawl, navigation, mobile menu, skip link, contact form, SEO, headers
     ├─ accessibility: axe WCAG 2.2 AA per route, error states, focus visibility
     └─ visual: full-page screenshots 1440/1024/768/390 + JSON report
```

Visual QA is deliberately a human/agent-in-the-loop step: the suite captures evidence; the `visual-qa` skill requires inspecting the images and recording findings in `project-docs/QA_REPORT.md`. Design quality is a separate check: the gate catches known slop mechanically, and the design review (critique, finish review against the approved comp, checkpoint D) covers what a detector can't.

## Deployment topology

```
Internet ─▶ Nginx (host: TLS via Certbot, per-domain vhost, rate limit on form POSTs)
              └─▶ 127.0.0.1:<APP_HOST_PORT> ─▶ Docker container (non-root, read-only FS,
                                                 node server.js, /api/health healthcheck)
```

Several sites can share one host: each gets its own Compose project name, host port and rendered Nginx vhost. See [DEPLOYMENT.md](DEPLOYMENT.md).
