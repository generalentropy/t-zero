import "dotenv/config";
import { defineConfig, devices } from "@playwright/test";

// Not 3000, so the tests can run while `pnpm dev` is open
const port = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [["github"], ["list"]] : "list",
  use: { baseURL, trace: "on-first-retry" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  // Tests run on the production build, the closest to what users get.
  // CI has already built the app in a previous step.
  webServer: {
    command: `${process.env.CI ? "" : "pnpm build && "}pnpm start --port ${port}`,
    url: baseURL,
    timeout: 180_000,
  },
});
