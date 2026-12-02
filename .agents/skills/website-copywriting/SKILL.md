---
name: website-copywriting
description: Website Factory stage 4. Writes project-docs/CONTENT_PLAN.md and the final website copy in src/content/*.ts — headlines, service descriptions, CTAs, about content, microcopy, metadata. Enforces truthfulness (no invented testimonials, metrics, logos, awards or case studies). Use alongside or before implementation and whenever copy is edited.
---

# Website copywriting

Owned by `agents/copywriter-agent.md`; procedure in `workflows/04-content-creation.md`.

## Inputs
- `project-docs/PROJECT_BRIEF.md` (voice, proof inventory), `project-docs/SITEMAP.md` (page specs), `templates/content-plan.md`.

## Outputs
- `project-docs/CONTENT_PLAN.md` — voice guide, message hierarchy, per-page copy decks, metadata table.
- `src/content/*.ts` — the copy as typed data consumed by components. **Copy never lives inline in JSX** except tiny structural labels.

## Voice rules
- Specific over grand: name the job, the system, the outcome. "Automates supplier-invoice intake into your ERP" beats "Transform your business with AI".
- Plain verbs, short sentences, active voice. Read it aloud.
- One idea per sentence; one promise per headline.
- Write for the persona's objections listed in the brief.
- Banned without substantiation: numbers/percentages, "leading", "best-in-class", "trusted by", client names, testimonials, awards, certifications, years of experience, team size claims.
- Banned filler: "unlock", "elevate", "seamless", "cutting-edge", "revolutionize", "in today's fast-paced world", "solutions" as a noun on its own.

## Procedure
1. Write the **message hierarchy**: positioning line → 3 pillars → proof points (only real).
2. For each page in SITEMAP.md, write a **copy deck** section by section: eyebrow, headline, body, CTA label, microcopy (form labels, errors, success states, empty states, 404).
3. Write **metadata**: title (≤ 60 chars, unique), description (140–160 chars, unique), OG title if different.
4. Transfer the copy into `src/content/*.ts` with types; keep keys semantic.
5. Run the truthfulness check: grep the content for digits, `%`, quotes and proper nouns; each must trace to the proof inventory or be removed.

## Quality bar
- [ ] Every headline passes "could a competitor say this unchanged?" → if yes, rewrite.
- [ ] Every CTA says what happens next ("Book a 30-minute call", not "Submit").
- [ ] No placeholder text (lorem ipsum, TODO, [Client name]) remains.
- [ ] Form errors explain how to fix the problem.
