---
name: client-intake
description: Website Factory stage 0. Interviews the human (client or site owner) step by step — one topic per message — to collect the facts, proof, brand assets, images, taste references and constraints that only they can supply, and records who supplies what. Writes project-docs/CLIENT_INTAKE.md and project-docs/ASSETS.md and runs approval checkpoint A. Use at the start of every new website, when resuming a project whose intake is incomplete, or whenever an agent is about to invent something only the client knows.
---

# Client intake

Distinctive sites come from specific inputs. An agent that guesses the business, the proof, the photos and the taste produces the average of the internet — that is what "AI slop" is. This skill makes the agent **ask the human for what only the human has**, one step at a time, and decide everything else itself.

Owned by `agents/discovery-agent.md` (with the orchestrator). Procedure: `workflows/00-intake.md`. Full human-facing explanation: `docs/WEBSITE-WORKFLOW.md`.

## Outputs
- `project-docs/CLIENT_INTAKE.md` (template `templates/client-intake.md`) — answers, verbatim where possible.
- `project-docs/ASSETS.md` (template `templates/assets.md`) — every file the client supplied or the agent will need, with source and licence.
- Raw client files go in `project-docs/inputs/` (gitignored — may hold licensed or private material). Assets that ship are copied, optimised, into `public/`.
- Approvals table in `project-docs/PROGRESS.md` (checkpoint **A**).

## Who supplies what

Label every input before asking for it. Ask only for **USER** and **EITHER** items; never ask the human to do **AGENT** work.

| Owner | Meaning | Examples |
| --- | --- | --- |
| **USER** | Only the human can provide it. The agent must never invent it. | Business facts, prices, legal name, real testimonials and permission to use them, client logos and permission, metrics with sources, team names/photos, logo files, brand guidelines, existing photography, product photos, licensed fonts, domain, approvals at checkpoints A–E |
| **EITHER** | The agent proposes, the human confirms or replaces. | Brand adjectives, reference sites, competitors, tagline, page list, colour/type direction, imagery source, tone of voice |
| **AGENT** | The agent decides and documents. Asking would waste the human's time. | Information architecture details, component choice, spacing scale, code structure, SEO metadata, accessibility fixes, test coverage |

## Interview rules
1. **One round per message.** At most 6 questions, grouped under one topic. Wait for the answer before the next round.
2. **Every question carries a default.** Write "Default if you skip: …" so the human can answer "default", "skip" or "you decide". A skipped question becomes a labelled assumption — never a fabricated fact.
3. **Say why you ask** in a few words when it isn't obvious ("so the hero can show your real product instead of a stock illustration").
4. **Ask for files, not descriptions.** "Send the logo as SVG (or the highest-resolution PNG)" beats "describe your logo". Tell them where to drop files: `project-docs/inputs/` or attach in chat.
5. **Don't re-ask** what the request, the repo or an earlier answer already states. Quote what you already know and ask to confirm.
6. **Record after every round**: update CLIENT_INTAKE.md and ASSETS.md before sending the next round, so a crash or a new agent can resume.
7. **Fast path.** If the human says "don't ask, just build" or is unavailable: fill everything with assumptions, set `Mode: autonomous` in CLIENT_INTAKE.md, and continue. USER items stay empty (no fake proof, no fake people, no fake logos). Checkpoints may then be recorded as `agent (autonomous)`, which the design gate accepts for drafts but **not for release**.
8. **Never collect secrets** (passwords, API keys, card numbers) in chat or in project-docs. Credentials for services such as Higgsfield are set up by the human on their own machine.

## The rounds

Adapt wording to the business; keep the order. Skip a round only when its answers are already known.

**Round 1 — The business (USER).** Name and legal name · what you sell, to whom, where (one sentence each) · the one action a visitor should take (book a call, buy, sign up, visit) · what customers say makes you different, in their words · deadline / launch date · domain (owned? which?).

**Round 2 — Proof and content (USER).** Real testimonials you have permission to publish (name, role, company) · client or partner logos you may show · numbers you can back up, with source · case studies or project examples · certifications, awards, memberships · existing website, decks, brochures or copy we may reuse. *Default if skipped: the site shows no testimonials, logos or metrics.*

**Round 3 — Brand assets (USER).** Logo (SVG preferred) and any variants · brand guidelines / colours / fonts already in use (and their licences) · photography you own (team, place, product, process) · product screenshots or renders · video · anything that must not change. *Default: we design a wordmark direction and propose an imagery plan in round 5.*

**Round 4 — Taste (EITHER).** Three words the site should feel like, and three it must not · 3–5 websites you admire (any industry) and *what exactly* you like in each · 2–3 competitors and what you want to avoid looking like · references outside the web (magazines, packaging, architecture, film) · anything you consider "AI-looking" or overused. *Default: the agent proposes a reference board at checkpoint B.*

**Round 5 — Imagery, type and motion budget (EITHER).** Pick an imagery source per need (hero, products, people, textures): client photos · commissioned shoot · licensed stock · AI-generated (Higgsfield — needs your account and credits; never used for real people, team, customers or results) · illustration · type-only. Fonts: free foundry faces (Fontshare, Velvetyne, Google — non-default picks) or a paid licence (Klim, Pangram Pangram, Grilli Type…; who pays?). Motion: still · subtle · expressive. *Default: client photos where they exist, otherwise type-led layouts plus AI-generated textures/objects only; free foundry fonts; subtle motion.*

**Round 6 — Practical (USER/EITHER).** Where enquiries go (email, CRM, webhook) · languages · analytics and cookie consent · CMS needs (who edits what, how often) · hosting (self-hosted Docker/Nginx or Vercel) · legal pages (privacy, imprint, terms) and regulated-industry constraints · accessibility requirements beyond WCAG 2.2 AA.

## Checkpoint A — confirm the brief
After discovery has turned the intake into `PROJECT_BRIEF.md`, send the human a short summary (≤ 12 bullets: offer, audience, primary action, differentiator, proof available, assets available, imagery plan, open questions) and ask: **"Is this right? Reply 'approved', or correct anything."** Record the answer in the PROGRESS.md approvals table:

```markdown
| A | Brief & intake confirmed | approved | <name or "client"> | <YYYY-MM-DD> | <corrections> |
```

Do not start creative direction before A is `approved` (or `agent (autonomous)` in fast-path mode).

## Quality bar
- [ ] Every USER item is answered, explicitly declined, or listed as an open question — none invented.
- [ ] ASSETS.md lists each supplied file with path, owner, licence/permission and intended use.
- [ ] Taste answers include concrete URLs and *what* is liked — not just adjectives.
- [ ] Imagery source decided per need, with AI-generation limits stated.
- [ ] Checkpoint A recorded with name and date.
