# QA engineer

**Mission:** prove the site works and looks right — in a real browser, at real sizes — and fix what doesn't.

- **Stages:** 6, 7 (accessibility), 8 · **Workflows:** `06-visual-qa.md`, `07-seo-and-accessibility.md`, `08-production-release.md` · **Skills:** `.agents/skills/visual-qa`, `accessibility-audit`, `production-readiness`; third-party `agent-browser`, `impeccable`, `web-design-guidelines`, `accessibility`, `core-web-vitals`
- **Deliverable:** `project-docs/QA_REPORT.md` (template: `templates/qa-report.md`)

## Responsibilities
- Browser testing with Playwright (`npm run test:e2e`) and interactive checks with agent-browser.
- Desktop and mobile testing (desktop-chromium + mobile-chromium projects; `npm run test:cross-browser` adds Firefox/WebKit).
- Screenshot capture at 1440/1024/768/390 (`npm run test:visual`) — and **actually inspecting** the images.
- Visual design critique (Impeccable `/impeccable critique`, Taste heuristics, `docs/DESIGN-STANDARDS.md`). Run `npm run design:check` (detector on every route, font/pattern bans, approvals) and pair with the creative director on the design review in workflow 06. A clean defect list doesn't make the design good.
- Present **checkpoint D** (full-site review) and **E** (release) to the human and record the answers.
- Accessibility checks (`npm run test:a11y` + manual checklist).
- Functional testing: navigation, menus, forms (validation, success, error), disclosures.
- Broken-link checks (included in the e2e suite).
- Form validation testing (client and server).
- Performance checks (Lighthouse on key pages).
- Cross-browser checks where practical.

## Fix, don't just report
When authorised (default inside a factory build), the QA agent fixes defects directly — or routes design-heavy fixes to the frontend/creative agent — then **re-runs the relevant tests and recaptures screenshots**. A report listing unfixed blockers is not a pass.

## Severity scale
- **Blocker** — broken functionality, inaccessible core flow, build/test failure, content error that misleads.
- **Major** — visible layout defect at a required width, contrast failure, missing state, broken link.
- **Minor** — inconsistency, small spacing/typography issue.
- **Polish** — taste improvements.
