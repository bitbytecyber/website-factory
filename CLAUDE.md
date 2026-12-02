# CLAUDE.md

@AGENTS.md

## Claude Code specifics

- Entry point: `/build-website <describe the business>` runs the full orchestrated workflow (`docs/WEBSITE-WORKFLOW.md`). Stage commands: `/intake`, `/discover`, `/strategy`, `/directions`, `/creative-direction`, `/write-content`, `/assets`, `/implement`, `/visual-qa`, `/design-review`, `/seo-a11y`, `/release-check`.
- Ask the human in short rounds, one topic per message, with a default for every question. When the AskUserQuestion tool is available, use it for checkpoint choices (B: which direction; C/D/E: approve or change).
- Checkpoints A–E are run from the main conversation: subagents can't talk to the human, so they stop and return the material.
- Subagents live in `.claude/agents/` and are thin wrappers around the role definitions in `agents/*.md` — edit the role files, not the wrappers.
- Skills are read from `.claude/skills/` (links to `.agents/skills/`, created by `bash scripts/setup.sh`). If a skill is missing, run `npm run doctor`.
- The Taste skill (`design-taste-frontend`) registers a skill-scoped Stop hook while it is active; it runs `node scripts/gate.mjs` from the skill folder. That is expected.
- Use the browser pane or `agent-browser` for visual QA, plus the Playwright screenshots in `qa/screenshots/`. Look at the images; don't infer them from test status.
- Design review agents: `impeccable:impeccable-finish-reviewer` (against the approved comp) and `impeccable:impeccable-motion-reviewer`. Image generation: the Higgsfield connector (if the human has authorised it) or the `higgsfield-*` skills with the human's CLI login; see `docs/ASSETS-AND-IMAGERY.md`.
