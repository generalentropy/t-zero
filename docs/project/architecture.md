# Architecture

## Overview

<!-- TODO -->

## Project Structure

| Folder        | Contents                                                   |
| ------------- | ---------------------------------------------------------- |
| `app/`        | Routes, layouts and pages                                  |
| `actions/`    | Server actions                                             |
| `components/` | React components, with shadcn/ui in `components/ui/`       |
| `hooks/`      | React hooks                                                |
| `lib/`        | Shared code without React: utilities, environment, `db.ts` |
| `prisma/`     | Database contract and the files generated from it          |
| `providers/`  | Context providers used by the root layout                  |
| `stores/`     | Zustand stores                                             |
| `types/`      | Global type declarations                                   |

File names use kebab-case. Import shared code from its own file, such as
`@/lib/sleep`: there is no index file.
