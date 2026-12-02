#!/usr/bin/env node
/**
 * Expose factory-authored skills (committed in .agents/skills/<name>) to agents
 * that do not read .agents/skills natively — currently Claude Code (.claude/skills).
 *
 * - Creates a directory link (junction on Windows, relative symlink elsewhere).
 * - Falls back to a copy when links are not permitted.
 * - Never overwrites an existing entry that is not a link to our skill: it is
 *   reported and skipped, so personal/other skills are preserved.
 *
 * Usage: node scripts/lib/link-skills.mjs [--check] [--names a,b]   (default: the factory skills)
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const manifest = JSON.parse(fs.readFileSync(path.join(root, "factory", "skills.manifest.json"), "utf8"));
const check = process.argv.includes("--check");
const namesFlag = process.argv.indexOf("--names");
const names = namesFlag > -1 ? process.argv[namesFlag + 1].split(",").filter(Boolean) : manifest.factory;
const targets = [path.join(root, ".claude", "skills")];

let problems = 0;

for (const targetDir of targets) {
  if (!check) fs.mkdirSync(targetDir, { recursive: true });
  for (const name of names) {
    const source = path.join(root, ".agents", "skills", name);
    const dest = path.join(targetDir, name);
    const rel = path.relative(root, dest);

    if (!fs.existsSync(path.join(source, "SKILL.md"))) {
      console.log(`✖ missing source skill .agents/skills/${name}/SKILL.md`);
      problems++;
      continue;
    }

    let stat = null;
    try {
      stat = fs.lstatSync(dest);
    } catch {
      /* does not exist */
    }

    if (stat) {
      const isOurs = (() => {
        try {
          return fs.realpathSync(dest) === fs.realpathSync(source);
        } catch {
          return false;
        }
      })();
      const isCopy = !stat.isSymbolicLink() && fs.existsSync(path.join(dest, ".factory-copy"));
      if (isOurs) {
        if (check) console.log(`✔ ${rel} → .agents/skills/${name}`);
        continue;
      }
      if (isCopy) {
        if (check) {
          console.log(`✔ ${rel} (copy)`);
          continue;
        }
        fs.rmSync(dest, { recursive: true, force: true }); // refresh our own copy
      } else {
        console.log(`! ${rel} exists and is not managed by the factory — left untouched`);
        problems++;
        continue;
      }
    } else if (check) {
      console.log(`✖ ${rel} not linked (run scripts/setup.sh)`);
      problems++;
      continue;
    }

    try {
      if (process.platform === "win32") fs.symlinkSync(source, dest, "junction");
      else fs.symlinkSync(path.relative(targetDir, source), dest, "dir");
      console.log(`✔ linked ${rel}`);
    } catch {
      fs.cpSync(source, dest, { recursive: true });
      fs.writeFileSync(
        path.join(dest, ".factory-copy"),
        "Copied by scripts/lib/link-skills.mjs; re-run setup to refresh.\n",
      );
      console.log(`✔ copied ${rel} (links not permitted)`);
    }
  }
}

process.exit(problems > 0 ? 1 : 0);
