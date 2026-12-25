# Agent Instructions

t-zero is a Next.js 16 starter: React 19, TypeScript, Tailwind CSS 4, shadcn/ui,
Drizzle with PostgreSQL, React Query, Zod and Zustand. Package manager: pnpm.

## Commands

| Command                            | Use                                                  |
| ---------------------------------- | ---------------------------------------------------- |
| `pnpm dev`                         | Development server on port 3000                      |
| `pnpm check`                       | Formatting, lint, types and unit tests               |
| `pnpm test src/features/demo`      | Unit tests of one folder                             |
| `pnpm test:e2e`                    | Browser tests on the production build                |
| `pnpm format`                      | Format every file                                    |
| `pnpm db:up`                       | Start the local PostgreSQL (Docker)                  |
| `pnpm db:generate --name <change>` | Write the SQL migration after a change of the schema |
| `pnpm db:migrate`                  | Apply the migrations to `DATABASE_URL`               |

## Where things go

- `src/app/`: routes only. Pages stay short and call the features.
- `src/features/<name>/`: everything about one feature. Copy the structure of
  `src/features/demo/`.
- `src/components/`, `src/hooks/`, `src/lib/`, `src/stores/`: shared code.
- `src/server/`: environment variables, database client and schema.

Imports go one way: `app` → `features` → shared code. ESLint enforces it: fix the
import as its message says, and do not disable the rule. Details are in
[docs/project/architecture.md](docs/project/architecture.md).

## Rules

- Database: only `src/features/<name>/queries.ts` uses `getDb()`. Write
  `db.select()` with joins. Do not use `relations()`, `db.query` or
  `drizzle-zod`: Drizzle 1.0 replaces them.
- Migrations: read the SQL written by `pnpm db:generate`, above all when it drops
  or renames something. Never edit a migration that is already on the main branch.
  A rename makes the command ask a question, so it needs an interactive terminal:
  ask the user to run it.
- Server actions are public endpoints: validate the input with Zod, and check who
  the user is once the app has accounts.
- New environment variable: add it to `src/server/env.ts` and `.env.example`.
  Never read or print the content of `.env`.
- `src/components/ui/` comes from shadcn/ui: add a component with
  `pnpm dlx shadcn@latest add <name>`, and avoid editing it by hand.
- Preserve existing work and keep changes focused on the task.

## Definition of done

1. The new behavior has a test. Database code uses `createTestDb()`, as in
   `src/features/demo/queries.test.ts`.
2. `pnpm check` passes.
3. If a page changed, `pnpm test:e2e` passes too.
4. The documentation matches the change. A decision that is hard to guess from the
   code gets a file in [docs/decisions/](docs/decisions/README.md).
5. The summary says what changed, what was checked, and what could not be.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
