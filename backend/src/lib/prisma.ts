import { PrismaClient } from '@prisma/client';
import { env } from '../config/env';

declare global {
  // eslint-disable-next-line no-var
  var prismaGlobal: PrismaClient | undefined;
}

/**
 * Reusable Singleton Prisma Client Instance.
 * Prevents multiple instances of PrismaClient in development mode
 * due to Hot Module Replacement (HMR) / process reloads.
 */
export const prisma =
  globalThis.prismaGlobal ??
  new PrismaClient({
    log: env.nodeEnv === 'development' ? ['query', 'error', 'warn'] : ['error'],
  });

if (env.nodeEnv !== 'production') {
  globalThis.prismaGlobal = prisma;
}

export default prisma;
