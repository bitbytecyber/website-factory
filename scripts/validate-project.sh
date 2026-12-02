#!/usr/bin/env bash
# Website Factory — project validation gate (npm run validate).
#
# 1. Hygiene: required files, secrets, tracked env files, placeholders, demo
#    branding, route/test consistency, env var documentation.
# 2. Quality: lint, typecheck, production build.
# 3. Design gate (scripts/design-gate.mjs): banned default fonts/patterns, human approvals,
#    impeccable detector on every rendered route. Static-only with --quick/--skip-tests or
#    DESIGN_GATE_STATIC=1 (offline).
# 4. Tests: Playwright e2e, accessibility and visual capture against the build.
#
# Usage: bash scripts/validate-project.sh [--quick] [--skip-tests] [--release]
#   --quick       hygiene checks + static design gate (seconds)
#   --skip-tests  hygiene + lint + typecheck + build + static design gate
#   --release     treat demo branding / missing NEXT_PUBLIC_SITE_URL / design findings as errors

set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"
# shellcheck source=lib/common.sh
source "$ROOT/scripts/lib/common.sh"

QUICK=0 SKIP_TESTS=0 RELEASE=0
for arg in "$@"; do
  case "$arg" in
    --quick) QUICK=1 ;;
    --skip-tests) SKIP_TESTS=1 ;;
    --release) RELEASE=1 ;;
    -h|--help) sed -n '2,17p' "$0"; exit 0 ;;
    *) die "Unknown option: $arg" ;;
  esac
done

ERRORS=0 WARNINGS=0
err()  { fail "$*"; ERRORS=$((ERRORS + 1)); }
wrn()  { warn "$*"; WARNINGS=$((WARNINGS + 1)); }
strict() { if [[ $RELEASE -eq 1 ]]; then err "$*"; else wrn "$*"; fi; }

IS_GIT=0; git rev-parse --is-inside-work-tree >/dev/null 2>&1 && IS_GIT=1
list_files() {
  if [[ $IS_GIT -eq 1 ]]; then git ls-files -co --exclude-standard
  else find . -type f -not -path './node_modules/*' -not -path './.next/*' -not -path './.git/*' | sed 's|^\./||'; fi
}

section "Hygiene"
for f in package.json AGENTS.md README.md .env.example src/config/site.ts src/styles/tokens.css tests/support/routes.ts Dockerfile; do
  [[ -f "$f" ]] || err "Required file missing: $f"
done
[[ $ERRORS -eq 0 ]] && ok "Required files present"

# Env files must never be tracked.
if [[ $IS_GIT -eq 1 ]]; then
  TRACKED_ENV="$(git ls-files | grep -E '(^|/)\.env' | grep -vE '\.example$' || true)"
  [[ -z "$TRACKED_ENV" ]] && ok "No env files tracked" || err "Env files tracked by git: $TRACKED_ENV"
fi

# Secret patterns in tracked/untracked (non-ignored) files.
SECRET_RE='(sk-[A-Za-z0-9_-]{20,}|sk-ant-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|xox[baprs]-[A-Za-z0-9-]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|AIza[0-9A-Za-z_-]{35})'
SECRET_HITS="$(list_files | grep -vE '(^|/)(package-lock\.json|skills-lock\.json)$|\.(png|jpg|jpeg|webp|avif|ico|woff2?)$' | xargs -d '\n' grep -lE "$SECRET_RE" 2>/dev/null | grep -v 'scripts/validate-project.sh' || true)"
[[ -z "$SECRET_HITS" ]] && ok "No secret patterns found" || err "Possible secrets in: $SECRET_HITS"

# Placeholders in runtime code/content.
PLACEHOLDERS="$(grep -rniE 'lorem ipsum|\bTODO\b|\bTBD\b|\bFIXME\b|\[client name\]|\{\{ ?[A-Z][A-Za-z ]+ ?\}\}' src 2>/dev/null || true)"
[[ -z "$PLACEHOLDERS" ]] && ok "No placeholders in src/" || { err "Placeholders found in src/:"; printf '%s\n' "$PLACEHOLDERS" | head -20; }

# Demo branding still present?
if grep -q 'isDemoBrand: true' src/config/site.ts; then
  strict "Demo brand active (src/config/site.ts isDemoBrand: true) — rebrand before release"
else
  DEMO_LEFT="$(grep -rnE 'Orrery|orrery' src --include='*.ts' --include='*.tsx' 2>/dev/null || true)"
  [[ -z "$DEMO_LEFT" ]] && ok "No factory demo branding in src/" || { err "Demo brand text remains:"; printf '%s\n' "$DEMO_LEFT" | head -10; }
fi
if grep -q 'hello@example.com' src/config/site.ts; then strict "Contact email is still hello@example.com"; fi

# Every static page route is covered by tests/support/routes.ts.
MISSING_ROUTES=0
while IFS= read -r page; do
  route="${page#src/app}"; route="${route%/page.tsx}"; [[ -z "$route" ]] && route="/"
  [[ "$route" == *"["* ]] && continue               # dynamic segments: covered by explicit entries
  route="$(printf '%s' "$route" | sed -E 's#/\([^)]*\)##g')"   # strip route groups
  [[ -z "$route" ]] && route="/"
  if ! grep -qE "path: \"${route}\"" tests/support/routes.ts; then
    err "Route $route (from $page) missing in tests/support/routes.ts"; MISSING_ROUTES=1
  fi
done < <(find src/app -name page.tsx | sed 's#\\#/#g' | sort)
[[ $MISSING_ROUTES -eq 0 ]] && ok "All static routes covered by tests"

# Every process.env.X used in src is documented in .env.example (NODE_ENV excepted).
UNDOC=""
for v in $(grep -rhoE 'process\.env\.[A-Z0-9_]+' src | sed 's/process\.env\.//' | sort -u); do
  [[ "$v" == "NODE_ENV" ]] && continue
  grep -qE "^#?\s*${v}=" .env.example || UNDOC="$UNDOC $v"
done
[[ -z "$UNDOC" ]] && ok "All env vars documented in .env.example" || err "Undocumented env vars:$UNDOC"

# Client bundles must not reference server secrets.
LEAK="$(grep -rlE '^"use client"' src | xargs -r grep -nE 'process\.env\.[A-Z]' 2>/dev/null | grep -v NEXT_PUBLIC_ || true)"
[[ -z "$LEAK" ]] && ok "No server env vars referenced in client components" || err "Server env var in client component: $LEAK"

# Unsafe HTML rendering only in the sanctioned JsonLd component.
UNSAFE="$(grep -rln 'dangerouslySetInnerHTML' src | grep -v 'src/components/shared/json-ld.tsx' || true)"
[[ -z "$UNSAFE" ]] && ok "dangerouslySetInnerHTML confined to JsonLd" || err "dangerouslySetInnerHTML used in: $UNSAFE"

if [[ $RELEASE -eq 1 && -z "${NEXT_PUBLIC_SITE_URL:-}" ]] && ! grep -qs '^NEXT_PUBLIC_SITE_URL=https://' .env.production .env.production.local 2>/dev/null; then
  err "NEXT_PUBLIC_SITE_URL not set to an https origin for release"
fi

DESIGN_ARGS=()
[[ $RELEASE -eq 1 ]] && DESIGN_ARGS+=(--release)
design_gate() {
  section "Design gate"
  if node scripts/design-gate.mjs "$@" ${DESIGN_ARGS[@]+"${DESIGN_ARGS[@]}"}; then ok "Design gate passed"; else err "Design gate failed (docs/ANTI-SLOP.md)"; fi
}

if [[ $QUICK -eq 1 ]]; then
  design_gate --static
  section "Result (quick)"
  [[ $ERRORS -eq 0 ]] && { ok "Hygiene passed ($WARNINGS warning(s))"; exit 0; } || { fail "$ERRORS error(s), $WARNINGS warning(s)"; exit 1; }
fi

run_step() {
  local label="$1"; shift
  section "$label"
  if "$@"; then ok "$label passed"; else err "$label failed"; fi
}

run_step "Lint" npm run --silent lint
run_step "Typecheck" npm run --silent typecheck
run_step "Build" npm run --silent build

if [[ $SKIP_TESTS -eq 1 || "${DESIGN_GATE_STATIC:-0}" == "1" ]]; then design_gate --static
elif [[ $ERRORS -eq 0 ]]; then design_gate
fi

if [[ $SKIP_TESTS -eq 0 && $ERRORS -eq 0 ]]; then
  export PW_SKIP_BUILD=1   # reuse the build above
  run_step "E2E tests" npx playwright test tests/e2e
  run_step "Accessibility tests" npx playwright test tests/accessibility
  run_step "Visual capture" npx playwright test tests/visual --project=desktop-chromium
  info "Screenshots: qa/screenshots/  ·  HTML report: test-results/html-report/index.html"
  info "Visual QA is not complete until the screenshots have been inspected (workflows/06-visual-qa.md)."
fi

section "Result"
if [[ $ERRORS -eq 0 ]]; then ok "Validation passed ($WARNINGS warning(s))"; exit 0
else fail "$ERRORS error(s), $WARNINGS warning(s)"; exit 1; fi
