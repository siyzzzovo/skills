---
name: code-tour
description: "Create persona-targeted CodeTour `.tour` walkthroughs with verified file, line, selection, or pattern anchors. Use for onboarding tours, architecture walkthroughs, PR tours, failure-path tours, or reusable explanations of a subsystem."
---

# Code Tour

Create a guided CodeTour artifact that tells a coherent story through real code. Write only `.tours/*.tour`; do not modify source code as part of this skill.

Use a tour when the user wants a reusable walkthrough. For a one-off explanation, answer directly. For broad repository orientation without a `.tour` artifact, use `codebase-onboarding`.

## Discover the path

Read repository instructions, the relevant README, entry points, configuration, and the files involved in the requested feature or change. Understand the path before writing tour steps.

Infer the reader and scale the depth:

| Request | Persona | Typical steps |
| --- | --- | --- |
| New maintainer onboarding | `new-joiner` | 9-13 |
| Quick orientation | `vibecoder` | 5-8 |
| Architecture walkthrough | `architect` | 12-18 |
| PR review | `pr-reviewer` | 7-11 |
| Root-cause or failure path | `rca-investigator` | 7-11 |
| Feature explanation | `feature-explainer` | 7-11 |

Scope monorepo tours to the relevant packages. Prefer a short useful path over an inventory of directories.

## Verify every anchor

Before adding a step:

- confirm the file or directory exists;
- confirm line numbers and selections are in range;
- verify the exact block a selection describes;
- prefer a stable pattern anchor when exact lines are likely to drift;
- never invent an anchor from memory or a framework convention.

## Write the tour

Use a deterministic path:

```text
.tours/<persona>-<focus>.tour
```

Use the smallest suitable step type:

```json
{ "directory": "src/services", "title": "Service layer", "description": "Core orchestration begins here." }
```

```json
{ "file": "src/server.ts", "line": 12, "title": "Application entry", "description": "The server wires middleware before routes." }
```

```json
{
  "file": "src/core/pipeline.ts",
  "selection": {
    "start": { "line": 15, "character": 0 },
    "end": { "line": 34, "character": 0 }
  },
  "title": "Request pipeline",
  "description": "This block connects validation to domain execution."
}
```

```json
{ "file": "src/app.ts", "pattern": "export default class App", "title": "Application shell" }
```

URI steps may link to a PR, issue, or relevant documentation. Content-only steps are suitable for a closing next step, but the first step must anchor to code or a directory.

## Handle `ref` carefully

`ref` makes CodeTour open files from a Git revision rather than necessarily from disk.

- For a PR tour, use the PR branch, never the base branch when the PR adds files.
- For onboarding or architecture tours, use the reader's branch or omit `ref`.
- When uncertain, omit `ref` and let CodeTour use the working tree.

If `ref` is set, verify that every referenced file exists at that revision.

## Tell a story

Use this narrative shape unless the request needs another:

1. orientation;
2. module map;
3. core execution path;
4. edge case, trust boundary, or gotcha;
5. what the reader can now do next.

Each description should cover what the reader is seeing, how it works, why it matters for this reader, and the non-obvious detail worth noticing. Keep descriptions compact and concrete.

## Validate before finishing

- The file is valid CodeTour JSON.
- Every path and anchor resolves.
- The first step is anchored.
- Any `ref` contains every referenced file.
- The sequence forms a dependency-aware narrative rather than a flat list.
- The number and depth of steps match the reader.

Adapted for Codex from ECC's `code-tour` skill. See the repository's third-party notices.
