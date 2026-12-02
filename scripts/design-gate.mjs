#!/usr/bin/env node
/**
 * Website Factory design gate: the anti-slop checks a green build doesn't cover.
 * Rules and their reasons: docs/ANTI-SLOP.md. Configuration and waivers: factory/design-gate.config.json.
 *
 * Usage: node scripts/design-gate.mjs [options]        (npm run design:check -- [options])
 *   --static         font/pattern bans and approvals only (no browser, seconds)
 *   --url <origin>   run the detector against an already running site instead of starting the build
 *   --port <n>       port for the temporary production server (default 3300)
 *   --taste          also run the Taste Skill consistency checker (advisory, ~2–3 min per route)
 *   --taste-routes   comma list of routes for --taste (default "/")
 *   --release        every finding is an error; approvals A–D must be from a human
 *   --strict         every finding is an error even while the demo brand is active
 *   --json           print the report as JSON
 *
 * Severity: while src/config/site.ts has `isDemoBrand: true` (the factory demo), findings are warnings,
 * because the demo is a known-generic baseline. In a real project, or with --release/--strict, they are errors.
 * Exit code: 0 pass · 1 errors · 2 the gate itself could not run (bad config, no build).
 */
import { spawn, spawnSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, readFileSync, statSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name, fallback) => {
  const i = args.indexOf(name);
  return i > -1 && args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : fallback;
};
if (flag("-h") || flag("--help")) {
  const own = readFileSync(new URL(import.meta.url), "utf8")
    .split("\n")
    .slice(1, 19);
  console.log(own.map((l) => l.replace(/^ \* ?/, "")).join("\n"));
  process.exit(0);
}

const STATIC = flag("--static");
const RELEASE = flag("--release");
const STRICT = flag("--strict");
const JSON_OUT = flag("--json");
const TASTE = flag("--taste");
const URL_BASE = option("--url", "")?.replace(/\/$/, "");
const PORT = Number(option("--port", "3300"));

const color = process.stdout.isTTY && !process.env.NO_COLOR && !JSON_OUT;
const paint = (code, s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s);
const log = (...a) => !JSON_OUT && console.log(...a);

// ---------------------------------------------------------------- config
let config;
try {
  config = JSON.parse(readFileSync(path.join(root, "factory/design-gate.config.json"), "utf8"));
} catch (e) {
  console.error(`design-gate: cannot read factory/design-gate.config.json (${e.message})`);
  process.exit(2);
}
const siteTs = existsSync("src/config/site.ts") ? readFileSync("src/config/site.ts", "utf8") : "";
const DEMO = /isDemoBrand:\s*true/.test(siteTs);
const hard = RELEASE || STRICT || !DEMO;

const results = []; // { level: ok|info|warn|error, check, message, detail? }
const add = (level, check, message, detail) => results.push({ level, check, message, detail });
const finding = (check, message, detail) => add(hard ? "error" : "warn", check, message, detail);

// Waivers: { rule: "font:Inter" | "pattern:<id>" | "detector:<antipattern>", routes?: ["/"], reason }
const waivers = (config.waivers ?? []).filter((w) => {
  const ok = typeof w.rule === "string" && typeof w.reason === "string" && w.reason.trim().length >= 10;
  if (!ok)
    add(
      "error",
      "waivers",
      `Invalid waiver ${JSON.stringify(w)}: needs "rule" and a "reason" of at least 10 characters`,
    );
  return ok;
});
const usedWaivers = new Set();
const waived = (rule, route) => {
  const w = waivers.find((x) => x.rule === rule && (!x.routes || !route || x.routes.includes(route)));
  if (w) usedWaivers.add(w);
  return Boolean(w);
};

// ---------------------------------------------------------------- source files
function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const name of readdirSync(dir)) {
    const p = path.join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|css|mjs|js)$/.test(name)) out.push(p.split(path.sep).join("/"));
  }
  return out;
}
const sources = walk("src").map((file) => ({ file, text: readFileSync(file, "utf8") }));
const lineOf = (text, index) => text.slice(0, index).split("\n").length;

// ---------------------------------------------------------------- 1. fonts
const banned = new Map(config.bannedFonts.map((f) => [f.family.toLowerCase(), f]));
const fontHits = [];
for (const { file, text } of sources) {
  // next/font/google: import { Instrument_Serif, Inter as Body } from "next/font/google"
  for (const m of text.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']next\/font\/google["']/g)) {
    for (const raw of m[1].split(",")) {
      const family = raw
        .trim()
        .split(/\s+as\s+/)[0]
        .replace(/_/g, " ")
        .trim();
      if (family && banned.has(family.toLowerCase()))
        fontHits.push({ family, file, line: lineOf(text, m.index) });
    }
  }
  // CSS / inline font-family declarations and next/font/local file names
  for (const m of text.matchAll(
    /font-family\s*:\s*([^;}{]+)|src:\s*["'][^"']*\/([^/"']+)\.(woff2?|ttf|otf)["']/gi,
  )) {
    const value = (m[1] ?? m[2] ?? "").toLowerCase().replace(/[-_]/g, " ");
    for (const [key, f] of banned) {
      if (new RegExp(`(^|[\\s"',])${key}($|[\\s"',]|\\b)`).test(value))
        fontHits.push({ family: f.family, file, line: lineOf(text, m.index) });
    }
  }
}
const fontFindings = fontHits.filter((h) => !waived(`font:${h.family}`));
if (fontFindings.length === 0) add("ok", "fonts", "No banned default fonts");
for (const [family, hits] of Object.entries(Object.groupBy(fontFindings, (h) => h.family))) {
  finding(
    "fonts",
    `Banned default font "${family}": ${banned.get(family.toLowerCase()).why}`,
    hits.map((h) => `${h.file}:${h.line}`).join(", "),
  );
}

// ---------------------------------------------------------------- 2. patterns
let patternCount = 0;
for (const p of config.bannedPatterns) {
  let re;
  try {
    re = new RegExp(p.regex, `${p.flags ?? ""}g`);
  } catch (e) {
    add("error", "patterns", `Invalid regex for pattern "${p.id}": ${e.message}`);
    continue;
  }
  const hits = [];
  for (const { file, text } of sources) {
    if (p.paths && !p.paths.some((prefix) => file.startsWith(prefix))) continue;
    for (const m of text.matchAll(re)) hits.push(`${file}:${lineOf(text, m.index)}`);
  }
  if (hits.length && !waived(`pattern:${p.id}`)) {
    patternCount++;
    finding("patterns", `Banned pattern "${p.id}": ${p.why} (${hits.length}×)`, hits.slice(0, 8).join(", "));
  }
}
if (patternCount === 0) add("ok", "patterns", "No banned styling patterns");

// ---------------------------------------------------------------- 3. approvals and design docs
function readApprovals(file) {
  if (!existsSync(file)) return null;
  const lines = readFileSync(file, "utf8").split("\n");
  const start = lines.findIndex((l) => /^##\s+Approvals/i.test(l));
  if (start < 0) return null;
  const rows = [];
  let header = null;
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line)) break;
    if (!line.trim().startsWith("|")) continue;
    const cells = line
      .trim()
      .replace(/^\||\|$/g, "")
      .split("|")
      .map((c) => c.trim());
    if (cells.every((c) => /^:?-+:?$/.test(c))) continue;
    if (!header) {
      header = cells.map((c) => c.toLowerCase());
      continue;
    }
    const col = (name) => cells[header.findIndex((h) => h.startsWith(name))] ?? "";
    rows.push({
      id: col("checkpoint").toUpperCase(),
      status: col("status").toLowerCase(),
      by: col("approved by"),
      date: col("date"),
    });
  }
  return rows;
}
const required = RELEASE ? config.approvals.requiredForRelease : config.approvals.requiredForBuild;
const approvals = readApprovals(config.approvals.file);
if (DEMO && !RELEASE) {
  add(
    "info",
    "approvals",
    "Factory demo: checkpoints A–E are not tracked (they are required once isDemoBrand is false)",
  );
} else if (!approvals) {
  add(
    "error",
    "approvals",
    `No "## Approvals" table in ${config.approvals.file} (skeleton: agents/orchestrator.md §2)`,
  );
} else {
  for (const id of required) {
    const row = approvals.find((r) => r.id === id);
    if (!row || !row.status || row.status === "pending")
      add("error", "approvals", `Checkpoint ${id} is not approved yet`);
    else if (row.status.startsWith("agent"))
      add(
        RELEASE ? "error" : "warn",
        "approvals",
        `Checkpoint ${id} was self-approved by the agent (autonomous mode): get a human approval before release`,
      );
    else if (row.status !== "approved")
      add("error", "approvals", `Checkpoint ${id} status is "${row.status}"`);
    else if (!row.by || !/\d{4}-\d{2}-\d{2}/.test(row.date))
      add(
        "error",
        "approvals",
        `Checkpoint ${id} is approved but "Approved by" or the date (YYYY-MM-DD) is missing`,
      );
    else add("ok", "approvals", `Checkpoint ${id} approved by ${row.by} on ${row.date}`);
  }
  for (const doc of [
    "CLIENT_INTAKE.md",
    "REFERENCE_BOARD.md",
    "DESIGN_DIRECTIONS.md",
    "DESIGN_SYSTEM.md",
    "ASSETS.md",
  ]) {
    if (!existsSync(`project-docs/${doc}`))
      add("error", "design-docs", `project-docs/${doc} is missing (docs/WEBSITE-WORKFLOW.md)`);
  }
  const comps = existsSync("project-docs/comps")
    ? readdirSync("project-docs/comps").filter((f) => /\.(png|jpe?g|webp|avif|pdf)$/i.test(f))
    : [];
  if (comps.length === 0)
    add(
      "warn",
      "design-docs",
      "No approved comp images in project-docs/comps/ (fine only if the comp was a live route recorded in DESIGN_DIRECTIONS.md)",
    );
}

// ---------------------------------------------------------------- 4. rendered checks
const routesFile = existsSync("tests/support/routes.ts")
  ? readFileSync("tests/support/routes.ts", "utf8")
  : "";
const routes = [...routesFile.matchAll(/path:\s*"([^"]+)"/g)].map((m) => m[1]);
const isWin = process.platform === "win32";
let server = null;

async function reachable(url) {
  try {
    const res = await fetch(url, { signal: AbortSignal.timeout(3000), redirect: "manual" });
    return res.status > 0;
  } catch {
    return false;
  }
}

async function startServer() {
  const standalone = path.join(root, ".next", "standalone");
  if (!existsSync(path.join(standalone, "server.js"))) {
    add(
      "error",
      "detector",
      "No production build (.next/standalone). Run `npm run build` first, or pass --url / --static",
    );
    return null;
  }
  const base = `http://127.0.0.1:${PORT}`;
  if (await reachable(base)) {
    add("error", "detector", `Port ${PORT} is already in use: pass --port <free port> or --url ${base}`);
    return null;
  }
  cpSync(path.join(root, "public"), path.join(standalone, "public"), { recursive: true });
  cpSync(path.join(root, ".next", "static"), path.join(standalone, ".next", "static"), { recursive: true });
  server = spawn(process.execPath, [path.join(standalone, "server.js")], {
    env: { ...process.env, PORT: String(PORT), HOSTNAME: "127.0.0.1", CONTACT_RATE_LIMIT_MAX: "1000" },
    stdio: "ignore",
  });
  for (let i = 0; i < 60; i++) {
    if (await reachable(`${base}/`)) return base;
    await new Promise((r) => setTimeout(r, 1000));
  }
  add("error", "detector", "The production server did not answer within 60 s");
  return null;
}

function runDetector(base) {
  const all = [];
  for (const viewport of config.detector.viewports) {
    const urls = routes.map((r) => `${base}${r}`);
    const res = spawnSync(
      isWin ? "npx.cmd" : "npx",
      [
        "--yes",
        config.detector.package,
        "detect",
        "--json",
        "--no-advisory",
        "--viewport",
        viewport,
        ...urls,
      ],
      {
        encoding: "utf8",
        shell: isWin,
        env: { ...process.env, DO_NOT_TRACK: "1" },
        timeout: config.detector.timeoutSeconds * 1000,
        maxBuffer: 64 * 1024 * 1024,
      },
    );
    let parsed;
    try {
      parsed = JSON.parse(res.stdout || "[]");
    } catch {
      parsed = null;
    }
    if (!Array.isArray(parsed) || (res.status !== 0 && res.status !== 2)) {
      const why = (res.error?.message ?? res.stderr ?? "").trim().split("\n").slice(-3).join(" ");
      add(
        RELEASE ? "error" : "warn",
        "detector",
        `impeccable detect could not run at ${viewport} (exit ${res.status ?? "?"}): ${why || "no output"}. Offline? Use --static to skip.`,
      );
      continue;
    }
    for (const f of parsed) all.push({ ...f, viewport, route: new URL(f.file).pathname });
  }
  return all;
}

if (STATIC)
  add("info", "detector", "Rendered checks skipped (--static): run `npm run design:check` after a build");
if (!STATIC) {
  if (routes.length === 0) add("error", "detector", "No routes found in tests/support/routes.ts");
  const base = URL_BASE || (routes.length ? await startServer() : null);
  if (base) {
    try {
      const found = runDetector(base);
      // The same finding at several viewports counts once per route.
      const unique = new Map();
      for (const f of found) {
        const key = `${f.route}|${f.antipattern}|${f.selector ?? f.snippet}`;
        if (!unique.has(key)) unique.set(key, f);
      }
      const kept = [...unique.values()].filter((f) => !waived(`detector:${f.antipattern}`, f.route));
      const byRoute = Object.groupBy(kept, (f) => f.route);
      for (const route of routes) {
        const list = byRoute[route] ?? [];
        if (list.length === 0) add("ok", "detector", `${route}: no anti-patterns`);
        else
          finding(
            "detector",
            `${route}: ${list.length} anti-pattern(s): ${[...new Set(list.map((f) => f.antipattern))].join(", ")}`,
            list.map((f) => `[${f.viewport}] ${f.antipattern}: ${f.snippet ?? ""}`.slice(0, 180)).join("\n"),
          );
      }

      if (TASTE) {
        const script = ".agents/skills/design-taste-frontend/scripts/consistency.mjs";
        if (!existsSync(script))
          add("warn", "taste", "Taste Skill not installed (run bash scripts/setup.sh)");
        else {
          const profile = mkdtempSync(path.join(os.tmpdir(), "factory-taste-"));
          for (const route of option("--taste-routes", "/").split(",")) {
            log(paint("2", `… Taste checker on ${route} (2–3 min)`));
            const res = spawnSync(
              process.execPath,
              [script, `${base}${route}`, "--quick", "--widths", "1440,390", "--json", "--profile", profile],
              {
                encoding: "utf8",
                timeout: 600_000,
                maxBuffer: 64 * 1024 * 1024,
              },
            );
            try {
              const j = JSON.parse(res.stdout);
              const checks = {};
              for (const w of j.widths ?? [])
                for (const f of w.findings ?? [])
                  if (f.sev === "FAIL") checks[f.check] = (checks[f.check] ?? 0) + 1;
              const top = Object.entries(checks)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 8)
                .map(([k, n]) => `${k} ×${n}`)
                .join(", ");
              add(
                j.counts?.FAIL ? "warn" : "ok",
                "taste",
                `${route}: ${j.counts?.FAIL ?? 0} FAIL / ${j.counts?.WARN ?? 0} WARN (advisory)${top ? ` · ${top}` : ""}`,
                j.out ? `crops: ${j.out}` : undefined,
              );
            } catch {
              add(
                "warn",
                "taste",
                `${route}: Taste checker gave no JSON (exit ${res.status}). ${String(res.stderr).trim().split("\n").slice(-2).join(" ")}`,
              );
            }
          }
        }
      }
    } finally {
      server?.kill();
    }
  }
}

// ---------------------------------------------------------------- report
for (const w of usedWaivers)
  add("info", "waivers", `Waived ${w.rule}${w.routes ? ` on ${w.routes.join(", ")}` : ""}: ${w.reason}`);
const errors = results.filter((r) => r.level === "error").length;
const warnings = results.filter((r) => r.level === "warn").length;

if (JSON_OUT) {
  console.log(JSON.stringify({ demo: DEMO, release: RELEASE, errors, warnings, results }, null, 2));
} else {
  const icon = {
    ok: paint("32", "✔"),
    info: paint("34", "•"),
    warn: paint("33", "!"),
    error: paint("31", "✖"),
  };
  log(
    paint(
      "1",
      `\nDesign gate${DEMO ? " (factory demo: findings are warnings)" : ""}${RELEASE ? " (release)" : ""}`,
    ),
  );
  for (const r of results) {
    log(`${icon[r.level]} ${r.message}`);
    if (r.detail && r.level !== "ok")
      log(
        paint(
          "2",
          r.detail
            .split("\n")
            .map((l) => `    ${l}`)
            .join("\n"),
        ),
      );
  }
  log(
    errors
      ? `${icon.error} ${errors} error(s), ${warnings} warning(s)`
      : `${icon.ok} Design gate passed (${warnings} warning(s))`,
  );
  if (errors || warnings)
    log(paint("2", "  Rules and fixes: docs/ANTI-SLOP.md · waivers: factory/design-gate.config.json"));
}
process.exit(errors ? 1 : 0);
