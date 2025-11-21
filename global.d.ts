import { PrismaClient } from "@prisma/client";

declare global {
  // tambahkan property prisma ke globalThis
  var prisma: PrismaClient | undefined;
}
