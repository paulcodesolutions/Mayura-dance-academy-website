import cors from 'cors';
import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { connectDatabase, isMongoConnected } from './config/db';
import { env } from './config/env';
import { errorHandler, notFoundHandler } from './middleware/errorHandler';
import { generalApiLimiter } from './middleware/rateLimiter';
import { sanitizeInput } from './middleware/sanitize';
import v1Routes from './routes/v1';
import { seedIfEmpty } from './seed/seedData';
import { initInMemoryStore } from './services/dataStore';

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
    })
  );

  const allowedOrigins = env.clientUrl.split(',').map((o) => o.trim());
  app.use(
    cors({
      origin: (origin, callback) => {
        if (!origin || allowedOrigins.includes(origin) || env.nodeEnv === 'development') {
          callback(null, true);
        } else {
          callback(new Error('Not allowed by CORS'));
        }
      },
      credentials: true,
    })
  );

  app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(sanitizeInput);
  app.use('/api', generalApiLimiter);

  app.use('/api/v1', v1Routes);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

async function start() {
  await connectDatabase();
  if (isMongoConnected) {
    await seedIfEmpty(false);
  } else {
    await initInMemoryStore();
  }

  const app = createApp();
  app.listen(env.port, () => {
    console.log(`[Server] Dance Academy API listening on http://localhost:${env.port}/api/v1`);
  });
}

if (require.main === module) {
  start().catch((err) => {
    console.error('[Server] Fatal startup error:', err);
    process.exit(1);
  });
}
