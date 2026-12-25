import { expect, it, vi } from "vitest";
import { createNote, listNotes } from "./queries";

vi.mock("@/server/db", async () => {
  const { createTestDb } = await import("@/server/db/test-db");
  const db = await createTestDb();
  return { getDb: () => db };
});

it("lists the newest notes first", async () => {
  await createNote({ content: "First" });
  await createNote({ content: "Second" });

  const notes = await listNotes();

  expect(notes.map((note) => note.content)).toEqual(["Second", "First"]);
});
