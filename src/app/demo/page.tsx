import type { Metadata } from "next";
import { connection } from "next/server";
import { NoteForm } from "@/features/demo/components/note-form";
import { NoteList } from "@/features/demo/components/note-list";
import { isDatabaseConfigured } from "@/server/env";

export const metadata: Metadata = { title: "Demo · t-zero" };

export default async function DemoPage() {
  // Read the notes on each request instead of once during the build
  await connection();

  return (
    <main className="mx-auto max-w-2xl px-6 py-12 sm:py-20">
      <h1 className="text-3xl font-extrabold tracking-tight">Notes</h1>
      <p className="text-muted-foreground mt-3 mb-8">
        A complete example: form, validation, server action and database. The
        code is in <code>src/features/demo</code>.
      </p>
      {isDatabaseConfigured ? (
        <div className="space-y-6">
          <NoteForm />
          <NoteList />
        </div>
      ) : (
        <p role="status" className="bg-muted rounded-md p-4">
          This page needs a database. Set <code>DATABASE_URL</code> to try it.
        </p>
      )}
    </main>
  );
}
