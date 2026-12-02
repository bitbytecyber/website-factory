# Usage

## 1. Start a project

### The model: one factory repo, one repo per site

- **The factory** (this repository) is your toolbox. Keep it in its own repository (e.g. a private GitHub repo) and improve it there: agents, skills, workflows, gates, the starter.
- **Every site** is generated from it into a new folder with **its own fresh git history and its own repository**. Client work never lives inside the factory repo.

| Option | Use it when | Trade-off |
| --- | --- | --- |
| **Generator** (`scripts/new-project.sh`), recommended | Client sites, anything with its own repo | Clean history, no factory baggage. Factory improvements made later don't reach existing sites automatically: copy the files you need (e.g. `scripts/design-gate.mjs`) by hand. New sites always get the latest factory. |
| **Clone + `factory` remote** | You want to pull factory updates into a site with `git pull factory main` | The site carries the factory's history, and merges conflict once the site diverges (they always do in `src/`). |
| GitHub **fork** | Not recommended | Forks are for contributing back. They stay linked to the original, and private forks have visibility limits. |
| Copying the folder by hand | Not recommended | Drags along `node_modules`, `.next`, `.env.local`, QA output and the factory's `.git`. The generator does this copy properly. |

### Generate a site

From the factory folder:

```bash
bash scripts/new-project.sh harbour-dental --title "Harbour Dental"
# options: --dest <parent dir>  --no-install  --no-git
cd ../harbour-dental
```

**Windows / PowerShell:** call Git Bash explicitly. In PowerShell, plain `bash` is usually WSL's `C:\Windows\System32\bash.exe`, and with no usable Linux distribution it exits **silently**: no error, no folder.

```powershell
& "C:\Program Files\Git\bin\bash.exe" scripts/new-project.sh harbour-dental --title "Harbour Dental"
```

(`npm run …` scripts are unaffected: npm finds Git Bash itself. Only commands you type as `bash …` need this.)

The name must be lowercase and hyphenated (`harbour-dental`). The project is created next to the factory (`../harbour-dental`) unless you pass `--dest`.

What the generator does: copies only files git would track (so `node_modules`, `.next`, `.env*`, QA output and installed third-party skills never travel), removes factory-only files listed in `factory/generator-exclude.txt`, sets the package name and version, writes a project README and empty `project-docs/` (`inputs/`, `comps/`), initialises git with one commit, and runs `scripts/setup.sh` (skip with `--no-install`). The project keeps `agents/`, `workflows/`, `templates/`, the factory skills, the skills manifest and lockfile, tests, the design gate and deploy files, and needs nothing from the factory to build or deploy.

### What happens to the skills

| Skills | In the new project |
| --- | --- |
| **Factory skills** (14: `client-intake`, `design-exploration`, `asset-production`, `website-discovery`, …) | **Copied**: they are committed files |
| **Third-party skills** (25: Impeccable, Taste, Higgsfield, GSAP, shadcn, SEO and accessibility, …) | **Not copied** (gitignored by design), then **reinstalled by setup** from `skills-lock.json` at the exact pinned commits, and linked into `.claude/skills/`. Needs internet access |

Then verify, in the new project:

```bash
npm run doctor        # every skill should show ✔
```

If setup was skipped (`--no-install`) or failed partway (e.g. offline), run it there: `bash scripts/setup.sh` (on PowerShell: `& "C:\Program Files\Git\bin\bash.exe" scripts/setup.sh`).

### Give the site its own repository

```bash
gh repo create harbour-dental --private --source . --push     # or create an empty repo on GitHub and: git remote add origin <url> && git push -u origin main
```

Then start the build (section 2), e.g. `/build-website …` in Claude Code.

### Alternative: work inside a full factory clone

When you also want to improve the factory from inside a site:

```bash
git clone <factory-repo> harbour-dental && cd harbour-dental
git remote rename origin factory          # pull factory improvements later with: git pull factory main
bash scripts/setup.sh
```

### On a new machine

Clone the factory (or a site) and run `bash scripts/setup.sh` once: third-party skills aren't in git. Re-run it after `package-lock.json` or `skills-lock.json` changes, or when `npm run doctor` reports something missing.

## 2. Run the orchestrated build

### Claude Code

```
/build-website <brief>
```

Example prompts:

```
/build-website Harbour Dental is a two-dentist practice in Bristol. Goal: more new-patient bookings
for check-ups and Invisalign. Audience: families and young professionals nearby. Pages: home,
treatments (+ one page per treatment), team, fees, contact with opening hours and map link.
Tone: warm, calm, plain English. No stock photos of smiling models — we will supply real photos later.
```

```
/build-website B2B SaaS "Ledgerline" — reconciliation software for mid-market finance teams.
Need home, product, integrations, pricing (3 tiers, annual/monthly), security, book-a-demo.
Competitors: BlackLine, FloQast. Our edge: 2-week implementation. Proof available: SOC 2 Type II,
no public customer logos yet.
```

```
/build-website Portfolio for an independent motion designer. Six case studies as long-form pages,
about, contact. Bold, editorial, lots of motion but must respect reduced motion.
```

The orchestrator then interviews you step by step: six short rounds (business, proof, brand files, taste, imagery/type/motion, practical), one per message, each question with a default you can accept with "default". It stops for your decision at checkpoints A–E. Say "don't ask, just build" for an autonomous draft. The full script of questions, checkpoints and reusable prompts is in [WEBSITE-WORKFLOW.md](WEBSITE-WORKFLOW.md).

### Codex (and other agents)

```
Read AGENTS.md and docs/WEBSITE-WORKFLOW.md. Act as the orchestrator defined in agents/orchestrator.md.
Interview me step by step (one topic per message, with defaults), and stop at checkpoints A–E.
Build: <brief>
```

Codex reads skills from `.agents/skills/`; for each stage it follows `workflows/0X-*.md` and the role file in `agents/`.

### Stage by stage

| Stage | Claude Code | Any agent | Output |
| --- | --- | --- | --- |
| 0 Intake | `/intake` | `workflows/00-intake.md` + skill `client-intake` | `CLIENT_INTAKE.md`, `ASSETS.md` |
| 1 Discovery | `/discover <brief>` | `agents/discovery-agent.md` + `workflows/01-discovery.md` | `project-docs/PROJECT_BRIEF.md` → checkpoint A |
| 2 Strategy | `/strategy` | `agents/strategist-agent.md` | `SITEMAP.md` |
| 3a–b Directions + comp | `/directions` | skill `design-exploration` + `workflows/03-creative-direction.md` | `REFERENCE_BOARD.md`, `DESIGN_DIRECTIONS.md`, `comps/` → checkpoints B, C |
| 3c Design system | `/creative-direction` | `agents/creative-director-agent.md` | `DESIGN_SYSTEM.md`, `src/styles/tokens.css` |
| 4 Content | `/write-content` | `agents/copywriter-agent.md` | `CONTENT_PLAN.md`, `src/content/*`, `src/config/site.ts` |
| 4b Assets | `/assets` | skill `asset-production` + `workflows/04b-asset-production.md` | `ASSETS.md`, `public/` |
| 5 Implementation | `/implement` | `agents/frontend-agent.md` | `src/app`, `src/components` |
| 6 Visual QA | `/visual-qa` | `agents/qa-agent.md` + `workflows/06-visual-qa.md` | `QA_REPORT.md` §Visual, fixes |
| 6b Design review | `/design-review` | `workflows/06-visual-qa.md` § Design review | `QA_REPORT.md` §Design review → checkpoint D |
| 7 SEO & a11y | `/seo-a11y` | `agents/seo-agent.md`, `agents/qa-agent.md` | `SEO_PLAN.md`, `QA_REPORT.md` §A11y |
| 8 Release | `/release-check` | `workflows/08-production-release.md` | `QA_REPORT.md` §Release → checkpoint E |

Re-running a stage is safe: each reads the current `project-docs/` state.

## 3. Rebrand the starter by hand

Prefer the workflow above: a hand rebrand that only swaps tokens keeps the demo's generic layout patterns (see [ANTI-SLOP.md](ANTI-SLOP.md)). If you do it by hand, still pick a direction and rebuild the sections.

1. `src/config/site.ts` — name, legal name, URL (from env), contact, navigation, footer, SEO defaults; set `isDemoBrand: false`.
2. `src/styles/tokens.css` — palette, fonts (and the `next/font` imports in `src/app/layout.tsx`), type scale, spacing, radii.
3. `src/content/*.ts` — copy for every page. Add a file per new page.
4. `src/components/sections/` — keep, adapt or replace sections; the orbit diagram and architecture flow are specific to the demo.
5. Routes in `src/app/` — add/remove pages; update `tests/support/routes.ts` (the validator fails if a static route is untested).
6. `src/app/icon.svg`, `src/app/opengraph-image.tsx`, `src/components/shared/logo.tsx`.
7. `npm run validate -- --release` (or `bash scripts/validate-project.sh --release`) fails while the demo brand remains.

## 4. Quality loop

```bash
npm run validate                         # everything
bash scripts/validate-project.sh --quick # hygiene + static design gate (seconds)
npm run design:check                     # anti-slop gate on the last build (detector on every route)
PW_SKIP_BUILD=1 npm run test:visual      # re-capture screenshots against the last build
VISUAL_COMPARE=1 npm run test:visual     # also diff against stored baselines
```

Then **look at** `qa/screenshots/{desktop-1440,laptop-1024,tablet-768,mobile-390}/*.png` (and the per-page `qa/screenshots/report-<viewport>-<route>.json` files), record findings in `project-docs/QA_REPORT.md`, fix, recapture. For interactive checks use `agent-browser` or Claude Code's browser pane at the same widths.

## 5. Environment variables

See `.env.example`. Only `NEXT_PUBLIC_SITE_URL` matters for local work. Contact form submissions are logged to the server console until `CONTACT_WEBHOOK_URL` is set.

## 6. Deploy

[DEPLOYMENT.md](DEPLOYMENT.md): Docker + Nginx + Certbot on your own server, or Vercel.
