import http from 'http';
import app from './app';
import { env } from './config/env';
import { logger } from './logger/logger';
import { connectDatabase, disconnectDatabase } from './config/database';

const server = http.createServer(app);

const startServer = async (): Promise<void> => {
  try {
    await connectDatabase();
    server.listen(env.port, () => {
      logger.info(`Server running on port ${env.port} in [${env.nodeEnv}] mode`);
      logger.info(`Health check available at http://localhost:${env.port}${env.apiPrefix}/health`);
    });
  } catch (error) {
    logger.error({ err: error }, 'Failed to start server due to database connection error');
  }
};

const handleShutdown = async (signal: string): Promise<void> => {
  logger.info(`Received ${signal}. Initiating graceful shutdown...`);

  await disconnectDatabase();

  server.close((err) => {
    if (err) {
      logger.error({ err }, 'Error during server shutdown');
      process.exit(1);
    }
    logger.info('HTTP server closed successfully. Process exiting.');
    process.exit(0);
  });

  // Force exit after 10 seconds if connections refuse to close
  setTimeout(() => {
    logger.error('Forced shutdown due to timeout.');
    process.exit(1);
  }, 10000);
};

process.on('SIGINT', () => void handleShutdown('SIGINT'));
process.on('SIGTERM', () => void handleShutdown('SIGTERM'));

void startServer();

export { server };
