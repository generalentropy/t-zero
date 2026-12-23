# Agent Instructions

Read the relevant [project documentation](docs/README.md) and follow the [agent workflow](docs/agents/workflow.md).

## Shared Rules

Shared rules must be maintained in `AGENTS.md` or the relevant document under `docs/` to avoid conflicting instructions across tools.

- Understand the request and inspect the relevant files before making changes.
- Preserve existing work and keep changes focused on the task.
- Follow documented conventions and existing patterns.
- Keep secrets and private data out of code, documentation, and logs.
- Verify changes using the available project checks. Report any checks that could not be run.
- Summarize the changes, verification results, and remaining limitations.

## Project Context

<!-- Add project-specific context and constraints here. -->

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
