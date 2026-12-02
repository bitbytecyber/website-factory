# Workflow 00 — Client intake

| | |
| --- | --- |
| **Agent** | Orchestrator with `agents/discovery-agent.md` |
| **Skill** | `.agents/skills/client-intake/SKILL.md` |
| **Entry** | A website request (any length — one sentence is fine) |
| **Output** | `project-docs/CLIENT_INTAKE.md`, `project-docs/ASSETS.md`, `project-docs/inputs/` (raw files) |
| **Checkpoint** | **A — brief confirmed** (after stage 1 writes PROJECT_BRIEF.md) |
| **Next** | 01 Discovery (runs alongside; finishes the brief from the intake) |

## Steps
1. Create the files: `cp templates/client-intake.md project-docs/CLIENT_INTAKE.md`, `cp templates/assets.md project-docs/ASSETS.md`, `mkdir -p project-docs/inputs`.
2. Pre-fill everything the request already states; mark it "from request".
3. Tell the human, in one short message, how this will go: "I'll ask 6 short rounds (business → proof → brand assets → taste → imagery → practical). Each question has a default — answer 'default' or 'you decide' to skip. Drop files in `project-docs/inputs/` or attach them here." Then send **round 1**.
4. After each answer: update CLIENT_INTAKE.md and ASSETS.md, then send the next round. Skip rounds that are already answered.
5. While waiting, do AGENT work that doesn't depend on the answer (competitor research, page-type analysis).
6. When the rounds are done (or the human chose the fast path), hand over to discovery (`workflows/01-discovery.md`).
7. After the brief exists, run **checkpoint A** (skill § Checkpoint A) and record it in PROGRESS.md.

## Exit gate
- CLIENT_INTAKE.md has no blank cells: answered, `declined`, or `skipped → assumption`.
- ASSETS.md "Needed from the human" lists every outstanding file with a reason.
- Checkpoint A recorded as `approved` (or `agent (autonomous)` in fast-path mode — not valid for release).
