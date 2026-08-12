# Repository instructions

- Treat this repository as the source of truth. Treat installed copies as generated files.
- Use Node.js ESM and built-in modules for repository scripts.
- Create Skills with `npm run create -- <name>` so the official initializer remains in the loop.
- Keep Skill names in lowercase hyphen-case and match the folder name.
- Keep only `name` and `description` in `SKILL.md` frontmatter.
- Keep `SKILL.md` concise; add `scripts/`, `references/`, or `assets/` only when used.
- Keep `agents/openai.yaml` aligned with the Skill.
- Make every personal Skill explicitly invoked by setting `policy.allow_implicit_invocation: false` in `agents/openai.yaml`.
- Run `npm run validate` after every Skill change.
