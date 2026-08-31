import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function resolveDatabaseUrl() {
  // Supabase pooler (6543) can be flaky in local Next.js dev; direct (5432) is more stable.
  if (process.env.NODE_ENV !== "production" && process.env.DIRECT_URL) {
    return process.env.DIRECT_URL;
  }

  return process.env.DATABASE_URL;
}

function createPrismaClient() {
  const url = resolveDatabaseUrl();

  return new PrismaClient(
    url
      ? {
          datasources: {
            db: { url },
          },
        }
      : undefined
  );
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();

if (process.env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}
