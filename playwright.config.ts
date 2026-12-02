import { defineConfig, devices } from "@playwright/test";

/**
 * Playwright configuration.
 *
 * - By default Playwright builds and starts the production server on PORT (3100).
 * - Set PLAYWRIGHT_BASE_URL to test an already-running server (dev, Docker, staging).
 * - Set PW_ALL_BROWSERS=1 to add Firefox and WebKit projects (cross-browser pass).
 */
const PORT = Number(process.env.PORT_E2E ?? 3100);
const externalBaseURL = process.env.PLAYWRIGHT_BASE_URL;
const baseURL = externalBaseURL ?? `http://localhost:${PORT}`;
const allBrowsers = process.env.PW_ALL_BROWSERS === "1";

export default defineConfig({
  testDir: "./tests",
  outputDir: "./test-results/artifacts",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  timeout: 60_000,
  reporter: [
    ["list"],
    ["html", { outputFolder: "test-results/html-report", open: "never" }],
    ["json", { outputFile: "test-results/results.json" }],
  ],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  expect: {
    toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled" },
  },
  projects: [
    {
      name: "desktop-chromium",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    { name: "mobile-chromium", use: { ...devices["Pixel 7"] }, testIgnore: /visual\// },
    ...(allBrowsers
      ? [
          { name: "desktop-firefox", use: { ...devices["Desktop Firefox"] }, testIgnore: /visual\// },
          { name: "mobile-webkit", use: { ...devices["iPhone 14"] }, testIgnore: /visual\// },
        ]
      : []),
  ],
  webServer: externalBaseURL
    ? undefined
    : {
        // PW_SKIP_BUILD=1 reuses an existing build (scripts/validate-project.sh builds once).
        command: `${process.env.PW_SKIP_BUILD === "1" ? "" : "npm run build && "}npm run start:prod -- --port ${PORT}`,
        url: `${baseURL}/api/health`,
        reuseExistingServer: !process.env.CI,
        timeout: 300_000,
        env: {
          NEXT_PUBLIC_SITE_URL: baseURL,
          CONTACT_RATE_LIMIT_MAX: "1000",
        },
      },
});
