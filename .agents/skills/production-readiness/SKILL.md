---
name: production-readiness
description: Website Factory stage 8. Final release gate — production build, TypeScript, lint, E2E/a11y/visual tests, broken links, environment variables, metadata, assets, performance, security headers and Docker/Nginx deployment configuration — then a final QA report and deployment instructions. Use before any release or hand-over.
---

# Production readiness

Procedure in `workflows/08-production-release.md`; deployment details in `docs/DEPLOYMENT.md`.

## Gate (all must pass)
```bash
npm run validate          # runs scripts/validate-project.sh: hygiene → lint → typecheck → build → tests
docker compose -f deploy/docker-compose.yml build      # image builds
```

## Checklist
- [ ] `npm run validate` green; output pasted (summary) into `project-docs/QA_REPORT.md`.
- [ ] `site.ts` has the real brand; `isDemoBrand` is `false`; no factory demo copy remains (validate script checks).
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production origin; `NEXT_PUBLIC_ALLOW_INDEXING` correct for the environment.
- [ ] `.env.example` lists every variable the code reads; no secrets in the repo (`git grep` for keys/tokens).
- [ ] Contact delivery configured (`CONTACT_WEBHOOK_URL`) or the client has accepted log-only mode.
- [ ] Security headers present (CSP, nosniff, frame-ancestors, referrer, permissions); HSTS at the proxy.
- [ ] Performance: Lighthouse (Chrome DevTools or `npx lighthouse`) on home + one heavy page, mobile profile — LCP < 2.5s, CLS < 0.1, TBT < 200ms target; record scores.
- [ ] Assets: favicon/icon, OG image, fonts load (no 404s — the e2e suite checks failed requests).
- [ ] Docker image builds and `/api/health` responds inside the container.
- [ ] Rollback plan noted (previous image tag).

## Deliverables
1. `project-docs/QA_REPORT.md` completed from `templates/qa-report.md`.
2. Deployment notes for this project (domain, env values to set, DNS/SSL steps) appended to the report — never containing secrets.

Never deploy to a real server, change DNS or push to a registry without explicit authorisation from the user.
