import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import pinoHttp from 'pino-http';
import { env } from '@/config/env';
import { logger } from '@/lib/logger';
import { errorHandler, notFoundHandler } from '@/middlewares/errorHandler';
import { healthRouter } from '@/modules/health/health.routes';
import { userRouter } from '@/modules/user/user.routes';

export function createApp(): express.Application {
  const app = express();

  // ── Security ──────────────────────────────────────────
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: true,
    }),
  );

  // ── Rate Limiting ─────────────────────────────────────
  app.use(
    rateLimit({
      windowMs: env.RATE_LIMIT_WINDOW_MS,
      max: env.RATE_LIMIT_MAX,
      standardHeaders: true,
      legacyHeaders: false,
      message: { success: false, message: 'Too many requests, please try again later.' },
    }),
  );

  // ── Parsing & Compression ─────────────────────────────
  app.use(express.json({ limit: '10mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use(compression());

  // ── HTTP Logging ──────────────────────────────────────
  if (env.NODE_ENV !== 'test') {
    app.use(pinoHttp({ logger }));
  }

  // ── Routes ────────────────────────────────────────────
  const apiPrefix = `/api/${env.API_VERSION}`;

  app.get('/', (_req, res) => {
    res.json({ success: true, message: 'API is running 🚀' });
  });

  app.use(`${apiPrefix}/health`, healthRouter);
  app.use(`${apiPrefix}/users`, userRouter);

  // ── Error Handling (must be last) ─────────────────────
  // Express 5 — async errors automatically forwarded to error handler
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
