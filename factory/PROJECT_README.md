# {{TITLE}}

Website project generated from the **Website Factory** on {{DATE}}.
It is fully independent: the factory repository is not needed to build, run or deploy it.

## Quick start

```bash
bash scripts/setup.sh      # deps, pinned agent skills, Playwright browser, .env.local
npm run dev                # http://localhost:3000
```

## Build the website with an AI coding agent

- **Claude Code:** `/build-website <describe the business and website>`
- **Codex / other agents:** "Read AGENTS.md and docs/WEBSITE-WORKFLOW.md, act as the orchestrator in `agents/orchestrator.md`, and build: <description>"

The orchestrator interviews you step by step (intake), then runs discovery → strategy → three design directions → comp → design system → content and assets → implementation → visual QA and design review → SEO & accessibility → production readiness, writing its deliverables to `project-docs/`. You approve at five checkpoints: A brief, B direction, C comp, D full site, E release. Read [docs/WEBSITE-WORKFLOW.md](docs/WEBSITE-WORKFLOW.md) for what to prepare and what you will be asked.

> The starter still contains the factory's demo brand ("Orrery Systems"). `npm run validate` warns until it is replaced (`src/config/site.ts` → `isDemoBrand: false`).

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / run the standalone server |
| `npm run lint` · `npm run typecheck` | Static checks |
| `npm run test:e2e` · `test:a11y` · `test:visual` | Playwright suites |
| `npm run validate` | Full quality gate |
| `npm run doctor` | Environment & skills health check |

## Documentation

`AGENTS.md` (rules for coding agents) · `docs/USAGE.md` · `docs/ARCHITECTURE.md` · `docs/DESIGN-STANDARDS.md` · `docs/DEVELOPMENT-STANDARDS.md` · `docs/DEPLOYMENT.md` · `docs/TROUBLESHOOTING.md`
