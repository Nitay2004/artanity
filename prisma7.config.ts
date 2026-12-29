import { defineConfig } from "prisma/config";

// Prisma CLI does not auto-load .env files. Load them the same way Next.js prioritises them:
// existing OS env vars > .env.local > .env (loadEnvFile does not overwrite existing vars).
for (const file of [".env.local", ".env"]) {
  try {
    process.loadEnvFile(file);
  } catch {
    // File is optional (e.g. on CI where DATABASE_URL is injected directly).
  }
}

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Empty fallback lets `prisma generate` and `prisma validate` run without a DB URL.
    url: process.env.DATABASE_URL ?? "",
  },
});
