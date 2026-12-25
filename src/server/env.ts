import "server-only";
import { z } from "zod";

/** `NAME=""` in .env counts as missing. */
function optional<T extends z.ZodType>(schema: T) {
  return z.preprocess((value) => value || undefined, schema.optional());
}

// Every server variable is declared here: nothing else reads `process.env`.
// Keep a variable optional if the app must start without it.
const schema = z.object({
  DATABASE_URL: optional(z.url({ protocol: /^postgres(ql)?$/ })),
  RESEND_API_KEY: optional(z.string()),
  RESEND_FROM: optional(z.string()),
});

const result = schema.safeParse(process.env);

if (!result.success) {
  throw new Error(
    `Invalid environment variables, check .env:\n${z.prettifyError(result.error)}`,
  );
}

export const env = result.data;

/** False when the app runs without a database: pages can then show a message. */
export const isDatabaseConfigured = Boolean(env.DATABASE_URL);

/** False when the app cannot send emails: hide the form, or show a message. */
export const isEmailConfigured = Boolean(env.RESEND_API_KEY && env.RESEND_FROM);
