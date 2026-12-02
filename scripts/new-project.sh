#!/usr/bin/env bash
# Website Factory — generate a clean, independent website project from the starter.
#
# Usage: ./scripts/new-project.sh <project-name> [options]
#   --dest <dir>     parent directory for the project (default: parent of the factory)
#   --title "<t>"    human-readable site name (default: derived from project-name)
#   --no-install     skip npm install / skill installation
#   --no-git         don't initialise a git repository
#   -h, --help
#
# Copies only files git would track (so node_modules, .next, .env*, QA output and
# installed third-party skills are excluded), minus factory/generator-exclude.txt.
# The result builds and deploys without the factory.

set -euo pipefail
FACTORY="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# shellcheck source=lib/common.sh
source "$FACTORY/scripts/lib/common.sh"

NAME="" DEST_PARENT="$(dirname "$FACTORY")" TITLE="" INSTALL=1 GIT=1
while [[ $# -gt 0 ]]; do
  case "$1" in
    --dest) DEST_PARENT="$2"; shift 2 ;;
    --title) TITLE="$2"; shift 2 ;;
    --no-install) INSTALL=0; shift ;;
    --no-git) GIT=0; shift ;;
    -h|--help) sed -n '2,13p' "$0"; exit 0 ;;
    -*) die "Unknown option: $1" ;;
    *) [[ -z "$NAME" ]] && NAME="$1" || die "Unexpected argument: $1"; shift ;;
  esac
done

[[ -n "$NAME" ]] || die "Project name required. Example: ./scripts/new-project.sh acme-website"
[[ "$NAME" =~ ^[a-z0-9]([a-z0-9-]*[a-z0-9])?$ ]] || die "Use a lowercase, hyphenated name (got '$NAME')."
mkdir -p "$DEST_PARENT"
DEST="$(cd "$DEST_PARENT" && pwd)/$NAME"
[[ ! -e "$DEST" ]] || { [[ -d "$DEST" && -z "$(ls -A "$DEST")" ]] || die "Destination exists and is not empty: $DEST"; }
case "$DEST/" in "$FACTORY/"*) die "Destination must be outside the factory repository." ;; esac

if [[ -z "$TITLE" ]]; then
  TITLE="$(printf '%s' "$NAME" | sed -E 's/-/ /g; s/(^| )([a-z])/\1\u\2/g')"
fi

section "Creating $TITLE → $DEST"
mkdir -p "$DEST"

# 1. File list: tracked + untracked-but-not-ignored files.
cd "$FACTORY"
if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  FILES="$(git ls-files -co --exclude-standard)"
else
  warn "Factory is not a git checkout — falling back to a filtered copy."
  FILES="$(find . -type f \
    -not -path './.git/*' -not -path './node_modules/*' -not -path './.next/*' \
    -not -path './test-results/*' -not -path './qa/*' -not -name '.env' -not -name '.env.local' \
    -not -path './.claude/skills/*' -not -path './.claude/settings.local.json' | sed 's|^\./||')"
fi

# 2. Apply exclusions.
mapfile -t EXCLUDES < <(grep -vE '^\s*(#|$)' factory/generator-exclude.txt)
COPIED=0
while IFS= read -r file; do
  [[ -z "$file" || ! -f "$file" ]] && continue
  skip=0
  for pattern in "${EXCLUDES[@]}"; do
    # shellcheck disable=SC2053
    [[ "$file" == $pattern ]] && { skip=1; break; }
  done
  # Never copy env files or personal agent settings, even if untracked-but-unignored.
  [[ "$file" =~ (^|/)\.env($|\.local|\.production$) ]] && skip=1
  [[ "$file" == ".claude/settings.local.json" ]] && skip=1
  [[ $skip -eq 1 ]] && continue
  mkdir -p "$DEST/$(dirname "$file")"
  cp -p "$file" "$DEST/$file"
  COPIED=$((COPIED + 1))
done <<< "$FILES"
ok "Copied $COPIED files"

# 3. Project-specific metadata.
cd "$DEST"
mkdir -p project-docs/inputs project-docs/comps
cp "$FACTORY/project-docs/README.md" project-docs/README.md
cp "$FACTORY/project-docs/inputs/README.md" project-docs/inputs/README.md

NAME="$NAME" TITLE="$TITLE" node -e '
const fs = require("fs");
const p = JSON.parse(fs.readFileSync("package.json", "utf8"));
p.name = process.env.NAME;
p.version = "0.1.0";
p.description = `${process.env.TITLE} website (generated from the Website Factory).`;
fs.writeFileSync("package.json", JSON.stringify(p, null, 2) + "\n");
if (fs.existsSync("package-lock.json")) {
  const l = JSON.parse(fs.readFileSync("package-lock.json", "utf8"));
  l.name = process.env.NAME; l.version = "0.1.0";
  if (l.packages && l.packages[""]) { l.packages[""].name = process.env.NAME; l.packages[""].version = "0.1.0"; }
  fs.writeFileSync("package-lock.json", JSON.stringify(l, null, 2) + "\n");
}'
sed -e "s|{{TITLE}}|$TITLE|g" -e "s|{{DATE}}|$(date +%Y-%m-%d)|g" "$FACTORY/factory/PROJECT_README.md" > README.md
ok "Updated package.json, package-lock.json and README.md"

# 4. Fresh git repository.
if [[ $GIT -eq 1 ]]; then
  git init -q -b main 2>/dev/null || { git init -q && git checkout -q -b main; }
  git add -A 2>/dev/null
  if git -c commit.gpgsign=false commit -q -m "Initial commit from Website Factory" 2>/dev/null; then
    ok "Initialised git repository with an initial commit"
  else
    warn "Git repository initialised; initial commit skipped (configure git user.name/user.email, then commit)."
  fi
fi

# 5. Dependencies, skills, browser.
if [[ $INSTALL -eq 1 ]]; then
  section "Installing (bash scripts/setup.sh)"
  bash scripts/setup.sh || warn "Setup reported problems — re-run: cd $DEST && bash scripts/setup.sh"
else
  info "Skipped installation. Next: cd $DEST && bash scripts/setup.sh"
fi

section "Done"
cat <<EOF
Project:   $TITLE
Location:  $DEST

Next steps:
  cd "$DEST"
  $( [[ $INSTALL -eq 1 ]] || echo "bash scripts/setup.sh" )
  npm run dev
  # Claude Code:  /build-website <describe the business>
  # Codex:        "Read AGENTS.md and docs/WEBSITE-WORKFLOW.md, act as the orchestrator, and build: …"
  # What you will be asked, and what to prepare: docs/WEBSITE-WORKFLOW.md

The demo brand (Orrery Systems) is a generic skeleton (docs/ANTI-SLOP.md). The orchestrator
replaces it after you pick a direction and approve a comp. 'npm run validate' warns until it is gone.
EOF
