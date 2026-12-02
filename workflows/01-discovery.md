# Workflow 01 — Discovery

| | |
| --- | --- |
| **Agent** | `agents/discovery-agent.md` |
| **Skill** | `.agents/skills/website-discovery/SKILL.md` |
| **Entry** | The request + `project-docs/CLIENT_INTAKE.md` (stage 0) |
| **Output** | `project-docs/PROJECT_BRIEF.md` |
| **Next** | 02 Strategy |

## Steps
1. Copy the template: `cp templates/project-brief.md project-docs/PROJECT_BRIEF.md`.
2. Fill **Request** verbatim and extract stated facts.
3. Classify the website type; note it in PROGRESS.md.
4. List gaps → essential questions vs. assumptions. Ask remaining essentials through the intake interview (one round per message, each question with a default), or proceed with assumptions if the user asked not to be asked.
5. Research competitors (if web access): 3–5 entries with URL, positioning, CTA, structure, visual tone, strength, gap.
6. Write personas, pains/jobs, goals and conversion objectives.
7. Write value proposition + 3 pillars + differentiators.
8. Build the proof inventory and forbidden-claims list.
9. Self-check against the skill's quality bar; set stage status to `review`.

## Exit gate (orchestrator verifies)
- No section left blank — answered, assumed (with reason) or listed as an open question.
- Proof inventory present.
- Website type and conversion objective agreed (or assumed).
- **Checkpoint A** sent and recorded in PROGRESS.md approvals (`approved`, or `agent (autonomous)`).
