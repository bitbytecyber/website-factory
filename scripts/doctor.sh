#!/usr/bin/env bash
# Website Factory — environment and installation health check.
# Exits non-zero when an essential requirement is missing.
#
# Usage: bash scripts/doctor.sh   (or npm run doctor)

set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
# shellcheck source=lib/common.sh
source "$ROOT/scripts/lib/common.sh"

ERRORS=0
err() { fail "$*"; ERRORS=$((ERRORS + 1)); }

section "Toolchain"
if has node; then
  NODE_V="$(node -v | sed 's/^v//')"
  if version_ge "$NODE_V" "$MIN_NODE"; then ok "Node.js $NODE_V"; else err "Node.js $NODE_V < $MIN_NODE"; fi
else err "Node.js missing"; fi
has npm && ok "npm $(npm -v)" || err "npm missing"
has git && ok "$(git --version)" || err "git missing"
has docker && ok "$(docker --version)" || warn "Docker missing (deployment only)"

section "Project"
[[ -d node_modules ]] && ok "node_modules present" || err "Dependencies not installed — run: npm ci"
[[ -f .env.local || -f .env ]] && ok "Local env file present" || warn "No .env.local — copy .env.example"
NEXT_V="$(node -p 'require("next/package.json").version' 2>/dev/null || echo '?')"
info "next $NEXT_V · react $(node -p 'require("react/package.json").version' 2>/dev/null || echo '?') · typescript $(node -p 'require("typescript/package.json").version' 2>/dev/null || echo '?')"
if node -e 'const {chromium}=require("@playwright/test");process.exit(require("fs").existsSync(chromium.executablePath())?0:1)' 2>/dev/null; then
  ok "Playwright Chromium installed"
else err "Playwright Chromium missing — run: npx playwright install chromium"; fi

section "Agents"
for pair in "claude:Claude Code" "codex:Codex CLI" "cursor-agent:Cursor" "gemini:Gemini CLI"; do
  bin="${pair%%:*}"; label="${pair#*:}"
  has "$bin" && ok "$label" || info "$label not on PATH"
done
[[ -f AGENTS.md ]] && ok "AGENTS.md" || err "AGENTS.md missing"
[[ -f CLAUDE.md ]] && ok "CLAUDE.md" || warn "CLAUDE.md missing"
[[ -d .claude/agents ]] && ok "Claude Code subagents: $(ls .claude/agents | wc -l | tr -d ' ')" || warn ".claude/agents missing"
[[ -d .claude/commands ]] && ok "Claude Code commands: $(ls .claude/commands | wc -l | tr -d ' ')" || warn ".claude/commands missing"

section "Skills (canonical: .agents/skills)"
node - <<'NODE' || ERRORS=$((ERRORS + 1))
const fs = require("fs"), path = require("path");
const m = require("./factory/skills.manifest.json");
let lock = {};
try { lock = require("./skills-lock.json").skills ?? {}; } catch {}
let missing = 0;
const row = (s, tier, note) => {
  const base = path.join(".agents", "skills", s, "SKILL.md");
  const claude = path.join(".claude", "skills", s, "SKILL.md");
  const a = fs.existsSync(base), c = fs.existsSync(claude);
  const mark = a && c ? "✔" : a ? "!" : tier === "essential" || tier === "factory" ? "✖" : "!";
  if (!a && (tier === "essential" || tier === "factory")) missing++;
  console.log(`${mark} ${s.padEnd(28)} ${tier.padEnd(9)} codex:${a ? "yes" : "no "} claude:${c ? "yes" : "no "} ${note}`);
};
for (const s of m.thirdParty) {
  const l = lock[s.name];
  const pin = l ? l.commit.slice(0, 7) : "unlocked";
  const drift = l && l.commit !== s.commit ? " (lock differs from manifest)" : "";
  row(s.name, s.tier, `${s.license} @${pin}${drift}`);
}
for (const s of m.factory) row(s, "factory", "committed");
for (const s of m.notInstalledByDefault) {
  const a = fs.existsSync(path.join(".agents", "skills", s.name, "SKILL.md"));
  console.log(`${a ? "✔" : "·"} ${s.name.padEnd(28)} optional  ${a ? "installed" : "not installed — " + s.install}`);
}
if (missing) { console.log(`\n${missing} required skill(s) missing — run: bash scripts/setup.sh`); process.exit(1); }
NODE

section "Optional tools"
if has agent-browser || [[ -x node_modules/.bin/agent-browser ]]; then ok "agent-browser CLI"; else info "agent-browser CLI not installed (optional: bash scripts/setup.sh --with-agent-browser)"; fi
if [[ -d "${HOME}/.impeccable" ]]; then ok "Impeccable engine cache present"; else info "Impeccable engine downloads on first /impeccable use"; fi

echo
if [[ $ERRORS -gt 0 ]]; then fail "$ERRORS problem(s) found."; exit 1; fi
ok "Environment looks healthy."
