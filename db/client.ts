import postgres from "@prisma/orm-postgres/runtime";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract } from "@/prisma/contract.d";
import contractJson from "@/prisma/contract.json" with { type: "json" };

function createClient() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not set");
  }

  return postgres({
    contract: contractFromJson<Contract>(contractJson),
    url,
  });
}

// In development, hot reloading runs this module again on every change.
// Keeping the client on the global object avoids opening new connections.
const globalForDb = globalThis as typeof globalThis & {
  db?: ReturnType<typeof createClient>;
};

const db = globalForDb.db ?? createClient();

if (process.env.NODE_ENV !== "production") globalForDb.db = db;

export default db;
