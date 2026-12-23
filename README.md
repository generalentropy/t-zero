<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/banner-dark.png">
  <img src=".github/banner-light.png" alt="t-zero: a timeline starting at t₀, marked “you are here”">
</picture>

[![Next.js 16](https://img.shields.io/badge/Next.js-16-black?logo=nextdotjs)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev/)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Prisma 8](https://img.shields.io/badge/Prisma-8-2d3748?logo=prisma)](https://www.prisma.io/)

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

The app starts without a database. When you need one, set `DATABASE_URL` in
`.env` (PostgreSQL 18 by default), then create the tables:

```bash
pnpm db:init
```

Models live in `prisma/contract.prisma`. After each change:

```bash
pnpm contract:emit            # update the generated types
pnpm db:plan --name add-users # write the migration
pnpm db:migrate               # apply it
```

Commit `prisma/contract.json`, `prisma/contract.d.ts` and `migrations/`. In
production, only `pnpm db:migrate` is needed.

```ts
import db from "@/db/client";

const rows = await db.orm.public.Exemple.all();
```

For an older PostgreSQL version, change `+postgres18` in the contract.

## What's on board

|              |                                                    |
| ------------ | -------------------------------------------------- |
| Framework    | Next.js 16, React 19, TypeScript                   |
| Interface    | Tailwind CSS 4, shadcn/ui, next-themes, Lucide     |
| Data         | Prisma 8 with PostgreSQL, React Query, Zod         |
| Client state | Zustand, with a persisted example store            |
| Tooling      | pnpm, ESLint, Prettier with Tailwind class sorting |
| Extras       | usehooks-ts, Motion, small utilities in `utils/`   |

`proxy.ts` is included and ready to customize.

## Documentation

- [Project documentation](docs/README.md)
- [Agent instructions](AGENTS.md)

## License

[MIT](LICENSE)
