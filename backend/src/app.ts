import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import { env } from './config/env';
import routes from './routes';
import { requestLogger, errorLogger } from './logger';
import { notFoundMiddleware } from './middlewares/not-found.middleware';
import { errorMiddleware } from './middlewares/error.middleware';

const app: Application = express();

// Security Middlewares
app.use(helmet());
app.use(cors());

// Request Parsing & Compression Middlewares
app.use(compression());
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// HTTP Request Logger (Pino)
app.use(requestLogger);

// API Routes
app.use(env.apiPrefix, routes);

// 404 Not Found Middleware
app.use(notFoundMiddleware);

// Error Logging & Global Error Handling Middlewares
app.use(errorLogger);
app.use(errorMiddleware);

export default app;
