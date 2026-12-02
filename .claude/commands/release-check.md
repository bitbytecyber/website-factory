---
description: Stage 8 — production readiness gate and final QA report
argument-hint: [optional notes or scope]
---

Run Website Factory workflow `workflows/08-production-release.md` as the `qa-engineer` subagent (definition in `.claude/agents/qa-engineer.md`).

1. Read `AGENTS.md`, the workflow file and its skills.
2. Check the workflow's **Entry** requirements in `project-docs/`. If an upstream deliverable is missing, stop and say which stage must run first.
3. Execute the steps; produce the listed outputs.
4. Verify the **Exit gate** yourself (run the commands, open the screenshots).
5. Update `project-docs/PROGRESS.md` (stage status, assumptions, next action).

Additional notes from the user: $ARGUMENTS
