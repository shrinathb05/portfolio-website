import express, { Application } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import { env } from './config/env';
import routes from './routes';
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

// HTTP Request Logger
if (env.nodeEnv !== 'test') {
  app.use(morgan('dev'));
}

// API Routes
app.use(env.apiPrefix, routes);

// 404 & Global Error Handling Middlewares
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
