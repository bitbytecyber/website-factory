# Workflow 08 — Production readiness & release

| | |
| --- | --- |
| **Agent** | `agents/qa-agent.md` with the orchestrator |
| **Skill** | `production-readiness` |
| **Entry** | 07 accepted · checkpoint D approved by a human |
| **Checkpoint** | **E** release approved |
| **Outputs** | Final `project-docs/QA_REPORT.md`, deployment notes |

## Steps
1. `npm run validate` — hygiene checks, lint, typecheck, build, e2e, a11y, visual. Must pass.
2. Environment review: every `process.env.*` used in `src/` is documented in `.env.example`; production values listed (not their secrets) in the deployment notes.
3. Performance: Lighthouse mobile on `/` and the heaviest page; record LCP/CLS/TBT; fix regressions (image sizes, client JS, fonts).
4. Security: headers present (e2e checks), no secrets in git history of this project, form validation server-side, rate limiting configured, dependencies audited (`npm audit --omit=dev`).
5. Docker: `docker compose -f deploy/docker-compose.yml build` and a local smoke run:
   ```bash
   docker compose -f deploy/docker-compose.yml up -d
   curl -fsS http://localhost:3000/api/health
   docker compose -f deploy/docker-compose.yml down
   ```
6. Complete QA_REPORT.md: summary, command results, visual QA rounds, accessibility, SEO, performance, known limitations, manual configuration remaining, rollback plan.
7. Hand over deployment instructions (`docs/DEPLOYMENT.md` + project-specific values).

**Do not** deploy to a server, push images, or change DNS without explicit user authorisation.

## Checkpoint E
`npm run validate -- --release` includes `design:check --release`: approvals A–D must be human (no `agent (autonomous)`), and every design finding is an error unless waived. When it passes, show the human the release checklist, the deploy target and what changes publicly, and ask: "Approve release to <target>?" Record the answer in the PROGRESS.md approvals table. Approval of E is not permission to deploy. Ask for that separately, each time.

## Exit gate
All of the above recorded with evidence; checkpoint E recorded; orchestrator marks the project `done` and sends the completion report.
