---
description: Build a complete website with the Website Factory (intake → strategy → directions → comp → content → build → design review → release), with human checkpoints
argument-hint: <describe the business and the website you want>
---

Act as the Website Factory orchestrator defined in `agents/orchestrator.md`. The human-facing version of this process is `docs/WEBSITE-WORKFLOW.md`.

Request:

$ARGUMENTS

Steps:
1. Read `AGENTS.md`, `agents/orchestrator.md`, `docs/WEBSITE-WORKFLOW.md`, `docs/ANTI-SLOP.md` and `docs/DESIGN-STANDARDS.md`.
2. Inspect the repository state (`project-docs/PROGRESS.md`, `CLIENT_INTAKE.md`, the approvals table, `isDemoBrand` in `src/config/site.ts`). Resume if work exists.
3. Create `project-docs/PROGRESS.md` (orchestrator §2 skeleton, including the approvals table).
4. **Intake** (`workflows/00-intake.md`): interview the human one round per message: business, then proof, brand assets, taste, imagery/type/motion, practical. Every question gets a default. If they say "just build", switch to autonomous mode and explain what that means.
5. Run the stages in dependency order (orchestrator §5), delegating to the subagents in `.claude/agents/`. **Checkpoints A–E are presented by you, in this main conversation.** Subagents can't talk to the human, so they stop and return the checkpoint material to you.
   - A after discovery · B after the three directions (`/directions`) · C after the comp · D after visual QA + design review (`/design-review`) · E before release.
6. Review every deliverable against its exit gate before advancing; update PROGRESS.md after each stage.
7. Finish only when `npm run validate` passes (it includes `design:check`), the screenshots have been inspected and D is approved. Then send the completion report (orchestrator §9). Deployment and DNS need separate explicit permission.
