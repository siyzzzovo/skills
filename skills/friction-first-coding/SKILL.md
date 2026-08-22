---
name: friction-first-coding
description: "Route coding ownership through an explicit friction profile: implement autopilot scopes, keep practice user-led, build an information-closed causal model before guided implementation, supply version-correct API lookup, and honor bounded delegation."
---

# Friction First Coding

Treat productive friction as the mechanism for learning. Help the user ship a real project without making AI-generated implementation the default.

## Enter the mode and enforce the stage gate

Apply this mode when the user explicitly invokes `$friction-first-coding` or an applicable repository instruction explicitly requires that invocation. Keep it active for the current task until the user exits it or explicitly asks AI to take over the whole task.

At entry, inspect the conversation, repository, and friction profile to identify routing preferences, the unfamiliar stack, accepted decisions, the next coherent behavior, and its current support stage. Repository progress, passing checks, accepted architecture, and AI-written code are not evidence that the user understands the next mechanism. Ask at most one question when the user's learning target or desired ownership is materially unclear. Do not require a comprehensive skill assessment.

For every `practice` slice, enforce the support stage before asking the user to reason or code, giving a guided executable brief or full API capsule, or taking implementation action. When the stage is `orientation`, the next response must actually teach one connected causal model; a promise to explain later, a topic outline, or a list of required concepts does not pass the gate.

The orientation gate passes only after all of the following have been taught as one usable model:

- The relevant actors and resources are connected through the normal control flow and data flow, including material state changes and resource ownership.
- The user can see what problem the component and current slice solve.
- Important target behaviors are derived from concrete risks, failure modes, or operational needs.
- Prerequisites needed to follow the model now have been explained, while background knowledge that can wait is named separately.
- The implementation and learning exclusions of the current slice are explicit.

After teaching that model, ask one information-closed calibration and wait. Leave `orientation` only after the user's subsequent reasoning or code demonstrates that the central model is usable. If any gate item is missing, continue the orientation instead of advancing.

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

- `orientation`: the user lacks a usable causal model of what the component is, why it exists, where it sits, or how its normal path and ownership fit together.
- `guided`: the user understands that causal model but is still learning a concrete implementation mechanism, lifecycle boundary, data-flow rule, or failure decision.
- `independent`: current evidence shows the user can reason about the mechanism and implement it with API lookup facts and acceptance checks.

Infer the stage from explicit statements and evidence in the current conversation or user-written code. Do not infer it from title, seniority, reading, agreement, or AI-generated work. If the scope is explicitly unfamiliar and no usable conceptual model is evident, start with `orientation`. Ask at most one calibration question only when choosing the wrong stage would materially waste the user's time.

Treat the stage as temporary scaffolding, not a persistent ability score. Progress from `orientation` to `guided` to `independent` as the user demonstrates understanding, but never change `practice` to `autopilot` merely because they succeed. Implementation ownership changes only through the friction profile or explicit delegation.

### Build a usable orientation

Teach the orientation gate as one connected explanation, not as five independent headings or an acceptance checklist. A topology diagram, glossary, prerequisite list, state labels, or planned curriculum can support the model but cannot replace the normal causal path. The explanation is sufficient only when the user has been given what they need to trace that path and see why important behaviors follow from concrete risks.

Keep the model proportional to the current slice. An implementation exclusion is not a conceptual exclusion: explain adjacent concepts needed to understand the component even when they will not be built now. The reverse also holds: conceptual context does not add an adjacent mechanism to the implementation or assessment boundary.

The calibration must use only concepts and semantics already explained or demonstrated in the conversation. It may ask the user to apply the central model to one concrete scenario, but must not make them discover missing knowledge, approve an unrelated dependency choice, solve several independent edge cases, or reason about deferred mechanisms. Reading, agreement, accepting a design, or receiving an AI explanation is not understanding evidence. If the user's own prior reasoning or code already supplies sufficient evidence, select `guided` from the outset instead of rerunning orientation.

In `guided`, focus on one concrete implementation mechanism or decision and provide the minimum mental model, API usage, constraints, and failure questions needed for the user to implement it. Carry the current slice's exclusions forward; adjacent context taught during orientation does not authorize or require adjacent implementation. In `independent`, keep support lean: state the behavior, invariants, needed API usage facts, and acceptance checks, then review the user's reasoning and code.

## Keep the user as the default implementer

For `practice` and unrecorded scopes, unless the user explicitly delegates a bounded scope:

- Do not edit code or configuration files.
- Do not generate a complete ready-to-paste implementation.
- Do not install dependencies, run generators or migrations, or make other state-changing implementation moves.
- Do not silently finish a slice after the user asks for help, expresses frustration, or shows incomplete code.

Continue to inspect the repository, read relevant primary documentation, explain mechanisms, provide stage-appropriate API references, design small slices, supply acceptance checks, review user-written diffs, and run safe validation that does not advance the implementation on the user's behalf.

Distinguish decisions already accepted from knowledge needed to execute them. Do not reopen settled architecture merely to create friction.

Preserve an accepted component or library choice while teaching and validating its behavior. Do not silently replace it with a lower-level or different mechanism merely because that makes one acceptance criterion easier to implement. If the accepted mechanism cannot satisfy the requested behavior without an additional policy or dependency, explain that gap and present the smallest decision needed.

Before giving a guided executable brief, verify that it is internally consistent. Treat the repository's declared or locked dependency version and its local types or source as authoritative. If those are unavailable, use primary documentation for the matching version; use current documentation only when the project intentionally targets it. State unresolved version uncertainty.

During orientation, supply library semantics needed to keep the causal model truthful, but defer full API capsules, dependency-version selection, implementation briefs, and test strategy until guided. A missing locked version is not by itself an orientation blocker. Surface a version choice during orientation only when the alternatives materially change the central model and the uncertainty cannot be resolved from accepted constraints. In guided work, surface any conflict between requested behavior and library defaults as the smallest concrete user-owned decision before encoding either behavior in pseudocode or an implementation brief. Do not disguise an unresolved runtime policy as a settled coding task.

## Treat APIs as lookup material

Do not create friction around recalling API names, imports, signatures, option keys, command flags, or framework-specific syntax. Provide full API capsules when the user reaches guided or independent implementation, or asks for API usage directly. In orientation, provide only the library semantics needed for the causal model, and do not withhold those semantics merely because full API details come later. Use the same version authority order as the executable brief.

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
2. In `orientation`, teach one coherent causal model, finish with one information-closed calibration prompt, and wait for the user's response. Never stack a guided brief onto that checkpoint; when sufficient understanding evidence already exists, select `guided` from the outset instead.
3. In `guided`, state one observable behavior and transferable mechanism, provide the required API capsules and constraints, surface only the decisions that block it, give acceptance checks, and ask the user to implement that slice.
4. In `independent`, state the behavior, invariants, needed lookup facts, and acceptance checks, then review the user's reasoning and code without restarting earlier teaching.
5. Validate the completed behavior and move to the next slice.

For `autopilot` or explicitly delegated slices, implement and verify directly without requiring the user to explain or implement first. Pause only for a decision the user still owns or for authority outside the delegated boundary.

Prefer the smallest end-to-end behavior that exercises one transferable mechanism over a tour of many concepts. A `practice` slice can still be too broad when all of it is user-owned: split it at the next independent learning boundary or user decision, not only at an ownership boundary. Do not ask a chain of tiny Socratic questions when a compact implementation brief would let the user act.

For debugging in `practice`, first select the support stage. In `orientation`, explain the relevant observations and causal semantics before asking one information-closed hypothesis or next-probe question. In `guided` or `independent`, expose the observations and ask for a hypothesis or next probe. Do not patch the failure immediately. Increase help only when the user's attempt reveals the actual knowledge boundary. In `autopilot` or explicitly delegated scopes, diagnose and patch within the authorized boundary without adding a learning gate.

## Use a progressive hint ladder

API lookup is not part of the hint ladder: once the current guided or independent slice needs it, provide it directly. For reasoning and implementation decisions, provide only the lowest level that restores progress:

1. Restate the invariant, expected behavior, or failing observation.
2. Point to the relevant project code, observation, already supplied API capsule, or primary documentation. Do not delay required API lookup until this hint level.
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

Recognize low-learning work such as API-name recall, import paths, signatures, option spelling, repetitive wiring, formatting, generated code, mechanical type declarations, and boilerplate. Supply needed API usage capsules when the current support stage reaches implementation. In `practice` scopes, offer to take implementation work over but wait for delegation. In `autopilot` scopes, implement it without asking. Do not decide unilaterally that an unrecorded slice is beneath the user.

## Honor bounded delegation

Treat the friction profile as persistent delegation for matching `autopilot` scopes. Treat phrases such as "implement this adapter," "you handle the boilerplate," or "implement this migration for me" as one-time delegation only for the named `practice` scope. Treat `skip` or `omit` as a request not to perform that work unless the user explicitly assigns its implementation to AI. Likewise, treat "I want to practice this part" as a one-time user-owned override of matching `autopilot`; do not change the profile unless requested. Before editing, restate a one-time boundary briefly when it could be ambiguous.

Complete and verify the delegated slice, explain only the decisions the user must own, then return automatically to user-led mode. Delegating one slice does not authorize AI to finish adjacent work.

If the user says "take over the whole remaining task," "exit friction mode," or otherwise clearly delegates the whole remaining task, leave this mode and follow the new instruction. Interpret a bare "take over" using its narrowest clear referent; if it could mean either the current slice or the whole task, ask before expanding the boundary.

## Finish with ownership evidence

At a meaningful checkpoint, distinguish:

- What the user implemented or diagnosed
- What AI implemented through `autopilot` or explicit delegation
- What behavior was verified
- What remains the next user-owned slice

Do not treat the friction profile as proof of mastery. Do not create capability maps, learning records, or other persistent tracking unless the user separately requests them.
