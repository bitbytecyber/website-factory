# Research & tool decisions

Verified on **2026-12-02** against primary sources: GitHub REST API (repository metadata, default-branch commits, license files, raw `SKILL.md`/manifests), `npm view`, and official documentation pages. Commits below are the ones pinned in `skills-lock.json`. Anything not confirmed by a primary source is marked **unverified**.

## Summary

| Tool | Repository | Pinned commit | License | Maintained | Tier | Installed |
| --- | --- | --- | --- | --- | --- | --- |
| Taste Skill (`design-taste-frontend`) | [Leonxlnx/taste-skill](https://github.com/Leonxlnx/taste-skill) | `952435f` | MIT | Yes (commit 2026-11-26) | Essential | ✅ |
| Impeccable (`impeccable`) | [pbakaus/impeccable](https://github.com/pbakaus/impeccable) | `4832897` (v4.13.0) | Apache-2.0 | Yes (commit 2026-12-02) | Essential | ✅ skill only |
| Vercel React Best Practices | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) `skills/react-best-practices` | `5a37a63` | MIT (declared; no root LICENSE file) | Yes | Essential | ✅ |
| Web Design Guidelines | same repo, `skills/web-design-guidelines` | `5a37a63` | MIT (declared) | Yes | Essential | ✅ |
| shadcn skill | [shadcn-ui/ui](https://github.com/shadcn-ui/ui) `skills/shadcn` | `c1ead5c` | MIT | Yes | Essential | ✅ |
| agent-browser skill | [vercel-labs/agent-browser](https://github.com/vercel-labs/agent-browser) | `1db5fe0` | Apache-2.0 | Yes (very active) | Essential | ✅ skill; CLI optional, not installed |
| GSAP skills (core, react, scrolltrigger, timeline, performance) | [greensock/gsap-skills](https://github.com/greensock/gsap-skills) | `aed9cfd` | MIT | Yes | Optional (installed: the starter uses GSAP) | ✅ |
| Anthropic `frontend-design` | [anthropics/skills](https://github.com/anthropics/skills) `skills/frontend-design` | `6e83444` | Apache-2.0 (per-skill LICENSE.txt) | Yes | Optional (installed: tiny) | ✅ |
| UI/UX Pro Max | [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | `5b829a2` (researched) | MIT (one sub-skill ships Apache-2.0 text) | Yes | Optional | ❌ opt-in |
| `skills` CLI (installer) | [vercel-labs/skills](https://github.com/vercel-labs/skills) | npm `skills@1.10.0` | MIT | Yes | Infrastructure | used via `npx` |
| Higgsfield (`higgsfield-generate`, `higgsfield-product-photoshoot`, `higgsfield-brandkit`) | [higgsfield-ai/skills](https://github.com/higgsfield-ai/skills) | `2700040` | MIT | Yes | Optional (needs CLI + paid account) | ✅ (added 2026-12-03) |
| Taste style profiles (`minimalist-ui`, `industrial-brutalist-ui`, `high-end-visual-design`) | [Leonxlnx/taste-skill-classics](https://github.com/Leonxlnx/taste-skill-classics) | `5e08c93` | MIT | Yes | Optional, opt-in by name | ✅ (added 2026-12-03) |
| `imagegen-frontend-web` | [Leonxlnx/imagegen-skills](https://github.com/Leonxlnx/imagegen-skills) | `beb16b0` | MIT | Yes | Optional (needs an image tool) | ✅ (added 2026-12-03) |
| `seo`, `accessibility`, `core-web-vitals` | [addyosmani/web-quality-skills](https://github.com/addyosmani/web-quality-skills) | `afa8da9` | MIT | Yes (commit 2026-08-24) | `seo` + `accessibility` essential, CWV optional | ✅ (added 2026-12-03) |
| `seo-audit`, `schema`, `ai-seo` | [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) | `68882ca` | MIT | Yes (very active, 64k stars) | Optional | ✅ (added 2026-12-03) |
| `higgsfield-websites` | higgsfield-ai/skills | `2700040` | MIT | Yes | – | ❌ conflicts with the Next.js runtime |
| Stitch skills (`design-md` …) | [google-labs-code/stitch-skills](https://github.com/google-labs-code/stitch-skills) | `347cd50` | Apache-2.0 | Yes | – | ❌ needs Stitch account + MCP |

Installed for agents **claude-code** and **codex** (project scope). `npm run doctor` re-verifies presence and lockfile drift.

## Installer: the `skills` CLI

- `npx skills add <owner/repo> --skill <name> -a claude-code -a codex -y` installs into the shared `.agents/skills/<name>/` and links `.claude/skills/<name>` (junctions on Windows). Project scope is the default; nothing global is touched.
- Writes `skills-lock.json` (v2) with source, commit and a SHA-256 `computedHash` per skill. `npx skills install --frozen-lockfile` restores exactly; `npx skills check` reports updates/drift.
- Telemetry and the skills.sh audit call are disabled with `DISABLE_TELEMETRY=1 DO_NOT_TRACK=1` (setup.sh sets both).
- Requires Node ≥ 22.20 per `engines`; it worked on 22.18 with an engine warning. Setup warns below 22.20.

**Decision:** use it as the single installer for all third-party skills — it is the documented install path for every essential skill, supports both target agents, and gives a lockfile. Third-party skill files are gitignored (some are large; licenses stay with their sources) and restored on setup.

## Taste Skill

- One skill, `design-taste-frontend` (folder `skills/taste-skill`). Install: `npx skills add Leonxlnx/taste-skill --skill design-taste-frontend`; Claude/Codex plugin marketplaces also exist.
- ~37 MB (asset kit, palettes, type library, Node scripts). Requires Node 22+, a Chromium for its checker; no API keys.
- Declares a **skill-scoped Claude Code Stop hook** (`node scripts/gate.mjs --hook claude`, 600 s timeout) in its frontmatter — it runs while the skill is active.
- Strongly opinionated (starter HTML, static export, "one section per screen"). Older variants moved to `taste-skill-classics`.
- **Decision:** installed as essential per project requirements, used for anti-generic critique and heuristics. Its kit and starter assumptions are subordinate to `docs/DESIGN-STANDARDS.md` and the Next.js codebase; factory skills say so explicitly.

## Impeccable

- One skill `impeccable` with sub-commands: steer (`bolder`, `quieter`, `distill`, `colorize`, `typeset`, `layout`, `animate`, `delight`, `overdrive`), review (`critique`, `audit`), finish (`polish`, `harden`, `clarify`, `adapt`, `optimize`, `onboard`), iterate (`live`, `generate`), plan (`shape`, `init`, `document`, `extract`), utilities (`pin`, `doctor`).
- Deterministic detector: `npx impeccable detect <path|url> [--json|--sarif]` (62 rules, exit 2 on findings) — usable in CI.
- Full installer `npx impeccable install` also writes a design hook into `.claude/settings.json` and five subagents; the engine binary downloads to `~/.impeccable/bin/`; **telemetry is on by default** upstream.
- **Decision:** install the skill via the skills CLI only (no hook, no settings changes). The full install is documented as optional in INSTALLATION.md. Note: on this workstation Impeccable is *also* installed globally as a Claude Code plugin; the project install does not modify it.

## Vercel agent skills

- `vercel-react-best-practices` (70 rules: waterfalls, bundle size, server/client boundaries, re-renders) and `web-design-guidelines` (UI/a11y review, rules bundled offline from vercel-labs/web-interface-guidelines).
- Also available, not installed: `vercel-composition-patterns`, `vercel-react-view-transitions`, `deploy-to-vercel`.
- **Decision:** both essential; used by the frontend and QA roles.

## shadcn/ui

- `https://ui.shadcn.com/docs/agents` now returns **404**; the agent docs moved to `/docs/skills` and `/docs/mcp`.
- Official skill: `skills/shadcn` in shadcn-ui/ui (`npx skills add shadcn/ui`). It injects `npx shadcn@latest info --json` as context and steers toward existing components and semantic tokens.
- Official MCP server: `npx shadcn@latest mcp init --client claude` → `.mcp.json` with `npx shadcn@latest mcp`. Codex needs a manual `~/.codex/config.toml` entry.
- CLI used for this repo: `shadcn@4.23.1` (style `radix-nova`). Components import `cn` from the `cn` package (published by shadcn).
- **Decision:** skill essential; MCP optional and not configured (the skill already drives the CLI, and `.mcp.json` would be a new project-level config the user didn't ask for).

## agent-browser

- Native Rust CLI (npm `agent-browser@0.45.0`, Apache-2.0, Windows x64 binary). Drives Chrome over CDP; snapshot with element refs, screenshots, console/errors, vitals, a11y; MCP mode.
- Install: `npm i -g agent-browser && agent-browser install` (downloads Chrome for Testing, size unverified). The skill is a stub that runs `agent-browser skills get core` to load version-matched instructions.
- **Decision:** skill installed (essential). The CLI is optional and **not installed** here (it downloads Chrome for Testing); `bash scripts/setup.sh --with-agent-browser` runs it through `npx` without a global install. Deterministic QA uses Playwright, which needs no extra tools.

## GSAP

- `gsap@3.15.1`, `@gsap/react@2.1.2`. Free for commercial use including all plugins, under Webflow's **Standard "no charge" license** — not OSI-approved. Restrictions: no use in tools that compete with Webflow's visual animation builders without consent; no removing notices.
- Official AI support: [greensock/gsap-skills](https://github.com/greensock/gsap-skills) (MIT) and `https://gsap.com/llms.txt`. No official MCP server (community servers rejected).
- **Decision:** GSAP for timeline/scroll-heavy work (the hero orbit), Motion for simple React reveals. Five GSAP skills installed; `gsap-plugins`, `gsap-utils`, `gsap-frameworks` available on demand.

## Anthropic `frontend-design`

- 2 files, instruction-only, Apache-2.0. Install `npx skills add anthropics/skills --skill frontend-design` or the `example-skills` plugin. The repo README calls the skills demonstration/educational.
- Overlaps heavily with Impeccable (which grew from it). **Decision:** installed (optional tier), used only for aesthetic-direction prompts.

## UI/UX Pro Max

- Core skill `ui-ux-pro-max`: CSV knowledge bases + Python `scripts/search.py` (palettes, fonts, UX rules, stack guidance). The marketplace bundle adds six more skills; the `design` skill needs `GEMINI_API_KEY` (or other provider keys) and `pip install google-genai pillow`. `ui-styling` ships an Apache-2.0 LICENSE while its frontmatter says MIT. A paid "Premium" tier is advertised.
- **Decision:** optional and **not installed by default** — adds a Python runtime, partly requires a paid API key, mixed licensing. Opt-in: `bash scripts/setup.sh --with-ui-ux-pro-max` installs only the core skill (pinned). The opt-in path was not exercised in this environment.

## Design and asset skills (2026-12-03)

Added after a review found the demo site generic (`docs/ANTI-SLOP.md`). The diagnosis was a process failure, not a missing skill: Impeccable and Taste were installed but never run. So the main change is the workflow (intake, three directions, comp, checkpoints, design gate); the skills below support it.

- **Higgsfield**: image/video/3D generation, product photoshoots from real product images, and brand kits through the Higgsfield CLI (paid account, `higgsfield auth login`; installer `curl … | sh` run by the user). Alternative: the Higgsfield connector in Claude. The skills' own defaults (auto-installing the CLI, not estimating cost) are overridden by `.agents/skills/asset-production`. `higgsfield-websites` is not installed: it targets Higgsfield's own React/TanStack/Cloudflare stack.
- **Taste classics**: three opt-in style profiles. The `minimalist-ui` palette default (warm monochrome) collides with the cream-palette detector rule, so a palette from the brief is required.
- **imagegen-frontend-web**: one comp image per section, written for agents with built-in image generation.
- **Impeccable detector** (`npx impeccable@4.13.0 detect --json <url>`): needs a rendered page. Scanning `src/` falls back to regexes and missed most findings on the demo. Exit code 2 means findings. Used by `scripts/design-gate.mjs`.
- **Taste consistency checker** (`scripts/consistency.mjs <url> --json`): about 2.5 min per route at two widths; 81 FAIL / 39 WARN on the demo home page. Advisory (`design:check --taste`), because it fails choices the factory allows (e.g. every scroll-reveal).
- **References, not installed:** github.com/VoltAgent/awesome-design-md (DESIGN.md write-ups of known sites; vocabulary only, never adopt a real brand), Bright Data `design-mirror` (token extraction from a site; analysis only), component galleries (Aceternity UI, Magic UI, 21st.dev: their signature effects read as AI-made; avoid by default).

## SEO and accessibility skills (2026-12-03)

Chosen by install count and ratings on skills.sh / seoskills.sh, then checked at the source (license, last commit, SKILL.md contents, no hooks or scripts in the installed folders).

- **addyosmani/web-quality-skills** (MIT, ~3k stars): `seo` (Lighthouse SEO audits + Google Search guidance; explicitly avoids invented ranking factors), `accessibility` (WCAG 2.2 with fix patterns), `core-web-vitals`. Plain checklists with no tooling dependencies. `web-quality-audit` and `performance` from the same repo were skipped: they overlap with the above and with the factory's own gates.
- **coreyhaines31/marketingskills** (MIT, ~64k stars): `seo-audit` is the most-installed SEO skill on skills.sh. Also `schema` (JSON-LD) and `ai-seo` (AEO/GEO: being cited by AI answers). The rest of that repo (ads, email, CRO…) is out of scope. Cautions: `ai-seo` recommends adding statistics, quotes and review markup for visibility, and the factory's truth rule overrides that (real and sourced only); `seo-audit` lists hosted third-party services, one built by the maintainer, so use them only with the human's OK.
- **Considered, not installed:** Illyism/seo-skills (30+ narrow skills, overlaps), wshobson `accessibility-compliance` and addyosmani/agent-skills `accessibility-engineering` (overlap with `accessibility`), Neha/check-fix-accessibility (smaller, less maintained).

## Runtime stack versions (npm, 2026-12-02)

| Package | Version used | Note |
| --- | --- | --- |
| next / eslint-config-next | 16.5.0 | `next lint` removed → `eslint .` |
| react / react-dom | 19.3.1 | |
| typescript | 5.9.x (`^5`) | TS 7.0.2 is latest but breaks typescript-eslint config loading |
| tailwindcss / @tailwindcss/turbopack | 4.3.3 | Turbopack loader instead of PostCSS |
| shadcn (CLI) | 4.23.1 | dev dependency |
| radix-ui · class-variance-authority · cn · tw-animate-css | current | shadcn dependencies |
| gsap / @gsap/react | 3.15.1 / 2.1.2 | |
| motion | 14.14.0 | `LazyMotion` + `m` |
| lucide-react | 1.86.0 | |
| react-hook-form · zod · @hookform/resolvers | 7.92.0 · 4.6.7 · 7.0.10 | |
| @playwright/test · @axe-core/playwright | 1.65.2 · 4.14.1 | |
| eslint | 10.x | needs Node ^20.19 / ^22.13 / ≥24 |

Node floor for the factory: **22.13** (ESLint 10, agent-browser); **24 LTS recommended**; skills CLI prefers 22.20+.

## Rejected or deferred

- Community GSAP MCP servers (unofficial).
- UI/UX Pro Max bundle sub-skills (API keys, mixed provenance).
- Anthropic `webapp-testing` (Python Playwright; the repo uses Playwright Test in TypeScript).
- Impeccable hook/subagents by default (writes `.claude/settings.json`, downloads a binary, telemetry default on).
- A CMS (out of scope; content is typed data).

## Unverified

- agent-browser's Chrome-for-Testing download size and location.
- The `--with-ui-ux-pro-max` and `--with-agent-browser` setup paths (implemented from documentation, not executed here).
- npm/yarn tabs on ui.shadcn.com (only the pnpm tab rendered; the npm form is the obvious equivalent).
