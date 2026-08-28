import { Router } from 'express';
import { HealthCheck } from '@maxkee/types';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  const health: HealthCheck = {
    service: 'notification-service',
    status: 'ok',
    timestamp: new Date().toISOString(),
  };
  res.json({ success: true, data: health });
});
