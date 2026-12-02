---
name: website-discovery
description: Website Factory stage 1. Turns a natural-language business idea into project-docs/PROJECT_BRIEF.md — business model, audiences, pain points, goals, value proposition, differentiators and (where relevant) competitor research. Use at the start of any new website, or when the brief is missing or stale.
---

# Website discovery

Produces the brief every later stage depends on. Owned by `agents/discovery-agent.md`; full procedure in `workflows/01-discovery.md`.

## Inputs
- The client's request, `project-docs/CLIENT_INTAKE.md` and `project-docs/ASSETS.md` (stage 0), any links, documents or existing website they supplied.
- `templates/project-brief.md` (structure of the deliverable).

## Output
- `project-docs/PROJECT_BRIEF.md`, filled from the template. Every section is either answered, marked **Assumption** (with reasoning), or listed under **Open questions**.

## Procedure
1. **Extract** everything the request already states (business, offer, audience, tone, constraints, deadlines). Quote it — do not paraphrase away specifics.
2. **Classify the website type** (marketing site, SaaS product site, agency/services, enterprise/B2B, portfolio, local business, event, documentation). Record it; the orchestrator chooses the workflow path from it.
3. **Identify gaps.** Separate them into:
   - *Essential*: cannot be reasonably assumed and would change the site materially (e.g. what the company sells, who buys it, primary conversion action, proof, brand assets, legal/regulatory constraints). These belong in the staged intake interview (`.agents/skills/client-intake`). If intake already ran, read `project-docs/CLIENT_INTAKE.md` first and ask only what is still missing, one round at a time.
   - *Non-essential* — fill with a documented assumption.
4. **Research** (when web access exists and the market matters): 3–5 competitors or adjacent players. For each: positioning line, primary CTA, page structure, visual tone, what they do well, gap we can exploit. Cite URLs. Never copy their copy or visuals.
5. **Write personas** (2–4): role, context, jobs-to-be-done, pains, objections, what proof they need, how they arrive (search, referral, outbound).
6. **Define the value proposition** in one sentence and three supporting pillars. It must be specific enough that a competitor could not use it unchanged.
7. **Define conversion objectives**: one primary (e.g. book a call), up to two secondary (e.g. newsletter, docs). Each must map to a measurable event.
8. **Record facts vs. claims.** List what the client can substantiate (case studies, logos, metrics, certifications). Anything unsubstantiated is forbidden in copy later.

## Quality bar (self-check before handing off)
- [ ] A stranger could explain what the business does and for whom after reading the brief.
- [ ] Every assumption is labelled and reasoned.
- [ ] Competitor notes include URLs and a concrete differentiation opportunity.
- [ ] "Proof inventory" exists, even if empty — empty means *no testimonials, logos or metrics on the site*.
