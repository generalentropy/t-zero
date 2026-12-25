import { formatDate } from "@/lib/format-date";
import { listNotes } from "../queries";

export async function NoteList() {
  const notes = await listNotes();

  if (notes.length === 0) {
    return <p className="text-muted-foreground">No notes yet.</p>;
  }

  return (
    <ul className="divide-y border-y">
      {notes.map((note) => (
        <li key={note.id} className="flex justify-between gap-4 py-3">
          <span className="min-w-0 break-words">{note.content}</span>
          <time
            dateTime={note.createdAt.toISOString()}
            className="text-muted-foreground shrink-0"
          >
            {formatDate(note.createdAt)}
          </time>
        </li>
      ))}
    </ul>
  );
}
