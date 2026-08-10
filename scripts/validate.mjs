#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { readdir } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const codexHome = process.env.CODEX_HOME || path.join(homedir(), ".codex");
const validator = path.join(
  codexHome,
  "skills/.system/skill-creator/scripts/quick_validate.py",
);
const skillsDirectory = fileURLToPath(new URL("../skills", import.meta.url));
const entries = await readdir(skillsDirectory, { withFileTypes: true });
const skills = entries.filter((entry) => entry.isDirectory() && !entry.name.startsWith("."));

if (skills.length === 0) {
  console.log("No Skills to validate.");
  process.exit(0);
}

let failed = false;
for (const skill of skills) {
  const result = spawnSync("python3", [validator, path.join(skillsDirectory, skill.name)], {
    stdio: "inherit",
  });
  if (result.status !== 0) failed = true;
}

process.exit(failed ? 1 : 0);
