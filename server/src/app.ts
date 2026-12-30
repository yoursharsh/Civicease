import express from 'express';
import compression from 'compression';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import { globalRateLimiter } from './middleware/rateLimiter.js';
import { AppError, errorHandler } from './middleware/errorHandler.js';
import { v1Router } from './routes/index.js';

const ADMIN_SERVICE_CREATE_PATH_RE = /^\/api\/v1\/admin\/services\/?$/;
const ADMIN_SERVICE_UPDATE_PATH_RE = /^\/api\/v1\/admin\/services\/[^/]+\/?$/;

function isAdminServiceMutationRequest(req: express.Request): boolean {
  return (
    (req.method === 'POST' && ADMIN_SERVICE_CREATE_PATH_RE.test(req.path)) ||
    (req.method === 'PATCH' && ADMIN_SERVICE_UPDATE_PATH_RE.test(req.path))
  );
}

function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  const allowedOrigins = env.CLIENT_ORIGIN.split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter((o) => Boolean(o) && o !== '*');

  app.use(
    helmet({
      frameguard: { action: 'deny' },
      referrerPolicy: { policy: 'no-referrer' },
    }),
  );
  app.use(compression({ threshold: 512 }));
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin.replace(/\/$/, ''))) {
          callback(null, true);
          return;
        }
        callback(new AppError(403, 'Origin not allowed by CORS'));
      },
      credentials: true,
    }),
  );
  app.use(cookieParser());

  // Preserve strict 16kb JSON limit globally; defer body parsing on authenticated
  // admin service mutations so authRateLimiter + requireAdmin run before the 32kb parser.
  const defaultJsonParser = express.json({ limit: '16kb' });
  app.use((req, res, next) => {
    if (isAdminServiceMutationRequest(req)) {
      next();
      return;
    }
    defaultJsonParser(req, res, next);
  });
  app.use(express.urlencoded({ extended: false, limit: '16kb' }));

  app.use('/api/v1', globalRateLimiter, v1Router);

  app.use((_req, res) => {
    res.status(404).json({ error: 'Route not found' });
  });

  app.use(errorHandler);
  return app;
}

export const app = createApp();
