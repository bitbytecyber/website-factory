#!/usr/bin/env bash
# Website Factory — reproducible setup.
#
# Installs project dependencies, project-scoped agent skills (pinned by
# skills-lock.json), Playwright's browser, and links factory skills for Claude
# Code. Never touches global/user-level agent configuration.
#
# Usage: bash scripts/setup.sh [options]
#   --skip-deps            don't run npm install
#   --skip-skills          don't install third-party skills
#   --skip-browsers        don't install Playwright Chromium
#   --with-deps            install Playwright OS dependencies (Linux; may need sudo)
#   --with-agent-browser   also install the agent-browser CLI + Chrome for Testing (project-local, via npx)
#   --with-ui-ux-pro-max   also install the optional UI/UX Pro Max skill (needs Python 3)
#   --update-skills        re-resolve skills to latest upstream and rewrite skills-lock.json
#   -h, --help

set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
# shellcheck source=lib/common.sh
source "$ROOT/scripts/lib/common.sh"

SKIP_DEPS=0 SKIP_SKILLS=0 SKIP_BROWSERS=0 WITH_DEPS=0 WITH_AB=0 WITH_UIPRO=0 UPDATE_SKILLS=0
for arg in "$@"; do
  case "$arg" in
    --skip-deps) SKIP_DEPS=1 ;;
    --skip-skills) SKIP_SKILLS=1 ;;
    --skip-browsers) SKIP_BROWSERS=1 ;;
    --with-deps) WITH_DEPS=1 ;;
    --with-agent-browser) WITH_AB=1 ;;
    --with-ui-ux-pro-max) WITH_UIPRO=1 ;;
    --update-skills) UPDATE_SKILLS=1 ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) die "Unknown option: $arg (see --help)" ;;
  esac
done

export DISABLE_TELEMETRY=1 DO_NOT_TRACK=1   # skills CLI telemetry off
UNAVAILABLE=()

section "1/6  System requirements"
has node || die "Node.js is required (>= $MIN_NODE). Install from https://nodejs.org or via nvm/fnm."
NODE_V="$(node -v | sed 's/^v//')"
if version_ge "$NODE_V" "$MIN_NODE"; then ok "Node.js $NODE_V"; else die "Node.js $NODE_V is too old (need >= $MIN_NODE)."; fi
version_ge "$NODE_V" "$SKILLS_NODE" || warn "Node $NODE_V < $SKILLS_NODE: the skills CLI declares this minimum; it works on 22.13+ in testing but upgrading to Node 24 LTS is recommended."
has npm || die "npm is required."
ok "npm $(npm -v)"
has git || die "git is required."
ok "$(git --version)"
if has docker; then ok "$(docker --version)"; else warn "Docker not found — needed only for container deployment."; UNAVAILABLE+=("docker"); fi
if has python3 || has python; then ok "Python available (optional)"; else info "Python not found (only needed for --with-ui-ux-pro-max)."; fi

section "2/6  AI coding agents detected"
DETECTED=0
for pair in "claude:Claude Code" "codex:Codex CLI" "cursor-agent:Cursor" "gemini:Gemini CLI" "opencode:OpenCode"; do
  bin="${pair%%:*}"; label="${pair#*:}"
  if has "$bin"; then ok "$label ($bin)"; DETECTED=1; else info "$label not found"; fi
done
[[ $DETECTED -eq 1 ]] || warn "No agent CLI detected on PATH. Skills are still installed for Claude Code (.claude/skills) and Codex (.agents/skills)."

section "3/6  Project dependencies"
if [[ $SKIP_DEPS -eq 1 ]]; then info "skipped"
elif [[ -f package-lock.json ]]; then npm ci --no-audit --no-fund && ok "npm ci complete"
else npm install --no-audit --no-fund && ok "npm install complete"; fi

section "4/6  Agent skills (project scope)"
if [[ $SKIP_SKILLS -eq 1 ]]; then
  info "skipped"
else
  AGENT_FLAGS=(-a "${SKILL_AGENTS[@]}")
  if [[ $UPDATE_SKILLS -eq 1 || ! -f skills-lock.json ]]; then
    info "Resolving skills from factory/skills.manifest.json (this rewrites skills-lock.json)"
    # Group manifest entries by source repository.
    while IFS=$'\t' read -r source names; do
      [[ -z "$source" ]] && continue
      info "npx $SKILLS_CLI add $source --skill $names"
      # shellcheck disable=SC2086
      npx --yes "$SKILLS_CLI" add "$source" --skill $names "${AGENT_FLAGS[@]}" -y || { warn "failed: $source"; UNAVAILABLE+=("skills:$source"); }
    done < <(node -e '
      const m=require("./factory/skills.manifest.json"); const g={};
      for (const s of m.thirdParty) (g[s.source] ??= []).push(s.name);
      for (const [k,v] of Object.entries(g)) console.log(k+"\t"+v.join(" "));')
  else
    info "Restoring pinned skills from skills-lock.json"
    npx --yes "$SKILLS_CLI" install --frozen-lockfile "${AGENT_FLAGS[@]}" -y \
      || warn "skills install reported failures — trying the pinned-commit fallback"
    # The skills CLI can't clone some repos at a pinned commit (git clone --branch <sha>);
    # fetch those commits directly. No-op when everything was restored.
    node scripts/lib/restore-skills-fallback.mjs \
      || { warn "some skills are still missing — retry, or run with --update-skills"; UNAVAILABLE+=("third-party skills"); }
  fi

  if [[ $WITH_UIPRO -eq 1 ]]; then
    npx --yes "$SKILLS_CLI" add nextlevelbuilder/ui-ux-pro-max-skill --skill ui-ux-pro-max "${AGENT_FLAGS[@]}" -y \
      || { warn "ui-ux-pro-max install failed"; UNAVAILABLE+=("ui-ux-pro-max"); }
  fi

  info "Linking factory skills for Claude Code (.claude/skills → .agents/skills)"
  node scripts/lib/link-skills.mjs || warn "Some factory skill links need attention (see above)."
fi

section "5/6  Browsers"
if [[ $SKIP_BROWSERS -eq 1 ]]; then info "skipped"
else
  if [[ $WITH_DEPS -eq 1 ]]; then npx playwright install --with-deps chromium; else npx playwright install chromium; fi
  ok "Playwright Chromium installed"
  if [[ $WITH_AB -eq 1 ]]; then
    npx --yes agent-browser install && ok "agent-browser + Chrome for Testing installed" \
      || { warn "agent-browser install failed"; UNAVAILABLE+=("agent-browser CLI"); }
  else
    info "agent-browser CLI not installed (optional): bash scripts/setup.sh --with-agent-browser"
  fi
fi

section "6/6  Environment"
if [[ -f .env.local ]]; then ok ".env.local exists (left untouched)"
else cp .env.example .env.local && ok "Created .env.local from .env.example"; fi

section "Verification"
bash scripts/doctor.sh || true

if [[ ${#UNAVAILABLE[@]} -gt 0 ]]; then
  section "Unavailable / needs attention"
  for item in "${UNAVAILABLE[@]}"; do warn "$item"; done
fi
printf '\nNext: %snpm run dev%s, then open http://localhost:3000 — or start your agent and run /build-website.\n' "$C_BOLD" "$C_RESET"
