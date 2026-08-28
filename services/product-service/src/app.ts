import express from 'express';
import cors from 'cors';
import { errorHandler, notFoundHandler } from '@maxkee/middleware';
import { healthRouter } from './routes/health';
import { productRouter } from './routes/products';

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  app.use('/health', healthRouter);
  app.use('/api/products', productRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
