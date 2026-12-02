# Building a website with the factory: the workflow

This is the process for every new site, written for the human working with an agent (Claude Code, Codex, Cursor, Gemini CLI…). The agent-facing version is `agents/orchestrator.md`; they describe the same flow.

**The short version.** The agent interviews you in short rounds and collects the facts, proof, files and taste references that only you have. It explores three different visual directions, and you pick one. It mocks up the home page, and you approve it. Then it builds, reviews its own work against an anti-slop gate, shows you every page, and releases only with your go-ahead. You make five decisions (checkpoints **A–E**); the agent makes all the engineering ones.

Why this shape: the factory's own demo site was built without any of these steps, and it looks AI-made. `docs/ANTI-SLOP.md` shows how and why.

---

## 1. The flow at a glance

| # | Stage | You (USER) | Agent | You decide |
| --- | --- | --- | --- | --- |
| 0 | **Intake** | Answer 6 short rounds; drop files in `project-docs/inputs/` | Asks one topic per message, each question with a default; researches competitors meanwhile | |
| 1 | Discovery | Correct the summary | Writes PROJECT_BRIEF.md | **A** brief is right |
| 2 | Strategy | – | Sitemap, page jobs, conversion paths | |
| 3a | References + directions | Look at the board; pick 1 of 3 (or mix) | Reference board (8–15 refs), three directions that really differ | **B** direction |
| 3b | Comp | Approve or redirect | Home page first screens at 1440 + 390 | **C** the look |
| 3c | Design system | – | Tokens, fonts, logo from the approved comp | |
| 4 | Content | Check facts in the copy | Copy decks, no invented claims | |
| 4b | Assets | Send missing files; OK generation batches | Collects, generates within rules, logs licences | (generated hero/product images) |
| 5 | Build | – | Rebuilds components to the comp (no reskinning) | |
| 6 | Visual QA + design review | Review every page | Screenshots at 4 widths, detector, critique, finish review | **D** full site |
| 7 | SEO & accessibility | – | Metadata, schema, AI-answer readiness, WCAG 2.2 AA, Core Web Vitals | |
| 8 | Release | Approve the target; deploy/DNS only on your word | `validate --release`, Docker build, QA report | **E** release |

Agents may run stages in parallel (2 + asset collection after A; 3 + 4 after 2). Everything is written to `project-docs/` so any agent can resume later.

## 2. Before you start: what to have ready

None of this is required. Every question has a default. But each item you supply makes the site less generic.

- **Facts:** what you sell, to whom, where; the one action visitors should take; what customers say makes you different.
- **Proof (only real, only with permission):** testimonials with name/role/company, client logos, numbers with a source, case studies, certifications.
- **Brand files:** logo as SVG, brand guidelines, fonts you own, colours in use.
- **Photos and media you own:** product, place, team, process, screenshots. Real material beats any generated image.
- **Taste:** 3–5 websites you admire (any industry) and *what exactly* you like in each; 2–3 competitors; things that look "AI-made" to you; references outside the web (print, packaging, interiors, film).
- **Budget decisions:** paid fonts? a photographer? AI image credits (Higgsfield)?
- **Practical:** where enquiries go, languages, analytics/cookies, hosting (Docker + Nginx or Vercel), legal pages.

## 3. Starting

```bash
bash scripts/new-project.sh acme-studio --title "Acme Studio"   # copies the factory into ../acme-studio
cd ../acme-studio
npm run doctor                                                   # all skills present?
gh repo create acme-studio --private --source . --push            # the site gets its own repo
```

On Windows PowerShell, run the first line as `& "C:\Program Files\Git\bin\bash.exe" scripts/new-project.sh …` (plain `bash` is usually WSL and silently does nothing). Why a generated repo rather than a fork or clone, and how skills get into the new project: `docs/USAGE.md` §1.

Then, in the agent:

- **Claude Code:** `/build-website <one or two sentences about the business>`. Stage commands for later: `/intake`, `/discover`, `/strategy`, `/directions`, `/creative-direction`, `/write-content`, `/assets`, `/implement`, `/visual-qa`, `/design-review`, `/seo-a11y`, `/release-check`.
- **Codex / others:** "Read AGENTS.md and docs/WEBSITE-WORKFLOW.md, then act as the orchestrator in agents/orchestrator.md. Start with the intake interview. The business: …"

## 4. What the agent will ask, stage by stage

### Stage 0: intake (six rounds, one per message)
1. **Business:** name · offer, audience, place · primary visitor action · differentiator in customers' words · deadline · domain.
2. **Proof:** testimonials, logos, numbers, case studies, certifications, reusable copy. *Default: no proof on the site.*
3. **Brand assets:** logo, guidelines, fonts, photos, product images, video, what must not change.
4. **Taste:** feel / don't-feel words, admired sites and why, competitors to avoid, non-web references, "AI-looking" things.
5. **Imagery, type, motion:** source per need (your photos · commissioned · licensed stock · AI-generated · illustration · type-only), font budget, motion appetite.
6. **Practical:** enquiries, languages, analytics, CMS, hosting, legal, accessibility.

Reply "default", "skip" or "you decide" to any question. Answers go to `project-docs/CLIENT_INTAKE.md`; files to `project-docs/ASSETS.md`.

**Don't want to be asked?** Say "don't ask, just build". The agent switches to *autonomous mode*: it assumes everything, shows no proof and no people photos, and records checkpoints as `agent (autonomous)`. That's fine for a draft. The release gate refuses it until a human approves B, C and D.

### Checkpoint A: the brief
You get ≤ 12 bullets (offer, audience, action, differentiator, proof, assets, imagery plan, open questions). Reply **"approved"** or correct it.

### Checkpoint B: the direction
You get the reference board (screenshots, each with the one thing it teaches) and three directions side by side: name, one-line idea, type pair, palette, layout move, signature element, imagery plan, risks. The agent also gives its recommendation. Reply **"1"**, **"2"**, **"3"**, or a mix ("2 with the type from 3").

### Checkpoint C: the comp
You get the home page's first screens at desktop and phone width, with a note on what is real and what is placeholder. Approve it, or say what to change (up to three rounds; after that the agent lays out the trade-off). This image becomes the contract for the rest of the site.

### Checkpoint D: the full site
You get screenshots of every page at 1440 and 390, the design-review summary (detector findings, critique, competitor test) and known compromises. Approve, or list changes.

### Checkpoint E: release
You get the release checklist results and the deploy target. Approve the release. Deploying and DNS changes still need your explicit go-ahead each time. The factory never deploys by itself.

## 5. Prompts you can give any agent

Copy, adjust, paste.

| Situation | Prompt |
| --- | --- |
| Start | "Build a website for <business>. Follow docs/WEBSITE-WORKFLOW.md: interview me step by step, one topic per message, with defaults." |
| Resume | "Read project-docs/PROGRESS.md and continue from 'Next action'. Ask me only what's still open." |
| Skip the interview | "Don't ask, just build a draft in autonomous mode. List every assumption at the end." |
| It looks generic | "This looks AI-made. Run /design-review (or the design review in workflows/06-visual-qa.md), then go back to stage 3a: new reference board, three new directions that differ on type, colour and layout. Show me before building." |
| Redo the look only | "Keep content and structure. Re-run /directions with these references: <links>. Avoid: <what you dislike>." |
| Add a page | "Add a <page> page: update SITEMAP.md, write the copy deck, build it to the approved comp's system, add it to tests/support/routes.ts, run design:check and show me 1440 + 390 screenshots." |
| Images | "Plan the imagery for <page> with the asset-production skill. Use my photos first; tell me what you'd generate with Higgsfield and how many credits before you do." |
| Release | "Run /release-check. Show me checkpoint E with the results. Don't deploy." |

## 6. Gates (what "done" means)

| Gate | Command | Blocks on |
| --- | --- | --- |
| Hygiene | `npm run validate -- --quick` | placeholders, secrets, demo branding (release), untested routes, undocumented env vars, plus the static design gate |
| Code | `npm run lint`, `npm run typecheck`, `npm run build` | errors |
| **Design** | `npm run design:check` | banned default fonts and patterns, missing approvals A–C (A–D for release), missing design docs, **impeccable detector findings on every rendered route** (desktop + mobile). Optional `--taste` adds the Taste checker (advisory). Details: `docs/ANTI-SLOP.md` |
| Tests | `npm run test:e2e`, `npm run test:a11y`, `npm run test:visual` | failures, WCAG 2.2 AA violations, overflow, console errors |
| Everything | `npm run validate` (`-- --release` before shipping) | any of the above |

In the factory repository itself the demo brand is active, so design findings show as warnings. In a real project they are errors.

## 7. Tools and integrations

| Tool | Status | Use it for | Setup / caution |
| --- | --- | --- | --- |
| Impeccable (`impeccable`) | installed | critique, audit, polish, detector, direction roll, comp-led builds | Telemetry off: `DO_NOT_TRACK=1`. The detector needs a rendered page (`design:check` does this) |
| Taste Skill (`design-taste-frontend`) | installed | anti-slop rules, consistency checker, copy-lint, finish gate | Opinionated (e.g. fails every scroll-reveal); treat as advisory where it conflicts with the approved direction |
| Taste style profiles (`minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design`) | installed, opt-in | a starting vocabulary for one of the three directions | Never all three directions from one family |
| `imagegen-frontend-web` | installed | per-section comp prompts | Needs an image tool (Higgsfield, Codex image gen, Figma) |
| Higgsfield (`higgsfield-generate`, `-product-photoshoot`, `-brandkit`) | installed | generated imagery, product shots from real photos, brand exploration | Higgsfield CLI + paid account, or the Higgsfield connector in Claude. You install and log in. See `docs/ASSETS-AND-IMAGERY.md` |
| SEO (`seo`, `seo-audit`, `schema`, `ai-seo`) | installed | stage 7: technical and on-page SEO, full audits, JSON-LD, being cited by AI answers | Advisory. No invented statistics, reviews or proof to boost rankings. Hosted SEO tools named in `seo-audit` only with your OK |
| Accessibility / performance (`accessibility`, `core-web-vitals`) | installed | stage 7: WCAG 2.2 fixes beyond what axe tests; LCP/INP/CLS | – |
| Figma (connector / `figma:*` skills) | if you use Figma | comps, design-to-code, design systems | Authorise the Figma connector yourself |
| Stitch skills + DESIGN.md (`google-labs-code/stitch-skills`) | not installed | if you design in Google Stitch | Needs a Stitch account and MCP; install command in `factory/skills.manifest.json` |
| awesome-design-md (github.com/VoltAgent/awesome-design-md) | reference only | DESIGN.md write-ups of well-known sites, as vocabulary | Never adopt a real brand's system: that's copying |
| Bright Data `design-mirror` (Claude plugin) | reference only | extracting the tokens of a reference site you're allowed to study | Same copying risk; use for analysis, not for the look |
| `higgsfield-websites` | not installed | – | Builds on Higgsfield's own stack; conflicts with this repo |
| Component galleries (Aceternity UI, Magic UI, 21st.dev…) | avoid by default | – | Their signature effects (spotlights, beams, marquees, bento grids) are exactly what reads as AI-made. Use only with a reason in DESIGN_SYSTEM.md |

## 8. Where things live

`project-docs/`: CLIENT_INTAKE.md · ASSETS.md · inputs/ (raw files, gitignored) · PROGRESS.md (stages + approvals) · PROJECT_BRIEF.md · SITEMAP.md · REFERENCE_BOARD.md · DESIGN_DIRECTIONS.md · comps/ · DESIGN_SYSTEM.md · CONTENT_PLAN.md · SEO_PLAN.md · QA_REPORT.md.
Templates: `templates/`. Workflows: `workflows/00-intake.md` … `08-production-release.md` (+ `04b-asset-production.md`). Skills: `.agents/skills/` (`client-intake`, `design-exploration`, `asset-production` are new to this flow).
