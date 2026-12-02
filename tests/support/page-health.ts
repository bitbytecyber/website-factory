import type { Page } from "@playwright/test";

/** Messages that are noise rather than defects. Keep this list short and justified. */
const IGNORED_CONSOLE = [/Download the React DevTools/i, /\[Fast Refresh\]/i, /\[HMR\]/i];

export type PageIssues = {
  consoleErrors: string[];
  failedRequests: string[];
};

/**
 * Attach listeners that collect console errors, uncaught exceptions and failed
 * same-origin network requests. Call before navigation; inspect after.
 */
export function trackPageHealth(page: Page, baseURL: string): PageIssues {
  const issues: PageIssues = { consoleErrors: [], failedRequests: [] };
  const origin = new URL(baseURL).origin;

  page.on("console", (msg) => {
    if (msg.type() !== "error") return;
    const text = msg.text();
    if (IGNORED_CONSOLE.some((re) => re.test(text))) return;
    issues.consoleErrors.push(text);
  });
  page.on("pageerror", (err) => issues.consoleErrors.push(`pageerror: ${err.message}`));
  page.on("requestfailed", (req) => {
    if (!req.url().startsWith(origin)) return;
    const failure = req.failure()?.errorText ?? "failed";
    // Aborted prefetches during navigation are expected.
    if (/ERR_ABORTED|NS_BINDING_ABORTED|cancelled/i.test(failure)) return;
    issues.failedRequests.push(`${req.method()} ${req.url()} — ${failure}`);
  });
  page.on("response", (res) => {
    if (!res.url().startsWith(origin)) return;
    if (res.status() >= 400) issues.failedRequests.push(`${res.status()} ${res.url()}`);
  });

  return issues;
}

/** Scroll through the page so scroll-triggered reveals and lazy images render. */
export async function scrollThrough(page: Page) {
  await page.evaluate(async () => {
    const step = Math.max(200, Math.floor(window.innerHeight * 0.7));
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(700);
}

/** Returns elements wider than the viewport (horizontal overflow). */
export async function findHorizontalOverflow(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const offenders: string[] = [];
    if (document.documentElement.scrollWidth > vw + 1) {
      document.querySelectorAll<HTMLElement>("body *").forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.right > vw + 1 && getComputedStyle(el).position !== "fixed") {
          // Ignore elements inside deliberately scrollable containers.
          let parent = el.parentElement;
          while (parent) {
            const ox = getComputedStyle(parent).overflowX;
            if (ox === "auto" || ox === "scroll" || ox === "hidden" || ox === "clip") return;
            parent = parent.parentElement;
          }
          const id = el.id ? `#${el.id}` : "";
          const cls =
            typeof el.className === "string" ? `.${el.className.split(" ").slice(0, 3).join(".")}` : "";
          offenders.push(
            `${el.tagName.toLowerCase()}${id}${cls} (right=${Math.round(rect.right)}px, viewport=${vw}px)`,
          );
        }
      });
    }
    return offenders.slice(0, 10);
  });
}
