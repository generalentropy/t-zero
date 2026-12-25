<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/banner-dark.png">
  <img src=".github/banner-light.png" alt="t-zero: a timeline starting at t₀, marked “you are here”">
</picture>

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev/)
[![TypeScript 6](https://img.shields.io/badge/TypeScript-6-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Drizzle](https://img.shields.io/badge/Drizzle-ORM-c5f74f?logo=drizzle&logoColor=black)](https://orm.drizzle.team/)

**Every project starts at t₀.** This one starts with the boring part done:
database client, UI components, dark mode, data fetching and linting are already
wired together. You get to skip to the interesting bit.

[See the demo](https://t-zero-starter.netlify.app) ·
[Use this template](https://github.com/generalentropy/t-zero/generate)

## Liftoff

You need Node.js 24, [pnpm](https://pnpm.io/) and the [GitHub CLI](https://cli.github.com/).

```bash
gh repo create my-app --private --clone \
  --template generalentropy/t-zero
cd my-app
cp .env.example .env
pnpm install
pnpm dev
```

Without the GitHub CLI, use the
[template page](https://github.com/generalentropy/t-zero/generate) and clone
the new repository.

Now delete everything in `app/page.tsx`. The clock is running.

## Database

The app starts without a database. When you need one, Docker gives you a local
PostgreSQL 18 that matches `.env.example`:

```bash
pnpm db:up      # start PostgreSQL
pnpm db:migrate # create the tables
pnpm db:seed    # add example rows
```

Tables live in `server/db/schema.ts`. After each change:

```bash
pnpm db:generate --name add-users # write the SQL migration in drizzle/
pnpm db:migrate                   # apply it
```

Read the generated SQL before applying it, and commit the `drizzle/` folder. In
production, only `pnpm db:migrate` is needed.

```ts
import { getDb } from "@/server/db";
import { notes } from "@/server/db/schema";

const rows = await getDb().select().from(notes);
```

## What's on board

|              |                                                    |
| ------------ | -------------------------------------------------- |
| Framework    | Next.js 16, React 19, TypeScript                   |
| Interface    | Tailwind CSS 4, shadcn/ui, next-themes, Lucide     |
| Data         | Drizzle with PostgreSQL, React Query, Zod          |
| Client state | Zustand, with a persisted example store            |
| Tooling      | pnpm, ESLint, Prettier with Tailwind class sorting |
| Extras       | usehooks-ts, Motion, small utilities in `lib/`     |

`proxy.ts` is included and ready to customize.

## Documentation

- [Project documentation](docs/README.md)
- [Agent instructions](AGENTS.md)

## License

[MIT](LICENSE)
