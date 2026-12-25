# Documentation

These pages hold what the code cannot say. Commands and working rules are in
[AGENTS.md](../AGENTS.md).

| Page                             | Read it when                                                  |
| -------------------------------- | ------------------------------------------------------------- |
| [Product](product.md)            | You need the goal, the vocabulary or the limits               |
| [Architecture](architecture.md)  | You add a file, a folder or a feature                         |
| [Pitfalls](pitfalls.md)          | A tool fails in a strange way, or you just solved such a case |
| [Decisions](decisions/README.md) | You wonder why, or you want to change a technical choice      |

## Keeping it up to date

- Describe the project as it is today: correct the text instead of adding to it.
  Only the decisions keep their history.
- The history of changes is in Git: each commit message says why.
- Keep pages short. Leave out what the code already shows.
- `docs/links.test.ts` fails when a page mentions a file that no longer exists.
