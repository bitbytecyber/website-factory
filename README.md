# Website Factory

A reusable, AI-agent-driven system for producing production-grade marketing websites — strategy, design, copy, implementation, QA and deployment — on a modern Next.js stack.

It contains:

- **A working starter website** (Next.js 16, React 19, TypeScript strict, Tailwind CSS 4, shadcn/ui, GSAP, Motion) for a fictional AI engineering agency, *Orrery Systems*. It exists to prove the system end-to-end and to be replaced.
- **An agent system**: an orchestrator and seven specialist roles (`agents/`), Claude Code subagents and slash commands (`.claude/`), 11 factory skills (`.agents/skills/`), an 8-stage workflow (`workflows/`) and deliverable templates (`templates/`).
- **Pinned third-party skills** (Impeccable, Taste, Vercel React best practices, Web Design Guidelines, shadcn, agent-browser, GSAP, Anthropic frontend-design, SEO/accessibility skills from addyosmani/web-quality-skills and marketingskills) installed reproducibly from `skills-lock.json`.
- **Quality gates**: ESLint, typecheck, Playwright end-to-end, axe-core WCAG 2.2 AA, screenshot capture at 1440/1024/768/390, and a hygiene validator.
- **Deployment**: multi-stage Dockerfile, Docker Compose, Nginx per-domain templates with Certbot, rollback runbook; Vercel as an alternative.

## Quick start

Requirements: Node.js ≥ 22.13 (24 LTS recommended), npm, git, bash (Git Bash on Windows). Docker optional.

```bash
git clone <this-repo> website-factory && cd website-factory
bash scripts/setup.sh        # npm ci, pinned skills, skill links, Playwright Chromium, .env.local
npm run dev                  # http://localhost:3000
npm run validate             # full quality gate
```

## Build a new website

**Option A — generate a clean project (recommended):** one repo for the factory, one new repo per site.

```bash
bash scripts/new-project.sh acme-website --title "Acme" [--dest ~/sites] [--no-install] [--no-git]
cd ../acme-website
npm run doctor                                   # all skills ✔ (third-party ones are reinstalled by setup)
gh repo create acme-website --private --source . --push
```

> **Windows/PowerShell:** plain `bash` is often WSL and silently does nothing. Use `& "C:\Program Files\Git\bin\bash.exe" scripts/new-project.sh …` or a Git Bash window. Generator vs clone vs fork, and what happens to skills: [docs/USAGE.md §1](docs/USAGE.md#1-start-a-project).

The new project contains the starter, agents, skills manifest, workflows, tests and deploy files, but no git history, `node_modules`, build output, env files or factory-only tooling. It builds and deploys without the factory.

**Option B — clone the factory and customise in place.** Useful when you want to keep improving the factory itself alongside one site.

Then ask your agent:

- Claude Code: `/build-website A boutique architecture studio in Lisbon that wants commissions for residential renovations…`
- Codex / others: *"Read AGENTS.md and docs/WEBSITE-WORKFLOW.md, act as the orchestrator in `agents/orchestrator.md`, and build: …"*

The agent interviews you in six short rounds (business, proof, brand files, taste, imagery, practical), shows three visual directions for you to pick from, gets a home-page comp approved, then builds and reviews. You approve at five checkpoints (A brief · B direction · C comp · D full site · E release). **Read [docs/WEBSITE-WORKFLOW.md](docs/WEBSITE-WORKFLOW.md) first.** It lists what to prepare, what you'll be asked and ready-made prompts.

> The bundled demo site (Orrery Systems) is a functional skeleton with a deliberately documented *generic* look. [docs/ANTI-SLOP.md](docs/ANTI-SLOP.md) shows what the detector finds on it and why. Never reskin it; every project gets its own direction.

See [docs/USAGE.md](docs/USAGE.md) for stage-by-stage use and rebranding.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` · `npm start` | Production build · run the standalone server |
| `npm run lint` · `npm run typecheck` | ESLint · `next typegen && tsc --noEmit` |
| `npm run test:e2e` | Pages, navigation, mobile menu, contact form, SEO tags, security headers, link crawl |
| `npm run test:a11y` | axe-core (WCAG 2.0/2.1/2.2 A & AA) on every route + keyboard focus checks |
| `npm run test:visual` | Full-page screenshots at 4 widths → `qa/screenshots/`, plus overflow/console/request checks |
| `npm run design:check` | Anti-slop gate: banned fonts/patterns, human approvals, impeccable detector on every rendered route (`--static`, `--taste`, `--release`) |
| `npm run validate` | Hygiene checks + all of the above (`--quick`, `--release` flags via `bash scripts/validate-project.sh`) |
| `npm run doctor` | Toolchain, agents, skills and lockfile drift report |

## Repository map

```
agents/            Orchestrator + 7 specialist role definitions (agent-agnostic)
workflows/         00-intake … 08-production-release (+ 04b asset production)
templates/         Deliverable templates (intake, assets, brief, sitemap, reference board, directions, design system, content, SEO, QA)
.agents/skills/    14 factory skills (committed) + third-party skills (installed, gitignored)
.claude/           Claude Code subagents and slash commands (skills/ links are generated)
factory/           Skill manifest, generator config, design-gate config (banned fonts/patterns, waivers)
scripts/           setup, doctor, new-project, validate-project, design-gate, start-standalone
src/               The website (config, content, components, app routes)
tests/             Playwright e2e, accessibility, visual
deploy/            Docker Compose, Nginx templates, production env example
docs/              Architecture, research, installation, usage, standards, deployment, troubleshooting
project-docs/      Per-project deliverables written by the agents
```

## Documentation

[**Website workflow**](docs/WEBSITE-WORKFLOW.md) · [**Anti-slop**](docs/ANTI-SLOP.md) · [Assets & imagery](docs/ASSETS-AND-IMAGERY.md) · [Architecture](docs/ARCHITECTURE.md) · [Research & tool decisions](docs/RESEARCH.md) · [Installation](docs/INSTALLATION.md) · [Usage](docs/USAGE.md) · [Design standards](docs/DESIGN-STANDARDS.md) · [Development standards](docs/DEVELOPMENT-STANDARDS.md) · [Deployment](docs/DEPLOYMENT.md) · [Troubleshooting](docs/TROUBLESHOOTING.md)

## Licensing notes

Factory code: choose a license before publishing (none is asserted here). Third-party skills keep their own licenses (MIT / Apache-2.0, listed in `factory/skills.manifest.json`) and are not committed. GSAP is free for commercial use under Webflow's Standard "no charge" license, which is not OSI-approved — see [docs/RESEARCH.md](docs/RESEARCH.md#gsap).
