import "dotenv/config";
import { definePrismaConfig } from "prisma/config";
import { defineConfig as ormConfig } from "@prisma/orm-postgres/config";

export default definePrismaConfig({
  // Do not inherit settings from a prisma.config.ts in a parent directory
  parent: false,
  orm: ormConfig({
    contract: "./prisma/contract.prisma",
    db: {
      connection: process.env.DATABASE_URL ?? "",
    },
    migrations: { dir: "./migrations" },
  }),
  // Silence the notice about installing agent skills
  skills: { check: false },
});
