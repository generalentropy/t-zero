# Agent Instructions

t-zero is a Next.js 16 starter: React 19, TypeScript, Tailwind CSS 4, shadcn/ui
on Base UI, Drizzle with PostgreSQL, React Query, Zod and Zustand. Package manager: pnpm.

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
- `src/server/`: environment variables, database client and schema, emails.

Imports go one way: `app` → `features` → shared code. ESLint enforces it: fix the
import as its message says, and do not disable the rule. Details are in
[docs/architecture.md](docs/architecture.md).

## Rules

- Database: only `src/features/<name>/queries.ts` uses `getDb()`. Write
  `db.select()` with joins. Do not use `relations()`, `db.query` or
  `drizzle-zod`: Drizzle 1.0 replaces them.
- Migrations: read the SQL written by `pnpm db:generate`, above all when it drops
  or renames something. Never edit a migration that is already on the main branch.
  A rename makes the command ask a question, so it needs an interactive terminal:
  ask the user to run it.
- Emails: call `sendEmail()` from `src/server/email.ts`, never Resend directly. Check
  `isEmailConfigured` first if the page must work without a key.
- Server actions are public endpoints: validate the input with Zod, and check who
  the user is once the app has accounts.
- New environment variable: add it to `src/server/env.ts` and `.env.example`.
  Never read or print the content of `.env`.
- `src/components/ui/` comes from shadcn/ui: add a component with
  `pnpm dlx shadcn@latest add <name>`, and avoid editing it by hand. The components
  use Base UI, not Radix: there is no `asChild`, use the `render` prop. For a link
  that looks like a button, use `<Link className={buttonVariants()}>`.
- Preserve existing work and keep changes focused on the task.

## Where to write things down

The history of changes is in Git, so there is no changelog to fill in. Read
[docs/README.md](docs/README.md) to find a page, and correct it in the same commit as
the code.

| What changed                              | Where                                                     |
| ----------------------------------------- | --------------------------------------------------------- |
| A fix or an ordinary addition             | The commit message: say why                               |
| A business rule, a word, a limit          | [docs/product.md](docs/product.md)                        |
| Folders or import rules                   | [docs/architecture.md](docs/architecture.md)              |
| A choice that is hard to guess or to undo | A new file in [docs/decisions/](docs/decisions/README.md) |
| A problem whose cause was hard to find    | [docs/pitfalls.md](docs/pitfalls.md)                      |

## Definition of done

1. The new behavior has a test. Database code uses `createTestDb()`, as in
   `src/features/demo/queries.test.ts`.
2. `pnpm check` passes.
3. If a page changed, `pnpm test:e2e` passes too.
4. The documentation matches the change, following the table above.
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
