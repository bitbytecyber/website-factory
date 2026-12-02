import { expect, test } from "@playwright/test";
import { routes } from "../support/routes";
import { findHorizontalOverflow, scrollThrough, trackPageHealth } from "../support/page-health";

test.describe("every route", () => {
  for (const route of routes) {
    test(`${route.path} renders cleanly`, async ({ page, baseURL }) => {
      const issues = trackPageHealth(page, baseURL!);
      const response = await page.goto(route.path);
      expect(response?.status(), "HTTP status").toBeLessThan(400);

      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/\S/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
      // External servers (PLAYWRIGHT_BASE_URL) may be built for another domain: set EXPECTED_SITE_URL.
      // Otherwise accept any absolute origin (the build may use NEXT_PUBLIC_SITE_URL from .env.local).
      const expected = process.env.EXPECTED_SITE_URL?.replace(/\/$/, "");
      const escaped = expected ? expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") : "https?://[^/]+";
      const canonical =
        route.path === "/" ? new RegExp(`^${escaped}/?$`) : new RegExp(`^${escaped}${route.path}$`);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
      await expect(page.locator("main#main")).toBeVisible();

      await scrollThrough(page);
      expect(await findHorizontalOverflow(page), "horizontal overflow").toEqual([]);
      expect(issues.consoleErrors, "console errors").toEqual([]);
      expect(issues.failedRequests, "failed requests").toEqual([]);
    });
  }

  test("unknown routes return the 404 page", async ({ page }) => {
    const response = await page.goto("/does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText(/out of orbit/i);
  });

  test("unknown service slug returns 404", async ({ page }) => {
    const response = await page.goto("/services/not-a-service");
    expect(response?.status()).toBe(404);
  });
});

test("internal links resolve (broken-link check)", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const route of routes) {
    await page.goto(route.path);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.getAttribute("href") ?? ""));
    hrefs
      .filter((h) => h.startsWith("/") && !h.startsWith("//"))
      .forEach((h) => seen.add(h.split("#")[0] || "/"));
  }
  expect(seen.size).toBeGreaterThan(5);
  const broken: string[] = [];
  for (const href of seen) {
    const res = await request.get(href);
    if (res.status() >= 400) broken.push(`${res.status()} ${href}`);
  }
  expect(broken).toEqual([]);
});
