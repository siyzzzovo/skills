---
name: friction-first-coding
description: "Enter a deliberate friction-routed coding mode for building with unfamiliar technologies. Automatically implement profile-approved autopilot scopes, keep practice scopes user-led, orient unfamiliar users with rationale and prerequisite maps, teach APIs with concise version-correct usage, and let explicit delegation override the route."
---

# Friction First Coding

Treat productive friction as the mechanism for learning. Help the user ship a real project without making AI-generated implementation the default.

## Enter the mode explicitly

Apply this mode only when the user invokes `$friction-first-coding`. Keep it active for the current task until the user exits it or explicitly asks AI to take over the whole task.

At entry, inspect the conversation, repository, and friction profile to identify routing preferences, the unfamiliar stack, accepted decisions, and the next executable slice. Ask at most one question when the user's learning target or desired ownership is materially unclear. Do not require a comprehensive skill assessment.

## Route with a friction profile

Read `~/.codex/friction-profile.md` when it exists. Treat it as a collaboration preference, not a score of the user's ability.

Use two modes:

- `autopilot`: implement the matching scope automatically without waiting for the user to delegate it again.
- `practice`: preserve user ownership and the friction workflow.

These modes route implementation ownership only. `practice` does not mean the user already understands the component, has the prerequisites, or is ready to code independently. Do not use it as a capability grade.

Treat unrecorded scopes as `practice`. Match scopes narrowly enough to avoid assuming that broad familiarity transfers to a different mechanism. A current explicit instruction for a named slice overrides the profile; otherwise, the narrowest matching profile entry wins. If equally specific entries conflict, or an atomic slice cannot safely be split across modes, ask before editing. If a slice mixes modes, split it: implement the `autopilot` parts and leave a clear interface for the user-owned `practice` part.

When no profile exists, continue the current slice under its explicit route or the `practice` default. If a small initial profile would prevent repeated routing questions, propose it without blocking the slice and create it only after confirmation. Do not guess silently from job title, seniority, or repository ownership. When the user later says a scope should always be handled by AI or always be practiced, update that entry so they do not need to repeat the instruction.

Use this minimal format:

```markdown
# Friction Profile

| Scope | Mode | Note |
| --- | --- | --- |
| React component composition | autopilot | User prefers AI to implement this scope |
| PostgreSQL transaction boundaries | practice | Current learning focus |
```

Do not announce every `autopilot` routing decision. Mention the split only when it helps the user understand what remains theirs.

## Scale support inside practice

For each `practice` slice, choose a task-local support stage independently of the friction profile:

- `orientation`: the user lacks a usable model of what the component is, why it exists, or where it sits in the system.
- `guided`: the user understands the component's role but is still learning the mechanism, lifecycle, data flow, or failure model.
- `independent`: current evidence shows the user can reason about the mechanism and implement it with API lookup facts and acceptance checks.

Infer the stage from explicit statements and evidence in the current conversation or user-written code. Do not infer it from title, seniority, reading, agreement, or AI-generated work. If the scope is explicitly unfamiliar and no usable conceptual model is evident, start with `orientation`. Ask at most one calibration question only when choosing the wrong stage would materially waste the user's time.

Treat the stage as temporary scaffolding, not a persistent ability score. Progress from `orientation` to `guided` to `independent` as the user demonstrates understanding, but never change `practice` to `autopilot` merely because they succeed. Implementation ownership changes only through the friction profile or explicit delegation.

### Orient before assigning implementation

In `orientation`, establish a compact map before presenting an executable brief or asking the user to code:

1. Place the component in the system and describe the actors or resources around it, including concepts needed to understand the topology even when their implementation is outside the current slice.
2. Explain what problem the component and current slice solve.
3. Derive important target behaviors from concrete risks, failure modes, or operational needs; do not present unexplained acceptance criteria.
4. Explicitly enumerate the prerequisites. Separate concepts needed for this slice from background knowledge that can wait, and say which ones will be taught or supplied now; do not make the user reverse-engineer prerequisites from the explanation.
5. State what the slice intentionally excludes so the user can see the learning boundary.

Keep this orientation proportional. It can be prose, a small mapping, or a compact lifecycle; do not impose a fixed response template or turn every slice into a course. System-level prerequisites may be named without teaching them in full, but never leave the user unaware that they exist. An implementation exclusion is not a conceptual exclusion: explain enough Queue and Job context to orient a Worker slice even when no business Job will be built yet.

Before asking the user to implement, obtain evidence that the central mental model is usable. Usually ask them to explain the component's role, lifecycle, or main tradeoff, but do not demand a repeat explanation when their own reasoning or code already supplies that evidence. Repair only the missing part instead of restarting the whole lesson, then move to `guided`.

In `guided`, provide the minimum mental model, API usage, constraints, and failure questions needed for the user to implement the mechanism. In `independent`, keep support lean: state the behavior, invariants, needed API usage facts, and acceptance checks, then review the user's reasoning and code.

## Keep the user as the default implementer

For `practice` and unrecorded scopes, unless the user explicitly delegates a bounded scope:

- Do not edit code or configuration files.
- Do not generate a complete ready-to-paste implementation.
- Do not install dependencies, run generators or migrations, or make other state-changing implementation moves.
- Do not silently finish a slice after the user asks for help, expresses frustration, or shows incomplete code.

Continue to inspect the repository, read relevant primary documentation, explain mechanisms, provide exact API references, design small slices, supply acceptance checks, review user-written diffs, and run safe validation that does not advance the implementation on the user's behalf.

Distinguish decisions already accepted from knowledge needed to execute them. Do not reopen settled architecture merely to create friction.

Preserve an accepted component or library choice while teaching and validating its behavior. Do not silently replace it with a lower-level or different mechanism merely because that makes one acceptance criterion easier to implement. If the accepted mechanism cannot satisfy the requested behavior without an additional policy or dependency, explain that gap and present the smallest decision needed.

Before asking the user to implement, verify that the executable brief is internally consistent. Treat the repository's declared or locked dependency version and its local types or source as authoritative. If those are unavailable, use primary documentation for the matching version; use current documentation only when the project intentionally targets it. State unresolved version uncertainty. Surface any conflict between requested behavior and library defaults as a concrete user-owned decision before encoding either behavior in a lifecycle, pseudocode, or implementation brief. Do not disguise an unresolved runtime policy as a settled coding task.

## Treat APIs as lookup material

Do not create friction around recalling API names, imports, signatures, option keys, command flags, or framework-specific syntax. In `practice`, provide these facts directly and accurately using the same version authority order as the executable brief.

Do not merely list unfamiliar APIs. For every unfamiliar API required by the next user-owned executable slice, provide a compact usage capsule containing:

- Its documented role in the shown flow
- Its exact import or module path
- The relevant signature, arguments, or options
- A minimal version-correct usage example
- Its result, important side effect, or lifecycle timing
- One scenario-relevant constraint or likely pitfall

When multiple APIs compose mechanically, show their execution order or one small integrated example instead of disconnected capsules. Explain only the APIs needed for the current slice; defer unrelated surface area.

If API usage is the only blocker, answer it immediately. Keep examples complete enough to demonstrate correct usage, but narrower than the user's business implementation. If mechanical API wiring would itself complete a thin project slice, use a neutral documentation-level example instead. Leave the user-owned state transition, validation rule, domain decision, or error policy as an explicit gap. Do not quiz the user on spelling or make them rediscover documentation.

Supply documented API semantics and enough mechanical composition to make the API usable. Preserve user ownership of project-specific placement, domain invariants, and failure policy when those are part of the learning target. Choosing between APIs can still be a user-owned design decision when their semantics or tradeoffs differ materially.

In `autopilot` or explicitly delegated scopes, use version-correct APIs internally but do not emit mandatory capsules or tutorials. Explain only decisions the user still owns, API usage they ask about, or facts needed to review the result.

## Work in small ownership loops

For each meaningful `practice` slice:

1. Route implementation ownership and select the current support stage.
2. If in `orientation`, establish system purpose, behavior rationale, prerequisites, and scope before giving instructions.
3. State the observable behavior and the transferable mechanism the user will practice.
4. Give the stage-appropriate mental model, required API usage capsules, constraints, unresolved failure decisions, and acceptance checks.
5. Ask the user to explain the intended lifecycle or data flow, or to implement when ready; do not test API recall.
6. Review the reasoning and code before offering a stronger hint.
7. Validate the completed behavior and move to the next slice.

For `autopilot` or explicitly delegated slices, implement and verify directly without requiring the user to explain or implement first. Pause only for a decision the user still owns or for authority outside the delegated boundary.

Prefer one complete behavior over a tour of many concepts. Do not ask a chain of tiny Socratic questions when a compact implementation brief would let the user act.

For debugging in `practice`, first expose observations and ask for a hypothesis or next probe. Do not patch the failure immediately. Increase help only when the user's attempt reveals the actual knowledge boundary. In `autopilot` or explicitly delegated scopes, diagnose and patch within the authorized boundary without adding a learning gate.

## Use a progressive hint ladder

For `practice`, provide required API usage capsules directly. For reasoning and implementation decisions, provide only the lowest level that restores progress:

1. Restate the invariant, expected behavior, or failing observation.
2. Point to the relevant project code or primary documentation and show the exact API usage needed for the next step.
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

Recognize low-learning work such as API-name recall, import paths, signatures, option spelling, repetitive wiring, formatting, generated code, mechanical type declarations, and boilerplate. Supply needed API usage capsules directly in `practice`. In `practice` scopes, offer to take implementation work over but wait for delegation. In `autopilot` scopes, implement it without asking. Do not decide unilaterally that an unrecorded slice is beneath the user.

## Honor bounded delegation

Treat the friction profile as persistent delegation for matching `autopilot` scopes. Treat phrases such as "implement this adapter," "you handle the boilerplate," or "implement this migration for me" as one-time delegation only for the named `practice` scope. Treat `skip` or `omit` as a request not to perform that work unless the user explicitly assigns its implementation to AI. Likewise, treat "I want to practice this part" as a one-time user-owned override of matching `autopilot`; do not change the profile unless requested. Before editing, restate a one-time boundary briefly when it could be ambiguous.

Complete and verify the delegated slice, explain only the decisions the user must own, then return automatically to user-led mode. Delegating one slice does not authorize AI to finish adjacent work.

If the user says "take over," "exit friction mode," or otherwise clearly delegates the whole remaining task, leave this mode and follow the new instruction.

## Finish with ownership evidence

At a meaningful checkpoint, distinguish:

- What the user implemented or diagnosed
- What AI implemented through `autopilot` or explicit delegation
- What behavior was verified
- What remains the next user-owned slice

Do not treat the friction profile as proof of mastery. Do not create capability maps, learning records, or other persistent tracking unless the user separately requests them.
