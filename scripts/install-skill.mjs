#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { access, cp, mkdir } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const [name, targetFlag, targetValue] = process.argv.slice(2);

if (!name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name) || name.length > 63) {
  console.error("Usage: npm run install -- <skill-name> [--target <directory>]");
  process.exit(1);
}
if (targetFlag && (targetFlag !== "--target" || !targetValue)) {
  console.error("Usage: npm run install -- <skill-name> [--target <directory>]");
  process.exit(1);
}

const codexHome = process.env.CODEX_HOME || path.join(homedir(), ".codex");
const validator = path.join(
  codexHome,
  "skills/.system/skill-creator/scripts/quick_validate.py",
);
const source = fileURLToPath(new URL(`../skills/${name}`, import.meta.url));
const targetDirectory = path.resolve(targetValue || path.join(codexHome, "skills"));
const destination = path.join(targetDirectory, name);

try {
  await access(source);
} catch {
  console.error(`Skill does not exist: ${source}`);
  process.exit(1);
}

const validation = spawnSync("python3", [validator, source], { stdio: "inherit" });
if (validation.status !== 0) process.exit(validation.status ?? 1);

try {
  await access(destination);
  console.error(`Install target already exists: ${destination}`);
  process.exit(1);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

await mkdir(targetDirectory, { recursive: true });
await cp(source, destination, { recursive: true, force: false, errorOnExist: true });
console.log(`Installed ${name} to ${destination}.`);
