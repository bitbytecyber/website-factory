# Development standards

## Stack

Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript strict · Tailwind CSS 4 (`@theme` tokens) · shadcn/ui (Radix) · Lucide · GSAP + `@gsap/react` · Motion · React Hook Form + Zod · Playwright + axe-core. Node ≥ 22.13.

Before using a Next.js API from memory, check `node_modules/next/dist/docs/` — this major version changed a lot.

## Project structure

```
src/
  app/                 routes (page.tsx, layout.tsx), metadata routes, route handlers, server actions
  components/
    ui/                shadcn primitives (generated, then token-styled)
    shared/            small reusable pieces (container, section heading, logo, reveal, json-ld)
    layout/            header, footer, navigation
    sections/          page sections; one concern per file
  config/              site.ts (brand, nav, SEO, contact), motion.ts
  content/             typed page copy
  lib/                 seo, validation, server-only utilities
  styles/tokens.css    design tokens
  proxy.ts             request proxy (was middleware.ts)
```

## Rules

### TypeScript
- `strict` on; no `any`; prefer `unknown` + narrowing. Exported types for content shapes.
- Route props use generated `PageProps<'/path/[slug]'>` / `LayoutProps` (run `npm run typecheck`, which runs `next typegen`).

### Components
- Server Components by default. `"use client"` only for state, effects, browser APIs, event handlers or animation — and push it to the smallest leaf.
- No data fetching in client components when a server component can pass props.
- Compose shadcn primitives; extend with `cva` variants; style with tokens (`bg-signal`, `text-ink-soft`), never raw hex.
- Copy comes from `src/content` or `src/config`, not JSX literals (short UI labels excepted).
- Every section renders correctly without JavaScript (`[data-reveal]` content is shown by the `<noscript>` style).

### Next.js 16 specifics
- `cacheComponents: true`: no `export const dynamic|dynamicParams|runtime|revalidate` in segments; use `"use cache"` / `cacheLife` for caching and `<Suspense>` around request-time data (`cookies()`, `headers()`, `searchParams`).
- `params`/`searchParams` are Promises — `await` them.
- `notFound()` inside a streamed page can't change an already-sent 200; validate dynamic segments in `src/proxy.ts` or keep them static via `generateStaticParams`.
- Metadata: use `pageMetadata()` from `src/lib/seo.ts` so canonical, Open Graph and Twitter tags stay consistent (child `openGraph` replaces the parent's — include `images`).
- `next lint` is gone: `npm run lint` runs `eslint .`.

### Styling
- Tailwind utilities with design tokens; component-level CSS only in `globals.css` `@layer components` for repeated patterns.
- Mobile-first breakpoints (`sm`, `md`, `lg`, `xl`, `3xl`).
- Respect reduced motion: `motion-safe:` variants, `MotionConfig reducedMotion="user"`, `gsap.matchMedia()` with `MOTION_OK_QUERY`.

### Accessibility
- Landmarks (`header`, `nav` with labels, `main#main`, `footer`), skip link, one `h1`, ordered headings.
- Interactive elements are native (`button`, `a`, `details`) or Radix primitives. Visible `:focus-visible` (2 px signal outline).
- Forms: labels, `aria-invalid`, `aria-describedby` for errors, `role="status"`/`role="alert"` for results.
- Decorative SVG/animation `aria-hidden`; meaningful images have `alt`.
- Scrollable regions are focusable with an accessible name.

### Security
- Secrets only in server env vars; never `NEXT_PUBLIC_*`. Server-only modules import `server-only`.
- Validate every server action / route handler input with Zod `safeParse`; return field errors, never echo raw input into HTML.
- No `dangerouslySetInnerHTML` except JSON-LD via `components/shared/json-ld.tsx` (escapes `<`).
- Security headers and CSP live in `next.config.ts`; adding third-party scripts, fonts or embeds requires updating the CSP deliberately.
- Rate-limit and honeypot public forms; the in-memory limiter is per instance — use the Nginx limit or a shared store for multi-instance deployments.
- Every env var used in code is documented in `.env.example` (the validator checks).

### Performance
- Static rendering by default; images through `next/image` with sizes; fonts through `next/font` (self-hosted at build).
- Lazy-load heavy client code (`LazyMotion`, dynamic imports for below-the-fold islands).
- Budgets: LCP < 2.5 s, CLS < 0.1, INP < 200 ms on a mid-range mobile; first-load JS kept minimal (check `next build` output).
- Follow `vercel-react-best-practices` (no waterfalls, no barrel imports of large libraries, memo only with evidence).

### Dependencies
- Use what exists first. A new dependency needs: a reason, license check, maintenance check, size check — recorded in `project-docs/PROGRESS.md`.
- Keep versions pinned via `package-lock.json`; `npm ci` in CI and Docker.

### Testing
- Every static route is listed in `tests/support/routes.ts`.
- New interactive behaviour gets a Playwright test (`tests/e2e`); new pages are covered by a11y and visual suites automatically through the route list.
- Tests run against the production build (`npm run start:prod`) on port 3100.

### Git hygiene
- Never commit `.env*` (except examples), `node_modules`, `.next`, `test-results`, `qa/screenshots`, installed third-party skills, `.claude/settings.local.json`.
- `.gitattributes` enforces LF line endings (bash scripts break with CRLF).

### Formatting
- Prettier with `prettier-plugin-tailwindcss` (`npm run format`); ESLint `core-web-vitals` + TypeScript rules.
