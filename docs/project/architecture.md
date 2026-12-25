# Architecture

## Overview

<!-- TODO -->

## Project Structure

| Folder        | Contents                                                  |
| ------------- | --------------------------------------------------------- |
| `app/`        | Routes, layouts and pages                                 |
| `actions/`    | Server actions                                            |
| `components/` | React components, with shadcn/ui in `components/ui/`      |
| `hooks/`      | React hooks                                               |
| `lib/`        | Shared code without React                                 |
| `drizzle/`    | SQL migrations, generated from the schema                 |
| `providers/`  | Context providers used by the root layout                 |
| `scripts/`    | Command line scripts, such as the database seed           |
| `server/`     | Server-only code: environment, database client and schema |
| `stores/`     | Zustand stores                                            |

File names use kebab-case. Import shared code from its own file, such as
`@/lib/sleep`: there is no index file.
