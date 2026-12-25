import "dotenv/config";
import { getDb } from "@/server/db";
import { notes } from "@/server/db/schema";

async function seed() {
  const db = getDb();

  // Only fills an empty table, so running it twice is harmless
  if ((await db.$count(notes)) === 0) {
    await db
      .insert(notes)
      .values([{ content: "First note" }, { content: "Second note" }]);
    console.log("Added the example notes");
  } else {
    console.log("The notes table already has rows: nothing to add");
  }

  await db.$client.end();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
