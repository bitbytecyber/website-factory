#!/usr/bin/env bash
# Shared helpers for Website Factory scripts. Source, don't execute.

if [[ -t 1 && -z "${NO_COLOR:-}" ]]; then
  C_RESET=$'\033[0m'; C_DIM=$'\033[2m'; C_RED=$'\033[31m'; C_GREEN=$'\033[32m'; C_YELLOW=$'\033[33m'; C_BLUE=$'\033[34m'; C_BOLD=$'\033[1m'
else
  C_RESET=""; C_DIM=""; C_RED=""; C_GREEN=""; C_YELLOW=""; C_BLUE=""; C_BOLD=""
fi

ok()      { printf '%s✔%s %s\n' "$C_GREEN" "$C_RESET" "$*"; }
warn()    { printf '%s!%s %s\n' "$C_YELLOW" "$C_RESET" "$*"; }
fail()    { printf '%s✖%s %s\n' "$C_RED" "$C_RESET" "$*"; }
info()    { printf '%s•%s %s\n' "$C_BLUE" "$C_RESET" "$*"; }
section() { printf '\n%s%s%s\n' "$C_BOLD" "$*" "$C_RESET"; }
die()     { fail "$*"; exit 1; }

has() { command -v "$1" >/dev/null 2>&1; }

# version_ge "22.18.0" "22.13.0" → true when $1 >= $2
version_ge() {
  [[ "$(printf '%s\n%s\n' "$2" "$1" | sort -V | head -n1)" == "$2" ]]
}

# Absolute path of the repository root (directory containing package.json).
repo_root() {
  local dir
  dir="$(cd "$(dirname "${BASH_SOURCE[1]}")/.." && pwd)"
  printf '%s' "$dir"
}

MIN_NODE="22.13.0"      # ESLint 10 + agent-browser floor
SKILLS_NODE="22.20.0"   # `skills` CLI engines field
SKILLS_CLI="skills@1.10.0"
SKILL_AGENTS=(claude-code codex)
