import { expect, it } from "vitest";
import { notes } from "@/server/db/schema";
import { createTestDb } from "@/server/db/test-db";

it("the migrations create the tables of the schema", async () => {
  const db = await createTestDb();

  await db.insert(notes).values({ content: "Hello" });
  const rows = await db.select().from(notes);

  expect(rows).toEqual([
    { id: 1, content: "Hello", createdAt: expect.any(Date) },
  ]);
});
