import { expect, test } from "@playwright/test";

const hasDatabase = Boolean(process.env.DATABASE_URL);

test("adds a note and refuses an empty one", async ({ page }) => {
  test.skip(!hasDatabase, "Needs DATABASE_URL and `pnpm db:migrate`");
  const content = `Note ${Date.now()}`;
  await page.goto("/demo");

  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByText("Write something first")).toBeVisible();

  await page.getByLabel("New note").fill(content);
  await page.getByRole("button", { name: "Add" }).click();
  await expect(page.getByRole("listitem").first()).toContainText(content);
  await expect(page.getByText("Write something first")).toBeHidden();
});

test("explains what to do without a database", async ({ page }) => {
  test.skip(hasDatabase, "Only runs without DATABASE_URL");
  await page.goto("/demo");

  await expect(page.getByRole("status")).toContainText("needs a database");
});
