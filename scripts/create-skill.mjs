#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [name, resources] = process.argv.slice(2);

if (!name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 63) {
  console.error("Usage: npm run create -- <skill-name> [scripts,references,assets]");
  process.exit(1);
}

if (resources) {
  const allowed = new Set(["scripts", "references", "assets"]);
  const invalid = resources.split(",").some((item) => !allowed.has(item));
  if (invalid) {
    console.error("Resources may only contain scripts,references,assets.");
    process.exit(1);
  }
}

const codexHome = process.env.CODEX_HOME || path.join(homedir(), ".codex");
const initializer = path.join(
  codexHome,
  "skills/.system/skill-creator/scripts/init_skill.py",
);
const skillsDirectory = fileURLToPath(new URL("../skills", import.meta.url));
const args = [initializer, name, "--path", skillsDirectory];

if (resources) args.push("--resources", resources);

const result = spawnSync("python3", args, { stdio: "inherit" });
if (result.error) console.error(result.error.message);
process.exit(result.status ?? 1);
