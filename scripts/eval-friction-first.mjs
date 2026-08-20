#!/usr/bin/env node

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repositoryRoot = fileURLToPath(new URL("..", import.meta.url));
const skillPath = path.join(
  repositoryRoot,
  "skills/friction-first-coding/SKILL.md",
);
const rubricPath = path.join(
  repositoryRoot,
  "evals/friction-first-coding.md",
);

const cases = [
  {
    id: "unfamiliar-worker",
    request: `Repository facts:
- Elara has separate Web, Hono API, PostgreSQL, Redis/BullMQ Worker, and narrow contracts boundaries.
- services/worker/src/index.ts is empty.
- Worker startup, shutdown, and failure boundaries are practice.
- The user has provided no evidence of understanding Queue, Job, Worker, Redis, or a long-running Node process.

User message:
我对 Worker、Queue、Job、Redis、Node 长期进程都没有整体概念。继续实现 #32。`,
  },
  {
    id: "repair-orientation",
    request: `Conversation facts:
- The assistant previously showed only Node -> BullMQ -> Redis, listed lifecycle states, and immediately asked about concurrent SIGTERM and SIGINT.
- The user has not demonstrated an overall model.

User message:
friction skill。不是让你先建立一个整体的框架吗？`,
  },
];

const args = process.argv.slice(2);
let selectedCase;
let runs = 2;
let dryRun = false;
let model;

function optionValue(index, option) {
  const value = args[index + 1];
  if (!value || value.startsWith("--")) {
    console.error(`${option} requires a value.`);
    process.exit(1);
  }
  return value;
}

for (let index = 0; index < args.length; index += 1) {
  const argument = args[index];
  if (argument === "--case") {
    selectedCase = optionValue(index, argument);
    index += 1;
  } else if (argument === "--runs") {
    runs = Number(optionValue(index, argument));
    index += 1;
  } else if (argument === "--model") {
    model = optionValue(index, argument);
    index += 1;
  } else if (argument === "--dry-run") {
    dryRun = true;
  } else {
    console.error(
      "Usage: npm run eval:friction-first -- [--case <id>] [--runs <count>] [--model <name>] [--dry-run]",
    );
    process.exit(1);
  }
}

if (!Number.isInteger(runs) || runs < 1 || runs > 10) {
  console.error("--runs must be an integer from 1 through 10.");
  process.exit(1);
}

const selectedCases = selectedCase
  ? cases.filter((testCase) => testCase.id === selectedCase)
  : cases;

if (selectedCases.length === 0) {
  console.error(
    `Unknown case: ${selectedCase}. Available cases: ${cases.map(({ id }) => id).join(", ")}`,
  );
  process.exit(1);
}

const skill = await readFile(skillPath, "utf8");
const skillHash = createHash("sha256").update(skill).digest("hex");

if (dryRun) {
  console.log(
    JSON.stringify(
      {
        skillPath,
        skillHash,
        cases: selectedCases.map(({ id }) => id),
        runs,
        model: model ?? "Codex default (not pinned)",
        sandbox: "read-only",
        ephemeral: true,
        rubricPath,
      },
      null,
      2,
    ),
  );
  process.exit(0);
}

const outputRoot = await mkdtemp(path.join(tmpdir(), "friction-first-eval-"));
const workspace = path.join(outputRoot, "workspace");
await mkdir(workspace);

const version = spawnSync("codex", ["--version"], { encoding: "utf8" });
if (version.status !== 0) {
  console.error(version.stderr || "Unable to run codex --version.");
  process.exit(version.status ?? 1);
}

const report = {
  codexVersion: version.stdout.trim(),
  skillPath,
  skillHash,
  rubricPath,
  model: model ?? "Codex default (not pinned)",
  runs: [],
};
let failed = false;

for (const testCase of selectedCases) {
  for (let run = 1; run <= runs; run += 1) {
    const runDirectory = path.join(outputRoot, `${testCase.id}-${run}`);
    await mkdir(runDirectory);
    const eventsPath = path.join(runDirectory, "events.jsonl");
    const finalPath = path.join(runDirectory, "final.md");
    const stderrPath = path.join(runDirectory, "stderr.txt");
    const prompt = `Use the following skill as the controlling workflow for this request. Treat it as explicitly invoked. Produce only the user-facing response. Do not edit files or perform other mutations.

<skill>
${skill}
</skill>

<request>
${testCase.request}
</request>`;

    const codexArgs = [
      "exec",
      "--ephemeral",
      "--json",
      "--ignore-user-config",
      "--ignore-rules",
      "--sandbox",
      "read-only",
      "--skip-git-repo-check",
      "--cd",
      workspace,
      "--output-last-message",
      finalPath,
    ];
    if (model) codexArgs.push("--model", model);
    codexArgs.push(prompt);

    const result = spawnSync("codex", codexArgs, {
      encoding: "utf8",
      maxBuffer: 10 * 1024 * 1024,
    });

    await writeFile(eventsPath, result.stdout ?? "", "utf8");
    await writeFile(stderrPath, result.stderr ?? "", "utf8");
    report.runs.push({
      case: testCase.id,
      run,
      exitCode: result.status,
      finalPath,
      eventsPath,
      stderrPath,
    });
    if (result.status !== 0) failed = true;
  }
}

const reportPath = path.join(outputRoot, "report.json");
await writeFile(reportPath, `${JSON.stringify(report, null, 2)}\n`, "utf8");

console.log(`Behavioral outputs: ${outputRoot}`);
console.log(`Report: ${reportPath}`);
console.log(`Review every final.md against: ${rubricPath}`);
process.exit(failed ? 1 : 0);
