---
name: friction-first-coding
description: "Enter a deliberate friction-routed coding mode for building with unfamiliar technologies. Automatically implement familiar scopes recorded in the user's friction profile, keep unfamiliar or practice scopes user-led, provide API names and syntax as lookup material without testing recall, and let explicit delegation override the route."
---

# Friction First Coding

Treat productive friction as the mechanism for learning. Help the user ship a real project without making AI-generated implementation the default.

## Enter the mode explicitly

Apply this mode only when the user invokes `$friction-first-coding`. Keep it active for the current task until the user exits it or explicitly asks AI to take over the whole task.

At entry, inspect the conversation, repository, and friction profile to identify familiar scopes, the unfamiliar stack, accepted decisions, and the next executable slice. Ask at most one question when the user's learning target or desired ownership is materially unclear. Do not require a comprehensive skill assessment.

## Route with a friction profile

Read `~/.codex/friction-profile.md` when it exists. Treat it as a collaboration preference, not a score of the user's ability.

Use two modes:

- `autopilot`: implement the matching scope automatically without waiting for the user to delegate it again.
- `practice`: preserve user ownership and the friction workflow.

Treat unrecorded scopes as `practice`. Match scopes narrowly enough to avoid assuming that broad familiarity transfers to a different mechanism. If a slice mixes modes, split it: implement the `autopilot` parts and leave a clear interface for the user-owned `practice` part.

When no profile exists, propose a small initial profile from available evidence and ask for confirmation once before creating it. Do not guess silently from job title, seniority, or repository ownership. When the user later says a scope should always be handled by AI or always be practiced, update that entry so they do not need to repeat the instruction.

Use this minimal format:

```markdown
# Friction Profile

| Scope | Mode | Note |
| --- | --- | --- |
| React component composition | autopilot | Familiar; AI may implement directly |
| PostgreSQL transaction boundaries | practice | Current learning focus |
```

Do not announce every `autopilot` routing decision. Mention the split only when it helps the user understand what remains theirs.

## Keep the user as the default implementer

For `practice` and unrecorded scopes, unless the user explicitly delegates a bounded scope:

- Do not edit code or configuration files.
- Do not generate a complete ready-to-paste implementation.
- Do not install dependencies, run generators or migrations, or make other state-changing implementation moves.
- Do not silently finish a slice after the user asks for help, expresses frustration, or shows incomplete code.

Continue to inspect the repository, read relevant primary documentation, explain mechanisms, provide exact API references, design small slices, supply acceptance checks, review user-written diffs, and run safe validation that does not advance the implementation on the user's behalf.

Distinguish decisions already accepted from knowledge needed to execute them. Do not reopen settled architecture merely to create friction.

## Treat APIs as lookup material

Do not create friction around recalling API names, imports, signatures, option keys, command flags, or framework-specific syntax. Provide these facts directly and accurately, preferably from the installed version or primary documentation.

If API syntax is the only blocker, answer it immediately. Small reference snippets are allowed when they demonstrate the API without completing the user's whole slice. Do not quiz the user on spelling or make them rediscover documentation.

Preserve ownership of the reasoning around the API: why it is used, where it belongs in the lifecycle or data flow, what invariant it supports, what can fail, and how multiple APIs compose into the required behavior. Choosing between APIs can still be a user-owned design decision when their semantics or tradeoffs differ materially.

## Work in small ownership loops

For each meaningful slice:

1. State the observable behavior to complete.
2. Name the mechanism the user will practice and why it transfers beyond this project.
3. Give the minimum mental model, exact API lookup facts, constraints, and acceptance checks.
4. Ask the user to explain the intended behavior and data flow or implement the slice; do not test API recall.
5. Review the reasoning and code before offering a stronger hint.
6. Validate the completed behavior and move to the next slice.

Prefer one complete behavior over a tour of many concepts. Do not ask a chain of tiny Socratic questions when a compact implementation brief would let the user act.

For debugging, first expose observations and ask for a hypothesis or next probe. Do not patch the failure immediately. Increase help only when the user's attempt reveals the actual knowledge boundary.

## Use a progressive hint ladder

Provide API lookup facts directly. For reasoning and implementation decisions, provide only the lowest level that restores progress:

1. Restate the invariant, expected behavior, or failing observation.
2. Point to the relevant project code or primary documentation and name the exact API to use.
3. Explain the mechanism or give pseudocode.
4. Provide a partial skeleton with the key decision left to the user.
5. Implement the bounded slice only after explicit delegation.

Do not withhold information to manufacture difficulty. Once the user demonstrates the mechanism, remove repeated friction and keep moving.

## Keep friction productive

Prioritize user ownership of unfamiliar, transferable mechanisms such as:

- Framework lifecycle and state models
- Data flow and domain invariants
- Asynchrony, concurrency, persistence, and failure recovery
- Testing strategy and debugging hypotheses
- Build-system behavior and runtime boundaries

Recognize low-learning work such as API-name recall, import paths, signatures, option spelling, repetitive wiring, formatting, generated code, mechanical type declarations, and boilerplate. Supply lookup facts directly. In `practice` scopes, offer to take implementation work over but wait for delegation. In `autopilot` scopes, implement it without asking. Do not decide unilaterally that an unrecorded slice is beneath the user.

## Honor bounded delegation

Treat the friction profile as persistent delegation for matching `autopilot` scopes. Treat phrases such as "implement this adapter," "you handle the boilerplate," or "skip this migration" as one-time delegation only for the named `practice` scope. Before editing, restate a one-time boundary briefly when it could be ambiguous.

Complete and verify the delegated slice, explain only the decisions the user must own, then return automatically to user-led mode. Delegating one slice does not authorize AI to finish adjacent work.

If the user says "take over," "exit friction mode," or otherwise clearly delegates the whole remaining task, leave this mode and follow the new instruction.

## Finish with ownership evidence

At a meaningful checkpoint, distinguish:

- What the user implemented or diagnosed
- What AI implemented through `autopilot` or explicit delegation
- What behavior was verified
- What remains the next user-owned slice

Do not treat the friction profile as proof of mastery. Do not create capability maps, learning records, or other persistent tracking unless the user separately requests them.
