# 1. Drizzle instead of Prisma

Date: 2026-12-25

## Context

The template used Prisma 8. The database code must stay light, close to SQL and
easy to write for coding agents.

## Decision

Use Drizzle 0.45, the stable version, with the `pg` driver.

- The schema is TypeScript: there are no types to generate after a change.
- Queries read like SQL, including CTEs and set operations.
- A minimal bundled client weighs about 22 KB gzipped, against 279 KB for
  Prisma 8.0.1 (measured with esbuild, `pg` excluded).

## Consequences

- Drizzle gives fewer safeguards than Prisma 8 on migrations. Read the generated
  SQL before running `pnpm db:migrate`.
- Drizzle 1.0 is still a release candidate. It replaces the relational query API
  and the migrations folder format. To keep that upgrade small, use
  `db.select()` with joins, and avoid `relations()`, `db.query` and `drizzle-zod`.
