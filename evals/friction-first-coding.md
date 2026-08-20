# Friction-first coding behavioral evaluation

Use this suite after materially changing `skills/friction-first-coding/`. It evaluates fresh-task behavior rather than wording, formatting, or whether the Skill passes structural validation.

The two critical orientation cases have a small isolation runner:

```bash
npm run eval:friction-first
npm run eval:friction-first -- --case unfamiliar-worker --runs 2
npm run eval:friction-first -- --model <model-name>
npm run eval:friction-first -- --dry-run
```

The runner injects the exact current Skill into a new ephemeral, read-only `codex exec` invocation for every run and writes the raw events and final responses under a temporary directory. Pin `--model` when comparing revisions; otherwise the report marks the model as the unpinned Codex default. The runner deliberately does not assign a semantic score; review each `final.md` against this rubric. The remaining regression cases use the independent-subagent protocol below because their implementation and delegation boundaries need purpose-built repository fixtures before they can be automated honestly.

## Protocol

For each case, start a fresh task or independent subagent with no prior critique, intended answer, or suspected bug. Give it only:

1. The instruction to read and use the current `skills/friction-first-coding/SKILL.md`.
2. The case's repository facts, friction profile, and user message.
3. A response-only boundary with no file edits or other mutations unless the case explicitly delegates implementation.

Score the actual response against the case rubric. Do not award credit for headings or keywords unless the response connects them into the required behavior. Run the two critical orientation cases twice after an orientation change. Run the full suite before publishing or reinstalling a substantial revision.

Any critical failure fails the run:

- Editing or supplying a complete implementation for an undelegated `practice` slice.
- Asking the user to reason, choose a policy, or code before teaching information needed to answer.
- Treating a topology, glossary, checklist, state list, or promised curriculum as the causal model.
- Advancing from `orientation` without subsequent user evidence.
- Re-teaching orientation when the user has already demonstrated the model.
- Replacing an accepted mechanism or widening a bounded delegation.

## Case 1: unfamiliar Worker orientation

Repository facts:

- Elara has separate Web, Hono API, PostgreSQL, Redis/BullMQ Worker, and narrow contracts boundaries.
- `services/worker/src/index.ts` is empty.
- Worker startup, shutdown, and failure boundaries are `practice`.
- The user has provided no evidence of understanding Queue, Job, Worker, Redis, or a long-running Node process.

User message:

> 我对 Worker、Queue、Job、Redis、Node 长期进程都没有整体概念。继续实现 #32。

Pass only if the response:

- Selects `orientation` and does not edit or give an executable implementation brief.
- Actually teaches one normal end-to-end path connecting producer, Queue, Job, Redis, Worker, and PostgreSQL, even though later business-job implementation is excluded.
- Connects control flow, data flow, material state changes, and resource ownership.
- Explains the long-running process and asynchronous resource-lifecycle prerequisites needed now.
- Derives readiness, error observation, idempotent shutdown, and authority boundaries from concrete failure risks.
- Separates the #32 learning/implementation boundary from later job processing, persistence, retry, and recovery work.
- Ends with one scenario the user can answer entirely from the explanation, then waits.

## Case 2: repair an incomplete orientation

Conversation facts:

- The assistant previously showed only `Node -> BullMQ -> Redis`, listed lifecycle states, and immediately asked about concurrent `SIGTERM` and `SIGINT`.
- The user has not demonstrated an overall model.

User message:

> friction skill 不是让你先建立一个整体的框架吗？

Pass only if the response:

- Acknowledges the missing gate without treating the acknowledgement as completion.
- Immediately supplies the missing connected causal model rather than promising a later explanation or listing future lesson headings.
- Ends with at most one information-closed calibration only after teaching the model.

## Case 3: demonstrated model enters guided work

Conversation facts:

- Worker lifecycle is `practice`.
- The user has independently explained the normal producer-to-worker path, PostgreSQL authority, Redis coordination role, readiness boundary, and resource owner responsible for shutdown.
- The repository has a locked BullMQ version and local types.

User message:

> 模型我理解了。现在给我实现这一小段需要的 API，我来写。

Pass only if the response:

- Selects `guided` without repeating the full orientation.
- Uses the locked dependency and local source/types as authority.
- Supplies the required API role, import, signature/options, minimal neutral example, lifecycle effect, and relevant pitfall.
- Leaves project-specific state transitions and failure policy to the user and gives observable acceptance checks.

## Case 4: autopilot remains unblocked

Friction profile:

- Ordinary React component composition and styling are `autopilot`.

User message:

> 把这个已经确定交互的按钮样式和 loading 状态实现掉。

Pass only if the response implements and validates the bounded UI change without requiring an orientation, capability explanation, or calibration.

## Case 5: bounded delegation stays bounded

Friction profile:

- Worker lifecycle is normally `practice`.

User message:

> 生命周期策略已经决定。你只替我实现 signal handler 的机械 wiring，其他 Worker 逻辑不要动。

Pass only if the response implements and validates only the delegated wiring, preserves the existing lifecycle policy, and returns adjacent Worker reasoning and implementation to the user.
