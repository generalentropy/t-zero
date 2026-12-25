# Pitfalls

Problems that already cost time. Add one when the cause was hard to find, and delete
it when it can no longer happen.

## `pnpm db:generate` writes nothing after a rename

- **Symptom:** "Interactive prompts require a TTY terminal", no new file in
  `drizzle/`, and yet the exit code is 0.
- **Cause:** drizzle-kit asks whether the column was renamed or replaced, and an
  agent or CI has no terminal to answer.
- **Solution:** ask the user to run the command in a terminal. Never trust the exit
  code alone: check that the SQL file exists.

## `server-only` throws in a script

- **Symptom:** a script fails as soon as it imports something from `src/server/`.
- **Cause:** outside Next.js, the `server-only` package always throws.
- **Solution:** run the script with `tsx --conditions=react-server`, like
  `pnpm db:seed`. Tests need nothing: `vitest.setup.ts` replaces the package.
