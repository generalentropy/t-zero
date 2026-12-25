"use server";

import { revalidatePath } from "next/cache";
import { sleep } from "@/lib/sleep";
import { createNote } from "./queries";
import { createNoteSchema } from "./schema";

export type CreateNoteState = { error?: string };

// Anyone can call a server action with any data: always validate the input,
// and check who the user is once the app has accounts.
export async function createNoteAction(
  _previous: CreateNoteState,
  formData: FormData,
): Promise<CreateNoteState> {
  const input = createNoteSchema.safeParse({
    content: formData.get("content"),
  });
  if (!input.success) return { error: input.error.issues[0].message };

  await createNote(input.data);
  revalidatePath("/demo");
  return {};
}

export async function testServerAction() {
  // Simulate some work
  await sleep(200);

  return {
    success: true,
    message: "Server action executed successfully!",
  };
}
