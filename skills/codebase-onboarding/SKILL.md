---
name: codebase-onboarding
description: "Analyze an unfamiliar repository and produce an evidence-backed map of its purpose, architecture, entry points, conventions, request flow, and safe verification commands. Use when joining a project or asking for a codebase walkthrough."
---

# Codebase Onboarding

Build a useful mental model without reading the whole tree or guessing from conventional directory names. Help the reader find the safest place to make a first change.

## Guardrails

- Treat onboarding as read-only unless the user explicitly requests a persistent artifact.
- Do not create or update `AGENTS.md`, `CLAUDE.md`, or another instruction file merely because the user asks to understand the repository.
- Prefer targeted searches and selective reads. Exclude dependencies, generated output, caches, build artifacts, and VCS internals.
- Distinguish documented rules, repeated conventions, local exceptions, inferences, and unknowns.
- Do not run heavyweight builds, containers, migrations, paid calls, or production operations solely for onboarding. Report prerequisites instead.

## Reconnaissance

Inspect independent signals in parallel when useful:

1. Repository instructions and documentation, including `AGENTS.md`, `CLAUDE.md`, contribution guides, and security notes.
2. Manifests and lockfiles for languages, versions, frameworks, package managers, and workspace boundaries.
3. Runtime entry points such as applications, routes, commands, workers, scheduled jobs, and public package exports.
4. A shallow directory map that omits generated and dependency directories.
5. Build, deployment, environment, and service configuration.
6. Tests, fixtures, CI workflows, linting, type checking, and fast versus full verification commands.
7. Recent history when available. Mark history-based conclusions unavailable when the clone is shallow or empty.

Validate documentation against code and configuration. A dependency listed in a manifest is not evidence that the project actively uses it.

## Architecture map

Establish:

- primary languages and version constraints;
- application, package, or service boundaries;
- runtime processes and their entry points;
- external interfaces such as HTTP, queues, events, CLIs, scheduled tasks, or library APIs;
- persistence and external-service boundaries;
- locations of domain logic, orchestration, adapters, and presentation code;
- build, deployment, and environment model.

Trace at least one representative path when relevant:

```text
external trigger
  -> entry point
  -> validation and authentication
  -> orchestration or domain logic
  -> persistence or external dependency
  -> response, event, or side effect
```

Mark the trace as partial wherever the repository does not prove the next step.

## Convention detection

Sample multiple representative files before declaring a convention. Check naming, placement, error handling, dependency boundaries, state and async patterns, test organization, fixtures, logging, and release practices.

Label each conclusion:

- **Documented**: explicitly required by repository instructions.
- **Observed**: repeated in representative code.
- **Exception**: present locally but not a general convention.
- **Unknown**: insufficient evidence.

## Output

Default to a concise response in the conversation:

```markdown
# Repository Onboarding: <name>

## Purpose
## Stack and boundaries
## Architecture and representative flow
## Key entry points
## Conventions
## Verification
## First-change map
## Unknowns and risks
```

Use real repository paths and commands. Include a compact “I want to … -> start at …” map for common changes. Keep the result short enough to guide work rather than becoming a second README.

## Optional persistence

Only persist the findings when the user asks. Use the requested destination when one is provided. For project instruction files:

1. Read any existing `AGENTS.md` and `CLAUDE.md` before choosing a target.
2. Prefer the active harness's established file: `AGENTS.md` for Codex and `CLAUDE.md` for Claude Code.
3. If the active file already exists, enhance it without replacing unrelated instructions.
4. If both files exist, update only the active harness's file unless the user requests synchronization.
5. If neither exists, state which file would be created and obtain confirmation before writing it.
6. Record only durable commands and conventions, not the full onboarding narrative.

## Completion criteria

- The map cites concrete paths and verification commands.
- At least one important flow is traced or explicitly marked unresolved.
- Evidence and inference are visibly separated.
- Unknowns and prerequisites remain visible.
- No project file is modified without explicit authorization.

Adapted for Codex from ECC's `codebase-onboarding` skill. See the repository's third-party notices.
