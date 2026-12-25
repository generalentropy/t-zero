import "server-only";
import { desc } from "drizzle-orm";
import { getDb } from "@/server/db";
import { notes } from "@/server/db/schema";
import type { CreateNoteInput } from "./schema";

export function listNotes() {
  return getDb().select().from(notes).orderBy(desc(notes.id)).limit(20);
}

export async function createNote(input: CreateNoteInput) {
  const [note] = await getDb().insert(notes).values(input).returning();
  return note;
}
