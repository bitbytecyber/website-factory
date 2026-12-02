import { expect, test } from "@playwright/test";
import { routes } from "../support/routes";

test.describe("SEO", () => {
  test("robots.txt references the sitemap", async ({ request }) => {
    const res = await request.get("/robots.txt");
    expect(res.status()).toBe(200);
    expect(await res.text()).toMatch(/Sitemap: .*\/sitemap\.xml/);
  });

  test("sitemap.xml lists every route", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const xml = await res.text();
    for (const route of routes) {
      const suffix = route.path === "/" ? "</loc>" : `${route.path}</loc>`;
      expect(xml, `sitemap contains ${route.path}`).toContain(suffix);
    }
  });

  test("Open Graph image is served", async ({ request }) => {
    const res = await request.get("/opengraph-image");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("image/png");
  });

  for (const route of routes) {
    test(`${route.path} has social metadata and valid JSON-LD`, async ({ page }) => {
      await page.goto(route.path);
      await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", /\S/);
      await expect(page.locator('meta[property="og:description"]')).toHaveAttribute("content", /\S/);
      await expect(page.locator('meta[property="og:image"]').first()).toHaveAttribute(
        "content",
        /opengraph-image/,
      );
      await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute(
        "content",
        "summary_large_image",
      );

      const blocks = await page.locator('script[type="application/ld+json"]').allTextContents();
      expect(blocks.length).toBeGreaterThan(0);
      for (const block of blocks) {
        const data = JSON.parse(block) as { "@context"?: string };
        expect(data["@context"]).toBe("https://schema.org");
      }

      // Heading hierarchy: exactly one h1, no skipped levels.
      const levels = await page.$$eval("h1, h2, h3, h4, h5, h6", (hs) =>
        hs.filter((h) => h.checkVisibility()).map((h) => Number(h.tagName[1])),
      );
      expect(levels.filter((l) => l === 1)).toHaveLength(1);
      for (let i = 1; i < levels.length; i++) {
        expect(
          levels[i] - levels[i - 1],
          `heading jump at index ${i}: ${levels.join(",")}`,
        ).toBeLessThanOrEqual(1);
      }

      // Every image has an alt attribute (decorative images use alt="").
      expect(await page.locator("img:not([alt])").count()).toBe(0);
    });
  }

  test("security headers are present", async ({ request }) => {
    const res = await request.get("/");
    const headers = res.headers();
    expect(headers["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["x-powered-by"]).toBeUndefined();
  });
});
