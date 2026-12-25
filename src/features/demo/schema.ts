import { z } from "zod";

export const createNoteSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Write something first")
    .max(200, "200 characters at most"),
});

export type CreateNoteInput = z.infer<typeof createNoteSchema>;
