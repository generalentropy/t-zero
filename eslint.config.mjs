import { readdirSync } from "node:fs";
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";
import pluginQuery from "@tanstack/eslint-plugin-query";

const features = readdirSync("./src/features", { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

// Imports go one way: app -> features -> shared code
const importZones = [
  {
    target: ["components", "hooks", "lib", "server", "stores"].map(
      (folder) => `./src/${folder}`,
    ),
    from: ["./src/app", "./src/features"],
    message:
      "Shared code cannot depend on a feature or a route. Pass the data as props or arguments, or move this file into the feature.",
  },
  {
    target: "./src/features",
    from: "./src/app",
    message:
      "A feature cannot depend on a route. Move the shared part into the feature.",
  },
  ...features.map((feature) => ({
    target: `./src/features/${feature}`,
    from: "./src/features",
    except: [`./${feature}`],
    message:
      "A feature cannot import another one. Combine them in src/app, or move the common part to src/components, src/lib or src/server.",
  })),
];

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  ...pluginQuery.configs["flat/recommended"],
  {
    files: ["src/**"],
    rules: { "import/no-restricted-paths": ["error", { zones: importZones }] },
  },
  {
    files: ["src/**"],
    ignores: ["src/server/**", "src/features/*/queries.ts", "**/*.test.ts"],
    rules: {
      "@typescript-eslint/no-restricted-imports": [
        "error",
        {
          patterns: [
            {
              group: ["@/server/db", "@/server/db/*"],
              allowTypeImports: true,
              message:
                "Only src/features/<feature>/queries.ts talks to the database. Add a function there and call it from here.",
            },
          ],
        },
      ],
    },
  },
  {
    files: ["src/**"],
    ignores: ["src/server/env.ts"],
    rules: {
      "no-restricted-properties": [
        "error",
        {
          object: "process",
          property: "env",
          message:
            "Declare the variable in src/server/env.ts and import `env`.",
        },
      ],
    },
  },
  {
    // Copied from shadcn/ui: keep it close to the original so updates stay easy
    files: ["src/components/ui/**"],
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
  ]),
]);
