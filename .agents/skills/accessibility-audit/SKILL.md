---
name: accessibility-audit
description: Website Factory stage 7 (accessibility half). Audits and fixes the site against WCAG 2.2 AA using automated axe checks (npm run test:a11y) plus a manual keyboard, screen-reader-semantics, contrast, zoom and reduced-motion review. Use before release and after any significant UI change.
---

# Accessibility audit

Target: **WCAG 2.2 AA**. Automated checks catch roughly a third of issues — the manual pass is mandatory.

Run the third-party **`accessibility`** skill (addyosmani/web-quality-skills, WCAG 2.2) with this one: it has the fix patterns and covers the 2.2 criteria axe can't test (2.4.11 focus not obscured, 2.5.7 dragging, 2.5.8 target size, 3.2.6 consistent help, 3.3.7 redundant entry, 3.3.8 accessible authentication). `web-design-guidelines` adds a UI-level review.

## Automated
```bash
npm run test:a11y        # axe-core on every route, desktop + mobile, plus form error state
```
Fix every violation; do not disable rules. If a rule is a confirmed false positive, document it in `project-docs/QA_REPORT.md` with evidence before excluding the specific node.

## Manual checklist
**Keyboard**
- [ ] Tab order follows visual order; no traps; skip link works.
- [ ] Every interactive element has a visible focus indicator (2px signal outline by default).
- [ ] Menus/dialogs: open with Enter/Space, close with Escape, focus returns to the trigger.

**Semantics**
- [ ] Landmarks: one `header`, `nav`(s) with labels, one `main`, `footer`.
- [ ] One `h1`; headings nested in order; lists/tables used for list/tabular content.
- [ ] Buttons are `<button>`, links are `<a href>`; icon-only controls have accessible names.
- [ ] Form fields have `<label>`s; errors are linked via `aria-describedby` and announced; required/optional is stated.
- [ ] Decorative SVG/images are hidden (`aria-hidden`, `alt=""`); informative ones have text alternatives.

**Visual**
- [ ] Text contrast ≥ 4.5:1 (≥ 3:1 for ≥ 24px or 18.66px bold); UI/focus contrast ≥ 3:1.
- [ ] 200% zoom and 320px width: no loss of content, no horizontal scroll (except data tables in labelled scroll regions).
- [ ] Target size ≥ 24×24px (2.5.8), and ≥ 44px for primary touch targets.
- [ ] Information is not conveyed by colour alone.

**Motion**
- [ ] `prefers-reduced-motion: reduce` removes non-essential motion; nothing flashes > 3 times/sec.

## Output
An "Accessibility" section in `project-docs/QA_REPORT.md`: automated results, manual findings with severity, fixes made, residual risks.
