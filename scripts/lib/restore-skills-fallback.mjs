#!/usr/bin/env node
/**
 * Fallback for `npx skills install --frozen-lockfile`: restore any third-party skill from
 * skills-lock.json that is still missing in .agents/skills/.
 *
 * Why: the skills CLI clones some repositories with `git clone --branch <commit>`, which git
 * rejects for a commit hash ("Remote branch <sha> not found"). Seen with Leonxlnx/taste-skill
 * (a large repo), while smaller repos restore fine. GitHub does allow fetching a commit by
 * hash, so this script does `git fetch --depth 1 origin <commit>` and copies the skill folder
 * (the directory of `skillPath`) to .agents/skills/<name>, exactly as pinned.
 * It then links the restored skills into .claude/skills (scripts/lib/link-skills.mjs --names).
 *
 * Usage: node scripts/lib/restore-skills-fallback.mjs     (exit 1 if a skill is still missing)
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const root = process.cwd();
const lockFile = path.join(root, "skills-lock.json");
if (!fs.existsSync(lockFile)) process.exit(0);
const lock = JSON.parse(fs.readFileSync(lockFile, "utf8"));
const skills = Object.entries(lock.skills ?? {});

const missing = skills.filter(([name]) => !fs.existsSync(path.join(root, ".agents", "skills", name, "SKILL.md")));
if (missing.length === 0) process.exit(0);

const git = (cwd, ...args) =>
  spawnSync("git", args, { cwd, encoding: "utf8", env: { ...process.env, GIT_TERMINAL_PROMPT: "0" } });

let failed = 0;
const restored = [];
for (const [name, entry] of missing) {
  if (entry.sourceType !== "github" || !entry.commit || !entry.skillPath) {
    console.log(`✖ ${name}: no github source/commit/skillPath in skills-lock.json`);
    failed++;
    continue;
  }
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "factory-skill-"));
  try {
    const steps = [
      ["init", "-q"],
      ["remote", "add", "origin", `https://github.com/${entry.source}.git`],
      ["fetch", "-q", "--depth", "1", "origin", entry.commit],
      ["checkout", "-q", "FETCH_HEAD"],
    ];
    let error = "";
    for (const step of steps) {
      const res = git(tmp, ...step);
      if (res.status !== 0) {
        error = (res.stderr || res.stdout || "").trim().split("\n").pop();
        break;
      }
    }
    const skillDir = path.join(tmp, path.dirname(entry.skillPath));
    if (error || !fs.existsSync(path.join(skillDir, "SKILL.md"))) {
      console.log(`✖ ${name}: could not fetch ${entry.source}@${entry.commit.slice(0, 7)} (${error || "SKILL.md not found"})`);
      failed++;
      continue;
    }
    const dest = path.join(root, ".agents", "skills", name);
    fs.rmSync(dest, { recursive: true, force: true });
    fs.cpSync(skillDir, dest, { recursive: true, filter: (src) => path.basename(src) !== ".git" });
    console.log(`✔ restored ${name} from ${entry.source}@${entry.commit.slice(0, 7)} (fallback)`);
    restored.push(name);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

if (restored.length) {
  const res = spawnSync(process.execPath, [path.join(root, "scripts", "lib", "link-skills.mjs"), "--names", restored.join(",")], {
    stdio: "inherit",
  });
  if (res.status !== 0) failed++;
}
process.exit(failed ? 1 : 0);
