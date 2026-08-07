import prisma from '../lib/prisma';
import { logger } from '../logger/logger';

export const connectDatabase = async (): Promise<void> => {
  try {
    await prisma.$connect();
    logger.info('Database connection established successfully via Prisma');
  } catch (error) {
    logger.error({ err: error }, 'Failed to connect to PostgreSQL database');
  }
};

export const disconnectDatabase = async (): Promise<void> => {
  try {
    await prisma.$disconnect();
    logger.info('Database connection disconnected cleanly');
  } catch (error) {
    logger.error({ err: error }, 'Error disconnecting database connection');
  }
};
