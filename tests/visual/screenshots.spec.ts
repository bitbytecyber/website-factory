import fs from "node:fs";
import path from "node:path";
import { expect, test } from "@playwright/test";
import { qaViewports, routes } from "../support/routes";
import { findHorizontalOverflow, scrollThrough, trackPageHealth } from "../support/page-health";

/**
 * Visual QA capture (workflows/06-visual-qa.md).
 *
 * Captures full-page screenshots of every route at the four required widths into
 * qa/screenshots/<viewport>/<route>.png and writes qa/screenshots/report-<viewport>-<route>.json.
 * These images are inspected by the QA agent (and by people) — capture alone is
 * not a pass. Set VISUAL_COMPARE=1 to additionally run pixel comparison against
 * committed baselines (tests/visual/__screenshots__), and update baselines with
 * `npm run test:visual -- --update-snapshots`.
 */
const OUT_DIR = path.join(process.cwd(), "qa", "screenshots");
const compare = process.env.VISUAL_COMPARE === "1";

type Entry = {
  route: string;
  viewport: string;
  file: string;
  overflow: string[];
  consoleErrors: string[];
  failedRequests: string[];
};
const report: Entry[] = [];

test.describe.configure({ mode: "parallel" });

for (const viewport of qaViewports) {
  test.describe(viewport.name, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const route of routes) {
      test(`${route.name}`, async ({ page, baseURL }) => {
        const issues = trackPageHealth(page, baseURL!);
        await page.emulateMedia({ reducedMotion: "reduce" });
        await page.goto(route.path, { waitUntil: "networkidle" });
        await page.evaluate(() => document.fonts.ready);
        await scrollThrough(page);

        const dir = path.join(OUT_DIR, viewport.name);
        fs.mkdirSync(dir, { recursive: true });
        const file = path.join(dir, `${route.name}.png`);
        await page.screenshot({ path: file, fullPage: true, animations: "disabled" });

        const overflow = await findHorizontalOverflow(page);
        report.push({
          route: route.path,
          viewport: viewport.name,
          file: path.relative(process.cwd(), file).replaceAll("\\", "/"),
          overflow,
          ...issues,
        });
        fs.writeFileSync(
          path.join(OUT_DIR, `report-${viewport.name}-${route.name}.json`),
          JSON.stringify(report.at(-1), null, 2),
        );

        expect(overflow, "horizontal overflow").toEqual([]);
        expect(issues.consoleErrors, "console errors").toEqual([]);

        if (compare) {
          await expect(page).toHaveScreenshot(`${viewport.name}-${route.name}.png`, { fullPage: true });
        }
      });
    }
  });
}
