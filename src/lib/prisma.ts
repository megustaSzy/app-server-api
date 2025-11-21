import { PrismaClient } from "@prisma/client";

// Singleton Prisma untuk serverless (Vercel)
let prisma: PrismaClient;

declare global {
  // menambahkan property prisma ke globalThis
  var prisma: PrismaClient | undefined;
}

if (globalThis.prisma) {
  prisma = globalThis.prisma;
} else {
  prisma = new PrismaClient();
  globalThis.prisma = prisma;
}

export default prisma;
