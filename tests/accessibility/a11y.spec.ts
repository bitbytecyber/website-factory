import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { routes } from "../support/routes";
import { scrollThrough } from "../support/page-health";

/** WCAG 2.2 AA target (workflows/07-seo-and-accessibility.md). */
const WCAG_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];

test.describe("accessibility (axe, WCAG 2.2 AA)", () => {
  for (const route of routes) {
    test(`${route.path} has no detectable violations`, async ({ page }, testInfo) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(route.path);
      await scrollThrough(page);

      const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
      await testInfo.attach("axe-results.json", {
        body: JSON.stringify(results.violations, null, 2),
        contentType: "application/json",
      });

      const summary = results.violations.map(
        (v) =>
          `${v.impact ?? "unknown"} · ${v.id}: ${v.help} (${v.nodes.length} node(s)) → ${v.nodes[0]?.target.join(" ")}`,
      );
      expect(summary).toEqual([]);
    });
  }

  test("contact form errors remain accessible", async ({ page }) => {
    // Reveal animations fade content in; axe would sample partially transparent text.
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).include("form").analyze();
    const summary = results.violations.map(
      (v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} — ${n.failureSummary ?? ""}`).join(" | ")}`,
    );
    expect(summary).toEqual([]);
  });

  test("interactive elements are keyboard reachable with visible focus", async ({ page, isMobile }) => {
    test.skip(isMobile, "keyboard traversal on desktop");
    await page.goto("/");
    for (let i = 0; i < 8; i++) {
      await page.keyboard.press("Tab");
      const outline = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement | null;
        if (!el || el === document.body) return "none";
        const s = getComputedStyle(el);
        return s.outlineStyle !== "none" && s.outlineWidth !== "0px"
          ? "visible"
          : s.boxShadow !== "none"
            ? "visible"
            : "none";
      });
      expect(outline, `focus indicator on tab stop ${i + 1}`).toBe("visible");
    }
  });
});
