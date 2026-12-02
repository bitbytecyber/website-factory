/**
 * Routes covered by every test suite. Update when pages are added or removed —
 * scripts/validate-project.sh cross-checks this list against src/app.
 */
export const routes = [
  { path: "/", name: "home" },
  { path: "/services", name: "services" },
  { path: "/services/agentic-ai", name: "service-agentic-ai" },
  { path: "/services/multi-agent-systems", name: "service-multi-agent-systems" },
  { path: "/services/ai-automation", name: "service-ai-automation" },
  { path: "/services/software-engineering", name: "service-software-engineering" },
  { path: "/about", name: "about" },
  { path: "/contact", name: "contact" },
] as const;

/** Viewports required by workflows/06-visual-qa.md. */
export const qaViewports = [
  { name: "desktop-1440", width: 1440, height: 900 },
  { name: "laptop-1024", width: 1024, height: 768 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "mobile-390", width: 390, height: 844 },
] as const;
