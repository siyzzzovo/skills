#!/usr/bin/env node

import { appendFileSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, posix, resolve } from "node:path";
import { tmpdir } from "node:os";
import { execFileSync } from "node:child_process";

const [sourceArgument, configArgument] = process.argv.slice(2);

if (!sourceArgument || !configArgument) {
  console.error(
    "Usage: node scripts/check-upstream-skills.mjs <upstream-repo> <config-file>",
  );
  process.exit(2);
}

const sourceDirectory = resolve(sourceArgument);
const configPath = resolve(configArgument);
const config = JSON.parse(readFileSync(configPath, "utf8"));
const ignoredPathPatterns = (
  config.source.ignoredPathPatterns ?? []
).map((pattern) => new RegExp(pattern));

function git(...arguments_) {
  return execFileSync("git", ["-C", sourceDirectory, ...arguments_], {
    encoding: "utf8",
    maxBuffer: 20 * 1024 * 1024,
  }).trim();
}

function readSkillName(skillFile) {
  const contents = git("show", `HEAD:${skillFile}`);
  const frontmatter = contents.match(
    /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/,
  );

  if (!frontmatter) {
    return null;
  }

  const nameLine = frontmatter[1]
    .split(/\r?\n/)
    .find((line) => /^\s*name\s*:/.test(line));

  if (!nameLine) {
    return null;
  }

  let value = nameLine.replace(/^\s*name\s*:\s*/, "").trim();

  if (
    (value.startsWith('"') && value.endsWith('"')) ||
    (value.startsWith("'") && value.endsWith("'"))
  ) {
    value = value.slice(1, -1);
  }

  return value;
}

function treeSha(directory) {
  if (directory === ".") {
    return git("rev-parse", "HEAD^{tree}");
  }

  return git("rev-parse", `HEAD:${directory}`);
}

const currentCommit = git("rev-parse", "HEAD");

const skillFiles = git("ls-tree", "-r", "--name-only", "HEAD")
  .split(/\r?\n/)
  .filter(
    (file) => file === "SKILL.md" || file.endsWith("/SKILL.md"),
  );

const discoveredSkills = skillFiles
  .map((skillFile) => ({
    name: readSkillName(skillFile),
    directory: posix.dirname(skillFile),
  }))
  .filter((skill) => skill.name)
  .filter(
    (skill) =>
      !ignoredPathPatterns.some((pattern) =>
        pattern.test(skill.directory),
      ),
  );

const results = config.skills.map((baseline) => {
  const namedMatches = discoveredSkills.filter(
    (skill) => skill.name === baseline.name,
  );

  const exactPathMatch = namedMatches.find(
    (skill) => skill.directory === baseline.pathHint,
  );

  const matches = exactPathMatch
    ? [exactPathMatch]
    : namedMatches;

  if (matches.length === 0) {
    return {
      name: baseline.name,
      status: "missing-or-renamed",
      baselinePath: baseline.pathHint,
      currentPath: null,
      baselineTreeSha: baseline.treeSha,
      currentTreeSha: null,
    };
  }

  if (matches.length > 1) {
    return {
      name: baseline.name,
      status: "ambiguous",
      baselinePath: baseline.pathHint,
      currentPath: matches.map((match) => match.directory).join(", "),
      baselineTreeSha: baseline.treeSha,
      currentTreeSha: null,
    };
  }

  const match = matches[0];
  const currentTreeSha = treeSha(match.directory);
  const pathChanged = match.directory !== baseline.pathHint;
  const contentsChanged = currentTreeSha !== baseline.treeSha;

  let status = "unchanged";

  if (pathChanged && contentsChanged) {
    status = "moved-and-modified";
  } else if (pathChanged) {
    status = "moved";
  } else if (contentsChanged) {
    status = "modified";
  }

  return {
    name: baseline.name,
    status,
    baselinePath: baseline.pathHint,
    currentPath: match.directory,
    baselineTreeSha: baseline.treeSha,
    currentTreeSha,
  };
});

const changed = results.some((result) => result.status !== "unchanged");

function markdown(value) {
  return String(value ?? "—").replaceAll("|", "\\|");
}

const reportLines = [
  "# ECC upstream skill check",
  "",
  `- Repository: \`${config.source.repo}\``,
  `- Baseline commit: \`${config.source.resolvedAtCommit}\``,
  `- Current commit: \`${currentCommit}\``,
  "",
  "| Skill | Status | Baseline path | Current path | Baseline tree | Current tree |",
  "|---|---|---|---|---|---|",
  ...results.map(
    (result) =>
      `| ${markdown(result.name)} | ${markdown(result.status)} | ` +
      `${markdown(result.baselinePath)} | ${markdown(result.currentPath)} | ` +
      `${markdown(result.baselineTreeSha)} | ${markdown(result.currentTreeSha)} |`,
  ),
  "",
];

const reportPath = join(
  tmpdir(),
  `ecc-skill-report-${process.pid}.md`,
);

writeFileSync(reportPath, reportLines.join("\n"), "utf8");

if (process.env.GITHUB_OUTPUT) {
  appendFileSync(
    process.env.GITHUB_OUTPUT,
    `changed=${changed}\nreport=${reportPath}\n`,
    "utf8",
  );
}

console.log(
  JSON.stringify(
    {
      changed,
      currentCommit,
      reportPath,
      results,
    },
    null,
    2,
  ),
);
