import { existsSync, globSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { expect, it } from "vitest";

const pages = ["README.md", "AGENTS.md", ...globSync("docs/**/*.md")];
const projectPath = /^(src|docs|e2e|drizzle|scripts|\.claude|\.github)\//;

/** Files that a page links to, or mentions between backquotes. */
function findPaths(page: string) {
  // Code blocks may show files that do not exist yet
  const text = readFileSync(page, "utf8").replace(/^```[\s\S]*?^```/gm, "");

  const links = [...text.matchAll(/\]\(([^)\s]+)\)/g)]
    .map(([, target]) => target.split("#")[0])
    .filter((target) => target && !/^[a-z]+:/.test(target))
    .map((target) => join(dirname(page), target));

  // Past decisions may mention files that were deleted since
  if (page.startsWith("docs/decisions/")) return links;

  const mentions = [...text.matchAll(/`([^`\n]+)`/g)]
    .flatMap(([, code]) => code.split(/\s+/))
    // `src/features/<name>/` and `src/**` are patterns, not files
    .filter((word) => projectPath.test(word) && !/[<>*]/.test(word));

  return [...links, ...mentions];
}

it.each(pages)("%s only mentions files that exist", (page) => {
  const missing = findPaths(page).filter((path) => !existsSync(path));

  expect(missing, `Update ${page}: these files do not exist`).toEqual([]);
});
