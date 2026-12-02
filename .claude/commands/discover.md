---
description: Stage 1 — discovery: create project-docs/PROJECT_BRIEF.md from the request
argument-hint: [optional notes or scope]
---

Run Website Factory workflow `workflows/01-discovery.md` as the `website-discovery` subagent (definition in `.claude/agents/website-discovery.md`).

1. Read `AGENTS.md`, the workflow file and its skills.
2. Check the workflow's **Entry** requirements in `project-docs/`. If an upstream deliverable is missing, stop and say which stage must run first.
3. Execute the steps; produce the listed outputs.
4. Verify the **Exit gate** yourself (run the commands, open the screenshots).
5. Update `project-docs/PROGRESS.md` (stage status, assumptions, next action).

Additional notes from the user: $ARGUMENTS
