"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { createNoteAction } from "../actions";

export function NoteForm() {
  const [state, formAction, pending] = useActionState(createNoteAction, {});

  return (
    <form action={formAction}>
      <div className="flex gap-2">
        <Input
          name="content"
          aria-label="New note"
          aria-invalid={Boolean(state.error)}
          aria-describedby="note-error"
          placeholder="Write a note"
        />
        <Button type="submit" disabled={pending}>
          Add
        </Button>
      </div>
      <p
        id="note-error"
        aria-live="polite"
        className="text-destructive mt-2 text-sm"
      >
        {state.error}
      </p>
    </form>
  );
}
