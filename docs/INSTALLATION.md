# Installation

## Requirements

| Tool | Version | Needed for |
| --- | --- | --- |
| Node.js | ≥ 22.13 (24 LTS recommended; skills CLI prefers ≥ 22.20) | everything |
| npm | ≥ 10 | dependencies |
| git | any recent | skills CLI, generator |
| bash | Git Bash on Windows, any POSIX shell elsewhere | scripts |
| Docker + Compose v2 | optional | container build / self-hosting |
| Python 3 | optional | only the opt-in UI/UX Pro Max skill |
| Network access | at install & build time | npm, GitHub (skills), Google Fonts (via `next/font`, build time only) |

### Windows: which `bash`?

In PowerShell, `bash` usually resolves to WSL's `C:\Windows\System32\bash.exe`, not Git Bash. If WSL has no usable Linux distribution (Docker Desktop's internal distributions don't count), `bash scripts/…` exits **without any message and does nothing**. Check with `Get-Command bash -All`, and call Git Bash explicitly:

```powershell
& "C:\Program Files\Git\bin\bash.exe" scripts/setup.sh
& "C:\Program Files\Git\bin\bash.exe" scripts/new-project.sh my-site --title "My Site"
```

Or run the commands from a Git Bash window. `npm run …` scripts are unaffected: npm uses Git Bash for script commands.

## One-command setup

```bash
bash scripts/setup.sh
```

It runs, in order:

1. Toolchain checks (Node, npm, git; Docker and Python reported if present) and detection of installed agent CLIs (Claude Code, Codex, Cursor, Gemini, OpenCode).
2. `npm ci`.
3. Third-party skills: `npx skills@1.10.0 install --frozen-lockfile` (telemetry disabled) — restores exactly the commits in `skills-lock.json` into `.agents/skills/` and links them into `.claude/skills/`.
4. Factory skills linked into `.claude/skills/` (`scripts/lib/link-skills.mjs`; junctions on Windows, relative symlinks elsewhere, copy fallback). Existing, unmanaged entries are never overwritten.
5. Playwright Chromium.
6. `.env.local` created from `.env.example` if it doesn't exist.
7. `npm run doctor`.

Flags: `--skip-deps`, `--skip-skills`, `--skip-browsers`, `--with-deps` (Playwright OS packages on Linux), `--with-agent-browser`, `--with-ui-ux-pro-max`, `--update-skills`.

### What setup does *not* touch

Global/user configuration: `~/.claude`, `~/.codex`, `~/.agents`, global npm packages, `.claude/settings.json` hooks, MCP configs. All skills are project-scoped.

## Verify

```bash
npm run doctor
```

Reports toolchain, Playwright browser, detected agents, Claude subagents/commands, and a table of every skill in `factory/skills.manifest.json` with presence for Codex (`.agents/skills`) and Claude Code (`.claude/skills`) and lockfile drift.

## Skills by agent

| Agent | Where it reads skills | Set up by |
| --- | --- | --- |
| Claude Code | `.claude/skills/` (+ `.claude/agents`, `.claude/commands`) | setup.sh |
| Codex CLI | `.agents/skills/` | setup.sh |
| Cursor / Gemini CLI / OpenCode / others | `.agents/skills/` or point them at `AGENTS.md` | `npx skills add … -a <agent>` |

To target another agent, add it per skill, e.g. `DISABLE_TELEMETRY=1 npx skills@1.10.0 add pbakaus/impeccable --skill impeccable -a cursor -y` (see `npx skills --help`), or add it to `SKILL_AGENTS` in `scripts/lib/common.sh` before running setup with `--update-skills`.

## Updating skills

```bash
npx skills@1.10.0 check                  # what changed upstream
bash scripts/setup.sh --update-skills    # re-resolve to latest and rewrite skills-lock.json
npm run doctor
```

Review upstream diffs (especially hooks and scripts) before committing a new lockfile. Update `factory/skills.manifest.json` commits to match.

## Optional integrations

| Integration | How | Notes |
| --- | --- | --- |
| agent-browser CLI | `bash scripts/setup.sh --with-agent-browser` | Downloads Chrome for Testing. Then `npx agent-browser skills get core`. |
| UI/UX Pro Max | `bash scripts/setup.sh --with-ui-ux-pro-max` | Core skill only; needs Python 3. The upstream `design` sub-skill needs `GEMINI_API_KEY` — not installed. |
| Impeccable full install | `npx impeccable@4.13.0 install --providers=claude,codex --scope=project` then `npx impeccable telemetry off` | Adds a design hook to `.claude/settings.json` and subagents; downloads an engine to `~/.impeccable/bin`. |
| shadcn MCP | `npx shadcn@latest mcp init --client claude` | Creates `.mcp.json`. Codex: add `[mcp_servers.shadcn]` to `~/.codex/config.toml` yourself. |
| Contact webhook | set `CONTACT_WEBHOOK_URL` (+ `CONTACT_WEBHOOK_SECRET`) | Any HTTPS endpoint accepting JSON (Zapier, Make, n8n, Slack workflow, your API). |
| Higgsfield CLI (for the `higgsfield-*` skills) | You run: `curl -fsSL https://raw.githubusercontent.com/higgsfield-ai/cli/main/install.sh \| sh`, then `higgsfield auth login` | Paid account with credits. Windows: WSL or Git Bash (native support unverified). Or use the Higgsfield connector in Claude instead. See [ASSETS-AND-IMAGERY.md](ASSETS-AND-IMAGERY.md). Setup never installs it for you. |
| Figma connector | Authorise in Claude's connectors | For `figma:*` comp and design-to-code skills. |
| Stitch skills | `npx skills add google-labs-code/stitch-skills --skill design-md` | Needs a Google Stitch account + Stitch MCP. Not installed by default. |
| Impeccable detector | nothing to install: `npm run design:check` runs `npx impeccable@4.13.0 detect` | First run downloads the package (network). Telemetry is disabled via `DO_NOT_TRACK=1`. Offline: `DESIGN_GATE_STATIC=1`. |

## Manual installation (no bash)

```powershell
npm ci
$env:DISABLE_TELEMETRY="1"; npx skills@1.10.0 install --frozen-lockfile
node scripts/lib/link-skills.mjs
npx playwright install chromium
Copy-Item .env.example .env.local
```
