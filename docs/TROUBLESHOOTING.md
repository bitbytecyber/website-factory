# Troubleshooting

Start with `npm run doctor` — it checks most of the below.

## Setup and skills

| Symptom | Cause / fix |
| --- | --- |
| `skills` prints an engine warning | CLI wants Node ≥ 22.20. It works on 22.13–22.19 with the warning; upgrade to Node 24 LTS to silence it. |
| Third-party skill missing after clone | They are gitignored by design. Run `bash scripts/setup.sh` (or `npx skills@1.10.0 install --frozen-lockfile`). |
| Doctor reports lock drift | Someone edited `.agents/skills/<name>` or the lockfile changed. Re-run setup; if intentional, run `--update-skills` and commit the lockfile. |
| `.claude/skills/<name>` missing on Windows | Junction creation failed (rare; e.g. FAT/exFAT or network drives). `link-skills.mjs` falls back to copying and marks the copy with `.factory-copy`; re-run `node scripts/lib/link-skills.mjs`. Enabling Windows Developer Mode also allows symlinks. |
| A non-factory folder already exists in `.claude/skills/` | The linker never overwrites unmanaged entries — rename or remove it yourself. |
| Taste skill runs a hook when the agent stops | Its SKILL.md declares a skill-scoped Stop hook (`scripts/gate.mjs`). Expected while that skill is active. |
| Impeccable asks to download an engine / sends telemetry | Upstream behaviour. Opt out: `npx impeccable telemetry off` or `DO_NOT_TRACK=1`. |
| `bash scripts/…` in PowerShell does nothing: no output, no folder created | PowerShell's `bash` is WSL (`C:\Windows\System32\bash.exe`) with no usable distribution. Use `& "C:\Program Files\Git\bin\bash.exe" scripts/…` or a Git Bash window (INSTALLATION.md § Windows). |
| `Failed to restore <skill> … Remote branch <sha> not found in upstream origin` | The skills CLI clones some (large) repos with `git clone --branch <commit>`, which git rejects. Setup now falls back to `scripts/lib/restore-skills-fallback.mjs` (fetches the pinned commit directly). Run it by hand if needed: `node scripts/lib/restore-skills-fallback.mjs`. |
| New project: skills missing after `new-project.sh` | Setup was skipped (`--no-install`) or failed offline. Run `bash scripts/setup.sh` in the project, then `npm run doctor`. |
| `bash: scripts/setup.sh: /usr/bin/env: bad interpreter` or `$'\r': command not found` | CRLF line endings. `.gitattributes` forces LF; fix an existing checkout with `git add --renormalize . && git checkout -- .` |

## Build and type checks

| Symptom | Cause / fix |
| --- | --- |
| `Cannot find name 'PageProps'` / `LayoutProps` | Route types are generated: use `npm run typecheck` (runs `next typegen` first). |
| Build error about `dynamic`, `dynamicParams`, `revalidate` or `runtime` exports | Incompatible with `cacheComponents: true`. Remove the export; use `"use cache"`/`cacheLife` or `<Suspense>`. |
| "Uncached data was accessed outside of `<Suspense>`" | A component reads `cookies()`, `headers()`, `searchParams` or uncached fetches. Wrap it in `<Suspense>` or cache it. |
| Font download fails during build | `next/font/google` fetches at build time. Allow network to fonts.googleapis.com, or switch to `next/font/local` with files in `public/fonts`. |
| `next lint` not found | Removed in Next 16. Use `npm run lint`. |
| ESLint crashes loading config after upgrading TypeScript | typescript-eslint doesn't support the TS 7 compiler API yet. Keep `typescript@^5` or `^6`. |
| `next start` warns about standalone output | Use `npm start` (runs `scripts/start-standalone.mjs`, which copies `public/` and `.next/static`). |

## Runtime

| Symptom | Cause / fix |
| --- | --- |
| Unknown `/services/<slug>` returns 200 | Under Cache Components the shell streams before `notFound()`. `src/proxy.ts` rewrites unknown slugs to the 404 page — add new dynamic sections to the proxy matcher. |
| Inline script/style/font/image blocked | CSP in `next.config.ts`. Add the specific origin to the right directive; don't loosen `default-src`. |
| Contact form says it couldn't send | `CONTACT_REQUIRE_DELIVERY=true` and no `CONTACT_WEBHOOK_URL`, or the webhook returned non-2xx / timed out (10 s). Check server logs for `[contact]`. |
| Contact form rate-limited during testing | Raise `CONTACT_RATE_LIMIT_MAX` locally (Playwright sets 1000). |
| Animations don't play | `prefers-reduced-motion: reduce` is on (OS setting or emulation) — intended. |
| Content invisible with JS disabled | A `[data-reveal]` element outside the root layout's `<noscript>` rule, or a new animation that sets `opacity: 0` in CSS. Keep initial hidden states inside Motion/GSAP. |

## Tests

| Symptom | Cause / fix |
| --- | --- |
| `Executable doesn't exist … chromium` | `npx playwright install chromium` (setup does this). Linux CI: `npx playwright install --with-deps chromium`. |
| Port 3100 in use | Set `PORT_E2E=3200`. |
| Tests are slow because they rebuild | `PW_SKIP_BUILD=1 npm run test:e2e` reuses the last build. |
| Canonical test fails against a deployed URL | Set `EXPECTED_SITE_URL` to the site's `NEXT_PUBLIC_SITE_URL`. |
| Validator: "static route not covered by tests" | Add the route to `tests/support/routes.ts`. |
| Validator: "env var not documented" | Add it to `.env.example` with a comment. |
| Visual baselines differ across machines | Font rendering differs by OS. Generate baselines (`VISUAL_COMPARE=1 … --update-snapshots`) on the CI OS only. |

## Design gate

| Symptom | Cause / fix |
| --- | --- |
| `No production build (.next/standalone)` | Run `npm run build` first, or `npm run design:check -- --static`. |
| `Port 3300 is already in use` | Pass `-- --port 3301`, or scan the running server with `-- --url http://127.0.0.1:3300`. |
| `impeccable detect could not run` | Offline or npm blocked. `DESIGN_GATE_STATIC=1 npm run validate` or `design:check -- --static`; run the full gate before release. |
| Banned font is the client's brand font | Add a waiver in `factory/design-gate.config.json` with the reason (≥ 10 chars). |
| `Checkpoint X is not approved yet` | Record the human's answer in the `## Approvals` table of `project-docs/PROGRESS.md` (status `approved`, name, `YYYY-MM-DD`). |
| `self-approved by the agent` | Autonomous-mode approvals are rejected for release. Show the human the checkpoint and record their answer. |
| Taste checker very slow | It walks every screen in its own Chrome (~2.5 min per route). Limit with `--taste-routes /`. |

## Docker and Nginx

| Symptom | Cause / fix |
| --- | --- |
| `env_file … required` or similar Compose error | Use Compose v2 and pass `--env-file deploy/.env.production`; variables are interpolated in `docker-compose.yml`. |
| Container unhealthy | `docker compose … logs web`; check `PORT`, the build-time URL, and that nothing else uses `APP_HOST_PORT`. |
| `EROFS: read-only file system` | The root FS is read-only; write only to `/tmp` or `/app/.next/cache` (tmpfs), or add another tmpfs. |
| Webhook to a service on the host fails from the container | Use the host's address; on Linux add `extra_hosts: ["host.docker.internal:host-gateway"]`. |
| `nginx -t`: cannot load certificate | Certs not issued yet — see DEPLOYMENT.md §3. |
| `unknown directive "http2"` | Nginx < 1.25.1: replace `http2 on;` with `listen 443 ssl http2;`. |
| Nginx variables like `$host` empty in rendered config | `envsubst` was run without the variable list. |
| 502 Bad Gateway | Container down or on another port; `curl 127.0.0.1:${APP_HOST_PORT}/api/health` on the host. |
