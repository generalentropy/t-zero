import "server-only";
import { z } from "zod";

// Every server variable is declared here: nothing else reads `process.env`.
// Keep a variable optional if the app must start without it.
const schema = z.object({
  DATABASE_URL: z.preprocess(
    (value) => value || undefined,
    z.url({ protocol: /^postgres(ql)?$/ }).optional(),
  ),
});

const result = schema.safeParse(process.env);

if (!result.success) {
  throw new Error(
    `Invalid environment variables, check .env:\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;
