import prisma from '../lib/prisma';
import { logger } from '../logger/logger';

/**
 * Centralized Database Connection Handler.
 * Connects the Prisma Client instance to the PostgreSQL database.
 */
export const connectDatabase = async (): Promise<void> => {
  try {
    await prisma.$connect();
    logger.info('Database connection established successfully via Prisma');
  } catch (error) {
    logger.error({ err: error }, 'Failed to connect to PostgreSQL database');
  }
};

/**
 * Database Connection Test Function.
 * Tests database connectivity by executing a raw lightweight ping query.
 * @returns Promise<boolean> True if database connection is active and responsive, false otherwise.
 */
export const checkDatabaseConnection = async (): Promise<boolean> => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    return true;
  } catch (error) {
    logger.error({ err: error }, 'Database health check query failed');
    return false;
  }
};

/**
 * Graceful Database Disconnect Handler.
 * Disconnects the Prisma Client from the PostgreSQL database.
 */
export const disconnectDatabase = async (): Promise<void> => {
  try {
    await prisma.$disconnect();
    logger.info('Database connection disconnected cleanly');
  } catch (error) {
    logger.error({ err: error }, 'Error disconnecting database connection');
  }
};
