import "server-only";
import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "@/server/env";

function createDb(url: string) {
  return drizzle(url);
}

// In development, hot reloading runs this module again on every change.
// Keeping the client on the global object avoids opening new connections.
const globalForDb = globalThis as typeof globalThis & {
  db?: ReturnType<typeof createDb>;
};

export const isDatabaseConfigured = Boolean(env.DATABASE_URL);

/** Connects on the first call, so the app starts and builds without a database. */
export function getDb() {
  if (!env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not set: copy .env.example to .env");
  }

  return (globalForDb.db ??= createDb(env.DATABASE_URL));
}
