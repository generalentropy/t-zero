# Architecture

| Path              | Contents                                                           |
| ----------------- | ------------------------------------------------------------------ |
| `src/app/`        | Routes only: pages stay short and call the features                |
| `src/features/`   | One folder per feature, with everything it needs                   |
| `src/components/` | Shared components, with shadcn/ui in `ui/`                         |
| `src/hooks/`      | Shared React hooks                                                 |
| `src/lib/`        | Shared utilities without React                                     |
| `src/server/`     | Server-only code: `env.ts`, `email.ts`, database client and schema |
| `src/stores/`     | Zustand stores for global client state                             |
| `drizzle/`        | SQL migrations, generated from `src/server/db/schema.ts`           |
| `e2e/`            | Playwright tests                                                   |
| `scripts/`        | Command line scripts, such as the database seed                    |

## Inside a feature

`src/features/demo/` is the model to follow. Create only the files you need.

| File          | Role                                                               |
| ------------- | ------------------------------------------------------------------ |
| `schema.ts`   | Zod schemas and the types inferred from them                       |
| `queries.ts`  | The only file that reads or writes the database                    |
| `actions.ts`  | Server actions: validate the input, call a query, refresh the page |
| `components/` | Components used by this feature only                               |
| `*.test.ts`   | Tests, next to the file they cover                                 |

## Import rules

ESLint enforces these rules, and its messages say how to fix each error.

- Imports go one way: `app` → `features` → shared code.
- A feature does not import another one. Combine them in `src/app/`.
- Only `queries.ts` imports the database client. Types can be imported anywhere.
- Only `src/server/env.ts` reads `process.env`.

## Conventions

- File names use kebab-case.
- Inside a feature, use relative imports. Everywhere else, use `@/`.
- Import shared code from its own file, such as `@/lib/sleep`: there is no index
  file that groups them.
