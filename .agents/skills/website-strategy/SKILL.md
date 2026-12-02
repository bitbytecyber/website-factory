---
name: website-strategy
description: Website Factory stage 2. Converts PROJECT_BRIEF.md into project-docs/SITEMAP.md — positioning, sitemap, navigation, page specifications with section-by-section intent, user journeys and conversion strategy. Use after discovery and before creative direction or copywriting.
---

# Website strategy

Owned by `agents/strategist-agent.md`; full procedure in `workflows/02-strategy.md`.

## Inputs
- `project-docs/PROJECT_BRIEF.md` (required — stop and request discovery if missing).
- `templates/sitemap.md`.

## Output
- `project-docs/SITEMAP.md`.

## Procedure
1. **Positioning statement**: For [audience] who [need], [brand] is the [category] that [key benefit], unlike [alternative] because [reason]. One sentence; feeds the hero.
2. **Choose the information architecture for the website type**, don't copy a fixed list:
   - Services/agency: Home, Services (+ detail pages when each service has distinct buyers), About, Contact; Work/Case studies only if real proof exists.
   - SaaS: Home, Product/Features, Use cases or Solutions, Pricing, Customers (only with real customers), Docs/Resources link, Sign-up/Demo.
   - Enterprise: Solutions by industry or role, Platform, Security/Trust, Resources, Contact sales.
   - Portfolio: Work index, project pages, About, Contact.
   Remove pages that have no content to justify them. Fewer, stronger pages beat thin ones.
3. **Navigation**: primary nav ≤ 5 items + one CTA; footer nav groups; breadcrumbs for depth ≥ 2.
4. **Page specifications**: for every page — URL, purpose, target persona, primary question it answers, primary CTA, and an ordered list of sections. Each section states its *job* (e.g. "overcome objection: data security"), not just its name.
5. **User journeys**: 2–3 journeys from entry (search, referral, ad) to conversion, listing pages and the decision made on each.
6. **Conversion strategy**: CTA hierarchy, where CTAs appear, form fields (minimum viable), what happens after submit, trust elements available from the proof inventory.
7. **Content requirements**: per page, the facts, assets and inputs needed from the client; flag missing ones.
8. **URL & SEO intent**: one primary search intent per indexable page (handed to the SEO agent).

## Quality bar
- [ ] Every page has a single primary job and CTA.
- [ ] No section exists without a stated purpose.
- [ ] No page relies on proof the brief says doesn't exist.
- [ ] Journeys end in a conversion defined in the brief.
