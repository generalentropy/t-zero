import { defineConfig } from "vitest/config";

export default defineConfig({
  // Reads the `@/` alias from tsconfig.json
  resolve: { tsconfigPaths: true },
  test: {
    setupFiles: ["./vitest.setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
    exclude: ["node_modules/**", ".next/**", "e2e/**"],
  },
});
