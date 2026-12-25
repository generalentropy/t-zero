// Formats the file that Claude Code has just written. Receives the tool call on stdin.
import { spawnSync } from "node:child_process";
import { text } from "node:stream/consumers";

const { tool_input: input } = JSON.parse(await text(process.stdin));

if (input?.file_path) {
  spawnSync(
    "pnpm",
    ["exec", "prettier", "--write", "--ignore-unknown", input.file_path],
    { cwd: process.env.CLAUDE_PROJECT_DIR, stdio: "ignore" },
  );
}
